import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import path from 'node:path';
import {applyGraphAnswer,calibrateGraphAxes} from './graph-apply.js';
import {applyLearnosityAnswer} from './learnosity-apply.js';
const require=createRequire(import.meta.url);
const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
const {JSDOM}=require(path.join(deps,'jsdom'));
const line={type:'graphplotting',answerValues:[{type:'line',points:[{x:0,y:-8},{x:4,y:0}]}]};

function fixture(t,{step=1,ignoreEnter=false,mutateAnchor=false,tools=['line','point','circle','segment','ray','vector']}={}){
  const dom=new JSDOM('<section class="lrn_graphplotting"><div class="lrn-spokengraph-question-response-shapes"></div><div class="lrn_plot_tools"></div><button data-action="undo" aria-disabled="true">Undo</button><button data-action="reset" aria-disabled="true">Reset</button><div class="lrn_graph_wrapper" tabindex="0"><div class="jxgbox" style="width:400px;height:400px"><svg width="400" height="400"></svg></div></div></section>');
  t.after(()=>dom.window.close());const document=dom.window.document,root=document.querySelector('section'),svg=root.querySelector('svg');
  const ns='http://www.w3.org/2000/svg',scale=400/20.8;
  for(let value=-9;value<=9;value++)if(value!==0){
    for(const [x,y]of [[200+value*scale,208],[192,200-value*scale]]){const text=document.createElementNS(ns,'text');text.textContent=String(value).replace('-','−');text.setAttribute('x',x+'px');text.setAttribute('y',y+'px');svg.append(text);}
  }
  const cursor=document.createElementNS(ns,'ellipse');cursor.classList.add('lrn-cursor');cursor.setAttribute('cx',200);cursor.setAttribute('cy',200);svg.append(cursor);
  const state={x:0,y:0,tool:tools[0],pending:[],shapes:[],keys:0,onKey:null};
  for(const type of tools){const button=document.createElement('button');button.dataset.tool=type;button.setAttribute('aria-pressed',type===state.tool?'true':'false');button.addEventListener('click',()=>{state.tool=type;state.pending=[];for(const node of root.querySelectorAll('[data-tool]'))node.setAttribute('aria-pressed',node.dataset.tool===type?'true':'false');});root.querySelector('.lrn_plot_tools').append(button);}
  function render(){
    for(const node of svg.querySelectorAll('[data-response-shape]'))node.remove();
    for(const [index,shape]of state.shapes.entries()){
      const pixels=shape.points.map(p=>({x:200+p.x*scale,y:200-p.y*scale}));
      for(const [anchorIndex,p]of pixels.entries()){const anchor=document.createElementNS(ns,'ellipse');anchor.id='graph_lrn_'+index+'_anchor_'+anchorIndex;anchor.setAttribute('cx',p.x);anchor.setAttribute('cy',p.y);anchor.setAttribute('rx',3);anchor.setAttribute('ry',3);anchor.setAttribute('data-response-shape','true');svg.append(anchor);}
      if(shape.type==='point')continue;
      const node=document.createElementNS(ns,shape.type==='circle'?'ellipse':'line');node.id='graph_lrn_'+index;node.setAttribute('data-response-shape','true');
      if(shape.type==='circle'){const radius=Math.hypot(shape.points[1].x-shape.points[0].x,shape.points[1].y-shape.points[0].y)*scale;for(const [name,value]of Object.entries({cx:pixels[0].x,cy:pixels[0].y,rx:radius,ry:radius}))node.setAttribute(name,value);}
      else for(const [name,value]of Object.entries({x1:pixels[0].x,y1:pixels[0].y,x2:pixels[1].x,y2:pixels[1].y}))node.setAttribute(name,value);
      svg.append(node);
    }
    const description=root.querySelector('.lrn-spokengraph-question-response-shapes');description.replaceChildren();
    if(state.shapes.length){
      const block=document.createElement('div'),heading=document.createElement('h3'),list=document.createElement('ul');heading.textContent='Created graph shapes';
      for(const shape of state.shapes){const entry=document.createElement('li');entry.textContent=shape.type[0].toUpperCase()+shape.type.slice(1)+' '+JSON.stringify(shape.points);list.append(entry);}
      block.append(heading,list);description.append(block);
    }
    for(const action of ['undo','reset'])root.querySelector('[data-action='+action+']').setAttribute('aria-disabled',state.shapes.length?'false':'true');
  }
  root.querySelector('[data-action=undo]').addEventListener('click',()=>{state.shapes.pop();state.pending=[];render();});
  root.querySelector('.lrn_graph_wrapper').addEventListener('keydown',event=>{
    state.keys++;state.onKey?.(event);
    if(event.key==='ArrowRight')state.x+=step;if(event.key==='ArrowLeft')state.x-=step;
    if(event.key==='ArrowUp')state.y+=step;if(event.key==='ArrowDown')state.y-=step;
    cursor.setAttribute('cx',200+state.x*scale);cursor.setAttribute('cy',200-state.y*scale);
    if(event.key==='Enter'&&!ignoreEnter){state.pending.push({x:state.x,y:state.y+(mutateAnchor?1:0)});if(state.pending.length===(state.tool==='point'?1:2)){state.shapes.push({type:state.tool,points:state.pending});state.pending=[];render();}}
  });
  return {root,state,scale};
}
test('graph axes calibrate their real padding from SVG ticks',t=>{
  const {root,scale}=fixture(t),axes=calibrateGraphAxes(root);
  assert.ok(Math.abs(axes.x.origin-200)<1e-8);assert.ok(Math.abs(axes.y.origin-200)<1e-8);
  assert.ok(Math.abs(axes.x.unit-scale)<1e-8);assert.ok(Math.abs(axes.y.unit+scale)<1e-8);
});
test('line confirmation handles the real heading/list markup and repeat passes do not duplicate it',async t=>{
  const {root,state}=fixture(t);
  assert.equal((await applyLearnosityAnswer(root,line)).applied,true);assert.deepEqual(state.shapes,line.answerValues);
  assert.ok(root.querySelector('.lrn-spokengraph-question-response-shapes').textContent.startsWith('Created graph shapesLine'));
  const count=state.keys;assert.equal((await applyGraphAnswer(root,line)).applied,true);assert.equal(state.keys,count);
});
test('multiple graph tools use their own points in the authored order',async t=>{
  const {root,state}=fixture(t);
  const shapes=[{type:'point',points:[{x:-2,y:3}]},{type:'segment',points:[{x:1,y:2},{x:4,y:5}]},{type:'ray',points:[{x:0,y:0},{x:-2,y:-1}]},{type:'vector',points:[{x:2,y:2},{x:3,y:4}]},{type:'circle',points:[{x:0,y:0},{x:2,y:0}]}];
  assert.equal((await applyGraphAnswer(root,{answerValues:shapes})).applied,true);assert.deepEqual(state.shapes,shapes);
});
test('a different existing graph is undone before the accepted geometry is recorded',async t=>{
  const {root,state}=fixture(t);await applyGraphAnswer(root,{answerValues:[{type:'point',points:[{x:1,y:1}]}]});
  assert.equal((await applyGraphAnswer(root,line)).applied,true);assert.deepEqual(state.shapes,line.answerValues);
});
test('missing tools and out-of-range points are rejected before altering an existing response',async t=>{
  const {root,state}=fixture(t,{tools:['line','point']});await applyGraphAnswer(root,{answerValues:[{type:'point',points:[{x:1,y:1}]}]});
  const before=structuredClone(state.shapes);
  assert.equal((await applyGraphAnswer(root,{answerValues:[{type:'circle',points:[{x:0,y:0},{x:2,y:0}]}]})).reason,'graph_tool_missing_circle');
  assert.equal((await applyGraphAnswer(root,{answerValues:[{type:'point',points:[{x:100,y:0}]}]})).reason,'graph_point_outside_canvas');
  assert.deepEqual(state.shapes,before);
});
test('fractional grids are followed, while unreachable coordinates do not produce a fake success',async t=>{
  const half=fixture(t,{step:0.5}),item={answerValues:[{type:'point',points:[{x:0.5,y:-1.5}]}]};
  assert.equal((await applyGraphAnswer(half.root,item)).applied,true);assert.deepEqual(half.state.shapes,item.answerValues);
  const whole=fixture(t);assert.equal((await applyGraphAnswer(whole.root,item)).reason,'graph_point_not_on_keyboard_grid');assert.deepEqual(whole.state.shapes,[]);
});
test('a renderer that ignores the commit key cannot report successful application',async t=>{
  const {root,state}=fixture(t,{ignoreEnter:true});
  assert.equal((await applyGraphAnswer(root,line,{placementTimeoutMs:20})).reason,'graph_response_not_confirmed');assert.deepEqual(state.shapes,[]);
});
test('recording a line at incorrect coordinates cannot report successful application',async t=>{
  const {root}=fixture(t,{mutateAnchor:true});
  assert.equal((await applyGraphAnswer(root,line,{placementTimeoutMs:20})).reason,'graph_response_not_confirmed');
});
test('navigation cancels graph movement before committing an old question',async t=>{
  const {root,state}=fixture(t);let current=true;state.onKey=()=>{current=false;};
  assert.equal((await applyGraphAnswer(root,line,{isCurrent:()=>current})).reason,'question_changed');assert.deepEqual(state.shapes,[]);
});
