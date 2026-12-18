const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {webcrypto,randomBytes}=require('node:crypto');
const {once}=require('node:events');
const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
const {JSDOM}=require(path.join(deps,'jsdom'));
(async()=>{
  const {LicenseStore}=await import('../backend/license-store.mjs');
  const {createBackendServer}=await import('../backend/server.mjs');
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url')});
  try {
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const origin='http://127.0.0.1:'+server.address().port,issued=store.createLicense({keyType:'service'});
  const source=fs.readFileSync(path.join(__dirname,'../dist/nexus-readable.user.js'),'utf8');
  const metadata=source.split('// ==/UserScript==')[0];
  assert.match(metadata,/@version\s+1\.5\.23/);
  assert.match(metadata,/@match\s+https:\/\/items\.learnosity\.com\/\*/);
  assert.match(metadata,/@run-at\s+document-start/);
  assert.ok(metadata.includes('// @connect      '+new URL((process.env.EDGYX_API_URL||'https://api.edgyx.net')).hostname));
  assert.ok(!/@connect\s+(api-rs|improv)\.nexusbot\.net/.test(metadata));
  const captureDom=new JSDOM('',{url:'https://items.learnosity.com/v2026.1.LTS/xdomain',runScripts:'outside-only'});
  try {
    captureDom.window.GM_xmlhttpRequest=()=>assert.fail('Learnosity capture frame must not authenticate or contact the backend');
    await captureDom.window.eval(source);
    assert.ok(captureDom.window.__nexusActivityCaptureV1,'Generated script installs the early frame hook without a separate license');
  } finally {captureDom.window.close();}
  const dom=new JSDOM('<!doctype html><html><head></head><body><p>Fixture page</p></body></html>',{url:'https://student.edgenuity.com/',runScripts:'outside-only'});
  const waitFor=async check=>{const deadline=Date.now()+3500;while(!check()&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,10));assert.ok(check(),'Timed out waiting for activation');};
  try {
    const window=dom.window,calls=[],errors=[],logs=[],values=new Map();
    Object.defineProperty(window,'crypto',{value:webcrypto});
    Object.assign(window,{TextEncoder,TextDecoder,GM_info:{script:{version:'1.5.23'}},GM_getValue:(key,fallback)=>values.has(key)?values.get(key):fallback,GM_setValue:(key,value)=>values.set(key,value),GM_registerMenuCommand:()=>{},GM_listValues:()=>[],GM_addStyle:()=>{},GM_addValueChangeListener:()=>{},alert:message=>errors.push(message),fetch:async()=>{throw Error('Platform network disabled');}});
    window.console={info:(...args)=>logs.push(args),log:(...args)=>logs.push(args),error:(...args)=>errors.push(args)};
    window.document.cookie='TokenData={"UserId":"fixture-user"}';
    window.GM_xmlhttpRequest=options=>{
      const url=new URL(options.url);
      assert.equal(url.origin,(process.env.EDGYX_API_URL||'https://api.edgyx.net'),'Generated script must use its configured backend');
      if(!url.pathname.startsWith('/static/releases/'))calls.push(url.pathname);
      // Test against an isolated backend, without touching the user's keys/database.
      fetch(origin+url.pathname,{method:options.method,headers:{...options.headers,Origin:window.location.origin,'Sec-Fetch-Site':'cross-site'},body:options.data})
        .then(async response=>{
          const responseText=await response.text();
          if(url.pathname.endsWith('/assets.json')){
            const assets=JSON.parse(responseText);
            assert.equal(typeof assets,'object','Asset response must be a JSON object');
            assert.equal(typeof assets['style.css'],'string','Theme stylesheet must be available');
            assert.ok(assets['style.css'].length>100);
          }
          options.onload({status:response.status,responseText});
        })
        .catch(error=>{errors.push(error);options.onerror({status:0});});
    };
    window.eval(source);
    await waitFor(()=>window.document.getElementById('auth-key')).catch(error=>{console.error('Startup errors',errors);throw error;});
    assert.deepEqual(calls,['/api/version']);
    const input=window.document.getElementById('auth-key'),activate=window.document.getElementById('nexus-redeem');
    const help=window.document.getElementById('ex-help'),answer=window.document.getElementById('ex-answer');
    assert.equal(window.document.querySelector('.ex-pass'),null);
    help.click();assert.equal(answer.hidden,false);
    help.click();assert.equal(answer.hidden,true);
    assert.equal(input.type,'password');
    window.document.getElementById('ex-reveal').click();
    assert.equal(input.type,'text');
    input.value='bad';
    activate.click();
    assert.equal(input.getAttribute('aria-invalid'),'true');
    assert.equal(activate.disabled,false);
    input.value=issued.key;
    input.dispatchEvent(new window.Event('input'));
    activate.click();
    assert.equal(input.type,'password');
    assert.equal(activate.getAttribute('aria-busy'),'true');
    window.document.getElementById('nexus-redeem').click();
    await waitFor(()=>window.document.body.textContent.includes('Success! Reloading'));
    assert.equal(input.value,'');
    assert.equal(activate.disabled,true);
    assert.deepEqual(calls,['/api/version','/api/auth/redeem']);
    assert.equal(store.getLicense(issued.license.id).user_id,'fixture-user');
    assert.ok(values.get('ownedBackendSessionsV1'));
    assert.ok(!errors.some(args=>Array.isArray(args)&&String(args[0]).includes('Startup failed')));
    assert.ok(logs.some(args=>/\[(Nexus|Edgyx) readable\] Starting/.test(String(args[0]))));
    assert.ok(!source.includes('registerCustomBackendMenus(host)'));
    assert.ok(!source.includes('https://api-rs.nexusbot.net'));
    console.log('Generated userscript: default local backend, original activation screen, and service-license redemption OK');
  } finally {dom.window.close();}
  } finally {server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
