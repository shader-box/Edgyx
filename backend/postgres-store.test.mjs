import test from 'node:test';
import assert from 'node:assert/strict';
import {PostgresLicenseStore} from './postgres-store.mjs';
import {createBackendServer} from './server.mjs';
import {randomBytes} from 'node:crypto';
import {once} from 'node:events';
test('progress persists across sessions and isolates accounts on a shared service key',{skip:!process.env.TEST_DATABASE_URL},async()=>{
 const store=await new PostgresLicenseStore(process.env.TEST_DATABASE_URL).initialize();
 const server=createBackendServer({store,adminKey:randomBytes(32).toString('hex')});
 let identity,other;
 try{
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const root='http://127.0.0.1:'+server.address().port;
  const {key,license}=await store.createLicense({keyType:'service'});
  identity={platform:'edgenuity',userId:'progress-test-'+license.id};other={...identity,userId:identity.userId+'-other'};
  const a=await store.redeem({key,...identity}),b=await store.redeem({key,...other});
  const request=(token,body)=>fetch(root+'/api/progress',{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
  assert.equal((await request('invalid')).status,401);
  const body={enrollmentId:'progress-course-test',source:'edgeex',observedAt:Date.now(),title:'Test course',percent:60,completed:6,remaining:4,total:10,activities:[{id:'a',title:'Instruction',status:'bypassed'}],userId:other.userId};
  assert.equal((await request(a.sessionToken,body)).status,200);
  assert.deepEqual((await (await request(b.sessionToken)).json()).courses,[]);
  const restored=await store.restore(identity);
  const saved=(await (await request(restored.sessionToken)).json()).courses[0];
  assert.equal(saved.percent,60);assert.equal(saved.activities.a.status,'bypassed');
  assert.equal((await request(a.sessionToken,{...body,observedAt:Date.now(),percent:undefined,completed:undefined,remaining:undefined,total:undefined,activities:[{id:'b',title:'Quiz',status:'pending'}]})).status,200);
  const merged=(await (await request(restored.sessionToken)).json()).courses[0];
  assert.equal(merged.total,10);assert.equal(Object.keys(merged.activities).length,2);
  await store.revokeLicense(license.id);
  assert.equal((await request(a.sessionToken)).status,401);
 }finally{
  if(identity)await store.pool.query('DELETE FROM course_progress WHERE user_id=$1 OR user_id=$2',[identity.userId,other.userId]);
  await new Promise(resolve=>server.close(resolve));await store.close();
 }
});
test('PostgreSQL binding, login, lookup, revocation and rollback',{skip:!process.env.TEST_DATABASE_URL},async()=>{
 const store=await new PostgresLicenseStore(process.env.TEST_DATABASE_URL).initialize();
 try{
  const {key,license}=await store.createLicense({keyType:'service',durationDays:1});
  const identity={userId:'postgres-test-'+license.id,platform:'edgenuity'};
  const result=await store.redeem({key,...identity});
  assert.equal((await store.login(result.sessionToken,identity)).userId,identity.userId);
  const others=await Promise.all([1,2,3,4].map(i=>store.redeem({key,...identity,userId:identity.userId+'-'+i})));
  assert.equal((await store.login(others[0].sessionToken,{...identity,userId:identity.userId+'-1'})).userId,identity.userId+'-1');
  await assert.rejects(store.redeem({key,...identity,userId:'other'}),e=>e.code==='license_bound');
  const normal=await store.createLicense({keyType:'normal',durationDays:0});
  assert.equal(normal.license.expiresAt,null);
  await store.redeem({key:normal.key,...identity});
  await assert.rejects(store.redeem({key:normal.key,...identity,userId:'other'}),e=>e.code==='license_bound');
  assert.ok((await store.listLicenses()).some(l=>l.id===license.id&&l.userId===identity.userId));
  await assert.rejects(store.transaction(async()=>{
   await store.db.prepare('UPDATE licenses SET label=? WHERE id=?').run('rollback-test',license.id);
   throw Error('rollback');
  }));
  assert.notEqual((await store.getLicense(license.id)).label,'rollback-test');
  assert.equal((await store.listLicenses()).find(l=>l.id===license.id).accounts.length,5);
  const restored=await store.restore({...identity,userId:identity.userId+'-1'});
  assert.equal((await store.login(restored.sessionToken,{...identity,userId:identity.userId+'-1'})).userId,identity.userId+'-1');
  await assert.rejects(store.restore({...identity,userId:'unlinked-account'}),e=>e.code==='no_linked_license');
  await store.revokeLicense(license.id);
  await assert.rejects(store.restore({...identity,userId:identity.userId+'-1'}),e=>e.code==='no_linked_license');
  await assert.rejects(store.session(others[0].sessionToken),e=>e.code==='invalid_session');
  await assert.rejects(store.session(result.sessionToken),e=>e.code==='invalid_session');
 }finally{await store.close();}
});
