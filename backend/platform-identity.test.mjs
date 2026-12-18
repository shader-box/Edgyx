import test from 'node:test';
import assert from 'node:assert/strict';
import {verifyEdgenuityLogin} from './platform-identity.mjs';
const accessToken='header.'+Buffer.from(JSON.stringify({userid:'123',exp:Math.floor(Date.now()/1000)+600})).toString('base64url')+'.signature';
const input={userId:'123',platform:'edgenuity',mode:'edgeex',accessToken};
test('account restore verifies the bearer at a fixed platform endpoint',async()=>{
 const owner=await verifyEdgenuityLogin(input,{fetchImpl:async(url,options)=>{
  assert.equal(url,'https://edgeex-api.edgenuity.com/user-api/student/123');
  assert.equal(options.headers.Authorization,'Bearer '+accessToken);
  assert.equal(options.redirect,'error');
  return {ok:true,json:async()=>({userId:123})};
 }});
 assert.deepEqual(owner,{userId:'123',platform:'edgenuity'});
});
test('account restore rejects forged, mismatched and unverifiable identities',async()=>{
 await assert.rejects(verifyEdgenuityLogin({...input,userId:'456'}));
 await assert.rejects(verifyEdgenuityLogin({...input,accessToken:'invalid'}));
 await assert.rejects(verifyEdgenuityLogin(input,{fetchImpl:async()=>({ok:false})}));
 await assert.rejects(verifyEdgenuityLogin(input,{fetchImpl:async()=>({ok:true,json:async()=>({userId:'456'})})}));
 await assert.rejects(verifyEdgenuityLogin(input,{now:()=>Date.now()+3600000}));
});
test('dashboard without a realm can verify an EdgeEX login',async()=>{
 const owner=await verifyEdgenuityLogin({...input,mode:'classic'},{fetchImpl:async()=>({ok:true,json:async()=>({data:{student:{userId:'123'}}})})});
 assert.equal(owner.userId,'123');
});
test('verification tries another supported endpoint when the first route is unavailable',async()=>{
 let count=0;
 const owner=await verifyEdgenuityLogin(input,{fetchImpl:async()=>{
  count++;
  return count===1?{ok:false}:{ok:true,json:async()=>({userId:'123'})};
 }});
 assert.equal(owner.userId,'123');
 assert.equal(count,2);
});
