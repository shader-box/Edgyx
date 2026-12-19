import test from 'node:test';
import assert from 'node:assert/strict';
import {LicenseStore} from './license-store.mjs';
import {createSessionLinks} from './session-link.mjs';

test('The seed phrase survives relay restart and session refresh, while rotation revokes it',async()=>{
  let now=1000;
  const store=new LicenseStore(':memory:',{now:()=>now});
  try{
    const issue=store.createLicense({keyType:'normal'});
    const owner={platform:'edgenuity',userId:'fixture-user'};
    const session=store.redeem({key:issue.key,...owner});
    const relay=createSessionLinks(store,()=>now,'test-secret');
    const {code}=await relay.handle('create',session.sessionToken,{device:'Desktop',browser:'Chrome',version:'1.5.26'});
    assert.equal(code.split(' ').length,12);
    assert.equal((await relay.handle('status',code)).connected,true);
    now+=36000;
    assert.equal((await relay.handle('status',code)).connected,false);
    await relay.handle('pulse',session.sessionToken,{code});
    assert.equal((await relay.handle('status',code)).heartbeats,2);
    await relay.handle('close',session.sessionToken,{code});
    assert.equal((await relay.handle('status',code)).connected,false);
    const restarted=createSessionLinks(store,()=>now,'test-secret');
    assert.equal((await restarted.handle('create',session.sessionToken,{})).code,code);
    const rotated=await restarted.handle('rotate',session.sessionToken,{});
    assert.notEqual(rotated.code,code);
    await assert.rejects(restarted.handle('status',code),error=>error.status===404);
    store.revokeLicense(issue.license.id);
    await assert.rejects(restarted.handle('status',rotated.code),error=>error.status===404);
  }finally{store.close();}
});
