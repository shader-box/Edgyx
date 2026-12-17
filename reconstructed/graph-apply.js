import {normalizeGraphResponse} from './graph-response.js';
import {waitForAnswerControls} from './answer-controls.js';

const appliedGraphStates=new WeakMap();

/** Calibrate from rendered numeric ticks, so CSS scaling and axis padding do not shift answers. */
export function calibrateGraphAxes(root) {
  const board=root.querySelector('.jxgbox'),svg=board?.querySelector('svg');
  if(!svg)return null;
  const labels=Array.from(svg.querySelectorAll('text')).map(node=>({
    value:Number(node.textContent.trim().replace(/\u2212/g,'-').replace(/,/g,'')),
    text:node.textContent.trim().replace(/\u2212/g,'-').replace(/,/g,''),
    x:parseFloat(node.getAttribute('x')),y:parseFloat(node.getAttribute('y')),
  })).filter(item=>/^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(item.text)&&Number.isFinite(item.x)&&Number.isFinite(item.y));
  const axis=(coordinate,fixed)=>{
    const groups=new Map();
    for(const label of labels){const key=Math.round(label[fixed]*2)/2;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(label);}
    for(const group of [...groups.values()].sort((a,b)=>b.length-a.length)){
      const ordered=group.sort((a,b)=>a.value-b.value),a=ordered[0],b=ordered.at(-1);
      if(ordered.length<2||a.value===b.value)continue;
      const unit=(b[coordinate]-a[coordinate])/(b.value-a.value),origin=a[coordinate]-a.value*unit;
      if(Math.abs(unit)<0.01||(coordinate==='x'?unit<0:unit>0))continue;
      if(ordered.every(item=>Math.abs(item[coordinate]-(origin+item.value*unit))<0.8))return {origin,unit};
    }
    return null;
  };
  const x=axis('x','y'),y=axis('y','x');
  const width=parseFloat(svg.getAttribute('width'))||parseFloat(board.style.width),height=parseFloat(svg.getAttribute('height'))||parseFloat(board.style.height);
  if(!x||!y||!(width>0&&height>0))return null;
  return {x,y,width,height};
}

/** Use the renderer's keyboard tools and verify that the renderer records each shape. */
export async function applyGraphAnswer(container,item,{timeoutMs=5000,placementTimeoutMs=1200,isCurrent=()=>true,signal}={}) {
  const fail=reason=>({applied:false,reason});
  const plan=normalizeGraphResponse(item.answerValues);
  if(!plan.ok)return fail(plan.reason);
  const active=()=>!signal?.aborted&&isCurrent()&&container?.isConnected!==false;
  const wait=(probe,duration=timeoutMs)=>waitForAnswerControls(container,probe,{timeoutMs:duration,isCurrent:active,signal});
  const root=await wait(()=>container.matches?.('.lrn_graphplotting')?container:container.querySelector('.lrn_graphplotting'));
  if(!root)return fail(active()?'graph_controls_not_ready':'question_changed');
  const controls=await wait(()=>{
    const wrapper=root.querySelector('.lrn_graph_wrapper'),board=root.querySelector('.jxgbox'),axes=calibrateGraphAxes(root);
    return wrapper&&board&&axes&&board.querySelector('.lrn-cursor')?{wrapper,board,axes}:null;
  });
  if(!controls)return fail(active()?'graph_axes_not_ready':'question_changed');
  const {wrapper,board,axes}=controls,browser=root.ownerDocument.defaultView;
  const toolButton=type=>Array.from(root.querySelectorAll('[data-tool]')).find(node=>node.getAttribute('data-tool')===type&&!node.disabled&&node.getAttribute('aria-disabled')!=='true');
  for(const shape of plan.shapes){
    if(!toolButton(shape.type))return fail('graph_tool_missing_'+shape.type);
    for(const p of shape.points){
      const sx=axes.x.origin+p.x*axes.x.unit,sy=axes.y.origin+p.y*axes.y.unit;
      if(sx<1||sx>axes.width-1||sy<1||sy>axes.height-1)return fail('graph_point_outside_canvas');
    }
  }
  const description=()=>{
    const region=root.querySelector('.lrn-spokengraph-question-response-shapes');
    if(!region)return '';
    const items=Array.from(region.querySelectorAll('li'));
    return items.length?items.map(node=>node.textContent.trim()).join('\n'):(region.innerText??region.textContent??'').trim();
  };
  const responseGeometry=()=>Array.from(board.querySelectorAll('svg [id]')).filter(node=>/_lrn_/.test(node.id)&&!node.closest('defs'));
  const geometryMatches=shape=>{
    const nodes=responseGeometry(),points=shape.points.map(p=>({x:axes.x.origin+p.x*axes.x.unit,y:axes.y.origin+p.y*axes.y.unit}));
    const near=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<0.25;
    const anchors=nodes.filter(node=>['ellipse','circle'].includes(node.tagName.toLowerCase()));
    if(!points.every(p=>anchors.some(node=>near(parseFloat(node.getAttribute('cx')),p.x)&&near(parseFloat(node.getAttribute('cy')),p.y))))return false;
    if(shape.type==='point')return true;
    if(shape.type==='circle'){
      const radius=Math.hypot(shape.points[1].x-shape.points[0].x,shape.points[1].y-shape.points[0].y);
      return anchors.some(node=>near(parseFloat(node.getAttribute('cx')),points[0].x)&&near(parseFloat(node.getAttribute('cy')),points[0].y)&&near(parseFloat(node.getAttribute('rx')??node.getAttribute('r')),Math.abs(radius*axes.x.unit))&&near(parseFloat(node.getAttribute('ry')??node.getAttribute('r')),Math.abs(radius*axes.y.unit)));
    }
    const [a,b]=points,dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
    const distance=(x,y)=>Math.abs(dx*(y-a.y)-dy*(x-a.x))/length;
    return nodes.filter(node=>node.tagName.toLowerCase()==='line').some(node=>{
      const x1=parseFloat(node.getAttribute('x1')),y1=parseFloat(node.getAttribute('y1')),x2=parseFloat(node.getAttribute('x2')),y2=parseFloat(node.getAttribute('y2'));
      return [x1,y1,x2,y2].every(Number.isFinite)&&Math.hypot(x2-x1,y2-y1)>0.25&&distance(x1,y1)<0.25&&distance(x2,y2)<0.25;
    });
  };
  const fingerprint=()=>JSON.stringify({description:description(),geometry:Array.from(board.querySelectorAll('svg path,svg line,svg ellipse,svg circle,svg polygon,svg polyline')).filter(node=>!node.classList.contains('lrn-cursor')&&!node.closest('defs')).map(node=>[node.tagName,...['d','x1','y1','x2','y2','cx','cy','rx','ry','r','points'].map(name=>node.getAttribute(name))])});
  const signature=JSON.stringify(plan.shapes),previous=appliedGraphStates.get(board);
  if(previous?.signature===signature&&previous.fingerprint===fingerprint())return {applied:true};
  const empty=()=>{
    const reset=root.querySelector('[data-action="reset"]');
    return reset?reset.getAttribute('aria-disabled')==='true'||reset.disabled:description()==='';
  };
  // Undo is reversible and avoids resetting through a possible confirmation dialog.
  for(let count=0;!empty();count++){
    if(count>=200)return fail('graph_existing_response_not_cleared');
    const undo=root.querySelector('[data-action="undo"]');
    if(!undo||undo.disabled||undo.getAttribute('aria-disabled')==='true')return fail('graph_existing_response_not_cleared');
    if(!active())return fail('question_changed');
    const before=fingerprint();undo.click();
    if(!await wait(()=>empty()||fingerprint()!==before,placementTimeoutMs))return fail('graph_undo_not_confirmed');
  }
  const cursor=()=>{
    const node=board.querySelector('.lrn-cursor');
    const x=parseFloat(node?.getAttribute('cx')),y=parseFloat(node?.getAttribute('cy'));
    return Number.isFinite(x)&&Number.isFinite(y)?{x,y}:null;
  };
  const press=key=>{
    const code={ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40,Enter:13}[key];
    for(const type of ['keydown','keyup'])wrapper.dispatchEvent(new browser.KeyboardEvent(type,{key,code:key,keyCode:code,which:code,bubbles:true,cancelable:true}));
  };
  const moveTo=async point=>{
    const target={x:axes.x.origin+point.x*axes.x.unit,y:axes.y.origin+point.y*axes.y.unit};
    wrapper.focus();
    for(let steps=0;steps<2000;steps++){
      if(!active())return 'question_changed';
      const before=cursor();if(!before)return 'graph_cursor_missing';
      const dx=target.x-before.x,dy=target.y-before.y;
      if(Math.abs(dx)<0.4&&Math.abs(dy)<0.4)return null;
      const horizontal=Math.abs(dx)>=0.4,key=horizontal?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp');
      press(key);
      const after=await wait(()=>{const p=cursor();return p&&(Math.abs(p.x-before.x)>0.01||Math.abs(p.y-before.y)>0.01)?p:null;},placementTimeoutMs);
      if(!after)return active()?'graph_keyboard_not_responding':'question_changed';
      const oldDistance=Math.abs(horizontal?dx:dy),newDistance=Math.abs(horizontal?target.x-after.x:target.y-after.y);
      if(newDistance>=oldDistance-0.01&&newDistance>=0.4)return 'graph_point_not_on_keyboard_grid';
    }
    return 'graph_movement_limit';
  };
  for(const shape of plan.shapes){
    if(!active())return fail('question_changed');
    const button=toolButton(shape.type);button.click();
    if(!await wait(()=>toolButton(shape.type)?.getAttribute('aria-pressed')==='true',placementTimeoutMs))return fail('graph_tool_not_selected');
    const before=fingerprint(),beforeDescription=description();
    const shapeWords=text=>(text.match(new RegExp('\\b'+shape.type+'\\b','gi'))??[]).length;
    for(const point of shape.points){
      const error=await moveTo(point);if(error)return fail(error);
      if(!active())return fail('question_changed');
      press('Enter');
      // Let the renderer finish creating the anchor before moving to the next one.
      await new Promise(resolve=>setTimeout(resolve,25));
    }
    if(!await wait(()=>shapeWords(description())>shapeWords(beforeDescription)&&fingerprint()!==before&&geometryMatches(shape),placementTimeoutMs))return fail('graph_response_not_confirmed');
  }
  appliedGraphStates.set(board,{signature,fingerprint:fingerprint()});
  return {applied:true};
}
