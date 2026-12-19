import {randomBytes} from 'node:crypto';
import {BackendError,hashToken} from './store-errors.mjs';

export function createSessionLinks(store,clock=Date.now) {
  const links=new Map();
  const invalid=()=>new BackendError(404,'session_link_missing','Session link expired or unavailable.');
  function prune(){
    for(const [key,link] of links)if(link.expiresAt<=clock()||clock()-link.lastSeen>90000)links.delete(key);
  }
  function lookup(code){
    prune();
    if(typeof code!=='string'||!/^edx_[a-f0-9]{64}$/.test(code))throw invalid();
    const key=hashToken(code),link=links.get(key);
    if(!link)throw invalid();
    return {key,link};
  }
  async function handle(action,token,body){
    if(action==='status'){
      const {link}=lookup(token);
      return {connected:clock()-link.lastSeen<35000,lastSeen:new Date(link.lastSeen).toISOString()};
    }
    const {row}=await store.session(token);
    if(action==='create'){
      prune();
      for(const [key,link] of links)if(link.owner===row.id)links.delete(key);
      if(links.size>=5000)throw new BackendError(503,'session_link_capacity','Session Link is busy. Try again shortly.');
      const code='edx_'+randomBytes(32).toString('hex');
      links.set(hashToken(code),{owner:row.id,lastSeen:clock(),expiresAt:Math.min(clock()+8*3600000,Number(row.expires_at))});
      return {code};
    }
    const {key,link}=lookup(body.code);
    if(link.owner!==row.id)throw invalid();
    if(action==='close')links.delete(key);
    else link.lastSeen=clock();
    return {ok:true};
  }
  return {handle};
}
