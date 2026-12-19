import pg from 'pg';
import {AsyncLocalStorage} from 'node:async_hooks';
import {createHash, randomBytes, randomUUID} from 'node:crypto';

import {BackendError} from './store-errors.mjs';
import {validateCourseProgress,mergeCourseProgress} from './course-progress.mjs';

export const hashToken = token => createHash('sha256').update(token).digest('hex');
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

export class PostgresLicenseStore {
  constructor(connectionString, {now=Date.now, sessionHours=24}={}) {
    this.now=now;
    this.sessionHours=sessionHours;
    this.pool=new pg.Pool({connectionString,max:10,connectionTimeoutMillis:10000});
    this.context=new AsyncLocalStorage();
    this.pool.on("error",error=>console.error("PostgreSQL pool error",error.code));
    this.db={prepare:sql=>{let i=0;sql=sql.replace(/\?/g,()=>"$"+(++i));const query=async args=>{const r=await (this.context.getStore()||this.pool).query(sql,args);for(const row of r.rows)for(const k of ["at","created_at","expires_at","bound_at","revoked_at"])if(row[k]!=null)row[k]=Number(row[k]);return r;};return {run:async(...a)=>query(a),get:async(...a)=>(await query(a)).rows[0],all:async(...a)=>(await query(a)).rows};}};
  }
  async initialize(){
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS course_progress (
        platform TEXT NOT NULL, user_id TEXT NOT NULL, enrollment_id TEXT NOT NULL,
        snapshot JSONB NOT NULL, updated_at BIGINT NOT NULL,
        PRIMARY KEY(platform,user_id,enrollment_id)
      );
      CREATE TABLE IF NOT EXISTS licenses (
        id TEXT PRIMARY KEY, key_hash TEXT UNIQUE NOT NULL, hint TEXT NOT NULL,
        kind TEXT NOT NULL CHECK(kind IN ('normal','service')), label TEXT NOT NULL,
        features TEXT NOT NULL, created_at BIGINT NOT NULL, expires_at BIGINT,
        user_id TEXT, platform TEXT, bound_at BIGINT, revoked_at BIGINT
      );
      CREATE TABLE IF NOT EXISTS license_bindings (
        license_id TEXT NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL, platform TEXT NOT NULL, bound_at BIGINT NOT NULL,
        PRIMARY KEY (license_id,user_id,platform)
      );
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY, token_hash TEXT UNIQUE NOT NULL,
        license_id TEXT NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
        user_id TEXT NOT NULL, platform TEXT NOT NULL,
        created_at BIGINT NOT NULL, expires_at BIGINT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS sessions_license ON sessions(license_id);
      CREATE TABLE IF NOT EXISTS session_links (
        license_id TEXT NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
        platform TEXT NOT NULL, user_id TEXT NOT NULL, binding_at BIGINT NOT NULL,
        generation TEXT NOT NULL, code_hash TEXT UNIQUE NOT NULL, owner_session TEXT NOT NULL,
        active INTEGER NOT NULL, started_at BIGINT NOT NULL, last_seen BIGINT NOT NULL,
        device TEXT NOT NULL, browser TEXT NOT NULL, version TEXT NOT NULL, heartbeats BIGINT NOT NULL,
        PRIMARY KEY(license_id,platform,user_id)
      );
      CREATE TABLE IF NOT EXISTS api_keys (
        id TEXT PRIMARY KEY, key_hash TEXT UNIQUE NOT NULL, hint TEXT NOT NULL,
        label TEXT NOT NULL, scopes TEXT NOT NULL, created_at BIGINT NOT NULL,
        expires_at BIGINT, revoked_at BIGINT
      );
      CREATE TABLE IF NOT EXISTS audit (
        id BIGSERIAL PRIMARY KEY, at BIGINT NOT NULL,
        event TEXT NOT NULL, subject_id TEXT NOT NULL
      );`);
    // EdgeEx and Nova are Edgenuity delivery modes, not separate license products.
    await this.transaction(async()=>{
      await this.db.prepare("UPDATE licenses SET platform='edgenuity' WHERE platform IN ('edgeex','nova')").run();
      await this.db.prepare("UPDATE sessions SET platform='edgenuity' WHERE platform IN ('edgeex','nova')").run();
      await this.db.prepare('INSERT INTO license_bindings SELECT id,user_id,platform,COALESCE(bound_at,created_at) FROM licenses WHERE user_id IS NOT NULL AND platform IS NOT NULL ON CONFLICT DO NOTHING').run();
    });
    return this;
  }
  async close(){await this.pool.end();}
  async listCourseProgress(owner){
    return (await this.db.prepare('SELECT snapshot FROM course_progress WHERE platform=? AND user_id=? ORDER BY updated_at DESC LIMIT 100').all(owner.platform,owner.user_id)).map(r=>r.snapshot);
  }
  async saveCourseProgress(owner,body){
    const now=this.now(),input=validateCourseProgress(body,now);
    return this.transaction(async()=>{
      const old=await this.db.prepare('SELECT snapshot FROM course_progress WHERE platform=? AND user_id=? AND enrollment_id=? FOR UPDATE').get(owner.platform,owner.user_id,input.enrollmentId);
      if(!old){const count=await this.db.prepare('SELECT COUNT(*) AS n FROM course_progress WHERE platform=? AND user_id=?').get(owner.platform,owner.user_id);if(Number(count.n)>=100)fail(400,'course_limit','Course tracking limit reached.');}
      const snapshot=mergeCourseProgress(old?.snapshot,input,now);
      await this.db.prepare('INSERT INTO course_progress(platform,user_id,enrollment_id,snapshot,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(platform,user_id,enrollment_id) DO UPDATE SET snapshot=EXCLUDED.snapshot,updated_at=EXCLUDED.updated_at').run(owner.platform,owner.user_id,input.enrollmentId,JSON.stringify(snapshot),now);
      return snapshot;
    });
  }
  async transaction(operation){
    if(this.context.getStore())return operation();
    const client=await this.pool.connect();
    try{
      await client.query('BEGIN');
      await client.query('SELECT pg_advisory_xact_lock(70419821)');
      const result=await this.context.run(client,operation);
      await client.query('COMMIT');return result;
    }catch(error){await client.query('ROLLBACK');throw error;}finally{client.release();}
  }
  async audit(event,id){(await this.db.prepare('INSERT INTO audit(at,event,subject_id) VALUES(?,?,?)').run(this.now(),event,id));}
  async bindings(id) {
    return (await this.db.prepare('SELECT user_id,platform,bound_at FROM license_bindings WHERE license_id=? ORDER BY bound_at').all(id)).map(b=>({userId:b.user_id,platform:b.platform,boundAt:iso(b.bound_at)}));
  }
  async detailedView(row) {
    return {...this.licenseView(row),accounts:await this.bindings(row.id),accountLimit:row.kind==='service'?5:1};
  }
  licenseView(row) {
    return {id:row.id,keyHint:row.hint,keyType:row.kind,isService:row.kind==='service',label:row.label,
      features:JSON.parse(row.features),createdAt:iso(row.created_at),expiresAt:iso(row.expires_at),
      userId:row.user_id,platform:row.platform,boundAt:iso(row.bound_at),revokedAt:iso(row.revoked_at),
      status:row.revoked_at!=null?'revoked':row.expires_at!=null&&row.expires_at<=this.now()?'expired':row.user_id?'active':'unbound'};
  }
  async getLicense(id) {
    const row=(await this.db.prepare('SELECT * FROM licenses WHERE id=?').get(id));
    if (!row) fail(404,'license_not_found','License not found.');
    return row;
  }
  async createLicense(input={}) {
    const kind=input.keyType??'normal';
    if (!['normal','service'].includes(kind)) fail(400,'invalid_key_type','License type must be normal or service.');
    const now=this.now(), id=randomUUID(), key='Edgyx-'+randomBytes(16).toString('base64url'), features=permissions(input.features);
    const label=text(input.label??kind+' license','label');
    const expires=expiry(input.durationDays===undefined?30:input.durationDays,now);
    const owner=input.userId==null?null:identity(input);
    await this.transaction(async()=>{
      (await this.db.prepare('INSERT INTO licenses(id,key_hash,hint,kind,label,features,created_at,expires_at,user_id,platform,bound_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)')
        .run(id,hashToken(key),key.slice(-4),kind,label,JSON.stringify(features),now,expires,owner?.userId??null,owner?.platform??null,owner?now:null));
      (await this.audit('license_created',id));
      if(owner)await this.db.prepare('INSERT INTO license_bindings VALUES(?,?,?,?)').run(id,owner.userId,owner.platform,now);
    });
    return {key,license:await this.detailedView(await this.getLicense(id))};
  }
  async listLicenses(){return Promise.all((await this.db.prepare('SELECT * FROM licenses ORDER BY created_at DESC,id').all()).map(row=>this.detailedView(row)));}
  checkLicense(row) {
    if (row.revoked_at!=null) fail(403,'license_revoked','This license has been revoked.');
    if (row.expires_at!=null && row.expires_at<=this.now()) fail(403,'license_expired','This license has expired.');
  }
  async redeem(input) {
    const {userId,platform}=identity(input);
    const key=text(input.key,'license key',256);
    return await this.transaction(async()=>{
      const row=(await this.db.prepare('SELECT * FROM licenses WHERE key_hash=?').get(hashToken(key)));
      if (!row) fail(401,'invalid_license','Invalid license key.');
      this.checkLicense(row);
      const bindings=await this.bindings(row.id);
      const alreadyBound=bindings.some(b=>b.userId===userId&&b.platform===platform);
      if(!alreadyBound&&bindings.length>=(row.kind==='service'?5:1))fail(403,'license_bound','This license has reached its account limit.');
      const now=this.now();
      if(!alreadyBound)await this.db.prepare('INSERT INTO license_bindings VALUES(?,?,?,?)').run(row.id,userId,platform,now);
      if (row.user_id==null) {
        (await this.db.prepare('UPDATE licenses SET user_id=?,platform=?,bound_at=? WHERE id=?').run(userId,platform,now,row.id));
        (await this.audit('license_bound',row.id));
      }
      (await this.db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(now));
      const sessionToken=token('ses'), expiresAt=Math.min(now+this.sessionHours*3600000,row.expires_at??Infinity);
      (await this.db.prepare('INSERT INTO sessions VALUES(?,?,?,?,?,?,?)').run(randomUUID(),hashToken(sessionToken),row.id,userId,platform,now,expiresAt));
      (await this.audit('license_redeemed',row.id));
      return {error:false,...this.sessionView((await this.getLicense(row.id)),expiresAt,{userId,platform}),sessionToken};
    });
  }
  sessionView(license,expiresAt,owner) {
    return {license:this.licenseView(license),sessionExpiresAt:iso(expiresAt),userId:owner.userId,
      platform:owner.platform,isService:license.kind==='service',expiresAt:iso(license.expires_at),features:JSON.parse(license.features)};
  }
  async session(tokenValue, claimedIdentity=null) {
    if (typeof tokenValue!=='string') fail(401,'session_required','A valid session token is required.');
    const row=(await this.db.prepare('SELECT * FROM sessions WHERE token_hash=?').get(hashToken(tokenValue)));
    if (!row || row.expires_at<=this.now()) fail(401,'invalid_session','Session expired or invalid. Activate your license again.');
    const license=(await this.getLicense(row.license_id));
    this.checkLicense(license);
    if (!(await this.bindings(license.id)).some(b=>b.userId===row.user_id&&b.platform===row.platform)) fail(401,'invalid_session','The license binding has changed.');
    if (claimedIdentity) {
      const claimed=identity(claimedIdentity);
      if (row.user_id!==claimed.userId || row.platform!==claimed.platform) fail(403,'user_mismatch','This session belongs to another user.');
    }
    return {row,license,view:this.sessionView(license,row.expires_at,{userId:row.user_id,platform:row.platform})};
  }
  async restore(owner) {
    const {userId,platform}=identity(owner);
    return this.transaction(async()=>{
      const licenses=await this.db.prepare('SELECT l.* FROM licenses l JOIN license_bindings b ON b.license_id=l.id WHERE b.user_id=? AND b.platform=? AND l.revoked_at IS NULL AND (l.expires_at IS NULL OR l.expires_at>?) ORDER BY l.expires_at DESC NULLS FIRST,l.created_at DESC').all(userId,platform,this.now());
      const license=licenses[0];
      if(!license)fail(401,'no_linked_license','No active license is linked to this account. Enter your key.');
      const sessionToken=token('ses'),now=this.now();
      const expiresAt=Math.min(now+this.sessionHours*3600000,license.expires_at??Infinity);
      await this.db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(now);
      await this.db.prepare('INSERT INTO sessions VALUES(?,?,?,?,?,?,?)').run(randomUUID(),hashToken(sessionToken),license.id,userId,platform,now,expiresAt);
      await this.audit('session_restored',license.id);
      return {error:false,...this.sessionView(license,expiresAt,{userId,platform}),sessionToken};
    });
  }
  async login(tokenValue,input){return {error:false,...(await this.session(tokenValue,input)).view};}
  async logout(tokenValue) {
    const {row}=(await this.session(tokenValue));
    (await this.db.prepare('DELETE FROM sessions WHERE id=?').run(row.id));
    return {error:false};
  }
  async removeService(tokenValue,input) {
    const {license,row}=(await this.session(tokenValue,input));
    if (license.kind!=='service') fail(403,'not_service_license','This action applies to service licenses only.');
    await this.transaction(async()=>{
      await this.db.prepare('DELETE FROM sessions WHERE license_id=? AND user_id=? AND platform=?').run(license.id,row.user_id,row.platform);
      (await this.audit('service_access_removed',license.id));
    });
    return {error:false,message:'Service access removed. The key remains locked to this user.'};
  }
  async revokeLicense(id) {
    (await this.getLicense(id));
    await this.transaction(async()=>{
      (await this.db.prepare('UPDATE licenses SET revoked_at=? WHERE id=?').run(this.now(),id));
      (await this.db.prepare('DELETE FROM sessions WHERE license_id=?').run(id));
      (await this.audit('license_revoked',id));
    });
    return this.detailedView(await this.getLicense(id));
  }
  async resetBinding(id) {
    this.checkLicense((await this.getLicense(id)));
    await this.transaction(async()=>{
      (await this.db.prepare('DELETE FROM sessions WHERE license_id=?').run(id));
      await this.db.prepare('DELETE FROM license_bindings WHERE license_id=?').run(id);
      (await this.db.prepare('UPDATE licenses SET user_id=NULL,platform=NULL,bound_at=NULL WHERE id=?').run(id));
      (await this.audit('license_binding_reset',id));
    });
    return this.detailedView(await this.getLicense(id));
  }
  async renewLicense(id,input) {
    const row=(await this.getLicense(id));
    if(row.revoked_at!=null)fail(403,'license_revoked','Revoked licenses cannot be renewed.');
    if(row.expires_at==null && input.durationDays!==0 && input.durationDays!==null)fail(400,'lifetime_license','A lifetime license does not need an extension.');
    const expires=expiry(input.durationDays,Math.max(this.now(),row.expires_at??this.now()));
    (await this.db.prepare('UPDATE licenses SET expires_at=? WHERE id=?').run(expires,id));
    (await this.audit('license_renewed',id));
    return this.detailedView(await this.getLicense(id));
  }
  apiKeyView(row) {
    return {id:row.id,keyHint:row.hint,label:row.label,scopes:JSON.parse(row.scopes),createdAt:iso(row.created_at),expiresAt:iso(row.expires_at),revokedAt:iso(row.revoked_at)};
  }
  async createApiKey(input={}) {
    const id=randomUUID(),key=token('api'),now=this.now();
    (await this.db.prepare('INSERT INTO api_keys(id,key_hash,hint,label,scopes,created_at,expires_at) VALUES(?,?,?,?,?,?,?)')
      .run(id,hashToken(key),key.slice(-8),text(input.label??'Service API key','label'),JSON.stringify(permissions(input.scopes)),now,expiry(input.durationDays===undefined?30:input.durationDays,now)));
    (await this.audit('api_key_created',id));
    return {key,apiKey:this.apiKeyView((await this.db.prepare('SELECT * FROM api_keys WHERE id=?').get(id)))};
  }
  async listApiKeys(){return (await this.db.prepare('SELECT * FROM api_keys ORDER BY created_at DESC,id').all()).map(row=>this.apiKeyView(row));}
  async revokeApiKey(id) {
    if(!(await this.db.prepare('SELECT id FROM api_keys WHERE id=?').get(id)))fail(404,'api_key_not_found','API key not found.');
    (await this.db.prepare('UPDATE api_keys SET revoked_at=? WHERE id=?').run(this.now(),id));
    (await this.audit('api_key_revoked',id));
    return {error:false};
  }
  async authorize(tokenValue,feature) {
    if (typeof tokenValue!=='string') fail(401,'authentication_required','A session token or service API key is required.');
    if(tokenValue.startsWith('ses_')) {
      const session=(await this.session(tokenValue));
      if(!JSON.parse(session.license.features).includes(feature))fail(403,'feature_denied','This license does not include the required feature.');
      return {kind:'session',id:session.row.id};
    }
    const row=(await this.db.prepare('SELECT * FROM api_keys WHERE key_hash=?').get(hashToken(tokenValue)));
    if(!row || row.revoked_at!=null || (row.expires_at!=null&&row.expires_at<=this.now()))fail(401,'invalid_api_key','Service API key expired or invalid.');
    if(!JSON.parse(row.scopes).includes(feature))fail(403,'scope_denied','This API key does not have the required permission.');
    return {kind:'api',id:row.id};
  }
}
