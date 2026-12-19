import {createHmac,randomBytes,randomInt} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {BackendError,hashToken} from './store-errors.mjs';

// BIP-39 English word list, used here only for memorable Session Link credentials.
const words=readFileSync(new URL('./session-words.txt',import.meta.url),'utf8').trim().split(/\s+/);
if(words.length!==2048||new Set(words).size!==2048)throw Error('Invalid Session Link word list');
const invalid=()=>new BackendError(404,'session_link_missing','Session phrase is invalid or unavailable.');

export function createSessionLinks(store,clock=Date.now,secret) {
  const db=store.db;
  const grants=new Map();
  const requests=new Map();
  function pruneRequests(){
    for(const [key,request] of requests)if(request.expires<=clock())requests.delete(key);
  }
  function cancelRequests(linkHash){
    for(const [key,request] of requests)if(request.linkHash===linkHash)requests.delete(key);
  }
  function pendingRequest(link){
    pruneRequests();
    return [...requests.values()].find(request=>request.linkHash===link.code_hash&&request.owner===link.owner_session&&request.started===Number(link.started_at)&&request.state==='pending');
  }
  function pruneGrants(){
    for(const [key,grant] of grants)if(grant.expires<=clock())grants.delete(key);
  }
  function revokeGrants(linkHash){
    for(const [key,grant] of grants)if(grant.linkHash===linkHash)grants.delete(key);
  }
  function phrase(scope,generation){
    const digest=createHmac('sha256',secret).update(JSON.stringify([...scope,generation])).digest();
    return Array.from({length:6},(_,i)=>{
      const index=digest.readUInt16BE(i*2)&2047;
      return words[index];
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
    if(!/^[a-z]+(?:\.[a-z]+){5}$/.test(value)&&! /^[a-z]+-[a-z]+(?:\.[a-z]+-[a-z]+){11}$/.test(value))throw invalid();
    return checkedLink(hashToken(value));
  }
  async function checkedLink(hash){
    const link=await db.prepare('SELECT * FROM session_links WHERE code_hash=?').get(hash);
    if(!link)throw invalid();
    const license=await store.getLicense(link.license_id);
    try{
      store.checkLicense(license);
      if(Number(link.binding_at)!==await binding(license,link.platform,link.user_id))throw invalid();
    }catch{throw invalid();}
    return link;
  }
  function observed(body){
    const input=body?.current;
    const short=value=>typeof value==='string'?value.trim().slice(0,250):null;
    return {
      enrollment:typeof input?.enrollment==='string'&&/^[a-z0-9-]{8,64}$/i.test(input.enrollment)?input.enrollment:null,
      course:short(input?.course),activity:short(input?.activity),observedAt:clock()
    };
  }
  async function courseDetails(token,code){
    pruneGrants();
    if(typeof token!=='string'||!/^view_[a-f0-9]{64}$/.test(token))throw invalid();
    const grant=grants.get(hashToken(token));
    if(!grant||hashToken(canonical(code))!==grant.linkHash)throw invalid();
    const link=await checkedLink(grant.linkHash);
    if(link.owner_session!==grant.owner||Number(link.started_at)!==grant.started||
       Number(link.active)!==1||clock()-Number(link.last_seen)>=35000)throw invalid();
    const session=await db.prepare('SELECT expires_at FROM sessions WHERE id=?').get(grant.owner);
    if(!session||Number(session.expires_at)<=clock())throw invalid();
    const saved=typeof store.listCourseProgress==='function'?await store.listCourseProgress(link):[];
    const courses=saved.slice(0,50).map(course=>{
      const activities=Object.values(course.activities??{});
      const current=activities.find(item=>item.id===course.current&&item.status==='current')||activities.find(item=>item.status==='current');
      const active=course.enrollmentId===grant.current.enrollment;
      return {active,title:course.title??'EdgeEX class',percent:course.percent??null,
        completed:course.completed??null,remaining:course.remaining??null,
        bypassed:activities.filter(item=>item.status==='bypassed').length,
        current:active&&grant.current.activity?grant.current.activity:current?.title??null,
        updatedAt:course.updatedAt,activities:activities.filter(item=>['completed','teacher_completed','bypassed','current'].includes(item.status))
          .sort((a,b)=>b.observedAt-a.observedAt).slice(0,100).map(item=>({title:item.title,status:item.status,lesson:item.lesson}))};
    });
    return {current:{course:grant.current.course,activity:grant.current.activity,observedAt:grant.current.observedAt},
      courses,expiresAt:new Date(grant.expires).toISOString()};
  }
  function metadata(body){
    const device=['Desktop','Phone','Tablet'].includes(body.device)?body.device:'Browser';
    const browser=['Chrome','Edge','Firefox','Safari','Focus','Other'].includes(body.browser)?body.browser:'Other';
    const version=typeof body.version==='string'&&/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(body.version)?body.version:'Unknown';
    return [device,browser,version];
  }
  async function handle(action,token,body={}){
    if(action==='details')return courseDetails(token,body.code);
    if(action==='release'){
      if(typeof token!=='string'||!/^view_[a-f0-9]{64}$/.test(token))throw invalid();
      const key=hashToken(token),grant=grants.get(key);
      if(!grant||hashToken(canonical(body.code))!==grant.linkHash)throw invalid();
      grants.delete(key);return {ok:true};
    }
    if(action==='request'){
      const link=await currentLink(token);
      if(Number(link.active)!==1||clock()-Number(link.last_seen)>=35000)throw new BackendError(409,'panel_offline','Open the connected panel before requesting access.');
      if(pendingRequest(link))throw new BackendError(409,'approval_pending','An approval request is already pending.');
      if(requests.size>=5000)throw new BackendError(503,'session_link_capacity','Try again shortly.');
      const requestToken='req_'+randomBytes(32).toString('hex');
      const request={id:randomBytes(16).toString('hex'),linkHash:link.code_hash,owner:link.owner_session,
        started:Number(link.started_at),match:String(randomInt(1000,10000)),state:'pending',expires:clock()+120000};
      requests.set(hashToken(requestToken),request);
      return {requestToken,match:request.match,expiresAt:new Date(request.expires).toISOString()};
    }
    if(action==='poll'||action==='cancel'){
      pruneRequests();
      if(typeof token!=='string'||!/^req_[a-f0-9]{64}$/.test(token))throw invalid();
      const key=hashToken(token),request=requests.get(key);
      if(!request)throw invalid();
      if(action==='cancel'){
        if(request.access)grants.delete(hashToken(request.access));
        requests.delete(key);return {ok:true};
      }
      const link=await checkedLink(request.linkHash);
      if(link.owner_session!==request.owner||Number(link.started_at)!==request.started||Number(link.active)!==1)throw invalid();
      return {state:request.state,...(request.state==='approved'?{access:request.access,expiresAt:new Date(request.accessExpires).toISOString()}: {})};
    }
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
      const continues=previous&&!replace&&previous.code_hash===hashToken(canonical(code))&&previous.owner_session===row.id&&Number(previous.active)===1&&clock()-Number(previous.last_seen)<90000;
      const started=continues?Number(previous.started_at):clock();
      const saved=await db.prepare(`INSERT INTO session_links
        (license_id,platform,user_id,binding_at,generation,code_hash,owner_session,active,started_at,last_seen,device,browser,version,heartbeats)
        VALUES (?,?,?,?,?,?,?,1,?,?,?,?,?,?)
        ON CONFLICT (license_id,platform,user_id) DO UPDATE SET
        binding_at=excluded.binding_at,generation=excluded.generation,code_hash=excluded.code_hash,
        owner_session=excluded.owner_session,active=1,started_at=excluded.started_at,last_seen=excluded.last_seen,
        device=excluded.device,browser=excluded.browser,version=excluded.version,heartbeats=excluded.heartbeats
        WHERE session_links.generation=? AND session_links.binding_at=?
        RETURNING code_hash`)
        .get(...scope,boundAt,generation,hashToken(canonical(code)),row.id,started,clock(),...metadata(body),continues?Number(previous.heartbeats)+1:1,previous?.generation??generation,Number(previous?.binding_at??boundAt));
      if(!saved)throw new BackendError(409,'session_link_changed','The phrase changed. Retry the connection.');
      if(previous&&!continues){revokeGrants(previous.code_hash);cancelRequests(previous.code_hash);}
      pruneGrants();
      const access=[...grants.values()].find(grant=>grant.linkHash===saved.code_hash&&grant.owner===row.id&&grant.started===started);
      return {code,sharingUntil:access?new Date(access.expires).toISOString():null};
    }
    const link=await currentLink(body.code);
    if(link.owner_session!==row.id||link.license_id!==row.license_id||link.platform!==row.platform||link.user_id!==row.user_id)throw invalid();
    if(action==='approve'||action==='deny'){
      const request=pendingRequest(link);
      if(!request||request.id!==body.requestId)throw invalid();
      if(action==='deny'){request.state='denied';return {ok:true};}
      if(Number(link.active)!==1||clock()-Number(link.last_seen)>=35000)throw invalid();
      pruneGrants();revokeGrants(link.code_hash);
      if(grants.size>=5000)throw new BackendError(503,'session_link_capacity','Try again shortly.');
      const access='view_'+randomBytes(32).toString('hex');
      const expires=Math.min(clock()+30*60000,Number(row.expires_at));
      grants.set(hashToken(access),{linkHash:link.code_hash,owner:row.id,started:Number(link.started_at),expires,current:observed(body)});
      request.state='approved';request.access=access;request.accessExpires=expires;
      return {expiresAt:new Date(expires).toISOString()};
    }
    if(action==='grant'){
      if(Number(link.active)!==1||clock()-Number(link.last_seen)>=35000)throw invalid();
      pruneGrants();
      revokeGrants(link.code_hash);
      if(grants.size>=5000)throw new BackendError(503,'session_link_capacity','Try again shortly.');
      const access='view_'+randomBytes(32).toString('hex');
      const expires=Math.min(clock()+30*60000,Number(row.expires_at));
      grants.set(hashToken(access),{linkHash:link.code_hash,owner:row.id,started:Number(link.started_at),expires,current:observed(body)});
      return {access,expiresAt:new Date(expires).toISOString()};
    }
    if(action==='revoke-view'){revokeGrants(link.code_hash);cancelRequests(link.code_hash);return {ok:true};}
    if(action==='close'){
      revokeGrants(link.code_hash);
      cancelRequests(link.code_hash);
      await db.prepare('UPDATE session_links SET active=0 WHERE code_hash=? AND owner_session=?').run(link.code_hash,row.id);
    }else if(Number(link.active)===1){
      await db.prepare('UPDATE session_links SET last_seen=?,heartbeats=heartbeats+1 WHERE code_hash=? AND owner_session=? AND active=1').run(clock(),link.code_hash,row.id);
      pruneGrants();
      for(const grant of grants.values())if(grant.linkHash===link.code_hash&&grant.owner===row.id&&body.current)grant.current=observed(body);
    }else throw invalid();
    const pending=pendingRequest(link);
    return {ok:true,pending:pending?{id:pending.id,match:pending.match,expiresAt:new Date(pending.expires).toISOString()}:null};
  }
  return {handle};
}
