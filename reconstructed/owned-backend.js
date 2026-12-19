import {createAccountLookups} from './account-lookups.js';
import {createRequestError} from './request-errors.js';

export const OWNED_SESSION_KEY = 'ownedBackendSessionsV1';
const PUBLIC_TRANSPORT_KEY = 'NkZCcW5HMHoyOWNVcDE0S2xzZWt0U3drcWg0OG9xYUQ=';

/** Adapt the existing client envelope to our authenticated JSON backend. */
export function createOwnedBackendClient(host, {baseUrl='http://127.0.0.1:4181',assets={},version='1.5.27',accounts=createAccountLookups(host),activityInbox}={}) {
  const origin=new URL(baseUrl).origin;
  if(!['127.0.0.1','localhost'].includes(new URL(origin).hostname)&&origin!=='https://api.edgyx.net')throw Error('Unsupported Edgyx backend address.');
  const nativeRequest=host.GM_xmlhttpRequest;
  const crypto=host.crypto??globalThis.crypto;
  const encodeBase64=bytes=>btoa(Array.from(bytes,byte=>String.fromCharCode(byte)).join(''));
  const decodeBase64=value=>Uint8Array.from(atob(value),char=>char.charCodeAt(0));
  const key=crypto.subtle.importKey('raw',decodeBase64(PUBLIC_TRANSPORT_KEY),{name:'AES-GCM'},false,['encrypt','decrypt']);
  async function encode(value) {
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const encrypted=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await key,new TextEncoder().encode(JSON.stringify(value))));
    const bytes=new Uint8Array(iv.length+encrypted.length);bytes.set(iv);bytes.set(encrypted,iv.length);
    return encodeBase64(bytes);
  }
  async function decode(value) {
    const bytes=decodeBase64(value);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},await key,bytes.slice(12))));
  }
  async function identity() {
    const href=host.window.location.href;
    const platform=href.includes('edmentum.com')?'edmentum':'edgenuity';
    const profile=platform==='edmentum'?await accounts.edmentumProfile():null;
    const userId=profile?(profile.id??profile.studentId??profile.userId):await accounts.edgenuityId();
    if(userId==null||!String(userId).trim()||String(userId)==='unknown')throw Error('Could not identify the current platform account.');
    return {userId:String(userId),platform};
  }
  const sessionId=owner=>JSON.stringify([owner.platform,owner.userId]);
  function sessions() {
    const value=host.GM_getValue(OWNED_SESSION_KEY,{});
    return value&&typeof value==='object'&&!Array.isArray(value)?value:{};
  }
  function remember(owner,session) {
    const values={...sessions()};
    if(owner.platform==='edgenuity')for(const alias of ['edgeex','nova'])delete values[JSON.stringify([alias,owner.userId])];
    if(session)values[sessionId(owner)]={sessionToken:session.sessionToken,expiresAt:session.sessionExpiresAt};
    else delete values[sessionId(owner)];
    host.GM_setValue(OWNED_SESSION_KEY,values);
  }
  function tokenFor(owner) {
    const values=sessions();
    const saved=values[sessionId(owner)]??(owner.platform==='edgenuity'?(values[JSON.stringify(['edgeex',owner.userId])]??values[JSON.stringify(['nova',owner.userId])]):null);
    if(!saved?.sessionToken||!Number.isFinite(Date.parse(saved.expiresAt))||Date.parse(saved.expiresAt)<=Date.now()) {
      const error=new Error('No active local license. Enter your key in the activation box.');error.status=401;throw error;
    }
    return saved.sessionToken;
  }
  async function json(path,payload,token) {
    return new Promise((resolve,reject)=>nativeRequest({
      method:payload===undefined?'GET':'POST',url:origin+path,anonymous:true,timeout:20000,
      headers:{Origin:origin,...(payload===undefined?{}:{'Content-Type':'application/json'}),...(token?{Authorization:'Bearer '+token}:{})},
      ...(payload===undefined?{}:{data:JSON.stringify(payload)}),
      onload(response) {
        let body;
        try{body=JSON.parse(response.responseText);}catch{reject(createRequestError(path,response));return;}
        if(response.status<200||response.status>=300||body?.error){const error=createRequestError(path,response,body);error.payload=body;reject(error);}
        else resolve(body);
      },
      onerror:response=>reject(createRequestError(path,response)),
      ontimeout:()=>reject(new Error('The backend timed out. Check the server and cloud AI connection.')),
    }));
  }
  const view=result=>({...result,version,reviewSaveEnabled:false});
  async function restore(owner){
    if(owner.platform!=='edgenuity')throw Error('Enter your key to activate this platform.');
    const document=host.document??host.window?.document;
    const cookies=Object.fromEntries((document?.cookie??'').split(';').filter(part=>part.includes('=')).map(part=>{
      const index=part.indexOf('=');return [part.slice(0,index).trim(),part.slice(index+1)];
    }));
    const loginCookies=Object.entries(cookies).map(([name,value])=>({name,value}));
    let realm;
    try{realm=JSON.parse(decodeURIComponent(cookies.TokenData??'{}')).Realm;}catch{}
    if(typeof host.GM_cookie?.list==='function'){
      const urls=[host.window.location.href,'https://student.ex.edgenuity.com/'];
      if(/^\d{1,3}$/.test(String(realm)))urls.push('https://r'+String(realm).padStart(2,'0')+'.core.learn.edgenuity.com/Student/');
      for(const url of new Set(urls))try{
        const values=await new Promise((resolve,reject)=>{
          const timeout=setTimeout(()=>resolve([]),3000);
          const finish=value=>{clearTimeout(timeout);resolve(value);};
          const fail=()=>{clearTimeout(timeout);reject(Error('Could not read platform login cookie'));};
          const result=host.GM_cookie.list({url},(items,error)=>error?fail():finish(items));
          result?.then?.(finish,fail);
        });
        loginCookies.push(...(values??[]));
      }catch{}
    }
    const candidates=[];
    for(const cookie of loginCookies){
      if(cookie.name!=='EdgeToken'&&!cookie.name.startsWith('access_token'))continue;
      let value=cookie.value;
      try{value=decodeURIComponent(value);}catch{}
      value=value.replace(/^Bearer\s+/i,'').replace(/^"|"$/g,'');
      try{
        const part=value.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
        const claims=JSON.parse(new TextDecoder().decode(decodeBase64(part+'='.repeat((4-part.length%4)%4))));
        const userId=String(claims.userid??claims.userId??claims.UserId??'');
        if(userId!==owner.userId||(claims.exp!=null&&Number(claims.exp)*1000<=Date.now()))continue;
        if(!candidates.some(candidate=>candidate.value===value))candidates.push({value,claims});
      }catch{}
    }
    if(!candidates.length)throw Error('Your active platform login could not be read. Sign in again or enter your key.');
    const mode=host.window.location.href.includes('student.ex')||host.window.location.href.includes('nova-player')?'edgeex':'classic';
    let lastError;
    for(const candidate of candidates){
      try{
        const result=await json('/api/auth/restore',{...owner,accessToken:candidate.value,mode,realm:realm??candidate.claims.Realm??candidate.claims.realm});
        remember(owner,result);
        return view(result);
      }catch(error){
        lastError=error;
        if(error.payload?.code==='no_linked_license')throw error;
      }
    }
    throw lastError;
  }
  const client={
    baseUrl:origin,logoUrl:assets.logoUrl,
    async sessionLinkPreference(enabled){
      const owner=await identity();
      const key='sessionLinkEnabled:'+sessionId(owner);
      if(typeof enabled==='boolean')host.GM_setValue(key,enabled);
      return host.GM_getValue(key,false)===true;
    },
    listenActivities:listener=>activityInbox?.subscribe(listener)??(()=>{}),
    asset(name){if(typeof assets[name]!=='string')throw Error('Missing bundled client asset: '+name);return assets[name];},
    async redeem(licenseKey){const owner=await identity();const result=await json('/api/auth/redeem',{key:licenseKey,...owner});remember(owner,result);return view(result);},
    async login(){
      const owner=await identity();
      try{return view(await json('/api/auth/login',owner,tokenFor(owner)));}
      catch(error){
        if(error.status!==401&&error.status!==403)throw error;
        remember(owner,null);
        try{return await restore(owner);}catch(recoveryError){
          recoveryError.status??=401;
          (host.console??globalThis.console).warn('Edgyx account restoration unavailable',{status:recoveryError.status,code:recoveryError.payload?.code??'platform_login_unavailable'});
          throw recoveryError;
        }
      }
    },
    async removeService(){const owner=await identity();const result=await json('/api/auth/remove-service',owner,tokenFor(owner));remember(owner,null);return result;},
    async request(path,payload){
      const owner=await identity(),token=tokenFor(owner);
      try{
        const result=await json(path,payload,token);
        if(path==='/api/answers/learnosity')(host.console??globalThis.console).info('[Nexus local] Activity answer extraction:',{...result.summary,aiStatus:result.ai?.status??'not-needed',aiAttempted:result.ai?.attempted??0});
        return result;
      }catch(error){if(error.status===401)remember(owner,null);throw error;}
    },
  };
  function transport(options) {
    let cancelled=false;
    const response=(status,responseText)=>({status,responseText,responseHeaders:'Content-Type: application/json',finalUrl:options.url});
    (async()=>{
      const url=new URL(options.url);
      if(url.origin!==origin) {
        if(url.hostname==='api-rs.nexusbot.net'||url.hostname==='improv.nexusbot.net')throw Error('The old Nexus backend is disabled in this build.');
        if(!cancelled)nativeRequest(options);
        return;
      }
      if(options.method==='GET'&&url.pathname==='/api/version') {
        const info=await json('/api/version');
        if(info.product!=='custom-backend')throw Error('This URL is not our custom backend.');
        if(!cancelled)options.onload?.(response(200,JSON.stringify(info)));
        return;
      }
      const payload=await decode(options.data);
      const result=url.pathname==='/api/auth/redeem'?await client.redeem(payload.key)
        :url.pathname==='/api/auth/login'?await client.login()
        :url.pathname==='/api/auth/remove-service'?await client.removeService()
        :await client.request(url.pathname,payload);
      const encoded=await encode(result);
      if(!cancelled)options.onload?.(response(200,encoded));
    })().catch(async error=>{
      if(cancelled)return;
      if(error.status&&options.method!=='GET')options.onload?.(response(error.status,await encode({error:true,message:error.payload?.message??error.message,code:error.code??null})));
      else options.onerror?.({status:error.status??0,message:error.message,responseText:JSON.stringify({error:true,message:error.message})});
    });
    return {abort(){cancelled=true;}};
  }
  transport.customBackend=client;
  return {client,transport};
}
