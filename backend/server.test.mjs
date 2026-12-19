import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import vm from 'node:vm';
import {LicenseStore} from './license-store.mjs';
import {createBackendServer} from './server.mjs';

let store,server,origin;
const admin='adm_'+randomBytes(32).toString('base64url');
const owner={userId:'fixture-user',platform:'edgenuity'};
const activity={questions:[{type:'mcq',reference:'q',options:[{value:'a'},{value:'b'}],validation:{valid_response:{score:1,value:['b']}}}]};
before(async()=>{
  store=new LicenseStore();server=createBackendServer({store,adminKey:admin,rateLimit:10000});
  server.listen(0,'127.0.0.1');await once(server,'listening');origin='http://127.0.0.1:'+server.address().port;
});
after(async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
async function api(path,{token,body,method=body===undefined?'GET':'POST',headers={}}={}) {
  const response=await fetch(origin+path,{method,headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{}),...headers},...(body!==undefined?{body:JSON.stringify(body)}:{})});
  return {status:response.status,data:await response.json()};
}
const issue=async keyType=>(await api('/api/admin/licenses',{token:admin,body:{keyType}})).data;

test('Session Link pairs an authenticated panel and exposes only presence',async()=>{
  const issued=await issue('normal');
  const activated=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  assert.equal(activated.status,200);
  const token=activated.data.sessionToken;
  assert.equal((await api('/api/session-link/create',{body:{}})).status,401);
  const created=await api('/api/session-link/create',{token,body:{}});
  assert.equal(created.status,200);
  const code=created.data.code.replaceAll(' ','.');
  const headers={Origin:'https://edgyx.net','Access-Control-Request-Method':'GET','Access-Control-Request-Headers':'Authorization'};
  const preflight=await fetch(origin+'/api/session-link/status',{method:'OPTIONS',headers});
  assert.equal(preflight.status,204);
  assert.equal(preflight.headers.get('access-control-allow-origin'),'https://edgyx.net');
  const status=await api('/api/session-link/status',{token:code,headers:{Origin:'https://edgyx.net'}});
  assert.equal(status.status,200);
  assert.deepEqual(Object.keys(status.data).sort(),['browser','connected','device','heartbeats','lastSeen','platform','startedAt','version']);
  assert.equal(status.data.connected,true);
  const request=await api('/api/session-link/request',{token:code,body:{}});
  assert.equal(request.status,200);
  const pending=await api('/api/session-link/pulse',{token,body:{code}});
  assert.equal(pending.data.pending.match,request.data.match);
  const approval=await api('/api/session-link/approve',{token,body:{code,requestId:pending.data.pending.id,current:{activity:'Approved fixture'}}});
  assert.equal(approval.status,200);
  const poll=await api('/api/session-link/poll',{token:request.data.requestToken});
  assert.equal(poll.data.state,'approved');
  const approvedDetails=await api('/api/session-link/details',{token:poll.data.access,headers:{Origin:'https://edgyx.net','X-Session-Link':code}});
  assert.equal(approvedDetails.data.current.activity,'Approved fixture');
  assert.equal((await api('/api/session-link/details',{token:code,headers:{'X-Session-Link':code}})).status,404);
  const grant=await api('/api/session-link/grant',{token,body:{code,current:{course:'Fixture class',activity:'Fixture activity'}}});
  assert.equal(grant.status,200);
  const detailHeaders={Origin:'https://edgyx.net','X-Session-Link':code};
  const details=await api('/api/session-link/details',{token:grant.data.access,headers:detailHeaders});
  assert.equal(details.status,200);
  assert.equal(details.data.current.activity,'Fixture activity');
  assert.equal((await api('/api/session-link/details',{token:grant.data.access})).status,404);
  assert.equal((await api('/api/session-link/close',{token,body:{code}})).status,200);
  assert.equal((await api('/api/session-link/details',{token:grant.data.access,headers:detailHeaders})).status,404);
  assert.equal((await api('/api/session-link/status',{token:code})).data.connected,false);
  const again=await api('/api/session-link/create',{token,body:{device:'Desktop',browser:'Chrome',version:'1.5.26'}});
  assert.equal(again.data.code.replaceAll(' ','.'),code);
  assert.equal((await api('/api/session-link/status',{token:code})).data.browser,'Chrome');
  const rotated=await api('/api/session-link/rotate',{token,body:{}});
  assert.notEqual(rotated.data.code,again.data.code);
  assert.equal((await api('/api/session-link/status',{token:code})).status,404);
});

test('admin endpoints require administrator credentials, not license or API keys',async()=>{
  assert.equal((await api('/api/admin/licenses')).status,401);
  const issued=await issue('normal');
  assert.equal((await api('/api/admin/licenses',{token:issued.key})).status,401);
  const service=(await api('/api/admin/api-keys',{token:admin,body:{}})).data;
  assert.equal((await api('/api/admin/licenses',{token:service.key})).status,401);
});
test('HTTP redemption binds the owner and login rejects a changed user',async()=>{
  const issued=await issue('normal');
  const activated=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  assert.equal(activated.status,200);
  assert.equal((await api('/api/auth/redeem',{body:{key:issued.key,...owner,userId:'other'}})).data.code,'license_bound');
  assert.equal((await api('/api/auth/login',{body:owner})).status,401);
  assert.equal((await api('/api/auth/login',{token:activated.data.sessionToken,body:{...owner,userId:'other'}})).status,403);
  assert.equal((await api('/api/auth/login',{token:activated.data.sessionToken,body:owner})).status,200);
});
test('answer extraction requires a licensed session or an appropriately scoped service API key',async()=>{
  assert.equal((await api('/api/answers/learnosity',{body:{activityRes:activity}})).status,401);
  const issued=await issue('normal'),session=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  const result=await api('/api/answers/learnosity',{token:session.data.sessionToken,body:{activityRes:activity}});
  assert.equal(result.status,200);assert.equal(result.data.summary.answered,1);
  const service=(await api('/api/admin/api-keys',{token:admin,body:{scopes:['answers:extract']}})).data;
  assert.equal((await api('/api/answers/learnosity',{token:service.key,body:activity})).status,200);
  const restricted=(await api('/api/admin/api-keys',{token:admin,body:{scopes:['profile:read']}})).data;
  assert.equal((await api('/api/answers/learnosity',{token:restricted.key,body:activity})).status,403);
});
test('administrator revocation invalidates previously working answer sessions',async()=>{
  const issued=await issue('normal'),session=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  assert.equal((await api('/api/admin/licenses/'+issued.license.id+'/revoke',{token:admin,body:{}})).status,200);
  assert.equal((await api('/api/auth/session',{token:session.data.sessionToken})).status,401);
});

test('missing lookup services return explicit authenticated errors',async()=>{
  const issued=await issue('normal'),session=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  for(const route of ['/api/answers/improv','/api/answers/quicker','/api/answers/edmentum/fetch','/api/write/unknown']){
    assert.equal((await api(route,{body:{}})).status,401,route);
    const result=await api(route,{token:session.data.sessionToken,body:{}});
    assert.equal(result.status,501,route);
    assert.equal(result.data.code,'feature_unavailable',route);
    assert.equal(result.data.answers,undefined,route);
  }
});
test('licensed graph requests return drawable line geometry through the existing answer route',async()=>{
  const issued=await issue('service'),session=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  const questions=[{type:'graphplotting',reference:'graph',validation:{valid_response:{score:1,value:[{id:'a',type:'point',coords:{x:0,y:-8},subElement:true},{id:'b',type:'point',coords:{x:4,y:0},subElement:true},{type:'line',subElementsIds:{startPoint:'a',endPoint:'b'}}]}}}];
  const result=await api('/api/answers/learnosity',{token:session.data.sessionToken,body:{activityRes:{questions}}});
  assert.equal(result.status,200);assert.equal(result.data.summary.answered,1);
  assert.deepEqual(result.data.answers[0].answerValues,[{type:'line',points:[{x:0,y:-8},{x:4,y:0}]}]);
});
test('service removal keeps the key bound while invalidating the session',async()=>{
  const issued=await issue('service'),session=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  assert.equal((await api('/api/auth/remove-service',{token:session.data.sessionToken,body:owner})).status,200);
  assert.equal((await api('/api/auth/session',{token:session.data.sessionToken})).status,401);
  assert.equal((await api('/api/auth/redeem',{body:{key:issued.key,...owner,userId:'other'}})).status,403);
});
test('only administrators may reset a binding',async()=>{
  const issued=await issue('normal'),session=await api('/api/auth/redeem',{body:{key:issued.key,...owner}});
  const path='/api/admin/licenses/'+issued.license.id+'/reset-binding';
  assert.equal((await api(path,{token:session.data.sessionToken,body:{}})).status,401);
  assert.equal((await api(path,{token:admin,body:{}})).status,200);
  assert.equal((await api('/api/auth/redeem',{body:{key:issued.key,...owner,userId:'other'}})).status,200);
});
test('foreign origins are blocked and static pages never contain the administrator key',async()=>{
  assert.equal((await api('/api/admin/licenses',{token:admin,headers:{Origin:'https://foreign.invalid'}})).status,403);
  for(const path of ['/','/admin','/app.js','/admin.js','/style.css']) {
    const response=await fetch(origin+path);assert.equal(response.status,200);assert.ok(!(await response.text()).includes(admin));
  }
});
test('reader UI can activate its own license and call the protected answer endpoint',async()=>{
  const issued=await issue('normal');
  const ids=['activate','activate-button','key','user','platform','license-status','logout','remove-service','reader','read-button','output','activity','status'];
  const nodes=Object.fromEntries(ids.map(id=>[id,{value:'',hidden:true,disabled:false,textContent:'',listeners:{},addEventListener(type,fn){this.listeners[type]=fn;}}]));
  nodes.key.value=issued.key;nodes.user.value=owner.userId;nodes.platform.value=owner.platform;nodes.activity.value=JSON.stringify(activity);
  const values=new Map();
  const context=vm.createContext({document:{getElementById:id=>nodes[id]},sessionStorage:{getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)},fetch:(path,options)=>fetch(origin+path,options)});
  const code=await(await fetch(origin+'/app.js')).text();vm.runInContext(code,context);
  await nodes.activate.listeners.submit({preventDefault(){}});
  assert.equal(nodes['read-button'].disabled,false);assert.match(nodes['license-status'].textContent,/fixture-user/);
  await nodes.reader.listeners.submit({preventDefault(){}});
  assert.equal(nodes.output.hidden,false);assert.equal(JSON.parse(nodes.output.textContent).summary.answered,1);
  assert.equal(nodes.key.value,'');
});
