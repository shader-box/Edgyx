import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {LicenseStore} from '../backend/license-store.mjs';
import {createBackendServer} from '../backend/server.mjs';
import {registerCustomBackendMenus,requestCustomLearnosity} from './backend-client.js';

const setting='customLearnosityBackend';
const href='https://student.ex.edgenuity.com/';
const payload={activityRes:{questions:[{type:'mcq',reference:'fixture-question',options:[{value:'a'},{value:'b'}],validation:{valid_response:{score:1,value:['b']}}}]}};

async function connectedFixture(t) {
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url')});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
  const base='http://127.0.0.1:'+server.address().port;
  const issued=store.createLicense({userId:'fixture-user',platform:'edgeex'});
  const prompts=[base,issued.key],menus=new Map(),settings=new Map(),calls=[],messages=[];
  const host={
    window:{location:{href},prompt:()=>prompts.shift(),alert:message=>messages.push(message)},
    GM_getValue:(key,fallback)=>settings.has(key)?settings.get(key):fallback,
    GM_setValue:(key,value)=>settings.set(key,value),
    GM_registerMenuCommand:(label,callback)=>menus.set(label,callback),
    GM_xmlhttpRequest(options) {
      calls.push(options);
      fetch(options.url,{method:options.method,headers:options.headers,body:options.data})
        .then(async response=>options.onload({status:response.status,responseText:await response.text(),responseHeaders:[...response.headers].map(([key,value])=>key+': '+value).join('\r\n')}))
        .catch(()=>options.onerror({status:0}));
    },
  };
  registerCustomBackendMenus(host,{edgenuityProfile:async()=>({id:'fixture-user'})});
  await menus.get('Custom answers: connect local backend')();
  assert.ok(settings.get(setting)?.sessionToken,messages.join('\n'));
  return {host,store,issued,settings,calls,menus,profile:async()=>({id:'fixture-user'})};
}

test('userscript menu activates the custom license and the captured response reaches the local backend',async t=>{
  const fixture=await connectedFixture(t);
  const {host,settings,calls,profile}=fixture;
  assert.equal(settings.get(setting).platform,'edgeex');
  assert.equal(settings.get(setting).userId,'fixture-user');
  assert.equal(settings.get(setting).key,undefined);
  assert.deepEqual(await requestCustomLearnosity(host,'/api/answers/improv',{},profile,href),{answers:[]});
  assert.equal(calls.length,1,'local mode must skip the original ID/AI service');
  const result=await requestCustomLearnosity(host,'/api/answers/learnosity',payload,profile,href);
  assert.equal(result.summary.answered,1);
  assert.deepEqual(result.answers[0].answerValues,['b']);
  assert.equal(calls[1].headers['Content-Type'],'application/json');
  assert.ok(calls[1].headers.Authorization.startsWith('Bearer ses_'));
});
test('custom answers reject a different account or platform before sending its activity',async t=>{
  const fixture=await connectedFixture(t);
  await assert.rejects(requestCustomLearnosity(fixture.host,'/api/answers/learnosity',payload,async()=>({id:'other'}),href),/another platform\/user/);
  await assert.rejects(requestCustomLearnosity(fixture.host,'/api/answers/learnosity',payload,fixture.profile,'https://student.edgenuity.com/'),/another platform\/user/);
  assert.equal(fixture.calls.length,1);
});
test('expired client sessions and revoked server sessions are reported without remote fallback',async t=>{
  const fixture=await connectedFixture(t),config=fixture.settings.get(setting);
  fixture.settings.set(setting,{...config,expiresAt:new Date(0).toISOString()});
  await assert.rejects(requestCustomLearnosity(fixture.host,'/api/answers/learnosity',payload,fixture.profile,href),/session expired/);
  fixture.settings.set(setting,config);fixture.store.revokeLicense(fixture.issued.license.id);
  await assert.rejects(requestCustomLearnosity(fixture.host,'/api/answers/learnosity',payload,fixture.profile,href),error=>error.status===401&&error.code==='invalid_session');
});
test('disconnect clears the userscript setting and revokes its backend session',async t=>{
  const fixture=await connectedFixture(t),token=fixture.settings.get(setting).sessionToken;
  await fixture.menus.get('Custom answers: disconnect local backend')();
  assert.equal(fixture.settings.get(setting),null);
  assert.throws(()=>fixture.store.session(token),error=>error.code==='invalid_session');
});
test('unconfigured clients and unrelated API routes keep the existing transport',async()=>{
  const context={GM_getValue:()=>null};
  assert.equal(await requestCustomLearnosity(context,'/api/answers/learnosity',payload,()=>{throw Error('Unexpected profile lookup');},href),null);
  assert.equal(await requestCustomLearnosity(context,'/api/write',{},()=>{throw Error('Unexpected profile lookup');},href),null);
});
