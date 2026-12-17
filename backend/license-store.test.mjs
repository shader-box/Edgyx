import test from 'node:test';
import assert from 'node:assert/strict';
import {LicenseStore,hashToken} from './license-store.mjs';

const DAY=86400000;
function fixture(t) {
  let now=Date.parse('2026-12-15T00:00:00Z');
  const store=new LicenseStore(':memory:',{now:()=>now});
  t.after(()=>store.close());
  return {store,advance:milliseconds=>{now+=milliseconds;}};
}
const owner={userId:'fixture-user',platform:'edgenuity'};
const hasCode=code=>error=>error.code===code;

test('normal and service licenses are separate key types and are only returned in full on issuance',t=>{
  const {store}=fixture(t),normal=store.createLicense(),service=store.createLicense({keyType:'service'});
  for(const issued of [normal,service])assert.match(issued.key,/^Edgyx-[A-Za-z0-9_-]{22}$/);
  assert.equal(normal.license.isService,false);assert.equal(service.license.isService,true);
  const rows=store.db.prepare('SELECT key_hash FROM licenses').all();
  assert.ok(rows.some(row=>row.key_hash===hashToken(normal.key)));
  assert.ok(!JSON.stringify(store.listLicenses()).includes(normal.key));
});
test('pre-existing service keys still redeem with their stored permissions',t=>{
  const {store}=fixture(t),issued=store.createLicense({keyType:'service'});
  const key='lic_service_'+'x'.repeat(43);
  store.db.prepare('UPDATE licenses SET key_hash=? WHERE id=?').run(hashToken(key),issued.license.id);
  assert.equal(store.redeem({...owner,key}).isService,true);
});
test('first redemption binds a license to one user and platform; repeat redemption stays bound',t=>{
  const {store}=fixture(t),issued=store.createLicense();
  const first=store.redeem({key:issued.key,...owner});
  assert.equal(first.license.userId,owner.userId);
  assert.match(first.sessionToken,/^ses_/);
  store.redeem({key:issued.key,...owner});
  assert.throws(()=>store.redeem({key:issued.key,...owner,userId:'another-user'}),hasCode('license_bound'));
  assert.throws(()=>store.redeem({key:issued.key,...owner,platform:'edmentum'}),hasCode('license_bound'));
});
test('prebound licenses reject another user before the first activation',t=>{
  const {store}=fixture(t),issued=store.createLicense(owner);
  assert.throws(()=>store.redeem({key:issued.key,...owner,userId:'other'}),hasCode('license_bound'));
  assert.equal(store.redeem({key:issued.key,...owner}).license.status,'active');
});
test('EdgeEx and Nova are the same Edgenuity platform while Edmentum and other users remain separate',t=>{
  const {store}=fixture(t),issued=store.createLicense({...owner,platform:'edgeex',keyType:'service'});
  assert.equal(issued.license.platform,'edgenuity');
  for(const platform of ['edgeex','nova','edgenuity']){
    const active=store.redeem({key:issued.key,...owner,platform});
    assert.equal(active.platform,'edgenuity');assert.equal(store.login(active.sessionToken,{...owner,platform:'edgeex'}).userId,owner.userId);
  }
  assert.throws(()=>store.redeem({key:issued.key,...owner,platform:'edmentum'}),hasCode('license_bound'));
  assert.throws(()=>store.redeem({key:issued.key,...owner,userId:'other'}),hasCode('license_bound'));
  assert.throws(()=>store.redeem({key:issued.key,...owner,platform:'custom'}),hasCode('invalid_platform'));
});
test('login requires a secret session token and cannot authenticate by user ID alone',t=>{
  const {store}=fixture(t),issued=store.createLicense(),session=store.redeem({key:issued.key,...owner});
  assert.throws(()=>store.login(undefined,owner),hasCode('session_required'));
  assert.throws(()=>store.login(issued.key,owner),hasCode('invalid_session'));
  assert.throws(()=>store.login(session.sessionToken,{...owner,userId:'other'}),hasCode('user_mismatch'));
  assert.equal(store.login(session.sessionToken,owner).userId,owner.userId);
});
test('expired licenses are denied and sessions expire independently of long licenses',t=>{
  const {store,advance}=fixture(t),issued=store.createLicense({durationDays:1});
  const session=store.redeem({key:issued.key,...owner});advance(2*DAY);
  assert.throws(()=>store.session(session.sessionToken),hasCode('invalid_session'));
  assert.throws(()=>store.redeem({key:issued.key,...owner}),hasCode('license_expired'));
  const longer=store.createLicense({durationDays:30}),active=store.redeem({key:longer.key,...owner});advance(DAY+1);
  assert.throws(()=>store.session(active.sessionToken),hasCode('invalid_session'));
  assert.ok(store.redeem({key:longer.key,...owner}).sessionToken);
});
test('revocation immediately invalidates sessions and prevents fresh activation',t=>{
  const {store}=fixture(t),issued=store.createLicense(),session=store.redeem({key:issued.key,...owner});
  store.revokeLicense(issued.license.id);
  assert.throws(()=>store.session(session.sessionToken),hasCode('invalid_session'));
  assert.throws(()=>store.redeem({key:issued.key,...owner}),hasCode('license_revoked'));
});
test('resetting a binding clears all previous sessions before allowing another owner',t=>{
  const {store}=fixture(t),issued=store.createLicense(),session=store.redeem({key:issued.key,...owner});
  store.resetBinding(issued.license.id);
  assert.throws(()=>store.session(session.sessionToken),hasCode('invalid_session'));
  assert.equal(store.redeem({key:issued.key,...owner,userId:'new-owner'}).userId,'new-owner');
});
test('service removal invalidates sessions while preserving the user lock',t=>{
  const {store}=fixture(t),issued=store.createLicense({keyType:'service'}),session=store.redeem({key:issued.key,...owner});
  store.removeService(session.sessionToken,owner);
  assert.throws(()=>store.session(session.sessionToken),hasCode('invalid_session'));
  assert.throws(()=>store.redeem({key:issued.key,...owner,userId:'other'}),hasCode('license_bound'));
  assert.equal(store.redeem({key:issued.key,...owner}).isService,true);
});
test('normal licenses cannot call the remove-service action',t=>{
  const {store}=fixture(t),issued=store.createLicense(),session=store.redeem({key:issued.key,...owner});
  assert.throws(()=>store.removeService(session.sessionToken,owner),hasCode('not_service_license'));
});
test('feature and API-key scopes are enforced separately from license-key possession',t=>{
  const {store}=fixture(t),issued=store.createLicense({features:['profile:read']}),session=store.redeem({key:issued.key,...owner});
  assert.throws(()=>store.authorize(session.sessionToken,'answers:extract'),hasCode('feature_denied'));
  assert.throws(()=>store.authorize(issued.key,'answers:extract'),hasCode('invalid_api_key'));
  const restricted=store.createApiKey({scopes:['profile:read']});
  assert.throws(()=>store.authorize(restricted.key,'answers:extract'),hasCode('scope_denied'));
  const allowed=store.createApiKey();assert.equal(store.authorize(allowed.key,'answers:extract').kind,'api');
  assert.ok(!JSON.stringify(store.listApiKeys()).includes(allowed.key));
  store.revokeApiKey(allowed.apiKey.id);assert.throws(()=>store.authorize(allowed.key,'answers:extract'),hasCode('invalid_api_key'));
});
test('lifetime licenses stay lifetime and expired timed licenses can be renewed',t=>{
  const {store,advance}=fixture(t),lifetime=store.createLicense({durationDays:0});
  assert.equal(lifetime.license.expiresAt,null);
  assert.throws(()=>store.renewLicense(lifetime.license.id,{durationDays:30}),hasCode('lifetime_license'));
  const timed=store.createLicense({durationDays:1});advance(2*DAY);
  const renewed=store.renewLicense(timed.license.id,{durationDays:30});
  assert.equal(renewed.status,'unbound');assert.ok(store.redeem({key:timed.key,...owner}));
});
test('unknown identities and invalid durations are rejected',t=>{
  const {store}=fixture(t),issued=store.createLicense();
  assert.throws(()=>store.redeem({key:issued.key,...owner,userId:'unknown'}),hasCode('invalid_user'));
  assert.throws(()=>store.createLicense({durationDays:-1}),hasCode('invalid_duration'));
  assert.throws(()=>store.createLicense({keyType:'admin'}),hasCode('invalid_key_type'));
});
test('expired service API keys are rejected',t=>{
  const {store,advance}=fixture(t),issued=store.createApiKey({durationDays:1});
  assert.equal(store.authorize(issued.key,'answers:extract').kind,'api');
  advance(2*DAY);
  assert.throws(()=>store.authorize(issued.key,'answers:extract'),hasCode('invalid_api_key'));
});
