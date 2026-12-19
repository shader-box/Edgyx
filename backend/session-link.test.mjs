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
    assert.equal(code.split(' ').length,6);
    assert.match(code,/^[a-z]+(?: [a-z]+){5}$/);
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

test('Dashboard approval uses a private request token and a matching panel prompt',async()=>{
  let now=1000;
  const store=new LicenseStore(':memory:',{now:()=>now});
  try{
    const owner=store.redeem({key:store.createLicense({keyType:'normal'}).key,platform:'edgenuity',userId:'owner'});
    const other=store.redeem({key:store.createLicense({keyType:'normal'}).key,platform:'edgenuity',userId:'other'});
    const relay=createSessionLinks(store,()=>now,'test-secret');
    const {code}=await relay.handle('create',owner.sessionToken,{});
    const request=await relay.handle('request',code);
    assert.match(request.match,/^\d{4}$/);
    const waiting=await relay.handle('pulse',owner.sessionToken,{code});
    assert.equal(waiting.pending.match,request.match);
    assert.equal((await relay.handle('poll',request.requestToken)).state,'pending');
    await assert.rejects(relay.handle('approve',other.sessionToken,{code,requestId:waiting.pending.id}),error=>error.status===404);
    await assert.rejects(relay.handle('approve',owner.sessionToken,{code,requestId:'wrong'}),error=>error.status===404);
    await relay.handle('approve',owner.sessionToken,{code,requestId:waiting.pending.id,current:{course:'Fixture class'}});
    const approved=await relay.handle('poll',request.requestToken);
    assert.equal(approved.state,'approved');
    assert.equal((await relay.handle('details',approved.access,{code})).current.course,'Fixture class');
    await relay.handle('release',approved.access,{code});
    await assert.rejects(relay.handle('details',approved.access,{code}),error=>error.status===404);
    const another=await relay.handle('request',code);
    const prompt=await relay.handle('pulse',owner.sessionToken,{code});
    await relay.handle('deny',owner.sessionToken,{code,requestId:prompt.pending.id});
    assert.equal((await relay.handle('poll',another.requestToken)).state,'denied');
    const expires=await relay.handle('request',code);
    now+=121000;
    await assert.rejects(relay.handle('poll',expires.requestToken),error=>error.status===404);
  }finally{store.close();}
});
