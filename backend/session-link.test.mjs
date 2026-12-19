import test from 'node:test';
import assert from 'node:assert/strict';
import {createSessionLinks} from './session-link.mjs';

test('Session Link is owner-scoped, read-only, and expires',async()=>{
  let now=1000;
  const relay=createSessionLinks({
    async session(token){
      if(!['owner','other'].includes(token))throw Error('Unauthorized');
      return {row:{id:token,expires_at:now+3600000}};
    }
  },()=>now);
  const {code}=await relay.handle('create','owner',{});
  assert.match(code,/^edx_[a-f0-9]{64}$/);
  assert.deepEqual(await relay.handle('status',code),{connected:true,lastSeen:new Date(now).toISOString()});
  await assert.rejects(relay.handle('pulse','other',{code}),error=>error.status===404);
  now+=36000;
  assert.equal((await relay.handle('status',code)).connected,false);
  await relay.handle('pulse','owner',{code});
  assert.equal((await relay.handle('status',code)).connected,true);
  await relay.handle('close','owner',{code});
  await assert.rejects(relay.handle('status',code),error=>error.status===404);
  const next=await relay.handle('create','owner',{});
  now+=91000;
  await assert.rejects(relay.handle('status',next.code),error=>error.status===404);
});
