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

test('Private course details require separate active owner approval',async()=>{
  let now=1000;
  const store=new LicenseStore(':memory:',{now:()=>now});
  store.listCourseProgress=async row=>{
    assert.equal(row.user_id,'fixture-user');
    assert.equal(row.platform,'edgenuity');
    return [{title:'Sample history',enrollmentId:'fixture-class',percent:60,completed:6,remaining:4,updatedAt:now,
      activities:{a:{id:'a',title:'Lesson review',status:'completed',observedAt:now},b:{id:'b',title:'Practice',status:'bypassed',observedAt:now}}}];
  };
  try{
    const issued=store.createLicense({keyType:'normal'});
    const session=store.redeem({key:issued.key,platform:'edgenuity',userId:'fixture-user'});
    const relay=createSessionLinks(store,()=>now,'test-secret');
    const {code}=await relay.handle('create',session.sessionToken,{});
    await assert.rejects(relay.handle('details',code,{code}),error=>error.status===404);
    const {access}=await relay.handle('grant',session.sessionToken,{code,current:{enrollment:'fixture-class',course:'Sample history',activity:'Lesson review'}});
    await assert.rejects(relay.handle('details',access,{code:'invalid'}),error=>error.status===404);
    const details=await relay.handle('details',access,{code});
    assert.equal(details.courses[0].percent,60);
    assert.equal(details.courses[0].bypassed,1);
    assert.equal(details.current.activity,'Lesson review');
    now+=15000;
    await relay.handle('create',session.sessionToken,{});
    assert.equal((await relay.handle('details',access,{code})).courses[0].completed,6);
    await relay.handle('revoke-view',session.sessionToken,{code});
    await assert.rejects(relay.handle('details',access,{code}),error=>error.status===404);
  }finally{store.close();}
});
