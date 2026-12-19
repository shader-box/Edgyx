import {DatabaseSync} from 'node:sqlite';
import {createHash, randomBytes, randomUUID} from 'node:crypto';

import {BackendError,hashToken} from './store-errors.mjs';
export {BackendError,hashToken} from './store-errors.mjs';
const token = prefix => prefix + '_' + randomBytes(32).toString('base64url');
const DAY = 86400000;
const PLATFORMS = new Set(['edgenuity','edmentum']);
const canonicalPlatform = value => value === 'edgeex' || value === 'nova' ? 'edgenuity' : value;
const fail = (status, code, message) => { throw new BackendError(status,code,message); };
const iso = value => value == null ? null : new Date(value).toISOString();

function text(value, name, max=128) {
  if (typeof value!=='string' || !value.trim() || value.length>max) fail(400,'invalid_input','Invalid '+name+'.');
  return value.trim();
}
function identity(input) {
  const userId=text(input?.userId,'user ID');
  if (['unknown','undefined','null'].includes(userId.toLowerCase())) fail(400,'invalid_user','A real user ID is required.');
  const platform=canonicalPlatform(text(input?.platform,'platform',32));
  if (!PLATFORMS.has(platform)) fail(400,'invalid_platform','Unsupported platform.');
  return {userId,platform};
}
function permissions(value, fallback=['answers:extract']) {
  const values=value??fallback;
  if (!Array.isArray(values) || values.length<1 || values.length>20 || values.some(item=>typeof item!=='string'||!/^[a-z][a-z0-9:_-]{1,63}$/.test(item))) {
    fail(400,'invalid_permissions','Permissions must be a nonempty list of feature names.');
  }
  return [...new Set(values)];
}
function expiry(days, now) {
  if (days===null || days===0) return null;
  if (!Number.isInteger(days)||days<1||days>36500) fail(400,'invalid_duration','Duration must be 1–36500 days, or 0 for lifetime.');
  return now+days*DAY;
}

export class LicenseStore {
  constructor(path=':memory:', {now=Date.now, sessionHours=24}={}) {
    this.now=now;
    this.sessionHours=sessionHours;
    this.db=new DatabaseSync(path);
    this.db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
      CREATE TABLE IF NOT EXISTS licenses (
        id TEXT PRIMARY KEY, key_hash TEXT UNIQUE NOT NULL, hint TEXT NOT NULL,
        kind TEXT NOT NULL CHECK(kind IN ('normal','service')), label TEXT NOT NULL,
        features TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER,
        user_id TEXT, platform TEXT, bound_at INTEGER, revoked_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY, token_hash TEXT UNIQUE NOT NULL,
        license_id TEXT NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL, platform TEXT NOT NULL,
        created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS sessions_license ON sessions(license_id);
      CREATE TABLE IF NOT EXISTS session_links (
        license_id TEXT NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
        platform TEXT NOT NULL, user_id TEXT NOT NULL, binding_at INTEGER NOT NULL,
        generation TEXT NOT NULL, code_hash TEXT UNIQUE NOT NULL, owner_session TEXT NOT NULL,
        active INTEGER NOT NULL, started_at INTEGER NOT NULL, last_seen INTEGER NOT NULL,
        device TEXT NOT NULL, browser TEXT NOT NULL, version TEXT NOT NULL, heartbeats INTEGER NOT NULL,
        PRIMARY KEY(license_id,platform,user_id)
      );
      CREATE TABLE IF NOT EXISTS api_keys (
        id TEXT PRIMARY KEY, key_hash TEXT UNIQUE NOT NULL, hint TEXT NOT NULL,
        label TEXT NOT NULL, scopes TEXT NOT NULL, created_at INTEGER NOT NULL,
        expires_at INTEGER, revoked_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS audit (
        id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL,
        event TEXT NOT NULL, subject_id TEXT NOT NULL
      );`);
    // EdgeEx and Nova are Edgenuity delivery modes, not separate license products.
    this.transaction(()=>{
      this.db.prepare("UPDATE licenses SET platform='edgenuity' WHERE platform IN ('edgeex','nova')").run();
      this.db.prepare("UPDATE sessions SET platform='edgenuity' WHERE platform IN ('edgeex','nova')").run();
    });
  }
  close(){this.db.close();}
  transaction(operation) {
    this.db.exec('BEGIN IMMEDIATE');
    try {const result=operation();this.db.exec('COMMIT');return result;}
    catch(error){this.db.exec('ROLLBACK');throw error;}
  }
  audit(event,id){this.db.prepare('INSERT INTO audit(at,event,subject_id) VALUES(?,?,?)').run(this.now(),event,id);}
  licenseView(row) {
    return {id:row.id,keyHint:row.hint,keyType:row.kind,isService:row.kind==='service',label:row.label,
      features:JSON.parse(row.features),createdAt:iso(row.created_at),expiresAt:iso(row.expires_at),
      userId:row.user_id,platform:row.platform,boundAt:iso(row.bound_at),revokedAt:iso(row.revoked_at),
      status:row.revoked_at!=null?'revoked':row.expires_at!=null&&row.expires_at<=this.now()?'expired':row.user_id?'active':'unbound'};
  }
  getLicense(id) {
    const row=this.db.prepare('SELECT * FROM licenses WHERE id=?').get(id);
    if (!row) fail(404,'license_not_found','License not found.');
    return row;
  }
  createLicense(input={}) {
    const kind=input.keyType??'normal';
    if (!['normal','service'].includes(kind)) fail(400,'invalid_key_type','License type must be normal or service.');
    const now=this.now(), id=randomUUID(), key='Edgyx-'+randomBytes(16).toString('base64url'), features=permissions(input.features);
    const label=text(input.label??kind+' license','label');
    const expires=expiry(input.durationDays===undefined?30:input.durationDays,now);
    const owner=input.userId==null?null:identity(input);
    this.transaction(()=>{
      this.db.prepare('INSERT INTO licenses(id,key_hash,hint,kind,label,features,created_at,expires_at,user_id,platform,bound_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)')
        .run(id,hashToken(key),key.slice(-4),kind,label,JSON.stringify(features),now,expires,owner?.userId??null,owner?.platform??null,owner?now:null);
      this.audit('license_created',id);
    });
    return {key,license:this.licenseView(this.getLicense(id))};
  }
  listLicenses(){return this.db.prepare('SELECT * FROM licenses ORDER BY created_at DESC,id').all().map(row=>this.licenseView(row));}
  checkLicense(row) {
    if (row.revoked_at!=null) fail(403,'license_revoked','This license has been revoked.');
    if (row.expires_at!=null && row.expires_at<=this.now()) fail(403,'license_expired','This license has expired.');
  }
  redeem(input) {
    const {userId,platform}=identity(input);
    const key=text(input.key,'license key',256);
    return this.transaction(()=>{
      const row=this.db.prepare('SELECT * FROM licenses WHERE key_hash=?').get(hashToken(key));
      if (!row) fail(401,'invalid_license','Invalid license key.');
      this.checkLicense(row);
      if (row.user_id!=null && (row.user_id!==userId || row.platform!==platform)) {
        fail(403,'license_bound','This license is locked to a different platform/user pair.');
      }
      const now=this.now();
      if (row.user_id==null) {
        this.db.prepare('UPDATE licenses SET user_id=?,platform=?,bound_at=? WHERE id=?').run(userId,platform,now,row.id);
        this.audit('license_bound',row.id);
      }
      this.db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(now);
      const sessionToken=token('ses'), expiresAt=Math.min(now+this.sessionHours*3600000,row.expires_at??Infinity);
      this.db.prepare('INSERT INTO sessions VALUES(?,?,?,?,?,?,?)').run(randomUUID(),hashToken(sessionToken),row.id,userId,platform,now,expiresAt);
      this.audit('license_redeemed',row.id);
      return {error:false,...this.sessionView(this.getLicense(row.id),expiresAt),sessionToken};
    });
  }
  sessionView(license,expiresAt) {
    return {license:this.licenseView(license),sessionExpiresAt:iso(expiresAt),userId:license.user_id,
      platform:license.platform,isService:license.kind==='service',expiresAt:iso(license.expires_at),features:JSON.parse(license.features)};
  }
  session(tokenValue, claimedIdentity=null) {
    if (typeof tokenValue!=='string') fail(401,'session_required','A valid session token is required.');
    const row=this.db.prepare('SELECT * FROM sessions WHERE token_hash=?').get(hashToken(tokenValue));
    if (!row || row.expires_at<=this.now()) fail(401,'invalid_session','Session expired or invalid. Activate your license again.');
    const license=this.getLicense(row.license_id);
    this.checkLicense(license);
    if (license.user_id!==row.user_id || license.platform!==row.platform) fail(401,'invalid_session','The license binding has changed.');
    if (claimedIdentity) {
      const claimed=identity(claimedIdentity);
      if (row.user_id!==claimed.userId || row.platform!==claimed.platform) fail(403,'user_mismatch','This session belongs to another user.');
    }
    return {row,license,view:this.sessionView(license,row.expires_at)};
  }
  login(tokenValue,input){return {error:false,...this.session(tokenValue,input).view};}
  logout(tokenValue) {
    const {row}=this.session(tokenValue);
    this.db.prepare('DELETE FROM sessions WHERE id=?').run(row.id);
    return {error:false};
  }
  removeService(tokenValue,input) {
    const {license}=this.session(tokenValue,input);
    if (license.kind!=='service') fail(403,'not_service_license','This action applies to service licenses only.');
    this.transaction(()=>{
      this.db.prepare('DELETE FROM sessions WHERE license_id=?').run(license.id);
      this.audit('service_access_removed',license.id);
    });
    return {error:false,message:'Service access removed. The key remains locked to this user.'};
  }
  revokeLicense(id) {
    this.getLicense(id);
    this.transaction(()=>{
      this.db.prepare('UPDATE licenses SET revoked_at=? WHERE id=?').run(this.now(),id);
      this.db.prepare('DELETE FROM sessions WHERE license_id=?').run(id);
      this.audit('license_revoked',id);
    });
    return this.licenseView(this.getLicense(id));
  }
  resetBinding(id) {
    this.checkLicense(this.getLicense(id));
    this.transaction(()=>{
      this.db.prepare('DELETE FROM sessions WHERE license_id=?').run(id);
      this.db.prepare('UPDATE licenses SET user_id=NULL,platform=NULL,bound_at=NULL WHERE id=?').run(id);
      this.audit('license_binding_reset',id);
    });
    return this.licenseView(this.getLicense(id));
  }
  renewLicense(id,input) {
    const row=this.getLicense(id);
    if(row.revoked_at!=null)fail(403,'license_revoked','Revoked licenses cannot be renewed.');
    if(row.expires_at==null && input.durationDays!==0 && input.durationDays!==null)fail(400,'lifetime_license','A lifetime license does not need an extension.');
    const expires=expiry(input.durationDays,Math.max(this.now(),row.expires_at??this.now()));
    this.db.prepare('UPDATE licenses SET expires_at=? WHERE id=?').run(expires,id);
    this.audit('license_renewed',id);
    return this.licenseView(this.getLicense(id));
  }
  apiKeyView(row) {
    return {id:row.id,keyHint:row.hint,label:row.label,scopes:JSON.parse(row.scopes),createdAt:iso(row.created_at),expiresAt:iso(row.expires_at),revokedAt:iso(row.revoked_at)};
  }
  createApiKey(input={}) {
    const id=randomUUID(),key=token('api'),now=this.now();
    this.db.prepare('INSERT INTO api_keys(id,key_hash,hint,label,scopes,created_at,expires_at) VALUES(?,?,?,?,?,?,?)')
      .run(id,hashToken(key),key.slice(-8),text(input.label??'Service API key','label'),JSON.stringify(permissions(input.scopes)),now,expiry(input.durationDays===undefined?30:input.durationDays,now));
    this.audit('api_key_created',id);
    return {key,apiKey:this.apiKeyView(this.db.prepare('SELECT * FROM api_keys WHERE id=?').get(id))};
  }
  listApiKeys(){return this.db.prepare('SELECT * FROM api_keys ORDER BY created_at DESC,id').all().map(row=>this.apiKeyView(row));}
  revokeApiKey(id) {
    if(!this.db.prepare('SELECT id FROM api_keys WHERE id=?').get(id))fail(404,'api_key_not_found','API key not found.');
    this.db.prepare('UPDATE api_keys SET revoked_at=? WHERE id=?').run(this.now(),id);
    this.audit('api_key_revoked',id);
    return {error:false};
  }
  authorize(tokenValue,feature) {
    if (typeof tokenValue!=='string') fail(401,'authentication_required','A session token or service API key is required.');
    if(tokenValue.startsWith('ses_')) {
      const session=this.session(tokenValue);
      if(!JSON.parse(session.license.features).includes(feature))fail(403,'feature_denied','This license does not include the required feature.');
      return {kind:'session',id:session.row.id};
    }
    const row=this.db.prepare('SELECT * FROM api_keys WHERE key_hash=?').get(hashToken(tokenValue));
    if(!row || row.revoked_at!=null || (row.expires_at!=null&&row.expires_at<=this.now()))fail(401,'invalid_api_key','Service API key expired or invalid.');
    if(!JSON.parse(row.scopes).includes(feature))fail(403,'scope_denied','This API key does not have the required permission.');
    return {kind:'api',id:row.id};
  }
}
