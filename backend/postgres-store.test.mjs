import test from 'node:test';
import assert from 'node:assert/strict';
import {PostgresLicenseStore} from './postgres-store.mjs';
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
