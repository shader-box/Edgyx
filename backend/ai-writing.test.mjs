import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {createWritingGenerator} from './ai-writing.mjs';
import {createAiProvider} from './ai-provider.mjs';
import {createBackendServer} from './server.mjs';
import {LicenseStore} from './license-store.mjs';

const providerFor=text=>createAiProvider({chat:async()=>({message:{content:JSON.stringify({text})}})});

test('writing accepts the original question/context/method payload and returns text',async()=>{
  let sent,format;
  const provider=createAiProvider({chat:async(messages,options)=>{sent=messages;format=options.outputFormat;return {message:{content:'{"text":"A concise response."}'}};}});
  const result=await createWritingGenerator(provider).write({question:'Explain the passage.',context:'A passage about linear growth.',method:'aionly'},'owner');
  assert.equal(result.text,'A concise response.');assert.equal(result.source,'ai');
  assert.equal(format.schema.required[0],'text');
  assert.deepEqual(JSON.parse(sent[1].content),{question:'Explain the passage.',context:'A passage about linear growth.',style:'Use direct, concise wording.'});
});

test('notes accepts the original transcript-only payload',async()=>{
  let task;
  const provider=createAiProvider({chat:async messages=>{task=JSON.parse(messages[1].content);return {message:{content:'{"text":"One lesson fact."}'}};}});
  const result=await createWritingGenerator(provider).write({transcript:'The lesson says "rise over run".\nIt describes slope.'},'owner',{notes:true});
  assert.equal(result.text,'One lesson fact.');assert.match(task.question,/study notes/);
  assert.match(task.context,/"rise over run"/);
});

test('writing validates missing input, disabled methods and oversize context before calling AI',async()=>{
  let calls=0;
  const writer=createWritingGenerator(createAiProvider({chat:async()=>{calls++;return {message:{content:'{"text":"response"}'}};}}));
  for(const [input,options,code]of [[{}, {},'invalid_writing_input'],[{question:' '},{},'invalid_writing_input'],[{question:'q',context:{}},{},'invalid_writing_input'],[{question:'q',method:'disabled'},{},'invalid_writing_method'],[{question:'q',context:'x'.repeat(32001)},{},'writing_input_too_large'],[{transcript:''},{notes:true},'invalid_writing_input']]){
    await assert.rejects(writer.write(input,'owner',options),error=>error.code===code);
  }
  assert.equal(calls,0);
});

test('empty and malformed model text is rejected rather than applied',async()=>{
  for(const content of ['{"text":" "}','{"text":null}','{"answers":[]}',JSON.stringify({text:'x'.repeat(20001)})]){
    const writer=createWritingGenerator(createAiProvider({chat:async()=>({message:{content}})}));
    await assert.rejects(writer.write({question:'Explain.'},'owner'),error=>['ai_no_answer','ai_invalid_response'].includes(error.code));
  }
});

test('writing shares pending requests and caches by owner, context and method',async()=>{
  let calls=0;
  const writer=createWritingGenerator(createAiProvider({chat:async()=>{calls++;return {message:{content:'{"text":"A response."}'}};}}));
  const input={question:'Explain.',context:'Source.'};
  await Promise.all([writer.write(input,'one'),writer.write(input,'one')]);
  await writer.write(input,'one');assert.equal(calls,1);
  await writer.write(input,'two');assert.equal(calls,2);
  await writer.write({...input,context:'Different source.'},'one');assert.equal(calls,3);
  await writer.write({...input,method:'aihumanize'},'one');assert.equal(calls,4);
});

test('writing reports unconfigured, quota and cancellation errors without fake text',async()=>{
  await assert.rejects(createWritingGenerator(null).write({question:'Explain.'},'owner'),error=>error.code==='ai_not_configured');
  const quota=createWritingGenerator(createAiProvider({chat:async()=>{throw {code:'insufficient_funds'};}}));
  await assert.rejects(quota.write({question:'Explain.'},'owner'),error=>error.code==='ai_quota_exhausted');
  const controller=new AbortController();controller.abort();
  await assert.rejects(createWritingGenerator(providerFor('response')).write({question:'Explain.'},'owner',{signal:controller.signal}),error=>error.code==='ai_timeout');
});

test('original writing and notes HTTP routes require authorization and return text',async t=>{
  let calls=0;
  const provider=createAiProvider({chat:async()=>{calls++;return {message:{content:'{"text":"A generated response."}'}};}});
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url'),aiProvider:provider});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
  const origin='http://127.0.0.1:'+server.address().port;
  const post=(route,body,token)=>fetch(origin+route,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
  for(const route of ['/api/write','/api/write/notes'])assert.equal((await post(route,{})).status,401);
  assert.equal(calls,0);
  const issued=store.createLicense({keyType:'service'}),session=store.redeem({key:issued.key,userId:'fixture-user',platform:'edgenuity'});
  for(const [route,body]of [['/api/write',{question:'Explain slope.',context:'Slope is rise over run.',method:'aionly'}],['/api/write/notes',{transcript:'Slope is rise over run.'}]]){
    const response=await post(route,body,session.sessionToken);assert.equal(response.status,200);
    assert.equal((await response.json()).text,'A generated response.');
  }
  store.revokeLicense(issued.license.id);
  assert.equal((await post('/api/write',{question:'Explain.'},session.sessionToken)).status,401);
  assert.equal(calls,2);
});
