import {createHmac,randomBytes} from 'node:crypto';
import {BackendError,hashToken} from './store-errors.mjs';

const first='amber autumn blue bright cedar clear cloud coral dawn dusk emerald fern frost gold green harbor hazel ivory jade maple mist moon navy olive pearl pine quiet rose silver sky stone violet'.split(' ');
const second='acorn arch bay beach bear bird bloom brook cabin canyon cape cave cliff coast cove crane creek crest deer delta dune eagle field finch fish flame forest fox garden gate glade grove hill island lake leaf lily lion meadow mint moss nest oak ocean orchid otter owl path peak pond rain reed ridge river rock sail sand shell shore snow sparrow spring star stream'.split(' ');
const invalid=()=>new BackendError(404,'session_link_missing','Session phrase is invalid or unavailable.');

export function createSessionLinks(store,clock=Date.now,secret) {
  const db=store.db;
  function phrase(scope,generation){
    const digest=createHmac('sha256',secret).update(JSON.stringify([...scope,generation])).digest();
    return Array.from({length:12},(_,i)=>{
      const index=digest.readUInt16BE(i*2)&2047;
      return first[index>>6]+'-'+second[index&63];
    }).join(' ');
  }
  const canonical=code=>String(code??'').trim().toLowerCase().replace(/\s+/g,'.');
  const scopeFor=row=>[row.license_id,row.platform,row.user_id];
  async function binding(license,platform,user){
    if (typeof store.bindings==='function'){
      const found=(await store.bindings(license.id)).find(b=>b.platform===platform&&b.userId===user);
      if(!found)throw invalid();
      return Date.parse(found.boundAt);
    }
    if(license.platform!==platform||license.user_id!==user)throw invalid();
    return Number(license.bound_at);
  }
  const getScope=scope=>db.prepare('SELECT * FROM session_links WHERE license_id=? AND platform=? AND user_id=?').get(...scope);
  async function currentLink(code){
    const value=canonical(code);
    if(!/^[a-z]+-[a-z]+(?:\.[a-z]+-[a-z]+){11}$/.test(value))throw invalid();
    const link=await db.prepare('SELECT * FROM session_links WHERE code_hash=?').get(hashToken(value));
    if(!link)throw invalid();
    const license=await store.getLicense(link.license_id);
    try{
      store.checkLicense(license);
      if(Number(link.binding_at)!==await binding(license,link.platform,link.user_id))throw invalid();
    }catch{throw invalid();}
    return link;
  }
  function metadata(body){
    const device=['Desktop','Phone','Tablet'].includes(body.device)?body.device:'Browser';
    const browser=['Chrome','Edge','Firefox','Safari','Focus','Other'].includes(body.browser)?body.browser:'Other';
    const version=typeof body.version==='string'&&/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(body.version)?body.version:'Unknown';
    return [device,browser,version];
  }
  async function handle(action,token,body={}){
    if(action==='status'){
      const link=await currentLink(token);
      const lastSeen=Number(link.last_seen),started=Number(link.started_at);
      const connected=Number(link.active)===1&&clock()-lastSeen<35000;
      return {connected,lastSeen:lastSeen?new Date(lastSeen).toISOString():null,
        startedAt:started?new Date(started).toISOString():null,device:link.device,browser:link.browser,
        version:link.version,platform:link.platform,heartbeats:Number(link.heartbeats)};
    }
    const {row,license}=await store.session(token);
    const scope=scopeFor(row),boundAt=await binding(license,row.platform,row.user_id);
    if(action==='create'||action==='rotate'){
      const previous=await getScope(scope);
      const replace=action==='rotate'||!previous||Number(previous.binding_at)!==boundAt;
      const generation=action==='rotate'?randomBytes(24).toString('hex'):replace?'initial-'+boundAt:previous.generation;
      const code=phrase(scope,generation);
      const saved=await db.prepare(`INSERT INTO session_links
        (license_id,platform,user_id,binding_at,generation,code_hash,owner_session,active,started_at,last_seen,device,browser,version,heartbeats)
        VALUES (?,?,?,?,?,?,?,1,?,?,?,?,?,1)
        ON CONFLICT (license_id,platform,user_id) DO UPDATE SET
        binding_at=excluded.binding_at,generation=excluded.generation,code_hash=excluded.code_hash,
        owner_session=excluded.owner_session,active=1,started_at=excluded.started_at,last_seen=excluded.last_seen,
        device=excluded.device,browser=excluded.browser,version=excluded.version,heartbeats=1
        WHERE session_links.generation=? AND session_links.binding_at=?
        RETURNING code_hash`)
        .get(...scope,boundAt,generation,hashToken(canonical(code)),row.id,clock(),clock(),...metadata(body),previous?.generation??generation,Number(previous?.binding_at??boundAt));
      if(!saved)throw new BackendError(409,'session_link_changed','The phrase changed. Retry the connection.');
      return {code};
    }
    const link=await currentLink(body.code);
    if(link.owner_session!==row.id||link.license_id!==row.license_id||link.platform!==row.platform||link.user_id!==row.user_id)throw invalid();
    if(action==='close'){
      await db.prepare('UPDATE session_links SET active=0 WHERE code_hash=? AND owner_session=?').run(link.code_hash,row.id);
    }else if(Number(link.active)===1){
      await db.prepare('UPDATE session_links SET last_seen=?,heartbeats=heartbeats+1 WHERE code_hash=? AND owner_session=? AND active=1').run(clock(),link.code_hash,row.id);
    }else throw invalid();
    return {ok:true};
  }
  return {handle};
}
