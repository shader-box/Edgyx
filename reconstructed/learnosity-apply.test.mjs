import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import path from 'node:path';
import {applyLearnosityAnswer} from './learnosity-apply.js';
import {findLearnosityContainer} from './answer-controls.js';
const require=createRequire(import.meta.url);
const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
const {JSDOM}=require(path.join(deps,'jsdom'));
function fixture(t,html){const dom=new JSDOM(html);t.after(()=>dom.window.close());return dom.window.document.body;}

test('longtext uses its matching rich-editor instance and waits for replacement content',async t=>{
  const node=fixture(t,'<section><div class=lrn_texteditor_editable contenteditable=true></div></section>');
  const browser=node.ownerDocument.defaultView,original=node.querySelector('[contenteditable]'),events=[];
  let unrelatedCalls=0;
  browser.NGCKEDITOR={instances:{
    other:{element:{$:node.ownerDocument.createElement('textarea')},setData(){unrelatedCalls++;}},
    answer:{editable:()=>({$:original}),setData(html){setTimeout(()=>{const replacement=original.cloneNode();replacement.innerHTML=html;original.replaceWith(replacement);},20);},fire(type){events.push(type);}},
  }};
  const result=await applyLearnosityAnswer(node,{type:'longtextV2',answerValues:['A clear <claim> & reason.']},{placementTimeoutMs:300});
  assert.equal(result.applied,true);assert.equal(unrelatedCalls,0);assert.deepEqual(events,['change']);
  assert.equal(node.querySelector('[contenteditable]').textContent,'A clear <claim> & reason.');assert.equal(node.querySelector('claim'),null);
});

test('a longtext editor that ignores the update cannot report success',async t=>{
  const node=fixture(t,'<div class=lrn_texteditor_editable contenteditable=true></div>'),editor=node.querySelector('[contenteditable]');
  node.ownerDocument.defaultView.CKEDITOR={instances:{q:{editable:()=>({$:editor}),setData(){}}}};
  const result=await applyLearnosityAnswer(node,{type:'longtextV2',answerValues:['A claim.']},{placementTimeoutMs:35});
  assert.equal(result.applied,false);assert.equal(result.reason,'text_response_not_confirmed');
});
test('multiple choice applies exactly the accepted set and is idempotent',async t=>{
  const node=fixture(t,'<input type=checkbox value=a checked><input type=checkbox value=b><input type=checkbox value=c>');
  const item={type:'mcq',answerValues:['b','c']};
  assert.equal((await applyLearnosityAnswer(node,item)).applied,true);
  assert.equal((await applyLearnosityAnswer(node,item)).applied,true);
  assert.deepEqual([...node.querySelectorAll('input')].filter(input=>input.checked).map(input=>input.value),['b','c']);
  assert.equal((await applyLearnosityAnswer(node,{type:'mcq',answerValues:['missing']},{timeoutMs:0})).applied,false);
});
test('multiple choice waits for controlled hidden-input and visible-option state after each label click',async t=>{
  const node=fixture(t,'<ul><li class=lrn-mcq-option><input style="display:none" type=checkbox id=answer1 value=1><label for=answer1>First</label></li><li class=lrn-mcq-option><input style="display:none" type=checkbox id=answer3 value=3><label for=answer3>Second</label></li></ul>');
  const selected=new Set(),clicked=[];
  for(const input of node.querySelectorAll('input'))input.addEventListener('click',()=>{
    clicked.push(input.value);const desired=!selected.has(input.value);
    // A controlled component restores its old value until its async state update commits.
    input.checked=selected.has(input.value);
    setTimeout(()=>{if(desired)selected.add(input.value);else selected.delete(input.value);input.checked=desired;input.closest('li').classList.toggle('lrn_selected',desired);},25);
  });
  const item={type:'mcq',answerValues:['1','3']};
  assert.equal((await applyLearnosityAnswer(node,item,{placementTimeoutMs:300})).applied,true);
  assert.deepEqual([...selected],['1','3']);assert.deepEqual(clicked,['1','3']);
  assert.equal((await applyLearnosityAnswer(node,item)).applied,true);assert.deepEqual(clicked,['1','3']);
});
test('multiple choice re-queries replacement inputs and clears an extra selection before applying both answers',async t=>{
  const node=fixture(t,''),document=node.ownerDocument,selected=new Set(['wrong']),clicked=[];
  let renderCount=0;
  function render(){
    renderCount++;node.replaceChildren();
    for(const value of ['wrong','1','3']){
      const option=document.createElement('li');option.className='lrn-mcq-option'+(selected.has(value)?' lrn_selected':'');
      const input=document.createElement('input');input.type='checkbox';input.value=value;input.id='round'+renderCount+'_'+value;input.style.display='none';input.checked=selected.has(value);
      const label=document.createElement('label');label.htmlFor=input.id;label.textContent=value;
      label.addEventListener('click',event=>{event.preventDefault();clicked.push(value);const desired=!selected.has(value);setTimeout(()=>{if(desired)selected.add(value);else selected.delete(value);render();},25);});
      option.append(input,label);node.append(option);
    }
  }
  render();const item={type:'mcq',answerValues:['1','3']};
  assert.equal((await applyLearnosityAnswer(node,item,{placementTimeoutMs:300})).applied,true);
  assert.deepEqual([...selected],['1','3']);assert.deepEqual(clicked,['wrong','1','3']);assert.equal(renderCount,4);
  assert.equal((await applyLearnosityAnswer(node,item)).applied,true);assert.equal(clicked.length,3);
});
test('a cancelled choice click reports an application error without claiming success',async t=>{
  const node=fixture(t,'<li class=lrn-mcq-option><input type=checkbox id=choice value=a><label for=choice>A</label></li>');
  node.querySelector('label').addEventListener('click',event=>event.preventDefault());
  const result=await applyLearnosityAnswer(node,{type:'mcq',answerValues:['a']},{placementTimeoutMs:20});
  assert.equal(result.reason,'choice_state_not_confirmed');assert.equal(node.querySelector('input').checked,false);
});
test('matrix rows match stem text after shuffling and retain multiple accepted choices',async t=>{
  const node=fixture(t,'<div class=lrn_stem><span class=lrn-stem-text>Second</span><input type=checkbox value=0><input type=checkbox value=1 checked></div><div class=lrn_stem><span class=lrn-stem-text>First</span><input type=checkbox value=0><input type=checkbox value=1></div>');
  assert.equal((await applyLearnosityAnswer(node,{type:'choicematrix',stems:['First','Second'],answerValues:[[0,1],[0]]})).applied,true);
  assert.deepEqual([...node.querySelectorAll('input')].map(input=>input.checked),[true,false,true,true]);
});
test('text and image dropdown aliases preserve all blanks and dispatch framework events',async t=>{
  const node=fixture(t,'<input type=text><input type=text>');let changes=0;node.addEventListener('change',()=>changes++);
  assert.equal((await applyLearnosityAnswer(node,{type:'imageclozetext',answerValues:['alpha','0']})).applied,true);
  assert.equal(changes,2);
  const select=fixture(t,'<select><option value=a>A</option><option value=b>B</option></select>');
  assert.equal((await applyLearnosityAnswer(select,{type:'imageclozedropdown',answerValues:['b']})).applied,true);
  assert.equal(select.querySelector('select').value,'b');
  assert.equal((await applyLearnosityAnswer(select,{type:'imageclozedropdown',answerValues:['missing']})).applied,false);
});
test('matching uses the existing drag controls and requires a confirmed placement',async t=>{
  const node=fixture(t,'<button class=lrn_btn_drag>Paris</button><div class=lrn_dropzone data-inputid=0></div>');
  node.querySelector('.lrn_dropzone').addEventListener('click',event=>event.currentTarget.textContent='Paris');
  assert.equal((await applyLearnosityAnswer(node,{type:'association',answerValues:['Paris']})).applied,true);
  assert.equal((await applyLearnosityAnswer(node,{type:'association',answerValues:['missing']},{timeoutMs:0})).applied,false);
});
test('order controls must produce the requested sequence and unsupported widgets cannot report success',async t=>{
  const node=fixture(t,'<div class=lrn_sortable data-response-index=0></div><div class=lrn_sortable data-response-index=1></div>');
  const item={type:'orderlist',answerValues:[1,0]};
  assert.equal((await applyLearnosityAnswer(node,item,{orderList:async()=>{}})).applied,false);
  assert.equal((await applyLearnosityAnswer(node,item,{orderList:async()=>node.prepend(node.lastElementChild)})).applied,true);
  assert.equal((await applyLearnosityAnswer(node,{type:'graphplotting',answerValues:[1]})).applied,false);
});
test('classification waits for the real table markup and re-queries controls replaced after each move',async t=>{
  const node=fixture(t,''),document=node.ownerDocument;
  let selected=null;
  const cells=[[],[]],remaining=new Set([0,1,2,3]);
  function render(){
    node.innerHTML='<div class="lrn_possibilityList lrn_dragdrop"></div><table class="lrn_classification_table"><tbody><tr><td class="lrn_response_container" data-inputid="0"><div class="lrn_dropzone lrn_dragdrop lrn-classification-cell-scroll-container" role="region"></div></td><td class="lrn_response_container" data-inputid="1"><div class="lrn_dropzone lrn_dragdrop lrn-classification-cell-scroll-container" role="region"></div></td></tr></tbody></table>';
    const pool=node.querySelector('.lrn_possibilityList');
    for(const index of remaining){
      const drag=document.createElement('div');drag.className='lrn_btn_drag lrn_draggable lrn_math_response';
      drag.setAttribute('data-response-index',index);drag.setAttribute('data-key','k'+index);drag.setAttribute('role','button');drag.setAttribute('aria-pressed',selected===index?'true':'false');
      drag.innerHTML='<span class="lrn_item"><mjx-container>rendered math '+index+'</mjx-container></span>';
      drag.addEventListener('click',()=>setTimeout(()=>{selected=index;render();},25));pool.append(drag);
    }
    [...node.querySelectorAll('.lrn_dropzone')].forEach((zone,index)=>{
      for(const response of cells[index]){const placed=document.createElement('div');placed.className='lrn_draggable';placed.setAttribute('data-response-index',response);placed.textContent='rendered math '+response;zone.append(placed);}
      zone.addEventListener('click',()=>{const response=selected;if(response==null)return;setTimeout(()=>{remaining.delete(response);cells[index].push(response);selected=null;render();},70);});
    });
  }
  setTimeout(render,25);
  const item={type:'classification',answerValues:[[0,'1'],[2,3]]};
  assert.equal((await applyLearnosityAnswer(node,item,{timeoutMs:800,placementTimeoutMs:500})).applied,true);
  assert.deepEqual(cells,[[0,1],[2,3]]);
  // Filled responses remain valid when the source pool is empty.
  assert.equal((await applyLearnosityAnswer(node,item,{timeoutMs:0})).applied,true);
});
test('HTML and math response labels resolve through original response indexes',async t=>{
  const node=fixture(t,'<div class=lrn_btn_drag data-response-index=0 role=button><span class=lrn_item>Rendered equation with duplicate accessibility text</span></div><div class=lrn_response_container data-inputid=0><div class=lrn_dropzone></div></div>');
  const label='<span>\\(y = 0.5x + 4\\)</span>';
  node.querySelector('.lrn_dropzone').addEventListener('click',event=>event.currentTarget.append(node.querySelector('.lrn_btn_drag')));
  assert.equal((await applyLearnosityAnswer(node,{type:'classification',possibleResponses:[label],answerValues:[[label]]})).applied,true);
});
test('partial native renders wait for the accepted choice and every text blank',async t=>{
  const node=fixture(t,'<input type=radio value=a name=q>');
  setTimeout(()=>node.insertAdjacentHTML('beforeend','<input type=radio value=b name=q>'),20);
  assert.equal((await applyLearnosityAnswer(node,{type:'mcq',answerValues:['b']},{timeoutMs:300})).applied,true);
  const text=fixture(t,'<input type=text>');setTimeout(()=>text.insertAdjacentHTML('beforeend','<input type=text>'),20);
  assert.equal((await applyLearnosityAnswer(text,{type:'clozetext',answerValues:['one','two']},{timeoutMs:300})).applied,true);
});
test('an older question stops waiting without clicking when a newer response arrives',async t=>{
  const node=fixture(t,'<div class=lrn_dropzone data-inputid=0></div>');let current=true,clicks=0;
  node.addEventListener('click',()=>clicks++);setTimeout(()=>{current=false;},10);
  const result=await applyLearnosityAnswer(node,{type:'classification',answerValues:[[0]]},{timeoutMs:250,isCurrent:()=>current});
  assert.equal(result.reason,'question_changed');assert.equal(clicks,0);
});
test('question lookup waits for mounting and scopes to the matching question',async t=>{
  const node=fixture(t,'<div data-reference=other><input type=text></div>');
  setTimeout(()=>node.insertAdjacentHTML('beforeend','<div data-reference=target><input type=text></div>'),20);
  const target=await findLearnosityContainer(node,{questionId:'target'},{timeoutMs:250});
  assert.equal(target.getAttribute('data-reference'),'target');
  assert.equal((await applyLearnosityAnswer(target,{type:'shorttext',answerValues:['value']})).applied,true);
  assert.equal(node.querySelector('[data-reference=other] input').value,'');
});
