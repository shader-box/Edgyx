import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,rm,readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {LicenseStore} from './license-store.mjs';
import {loadBackendCredentials} from './bootstrap.mjs';

test('database restart preserves user locks and credentials without storing full license keys',async()=>{
  const parent=path.resolve(fileURLToPath(new URL('data/',import.meta.url)));
  await mkdir(parent,{recursive:true});
  const directory=await mkdtemp(path.join(parent,'test-persistence-'));
  const file=path.join(directory,'backend.sqlite');
  let store;
  try {
    const first=await loadBackendCredentials(directory),second=await loadBackendCredentials(directory);
    assert.equal(first.adminKey,second.adminKey);
    store=new LicenseStore(file);
    const issued=store.createLicense({durationDays:0});
    const session=store.redeem({key:issued.key,userId:'fixture',platform:'edmentum'});
    const legacy=store.createLicense({durationDays:30}),legacySession=store.redeem({key:legacy.key,userId:'legacy-fixture',platform:'edgeex'});
    // Simulate the previous database version without changing its user lock or token.
    store.db.prepare("UPDATE licenses SET platform='edgeex' WHERE id=?").run(legacy.license.id);
    store.db.prepare("UPDATE sessions SET platform='edgeex' WHERE license_id=?").run(legacy.license.id);
    store.close();store=null;
    store=new LicenseStore(file);
    assert.equal(store.session(session.sessionToken).view.userId,'fixture');
    assert.equal(store.session(legacySession.sessionToken).view.platform,'edgenuity');
    assert.equal(store.getLicense(legacy.license.id).user_id,'legacy-fixture');
    assert.equal(store.licenseView(store.getLicense(legacy.license.id)).expiresAt,legacy.license.expiresAt);
    assert.throws(()=>store.redeem({key:issued.key,userId:'another',platform:'edmentum'}),error=>error.code==='license_bound');
    store.close();store=null;
    assert.equal((await readFile(file)).includes(Buffer.from(issued.key)),false);
  }finally{
    store?.close();
    const target=path.resolve(directory);
    if(!target.startsWith(parent+path.sep)||target===parent)throw Error('Unexpected persistence-test cleanup path');
    await rm(target,{recursive:true,force:true});
  }
});
