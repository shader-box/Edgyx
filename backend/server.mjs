import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {timingSafeEqual} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
import {BackendError,hashToken} from './store-errors.mjs';
import {createSessionLinks} from './session-link.mjs';
import {PostgresLicenseStore} from './postgres-store.mjs';
import {verifyEdgenuityLogin} from './platform-identity.mjs';
import {loadBackendCredentials} from './bootstrap.mjs';
import {ActivityInputError} from '../answer-service/activity-answers.mjs';
import {loadAiProvider} from './ai-provider.mjs';
import {createAnswerGenerator} from './ai-answers.mjs';
import {createWritingGenerator} from './ai-writing.mjs';

const bearer=request=>/^Bearer ([^\s]{1,256})$/.exec(request.headers.authorization??'')?.[1];
const staticFiles=new Map([
  ['/', ['index.html','text/html']],['/admin',['admin.html','text/html']],
  ['/app.js',['app.js','application/javascript']],['/admin.js',['admin.js','application/javascript']],['/style.css',['style.css','text/css']],
]);
async function jsonBody(request,limit=16384) {
  if(request.headers['content-type']?.split(';')[0].trim().toLowerCase()!=='application/json')throw new BackendError(415,'content_type','Send application/json.');
  if(Number(request.headers['content-length'])>limit)throw new BackendError(413,'body_too_large','Request body is too large.');
  const chunks=[];let size=0;
  for await(const chunk of request){size+=chunk.length;if(size>limit)throw new BackendError(413,'body_too_large','Request body is too large.');chunks.push(chunk);}
  let value;
  try{value=JSON.parse(Buffer.concat(chunks).toString('utf8').replace(/^\uFEFF/,''));}
  catch{throw new BackendError(400,'invalid_json','Invalid JSON body.');}
  if(!value||typeof value!=='object'||Array.isArray(value))throw new BackendError(400,'invalid_input','Send a JSON object.');
  return value;
}

export function createBackendServer({store,adminKey,rateLimit=240,clock=Date.now,aiProvider=null}) {
  if(!store||typeof adminKey!=='string'||adminKey.length<32)throw Error('Store and a strong administrator key are required.');
  const adminDigest=Buffer.from(hashToken(adminKey),'hex'),buckets=new Map();
  const isAdmin=token=>typeof token==='string'&&timingSafeEqual(Buffer.from(hashToken(token),'hex'),adminDigest);
  const generator=createAnswerGenerator(aiProvider,{clock});
  const writing=createWritingGenerator(aiProvider,{clock});
  const sessionLinks=createSessionLinks(store,clock,adminKey);
  const server=http.createServer(async(request,response)=>{
    const send=(status,body,type='application/json')=>{
      response.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY',
        'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});
      response.end(type==='application/json'?JSON.stringify(body):body);
    };
    try{
      const allowedHosts=new Set(['127.0.0.1:'+server.address().port,'localhost:'+server.address().port]);
      const origin=request.headers.origin;
      const platformOrigin=typeof origin==='string'&&/^https:\/\/(?:student\.edgenuity\.com|nova-player\.edgenuity\.com|(?:[a-z0-9-]+\.)*(?:core\.learn\.edgenuity\.com|ex\.edgenuity\.com|edmentum\.com)|items\.learnosity\.com|(?:api\.)?edgyx\.net)$/.test(origin);
      if(!allowedHosts.has(request.headers.host)||(origin&&origin!=='http://'+request.headers.host&&!platformOrigin)||(request.headers['sec-fetch-site']==='cross-site'&&!platformOrigin)){
        throw new BackendError(403,'local_only','Local requests only.');
      }
      const url=new URL(request.url,'http://'+request.headers.host),route=url.pathname,token=bearer(request);
      if(['/api/session-link/status','/api/session-link/details','/api/session-link/request','/api/session-link/poll','/api/session-link/cancel','/api/session-link/release'].includes(route)&&origin==='https://edgyx.net'){
        response.setHeader('Access-Control-Allow-Origin',origin);
        response.setHeader('Vary','Origin');
        if(request.method==='OPTIONS'){
          response.writeHead(204,{'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, X-Session-Link, Content-Type'});
          return response.end();
        }
      }
      const release=/^\/static\/releases\/(readable-[a-zA-Z0-9-]+)\/(module\.js|module-edmentum\.js|novamodule\.js|assets\.json)$/.exec(route);
      if(request.method==='GET'&&release){
        const source=await readFile(new URL('../dist/releases/'+release[1]+'/'+release[2],import.meta.url),'utf8');
        if(release[2].endsWith('.json'))return send(200,JSON.parse(source));
        return send(200,source,'application/javascript');
      }
      if(request.method==='GET'&&['/edgyx.user.js','/nexus.user.js','/nexus-readable.user.js'].includes(route))return send(200,await readFile(new URL('../dist/nexus-readable.user.js',import.meta.url),'utf8'),'application/javascript');
      if(request.method==='GET'&&staticFiles.has(route)) {
        const [file,type]=staticFiles.get(route);
        return send(200,await readFile(new URL('public/'+file,import.meta.url),'utf8'),type);
      }
      if(request.method==='GET'&&route==='/health')return send(200,{status:'ok',product:'custom-backend',version:'0.1.0'});
      if(request.method==='GET'&&route==='/api/version')return send(200,{version:'1.5.28',apiVersion:'0.2.0',product:'custom-backend'});
      const now=clock(),group=route.startsWith('/api/auth/')?'auth':'api',bucketKey=request.socket.remoteAddress+':'+group;
      for(const [key,bucket]of buckets)if(bucket.until<=now)buckets.delete(key);
      const bucket=buckets.get(bucketKey)??{count:0,until:now+60000};
      bucket.count++;buckets.set(bucketKey,bucket);
      if(bucket.count>(group==='auth'?Math.min(30,rateLimit):rateLimit)){
        response.setHeader('Retry-After',String(Math.max(1,Math.ceil((bucket.until-now)/1000))));
        throw new BackendError(429,'rate_limited','Too many requests. Try again shortly.');
      }
      if(route.startsWith('/api/admin/')) {
        if(!isAdmin(token))throw new BackendError(401,'admin_required','Valid administrator credentials are required.');
        if(request.method==='POST'&&route==='/api/admin/audit'){const body=await jsonBody(request);await store.audit('discord',JSON.stringify(body));return send(201,{ok:true});}
        if(request.method==='GET'&&route==='/api/admin/licenses')return send(200,{licenses:await store.listLicenses()});
        if(request.method==='GET'&&route==='/api/admin/api-keys')return send(200,{apiKeys:await store.listApiKeys()});
        if(request.method==='POST'&&route==='/api/admin/licenses')return send(201,await store.createLicense(await jsonBody(request)));
        if(request.method==='POST'&&route==='/api/admin/api-keys')return send(201,await store.createApiKey(await jsonBody(request)));
        const action=/^\/api\/admin\/licenses\/([a-f0-9-]+)\/(revoke|reset-binding|renew)$/.exec(route);
        if(request.method==='POST'&&action) {
          const body=await jsonBody(request);
          const license=action[2]==='revoke'?await store.revokeLicense(action[1]):action[2]==='reset-binding'?await store.resetBinding(action[1]):await store.renewLicense(action[1],body);
          return send(200,{license});
        }
        const apiRevoke=/^\/api\/admin\/api-keys\/([a-f0-9-]+)\/revoke$/.exec(route);
        if(request.method==='POST'&&apiRevoke){await jsonBody(request);return send(200,await store.revokeApiKey(apiRevoke[1]));}
        throw new BackendError(404,'not_found','Unknown administrator route.');
      }
      if(request.method==='POST'&&route==='/api/auth/restore'){
        const owner=await verifyEdgenuityLogin(await jsonBody(request));
        return send(200,await store.restore(owner));
      }
      if(request.method==='POST'&&route==='/api/auth/redeem')return send(200,await store.redeem(await jsonBody(request)));
      if(request.method==='POST'&&route==='/api/auth/login')return send(200,await store.login(token,await jsonBody(request)));
      if(request.method==='GET'&&route==='/api/auth/session')return send(200,{error:false,...(await store.session(token)).view});
      if(request.method==='GET'&&route==='/api/session-link/status')return send(200,await sessionLinks.handle('status',token));
      if(request.method==='GET'&&route==='/api/session-link/details')return send(200,await sessionLinks.handle('details',token,{code:request.headers['x-session-link']}));
      if(request.method==='GET'&&route==='/api/session-link/poll')return send(200,await sessionLinks.handle('poll',token));
      if(request.method==='POST'&&route==='/api/session-link/release'){await jsonBody(request);return send(200,await sessionLinks.handle('release',token,{code:request.headers['x-session-link']}));}
      if(request.method==='POST'&&['/api/session-link/request','/api/session-link/cancel'].includes(route))return send(200,await sessionLinks.handle(route.split('/').at(-1),token,await jsonBody(request)));
      const linkAction=/^\/api\/session-link\/(create|pulse|close|rotate|grant|revoke-view|approve|deny)$/.exec(route);
      if(request.method==='POST'&&linkAction)return send(200,await sessionLinks.handle(linkAction[1],token,await jsonBody(request)));
      if(route==='/api/progress'&&['GET','POST'].includes(request.method)){
        const {row}=await store.session(token);
        if(row.platform!=='edgenuity')throw new BackendError(400,'unsupported_platform','Course tracking currently supports EdgeEX.');
        if(request.method==='GET')return send(200,{courses:await store.listCourseProgress(row)});
        return send(200,{course:await store.saveCourseProgress(row,await jsonBody(request,512*1024))});
      }
      if(request.method==='POST'&&route==='/api/auth/logout'){await jsonBody(request);return send(200,await store.logout(token));}
      if(request.method==='POST'&&route==='/api/auth/remove-service')return send(200,await store.removeService(token,await jsonBody(request)));
      if(request.method==='POST'&&route==='/api/answers/learnosity') {
        await store.authorize(token,'answers:extract');
        const body=await jsonBody(request,8*1024*1024);
        const controller=new AbortController();
        const abort=()=>{if(!response.writableEnded)controller.abort();};response.once('close',abort);
        try{return send(200,await generator.learnosity(body,hashToken(token),{signal:controller.signal}));}
        finally{response.off('close',abort);}
      }
      if(request.method==='POST'&&route==='/api/answers/quick'){
        await store.authorize(token,'answers:extract');
        const body=await jsonBody(request,256*1024);
        const controller=new AbortController();
        const abort=()=>{if(!response.writableEnded)controller.abort();};response.once('close',abort);
        try{return send(200,await generator.classic(body,hashToken(token),{signal:controller.signal}));}
        finally{response.off('close',abort);}
      }
      if(request.method==='POST'&&(route==='/api/write'||route==='/api/write/notes')){
        await store.authorize(token,'answers:extract');
        const body=await jsonBody(request,256*1024);
        const controller=new AbortController();
        const abort=()=>{if(!response.writableEnded)controller.abort();};response.once('close',abort);
        try{return send(200,await writing.write(body,hashToken(token),{notes:route==='/api/write/notes',signal:controller.signal}));}
        finally{response.off('close',abort);}
      }
      if(request.method==='POST'&&(route==='/api/answers'||route.startsWith('/api/answers/')||route.startsWith('/api/write/'))) {
        await store.authorize(token,'answers:extract');
        throw new BackendError(501,'feature_unavailable','This lookup service is unavailable. AI generation accepts question content through /api/answers/learnosity, /api/answers/quick and /api/write.');
      }
      throw new BackendError(404,'not_found','Unknown route.');
    }catch(error){
      if(error instanceof BackendError)return send(error.status,{error:true,code:error.code,message:error.message});
      if(error instanceof ActivityInputError)return send(400,{error:true,code:'invalid_activity',message:error.message});
      console.error('Custom backend request failed:',error.name);
      return send(500,{error:true,code:'internal_error',message:'Could not process the request.'});
    }
  });
  server.requestTimeout=15000;server.headersTimeout=10000;
  return server;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url) {
  const port=Number(process.env.CUSTOM_BACKEND_PORT||4181);
  if(!Number.isInteger(port)||port<1||port>65535)throw Error('CUSTOM_BACKEND_PORT must be 1–65535.');
  const directory=path.resolve(process.env.CUSTOM_BACKEND_DATA_DIR||fileURLToPath(new URL('data/',import.meta.url)));
  const credentials=await loadBackendCredentials(directory);
  if(!process.env.DATABASE_URL)throw Error('DATABASE_URL is required. Configure PostgreSQL before starting Edgyx.');
  const store=await new PostgresLicenseStore(process.env.DATABASE_URL).initialize();
  const aiProvider=await loadAiProvider(pathToFileURL(directory+path.sep));
  const server=createBackendServer({store,adminKey:credentials.adminKey,aiProvider});
  server.on('error',error=>{console.error(error.code==='EADDRINUSE'?'Port '+port+' is already in use.':error.message);store.close();process.exitCode=1;});
  server.listen(port,'127.0.0.1',async()=>{
    try { await (await import('./discord-bot.mjs')).startLicenseBot(); } catch(error) { console.error('License bot startup failed:',error.name); }
    console.log('Custom backend: http://127.0.0.1:'+port);
    console.log('Admin panel: http://127.0.0.1:'+port+'/admin');
    console.log('Cloud AI: '+(aiProvider?aiProvider.name+' configured':'not configured'));
    if(credentials.credentialPath)console.log('Administrator credential file: '+credentials.credentialPath);
  });
}
