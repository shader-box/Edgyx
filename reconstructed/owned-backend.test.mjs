import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {LicenseStore} from '../backend/license-store.mjs';
import {createBackendServer} from '../backend/server.mjs';
import {createOwnedBackendClient,OWNED_SESSION_KEY} from './owned-backend.js';
import {encodeMessage,decodeMessage} from '../messages.js';

const activity={questions:[{reference:'q',type:'mcq',options:[{value:'a'},{value:'b'}],validation:{valid_response:{score:1,value:['b']}}}]};
async function fixture(t) {
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url')});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
  const baseUrl='http://127.0.0.1:'+server.address().port,values=new Map(),calls=[];
  let user='fixture-user';
  const host={window:{location:{href:'https://student.ex.edgenuity.com/'}},
    GM_getValue:(key,fallback)=>values.get(key)??fallback,GM_setValue:(key,value)=>values.set(key,value),
    GM_xmlhttpRequest(options) {
      calls.push(options);
      fetch(options.url,{method:options.method,headers:options.headers,body:options.data})
        .then(async response=>options.onload({status:response.status,responseText:await response.text(),responseHeaders:[...response.headers].map(([k,v])=>k+': '+v).join('\r\n')}))
        .catch(error=>options.onerror({status:0,message:error.message}));
    },
  };
  const issued=store.createLicense({keyType:'service',userId:user,platform:'edgeex'});
  const owned=createOwnedBackendClient(host,{baseUrl,assets:{'style.css':'fixture-css'},accounts:{edgenuityId:async()=>user}});
  return {...owned,store,issued,values,calls,baseUrl,changeUser:value=>user=value};
}
test('existing activation uses a local service license and stores only its session',async t=>{
  const f=await fixture(t);
  await assert.rejects(f.client.login(),error=>error.status===401);
  assert.equal(f.calls.length,0);
  const activated=await f.client.redeem(f.issued.key);
  assert.equal(activated.isService,true);assert.equal(activated.version,'1.5.27');
  assert.equal((await f.client.login()).userId,'fixture-user');
  assert.ok(!JSON.stringify(f.values.get(OWNED_SESSION_KEY)).includes(f.issued.key));
  assert.ok(f.calls.every(call=>new URL(call.url).origin===f.baseUrl));
  assert.equal(f.client.asset('style.css'),'fixture-css');
});
test('captured activity reaches our backend with a session, and unsupported lookups report 501',async t=>{
  const f=await fixture(t);await f.client.redeem(f.issued.key);
  const answer=await f.client.request('/api/answers/learnosity',{activityRes:activity});
  assert.deepEqual(answer.answers[0].answerValues,['b']);
  assert.ok(f.calls.at(-1).headers.Authorization.startsWith('Bearer ses_'));
  await assert.rejects(f.client.request('/api/answers/quick',{ids:['q']}),error=>error.status===400&&error.code==='invalid_question');
  await assert.rejects(f.client.request('/api/answers/improv',{itemIds:['q']}),error=>error.status===501&&error.code==='feature_unavailable');
  assert.equal(new URL(f.calls.at(-1).url).pathname,'/api/answers/improv');
});
test('switching users and server revocation cannot reuse the old authorization cache',async t=>{
  const f=await fixture(t);await f.client.redeem(f.issued.key);
  f.changeUser('another-user');const count=f.calls.length;
  await assert.rejects(f.client.login(),error=>error.status===401);assert.equal(f.calls.length,count);
  f.changeUser('fixture-user');f.store.revokeLicense(f.issued.license.id);
  await assert.rejects(f.client.login(),error=>error.status===401);
  assert.deepEqual(f.values.get(OWNED_SESSION_KEY),{});
});
test('legacy service removal envelopes are translated to authenticated local JSON',async t=>{
  const f=await fixture(t);await f.client.redeem(f.issued.key);
  const key=await crypto.subtle.importKey('raw',Buffer.from('NkZCcW5HMHoyOWNVcDE0S2xzZWt0U3drcWg0OG9xYUQ=','base64'),{name:'AES-GCM'},false,['encrypt','decrypt']);
  const data=await encodeMessage({userId:'fixture-user'},key);
  const response=await new Promise((resolve,reject)=>f.transport({method:'POST',url:f.baseUrl+'/api/auth/remove-service',data,onload:resolve,onerror:reject}));
  assert.equal(response.status,200);assert.equal((await decodeMessage(response.responseText,key)).error,false);
  assert.deepEqual(f.values.get(OWNED_SESSION_KEY),{});
});
test('old Nexus destinations are blocked before any network request',async t=>{
  const f=await fixture(t);
  for(const domain of ['api-rs.nexusbot.net','improv.nexusbot.net']) {
    const error=await new Promise(resolve=>f.transport({method:'GET',url:'https://'+domain+'/api/version',onerror:resolve}));
    assert.match(error.message,/old Nexus backend is disabled/);
  }
  assert.equal(f.calls.length,0);
});
