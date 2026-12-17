import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {selectAnswerInput} from './answer-fields.js';
import {createRequire} from 'node:module';
import path from 'node:path';

const source = readFileSync(new URL('./module.js', import.meta.url), 'utf8');
const assessment = source.slice(source.indexOf('async function fetchClassicAssessmentAnswerIds('), source.indexOf('async function getLearnosityAnswers('));

async function runQuestion({storedId, guessing, repeat = 1}) {
  const calls = [], notices = [], values = new Map();
  let callback, clicks = 0;
  const input = {type:'checkbox',checked:false,click(){clicks++;this.checked=!this.checked;}};
  const question = {
    classList:{contains:()=>true}, style:{display:''},
    querySelector(selector) {
      if (selector.includes('Question_Contents')) return {children:[{}]};
      if (selector === 'input#q_1_A') return input;
      return null;
    },
    querySelectorAll(selector){return selector === '.question-key' ? [{value:'q'}] : [];},
  };
  const container = {offsetParent:{},children:[question],lastElementChild:question,querySelectorAll:()=>[{value:'q'}]};
  const frame = {contentDocument:{querySelector:()=>container},contentWindow:{addEventListener(){}}};
  const host = {GM_getValue(name,fallback){return name==='guessing' ? guessing : fallback;}};
  const context = vm.createContext({
    host,window:{},document:{querySelector:()=>frame},CSS:{escape:value=>value},selectAnswerInput,
    SharedState:{getInstance:()=>({get:key=>values.get(key),set:(key,value)=>values.set(key,value)})},
    autoAssessmentMinGradeRangeSetting:'minimum',autoAssessmentMaxGradeRangeSetting:'maximum',
    autoAssessmentGuessUnknownSetting:'guessing',state254:'100%',helper209:()=>100,
    helper201:(host,name)=>name==='autoAssessmentFeature',helper203:fn=>{callback=fn;return ()=>{};},
    MutationObserver:class{observe(){}},
    setTimeout:()=>1,clearTimeout(){},helper223(){},showToast(){},discordEvent(){},
    showModal:(...args)=>notices.push(args),console:{warn(){}},config:{BRAND_NAME:'Fixture'},
    requestJson:async (host,path)=>{calls.push(path);return {answerIds:path.endsWith('/quicker') ? (storedId ? [storedId] : []) : ['q_1_A']};},
  });
  vm.runInContext(assessment+'\nhelper364(host);',context);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(typeof callback,'function');
  for (let iteration=0;iteration<repeat;iteration++) await callback();
  return {calls,clicks,notices};
}

test('classic assessment uses a directly matching stored answer without AI fallback',async()=>{
  const result=await runQuestion({storedId:'q_1_A',guessing:'ai'});
  assert.deepEqual(result.calls,['/api/answers/quicker']);
  assert.equal(result.clicks,1);
});
test('classic assessment stops retrieval when the adjusted stored ID matches',async()=>{
  const result=await runQuestion({storedId:'q_2_A',guessing:'ai'});
  assert.deepEqual(result.calls,['/api/answers/quicker']);
  assert.equal(result.clicks,1);
});
test('classic repeat passes leave a matching checkbox selected',async()=>{
  const result=await runQuestion({storedId:'q_1_A',guessing:'ai',repeat:2});
  assert.deepEqual(result.calls,['/api/answers/quicker']);
  assert.equal(result.clicks,1);
});
test('classic assessment with no stored answer respects disabled AI guessing',async()=>{
  const result=await runQuestion({guessing:'disabled'});
  assert.deepEqual(result.calls,['/api/answers/quicker']);
  assert.equal(result.clicks,0);
  assert.equal(result.notices.length,1);
});
test('classic assessment requests fallback only when unresolved and guessing is enabled',async()=>{
  const result=await runQuestion({guessing:'ai'});
  assert.deepEqual(result.calls,['/api/answers/quicker','/api/answers/quick']);
  assert.equal(result.clicks,1);
});

test('classic AI extraction retains the prompt when choices share its question block',()=>{
  const require=createRequire(import.meta.url);
  const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
  const {JSDOM}=require(path.join(deps,'jsdom'));
  const dom=new JSDOM('<section class=Practice_Question_Body><p>What is 2 + 2?</p><div class=answer-choice><input type=radio id=a><label>3</label></div><div class=answer-choice><input type=radio id=b><label>4</label></div></section>');
  try{
    Object.defineProperty(dom.window.HTMLElement.prototype,'innerText',{get(){return this.textContent;}});
    const context=vm.createContext({value11:dom.window.document,items2:[],items3:[],items4:[]});
    const start=source.indexOf('const items5 = Array.from(value11.querySelectorAll(".Practice_Question_Body"))');
    assert.ok(start>0);
    vm.runInContext(source.slice(start,source.indexOf('const value16 = setTimeout',start)),context);
    assert.match(context.items2.join(' '),/What is 2 \+ 2\?/);
    assert.deepEqual(Array.from(context.items4,item=>item.id),['a','b']);
  }finally{dom.window.close();}
});
