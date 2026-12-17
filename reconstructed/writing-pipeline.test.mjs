import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import path from 'node:path';
import {LicenseStore} from '../backend/license-store.mjs';
import {createBackendServer} from '../backend/server.mjs';
import {createAiProvider} from '../backend/ai-provider.mjs';
import {createOwnedBackendClient} from './owned-backend.js';
import {editorHtmlFromText} from './answer-fields.js';
import {formatRequestError} from './request-errors.js';

const require=createRequire(import.meta.url);
const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
const {JSDOM}=require(path.join(deps,'jsdom'));
const source=await readFile(new URL('./module.js',import.meta.url),'utf8');
const handler=source.slice(source.indexOf('async function handleWriting(arg1)'),source.indexOf('/* CllhFPt */'));
const contextReader=source.slice(source.indexOf('function helper366(arg1)'),source.indexOf('/* Dx0ePfK'));
const waitFor=async check=>{
  const deadline=Date.now()+2500;
  while(!check()&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,10));
  assert.ok(check(),'Writing pipeline did not reach the expected state.');
};
async function fixture(t,chat){
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url'),aiProvider:createAiProvider({chat})});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const baseUrl='http://127.0.0.1:'+server.address().port;
  const dom=new JSDOM('<h1 id=activity-title>Journal</h1><section class=wnr-ccquestion-item-item-container><div class=wnr-ccquestion-item-passage-section>Use this passage.</div><div data-testid=question-instruction-element>Explain <span role=math aria-label="y equals 2x plus 1">math</span>.</div><div class=cke_editable contenteditable=true></div></section>',{url:'https://student.ex.edgenuity.com/learning/',runScripts:'outside-only'});
  t.after(async()=>{dom.window.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
  const window=dom.window,values=new Map(),state=new Map(),calls=[],writes=[],modals=[];
  const editor=window.document.querySelector('.cke_editable');
  Object.defineProperty(window.HTMLElement.prototype,'innerText',{get(){return this.textContent;},configurable:true});
  const host={window,GM_getValue:(key,fallback)=>values.get(key)??fallback,GM_setValue:(key,value)=>values.set(key,value),
    GM_xmlhttpRequest(options){calls.push(options);fetch(options.url,{method:options.method,headers:options.headers,body:options.data}).then(async response=>options.onload({status:response.status,responseText:await response.text()})).catch(error=>options.onerror({status:0,message:error.message}));},
  };
  const owned=createOwnedBackendClient(host,{baseUrl,accounts:{edgenuityId:async()=>'fixture-user'}});
  const issued=store.createLicense({keyType:'service',userId:'fixture-user',platform:'edgenuity'});await owned.client.redeem(issued.key);
  Object.assign(window,{editorHtmlFromText,formatRequestError,helper201:()=>false,helper223:()=>{},showToast:()=>{},discordEvent:()=>{},showModal:(...args)=>modals.push(args),SharedState:{getInstance:()=>({get:key=>state.get(key),set:(key,value)=>state.set(key,value)})},NGCKEDITOR:{instances:{q:{setData(html){editor.innerHTML=html;writes.push(html);}}}},requestJson:(_ctx,route,body)=>owned.client.request(route,body)});
  window.eval(contextReader+'\n'+handler+'\nwindow.writeCurrentQuestion=handleWriting;');
  const run=()=>window.writeCurrentQuestion({customBackend:owned.client,GM_getValue:(_key,fallback)=>fallback});
  return {window,calls,writes,modals,state,editor,run};
}

test('EdgeEx writing uses the original route with prompt, math and passage context through our backend',async t=>{
  let task;
  const generated='A response with <img src=x onerror="bad()">\nand 2 < 3 & 4.';
  const f=await fixture(t,async messages=>{task=JSON.parse(messages[1].content);return {message:{content:JSON.stringify({text:generated})}};});
  await f.run();await waitFor(()=>f.writes.length>0);
  assert.equal(f.modals.length,0);
  const request=f.calls.find(call=>call.url.endsWith('/api/write'));
  const payload=JSON.parse(request.data);
  assert.equal(payload.method,'aionly');assert.match(payload.question,/y equals 2x plus 1/);
  assert.equal(payload.context,'Use this passage.');assert.equal(task.question,payload.question);
  assert.equal(task.context,payload.context);
  assert.match(f.editor.innerHTML,/&lt;img/);assert.equal(f.editor.querySelector('img'),null);
  assert.ok(f.editor.querySelector('br'));assert.match(f.editor.textContent,/2 < 3 & 4/);
});

test('writing failure shows the real error, clears busy state and can retry successfully',async t=>{
  let attempts=0;
  const f=await fixture(t,async()=>{if(++attempts===1)throw {code:'insufficient_funds'};return {message:{content:'{"text":"Retried response."}'}};});
  await f.run();await waitFor(()=>f.modals.length>0);
  assert.match(f.modals[0][1],/HTTP 503/);assert.doesNotMatch(f.modals[0][1],/undefined|Error ID:/);
  assert.equal(f.state.get('isAutoWriting'),false);assert.equal(f.writes.length,0);
  await f.run();await waitFor(()=>f.writes.length>0);
  assert.equal(f.editor.textContent,'Retried response.');assert.equal(attempts,2);
});

test('rich-editor conversion preserves plain text and rejects missing generated text',()=>{
  assert.equal(editorHtmlFromText('<script>bad()</script>\n" &'), '&lt;script&gt;bad()&lt;/script&gt;<br>&quot; &amp;');
  for(const value of [undefined,null,' '])assert.throws(()=>editorHtmlFromText(value),/no text/);
});
