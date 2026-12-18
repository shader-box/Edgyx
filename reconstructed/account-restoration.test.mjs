import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {createOwnedBackendClient,OWNED_SESSION_KEY} from './owned-backend.js';
test('fresh dashboard restores using HttpOnly login cookie without a saved key',async()=>{
 const values=new Map(),calls=[];
 const claims={userid:'123',exp:Math.floor(Date.now()/1000)+600};
 const jwt='header.'+Buffer.from(JSON.stringify(claims)).toString('base64url')+'.signature';
 const host={
  crypto:webcrypto,window:{location:{href:'https://student.edgenuity.com/'}},
  document:{cookie:'TokenData='+encodeURIComponent(JSON.stringify({UserId:'123'}))},
  GM_cookie:{list(_options,callback){callback([{name:'access_token',value:'expired-or-unrelated'},{name:'EdgeToken',value:jwt}],null);}},
  GM_getValue:(key,fallback)=>values.get(key)??fallback,
  GM_setValue:(key,value)=>values.set(key,value),
  GM_xmlhttpRequest(options){
   calls.push(options.url);
   const body=JSON.parse(options.data);
   assert.equal(body.accessToken,jwt);
   assert.equal(body.userId,'123');
   options.onload({status:200,responseText:JSON.stringify({userId:'123',platform:'edgenuity',sessionToken:'ses_test',sessionExpiresAt:new Date(Date.now()+600000).toISOString(),license:{id:'test'}})});
  }
 };
 const {client}=createOwnedBackendClient(host,{baseUrl:'https://api.edgyx.net',accounts:{edgenuityId:async()=> '123'}});
 assert.equal((await client.login()).userId,'123');
 assert.deepEqual(calls,['https://api.edgyx.net/api/auth/restore']);
 assert.ok(JSON.stringify(values.get(OWNED_SESSION_KEY)).includes('ses_test'));
 assert.ok(!JSON.stringify(values.get(OWNED_SESSION_KEY)).includes(jwt));
});
