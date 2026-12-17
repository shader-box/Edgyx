import {setAnswerFieldValue,getAnswerText,editorHtmlFromText} from './answer-fields.js';
import {waitForAnswerControls} from './answer-controls.js';
import {applyGraphAnswer} from './graph-apply.js';

/** Apply parsed validation using the page's inputs and existing drag controls. */
export async function applyLearnosityAnswer(container,item,{orderList,timeoutMs=5000,placementTimeoutMs=1200,isCurrent=()=>true,signal}={}) {
  const values=item?.answerValues;
  const fail=reason=>({applied:false,reason});
  if(!container||!Array.isArray(values)||!values.length)return fail('missing_answer_or_container');
  if(item.type==='graphplotting')return applyGraphAnswer(container,item,{timeoutMs,placementTimeoutMs,isCurrent,signal});
  const all=selector=>Array.from(container.querySelectorAll(selector));
  const clean=value=>String(value??'').replace(/<[^>]*>/g,'').normalize('NFKC').replace(/[\u200b-\u200d\u2061-\u2064]/g,'').replace(/\s+/g,' ').trim();
  const active=()=>!signal?.aborted&&isCurrent()&&container.isConnected!==false;
  const wait=(probe,duration=timeoutMs)=>waitForAnswerControls(container,probe,{timeoutMs:duration,isCurrent:active,signal});
  const type=item.type;
  const dragTypes=['association','classification','clozeassociation','imageclozeassociation','imageclozeassociationV2'];
  const textTypes=['longtextV2','plaintext','shorttext','text','clozetext','imageclozetext','clozeformula','clozeformulaV2','imageclozeformula','imageclozeformulaV2','formula','formulaV2'];
  const choiceSelector='input[type="radio"],input[type="checkbox"]';
  const fieldSelector='textarea,input[type="text"],input[type="number"],input:not([type])';
  const ready=()=>{
    if(type==='mcq')return values.every(value=>all(choiceSelector).some(input=>String(input.value)===String(value)&&(input.checked||!input.disabled)));
    if(type==='choicematrix')return all('.lrn_stem').length>=values.length&&all('.lrn_stem').every(row=>row.querySelector(choiceSelector));
    if(type==='tokenhighlight')return values.every(value=>all('[data-index]').some(node=>String(node.getAttribute('data-index'))===String(value)&&node.querySelector('.lrn_token')));
    if(type==='orderlist'||type==='sortlist')return all('.lrn_sortable').length>=values.length;
    if(dragTypes.includes(type))return all('.lrn_dropzone').length>=values.length;
    if(type==='clozedropdown'||type==='imageclozedropdown')return all('select').length>=values.length;
    if(textTypes.includes(type))return container.querySelector('.lrn_texteditor_editable,[contenteditable="true"]')||all(fieldSelector).length>=values.length;
    return true;
  };
  if(!await wait(ready))return fail(active()?'controls_not_ready':'question_changed');
  if(!active())return fail('question_changed');
  async function choices(getInputs,expected){
    const targets=new Set(expected.map(String));
    const rendered=input=>{const option=input?.closest('.lrn-mcq-option');return option?option.classList.contains('lrn_selected'):null;};
    const confirmed=(input,selected)=>Boolean(input)&&input.checked===selected&&(rendered(input)===null||rendered(input)===selected);
    const setChoice=async(value,selected)=>{
      const input=await wait(()=>getInputs().find(node=>String(node.value)===value),placementTimeoutMs);
      if(!input)return fail(active()?'choice_control_missing':'question_changed');
      if(confirmed(input,selected))return {applied:true};
      if(!active())return fail('question_changed');
      const view=rendered(input);
      // A mismatch between the input and the visible option can be a pending framework update.
      if(input.checked!==selected&&(view===null||view!==selected)){
        if(input.disabled)return fail('choice_disabled');
        const label=Array.from(input.labels??[]).find(node=>container.contains(node)&&!node.hidden&&node.style.display!=='none');
        (label??input).click();
        if(view===null)await new Promise(resolve=>setTimeout(resolve,20));
      }
      if(!await wait(()=>confirmed(getInputs().find(node=>String(node.value)===value),selected),placementTimeoutMs))return fail(active()?'choice_state_not_confirmed':'question_changed');
      return {applied:true};
    }
    if(!await wait(()=>[...targets].every(value=>getInputs().some(input=>String(input.value)===value)),placementTimeoutMs))return fail(active()?'choice_value_missing':'question_changed');
    if(targets.size>1&&getInputs().some(input=>input.type==='radio'))return fail('multiple_answers_for_radio');
    // Resolve each input again after the preceding click: controlled renderers can replace nodes.
    for(const value of getInputs().filter(input=>input.type==='checkbox'&&!targets.has(String(input.value))).map(input=>String(input.value))){
      const result=await setChoice(value,false);if(!result.applied)return result;
    }
    for(const value of targets){const result=await setChoice(value,true);if(!result.applied)return result;}
    const settled=await wait(()=>{
      const inputs=getInputs();
      return [...targets].every(value=>inputs.some(input=>String(input.value)===value))&&inputs.every(input=>confirmed(input,targets.has(String(input.value))));
    },placementTimeoutMs);
    return settled?{applied:true}:fail(active()?'choice_state_not_confirmed':'question_changed');
  }
  if(item.type==='mcq')return choices(()=>all(choiceSelector),values);
  if(item.type==='choicematrix'){
    const rows=all('.lrn_stem');
    if(rows.length!==values.length)return fail('matrix_rows_missing');
    for(let index=0;index<values.length;index++){
      const value=values[index],legacy=value&&typeof value==='object'&&!Array.isArray(value);
      const stem=legacy?value.stem:item.stems?.[index];
      const row=()=>{const current=all('.lrn_stem');return stem?current.find(row=>clean(row.querySelector('.lrn-stem-text')?.textContent)===clean(stem)):current[index];};
      const expected=legacy?value.answer:value;
      if(!await wait(row))return fail(active()?'matrix_rows_missing':'question_changed');
      const result=await choices(()=>Array.from(row()?.querySelectorAll(choiceSelector)??[]),Array.isArray(expected)?expected:[expected]);
      if(!result.applied)return result;
    }
    return {applied:true};
  }
  if(item.type==='tokenhighlight'){
    const tokens=all('[data-index]');
    for(const value of values){const token=tokens.find(node=>String(node.getAttribute('data-index'))===String(value))?.querySelector('.lrn_token');
      if(!token)return fail('token_missing');
      if(token.getAttribute('aria-pressed')!=='true'&&!token.classList.contains('lrn_selected')&&!token.parentElement?.classList.contains('lrn_selected'))token.click();
    }
    return {applied:true};
  }
  if(['orderlist','sortlist'].includes(item.type)){
    if(typeof orderList!=='function')return fail('order_controls_unavailable');
    await orderList(container,values);
    const actual=all('.lrn_sortable').map(node=>node.getAttribute('data-response-index'));
    return {applied:actual.length===values.length&&actual.every((value,index)=>String(value)===String(values[index]))};
  }
  if(dragTypes.includes(item.type)){
    const placements=[];
    const responseIndex=node=>node?.getAttribute('data-response-index')??node?.getAttribute('data-index');
    const banks=()=>all('.lrn_btn_drag,.lrn_draggable[role="button"]');
    const zoneAt=index=>{
      const zones=all('.lrn_dropzone');
      return zones.find(zone=>String(zone.closest('.lrn_response_container[data-inputid]')?.getAttribute('data-inputid')??zone.getAttribute('data-inputid')??zone.getAttribute('data-index')??zone.closest('[data-inputid]')?.getAttribute('data-inputid'))===String(index))??zones[index];
    };
    const indexOfValue=value=>{
      if(item.type==='classification'&&(typeof value==='number'||/^\d+$/.test(String(value))))return String(Number(value));
      const index=item.possibleResponses?.findIndex(option=>String(option)===String(value)||clean(option)===clean(value));
      return index>=0?String(index):null;
    };
    for(let index=0;index<values.length;index++){
      const entries=item.type==='classification'?values[index]:[values[index]];
      if(!Array.isArray(entries))return fail('invalid_drag_response');
      for(const entry of entries){
        const value=Array.isArray(entry)?getAnswerText(entry):entry&&typeof entry==='object'?(entry.answer??entry.value):entry;
        const expectedIndex=indexOfValue(value);
        const matches=node=>expectedIndex!==null?String(responseIndex(node))===expectedIndex:clean(node.querySelector('.lrn_item')?.textContent??node.textContent)===clean(value)||clean(node.getAttribute('aria-label'))===clean(value);
        const isPlaced=()=>{
          const zone=zoneAt(index);if(!zone)return false;
          const placed=Array.from(zone.querySelectorAll('.lrn_btn_drag,.lrn_draggable,[data-response-index]'));
          return placed.some(matches)||(expectedIndex===null&&clean(value)!==''&&clean(zone.textContent)===clean(value));
        };
        placements.push(isPlaced);
        if(isPlaced())continue;
        const controls=await wait(()=>{
          const zone=zoneAt(index),source=banks().find(matches);
          return zone&&source&&!source.matches('[aria-disabled="true"],:disabled')?{zone,source}:null;
        });
        if(!controls)return fail(active()?'drag_control_missing':'question_changed');
        if(!active())return fail('question_changed');
        controls.source.focus?.();controls.source.click();
        if(controls.source.hasAttribute('aria-pressed')){
          const selected=await wait(()=>banks().some(source=>matches(source)&&source.getAttribute('aria-pressed')==='true')||isPlaced(),Math.min(400,placementTimeoutMs));
          if(!selected)return fail('drag_selection_not_confirmed');
        }
        if(isPlaced())continue;
        if(!active())return fail('question_changed');
        const zone=zoneAt(index);if(!zone)return fail('drag_target_changed');
        zone.click();
        if(!await wait(isPlaced,placementTimeoutMs))return fail(active()?'drag_response_not_confirmed':'question_changed');
      }
    }
    return {applied:placements.every(check=>check())};
  }
  if(['clozedropdown','imageclozedropdown'].includes(item.type)){
    const fields=all('select');
    return {applied:fields.length===values.length&&fields.every((field,index)=>setAnswerFieldValue(field,values[index]))};
  }
  if(['longtextV2','plaintext','shorttext','text','clozetext','imageclozetext','clozeformula','clozeformulaV2','imageclozeformula','imageclozeformulaV2','formula','formulaV2'].includes(item.type)){
    const editor=container.querySelector('.lrn_texteditor_editable,[contenteditable="true"]');
    if(editor&&values.length===1){
      const text=getAnswerText(values[0]);if(text===null)return fail('invalid_text_response');
      const browser=editor.ownerDocument.defaultView;
      const instances=[...Object.values(browser.NGCKEDITOR?.instances??{}),...Object.values(browser.CKEDITOR?.instances??{})];
      const instance=instances.find(candidate=>{
        try{
          const editable=candidate.editable?.()?.$;
          const element=candidate.element?.$;
          return editable===editor||element===editor||Boolean(element&&container.contains(element));
        }catch{return false;}
      });
      if(instance&&typeof instance.setData==='function'){
        instance.setData(text.trim()?editorHtmlFromText(text):'');
      }else{editor.focus();editor.textContent=text;}
      const normalized=value=>String(value??'').replace(/\s+/g,' ').trim();
      const currentEditor=await wait(()=>{
        const node=container.querySelector('.lrn_texteditor_editable,[contenteditable="true"]');
        return node&&normalized(node.textContent)===normalized(text)?node:null;
      },placementTimeoutMs);
      if(!currentEditor)return fail(active()?'text_response_not_confirmed':'question_changed');
      instance?.fire?.('change');
      for(const type of ['input','change'])currentEditor.dispatchEvent(new browser.Event(type,{bubbles:true}));
      return normalized(currentEditor.textContent)===normalized(text)?{applied:true}:fail('text_response_not_confirmed');
    }
    const fields=all('textarea,input[type="text"],input[type="number"],input:not([type])');
    return {applied:fields.length===values.length&&fields.every((field,index)=>setAnswerFieldValue(field,values[index]))};
  }
  return fail('unsupported_application');
}
