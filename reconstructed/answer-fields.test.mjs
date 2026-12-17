import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {setAnswerFieldValue, applyLearnosityTextAnswers, selectAnswerInput} from './answer-fields.js';

function browserFixture() {
  const browser = {Event:class extends Event{}};
  class Input {
    constructor(value='') {
      this.tagName='INPUT';this._value=String(value);this.events=[];
      this.ownerDocument={defaultView:browser};
    }
    get value(){return this._value;}
    set value(value){this._value=String(value);}
    dispatchEvent(event){this.events.push(event);}
  }
  class Select extends Input {
    constructor(value='a'){super(value);this.tagName='SELECT';}
    get value(){return this._value;}
    set value(value){this._value=['a','b'].includes(String(value))?String(value):'';}
  }
  browser.HTMLInputElement=Input;
  browser.HTMLSelectElement=Select;
  return {Input,Select,browser};
}

test('field application uses the native setter and dispatches events from the field realm',()=>{
  const {Input,browser}=browserFixture(),field=new Input();
  let trackedWrites=0;
  Object.defineProperty(field,'value',{get(){return this._value;},set(value){trackedWrites++;this._value=String(value);}});
  assert.equal(setAnswerFieldValue(field,0),true);
  assert.equal(field.value,'0');
  assert.equal(trackedWrites,0);
  assert.deepEqual(field.events.map(event=>event.type),['input','change']);
  assert.ok(field.events.every(event=>event instanceof browser.Event&&event.bubbles));
});
test('unmatched dropdown answers preserve the existing selection without emitting a change',()=>{
  const {Select}=browserFixture(),field=new Select('b');
  assert.equal(setAnswerFieldValue(field,'missing'),false);
  assert.equal(field.value,'b');
  assert.equal(field.events.length,0);
});
test('Learnosity fills multiple blanks with nested responses and preserves missing blanks',()=>{
  const {Input}=browserFixture(),fields=[new Input(),new Input(),new Input(),new Input('manual')];
  const container={querySelectorAll:()=>fields};
  assert.equal(applyLearnosityTextAnswers(container,[[{value:'alpha'}],[{value:0}],false,null]),3);
  assert.deepEqual(fields.map(field=>field.value),['alpha','0','false','manual']);
  assert.deepEqual(fields.map(field=>field.events.length),[2,2,2,0]);
  assert.equal(applyLearnosityTextAnswers(container,[{}]),0);
});
test('native choices are clicked once and failures are reported honestly',()=>{
  let clicks=0;
  const field={type:'checkbox',checked:false,click(){clicks++;this.checked=!this.checked;}};
  assert.equal(selectAnswerInput(field),true);
  assert.equal(selectAnswerInput(field),true);
  assert.equal(clicks,1);
  assert.equal(field.checked,true);
  assert.equal(selectAnswerInput({type:'radio',checked:false,disabled:true,click(){throw Error('Unexpected click');}}),false);
  assert.equal(selectAnswerInput({type:'radio',checked:false,click(){}}),false);
  assert.equal(selectAnswerInput(null),false);
});

const classic=readFileSync(new URL('./module.js',import.meta.url),'utf8');
const locateSource=classic.slice(classic.indexOf('async function locateQuestion('),classic.indexOf('/* zZzwCsq'));
function classicFixture(field) {
  const context=vm.createContext({setAnswerFieldValue,selectAnswerInput,console:{warn(){}}});
  vm.runInContext(locateSource,context);
  const document={querySelector:selector=>selector.startsWith('[qid=')?{}:field};
  return answer=>context.locateQuestion(answer,document,{});
}
test('classic numeric answers apply zero and missing answers report failure',async()=>{
  const {Input}=browserFixture(),field=new Input('manual'),apply=classicFixture(field);
  assert.equal(await apply({questionId:'q',type:'num',value:0}),true);
  assert.equal(field.value,'0');
  assert.deepEqual(field.events.map(event=>event.type),['input','change']);
  field.events=[];
  assert.equal(await apply({questionId:'q',type:'text'}),false);
  assert.equal(field.value,'0');
  assert.equal(field.events.length,0);
});
test('classic stored text responses notify the page when applied',async()=>{
  const {Input}=browserFixture(),field=new Input();
  assert.equal(await classicFixture(field)({questionId:'q',type:'text',answerIds:['q_"fixture"']}),true);
  assert.equal(field.value,'fixture');
  assert.deepEqual(field.events.map(event=>event.type),['input','change']);
});
test('classic dropdown answers locate the select through an option group',async()=>{
  const {Select}=browserFixture(),field=new Select('a');
  const context=vm.createContext({setAnswerFieldValue,selectAnswerInput,console:{warn(){}}});
  vm.runInContext(locateSource,context);
  const document={querySelector:()=>({}),getElementById:()=>({value:'b',parentElement:{tagName:'OPTGROUP'},closest:()=>field})};
  assert.equal(await context.locateQuestion({questionId:'q',type:'select',answerIds:['option']},document,{}),true);
  assert.equal(field.value,'b');
  assert.deepEqual(field.events.map(event=>event.type),['input','change']);
});
test('classic choice and fallback paths accept iframe inputs and notify via native clicks',async()=>{
  for(const type of ['radio','checkbox','other']) {
    let clicks=0;
    const field={tagName:'INPUT',type:type==='radio'?'radio':'checkbox',checked:false,click(){clicks++;this.checked=!this.checked;}};
    const context=vm.createContext({setAnswerFieldValue,selectAnswerInput,console:{warn(){}}});
    vm.runInContext(locateSource,context);
    const document={querySelector:()=>({}),getElementById:()=>field};
    const answer={questionId:'q',type,answerIds:['choice']};
    assert.equal(await context.locateQuestion(answer,document,{}),true);
    assert.equal(await context.locateQuestion(answer,document,{}),true);
    assert.equal(clicks,1);
    assert.equal(field.checked,true);
    assert.equal(await context.locateQuestion({...answer,answerIds:[]},document,{}),false);
  }
});

const edmentum=readFileSync(new URL('./module-edmentum.js',import.meta.url),'utf8');
test('Edmentum repeat passes leave a native choice selected',async()=>{
  const choiceCase=edmentum.slice(edmentum.indexOf('case "MULTIPLE_CHOICE":'),edmentum.indexOf('case "HOTSPOT_MULTIPLE_CHOICE":'));
  let clicks=0;
  const field={type:'checkbox',checked:false,click(){clicks++;this.checked=!this.checked;}};
  const context=vm.createContext({
    selectAnswerInput,
    value2:{querySelector:selector=>selector.startsWith('input[data-identifier=')?field:null},
    value11:{type:'MULTIPLE_CHOICE',correctAnswer:'fixture'},
  });
  const apply='(async()=>{switch(value11.type){'+choiceCase+'}})()';
  await vm.runInContext(apply,context);
  await vm.runInContext(apply,context);
  assert.equal(clicks,1);
  assert.equal(field.checked,true);
});
const edmentumCases=edmentum.slice(edmentum.indexOf('case "INLINE_CHOICE":'),edmentum.indexOf('case "HOTSPOT_MULTI_RESPONSE":'));
for(const type of ['INLINE_CHOICE','TEXT_ENTRY']) {
  test('Edmentum '+type+' applies returned values and notifies the page',async()=>{
    const {Input,Select}=browserFixture(),field=type==='INLINE_CHOICE'?new Select():new Input();
    const value=type==='INLINE_CHOICE'?'b':0;
    const context=vm.createContext({setAnswerFieldValue,value2:{querySelector:()=>field},value11:{type,correctAnswer:JSON.stringify([{identifier:'fixture',value}])},helper146:async text=>JSON.parse(text),showModal(){throw Error('Unexpected error modal');}});
    await vm.runInContext('(async()=>{switch(value11.type){'+edmentumCases+'}})()',context);
    assert.equal(field.value,String(value));
    assert.deepEqual(field.events.map(event=>event.type),['input','change']);
  });
}
