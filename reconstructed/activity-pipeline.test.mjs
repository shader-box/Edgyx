import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import path from 'node:path';
import {LicenseStore} from '../backend/license-store.mjs';
import {createBackendServer} from '../backend/server.mjs';
import {createOwnedBackendClient} from './owned-backend.js';
import {installActivityCapture,createActivityInbox} from './activity-capture.js';
import {applyLearnosityAnswer} from './learnosity-apply.js';
import {findLearnosityContainer} from './answer-controls.js';
import {createAiProvider} from '../backend/ai-provider.mjs';
import {formatRequestError} from './request-errors.js';
const require=createRequire(import.meta.url);
const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
const {JSDOM}=require(path.join(deps,'jsdom'));
for(const title of ['Instruction','Quiz','Quiz AI','Quiz Empty AI','Quiz Reflection AI'])test('EdgeEx '+title+' captures activity?a=get and handles its answer through our backend',async t=>{
  let cloudCalls=0;
  const usesAi=title.endsWith(' AI'),empty=title==='Quiz Empty AI',reflection=title==='Quiz Reflection AI';
  const aiProvider=usesAi?createAiProvider({chat:async()=>{cloudCalls++;return {message:{content:JSON.stringify({answers:[{questionId:'q',responseJson:reflection?'null':empty?'["a","b"]':'["b"]'}]})}};}}):null;
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url'),aiProvider});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const baseUrl='http://127.0.0.1:'+server.address().port;
  const dom=new JSDOM('<h1 id=activity-title>'+title+'</h1><section data-reference=q><input type='+(empty||reflection?'checkbox':'radio')+' name=q value=a><input type='+(empty||reflection?'checkbox':'radio')+' name=q value=b></section>',{url:'https://student.ex.edgenuity.com/learning/',runScripts:'outside-only'});
  const frame=new JSDOM('',{url:'https://items.learnosity.com/v2026.1.LTS/xdomain'});
  t.after(async()=>{dom.window.close();frame.window.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
  const window=dom.window,values=new Map(),state=new Map(),calls=[],modals=[];
  Object.defineProperty(window.HTMLElement.prototype,'innerText',{get(){return this.textContent;},configurable:true});
  const inbox=createActivityInbox(window);
  const parent={postMessage(data,origin){if(origin===window.location.origin)window.dispatchEvent(new window.MessageEvent('message',{origin:'https://items.learnosity.com',source:frame.window,data}));}};parent.parent=parent;
  Object.defineProperty(frame.window,'parent',{value:parent});
  const activity={data:{apiActivity:{questionsApiActivity:{questions:[{type:'mcq',metadata:{sheet_reference:'q'},options:[{value:'a'},{value:'b'}],validation:{valid_response:{score:1,value:['b']}}}]}}}};
  if(title==='Quiz AI'){
    delete activity.data.apiActivity.questionsApiActivity.questions[0].validation;
    activity.data.apiActivity.questionsApiActivity.questions[0].stimulus='Choose b.';
  }
  if(empty||reflection){
    const question=activity.data.apiActivity.questionsApiActivity.questions[0];
    question.multiple_responses=true;question.validation.valid_response.value=[];
    question.stimulus=reflection?'What did you include in your outline? Check all that apply.':'Choose both accepted choices.';
    question.options=[{value:'a',label:reflection?'I included a thesis.':'First'},{value:'b',label:reflection?'I created topic sentences.':'Second'}];
  }
  frame.window.fetch=async()=>new Response(JSON.stringify(activity));installActivityCapture(frame.window);
  const response=await frame.window.fetch('https://items.learnosity.com/v2026.1.LTS/activity?&a=get&c=fixture');
  assert.deepEqual(await response.json(),activity);
  const host={window,GM_getValue:(key,fallback)=>values.get(key)??fallback,GM_setValue:(key,value)=>values.set(key,value),
    GM_xmlhttpRequest(options){calls.push(options);fetch(options.url,{method:options.method,headers:options.headers,body:options.data}).then(async response=>options.onload({status:response.status,responseText:await response.text()})).catch(error=>options.onerror({status:0,message:error.message}));},
  };
  const owned=createOwnedBackendClient(host,{baseUrl,activityInbox:inbox,accounts:{edgenuityId:async()=>'fixture-user'}});
  const issued=store.createLicense({keyType:'service',userId:'fixture-user',platform:'edgenuity'});await owned.client.redeem(issued.key);
  const source=await readFile(new URL('./module.js',import.meta.url),'utf8');
  const handler=source.slice(source.indexOf('async function handleLearnosity(arg1)'),source.indexOf('/* OXxEELL */'));
  Object.assign(window,{applyLearnosityAnswer,findLearnosityContainer,formatRequestError,helper213:async value=>typeof value==='string'?JSON.parse(value):value,helper201:(_ctx,key)=>key===(title.startsWith('Quiz')?'autoAssessmentFeature':'autoInstructionFeature'),helper259:value=>value.startsWith('Quiz'),helper209:minimum=>minimum,autoAssessmentMinGradeRangeSetting:'fixture-min',autoAssessmentMaxGradeRangeSetting:'fixture-max',state254:100,state255:100,helper204:()=>false,helper367:async()=>({}),helper223:()=>{},helper250:async()=>{},SharedState:{getInstance:()=>({get:key=>state.get(key),set:(key,value)=>state.set(key,value)})},requestJson:(_ctx,route,body)=>owned.client.request(route,body),showModal:(...args)=>modals.push(args)});
  window.eval(handler+'\nwindow.installActivities=handleLearnosity;');
  window.installActivities({customBackend:owned.client,GM_getValue:(_key,fallback)=>fallback});
  const deadline=Date.now()+2000;
  while((reflection?!window.document.querySelector('input:checked'):!window.document.querySelector('[value=b]').checked)&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,10));
  if(reflection){
    assert.deepEqual(modals,[]);
    assert.equal(window.document.querySelectorAll('input:checked').length,1);
  }else{
    assert.equal(window.document.querySelector('[value=b]').checked,true,JSON.stringify(modals));assert.deepEqual(modals,[]);
    if(empty)assert.equal(window.document.querySelector('[value=a]').checked,true);
  }
  assert.equal(calls.filter(call=>call.url.endsWith('/api/answers/learnosity')).length,1);
  assert.ok(calls.every(call=>new URL(call.url).origin===baseUrl));
  assert.equal(JSON.parse(calls[0].data).platform,'edgenuity');
  assert.equal(calls.filter(call=>call.url.endsWith('/api/answers/improv')).length,title.startsWith('Quiz')?1:0);
  assert.equal(cloudCalls,usesAi&&!reflection?1:0);
});
