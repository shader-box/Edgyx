import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeGraphResponse} from './graph-response.js';

const line=[{id:'p1',type:'point',coords:{x:0,y:-8},subElement:true},{id:'p2',type:'point',coords:{x:4,y:0},subElement:true},{id:'line',type:'line',subElementsIds:{startPoint:'p1',endPoint:'p2'}}];
test('a graph line resolves its anchor IDs without drawing extra standalone points',()=>{
  assert.deepEqual(normalizeGraphResponse(line),{ok:true,shapes:[{type:'line',points:[{x:0,y:-8},{x:4,y:0}]}]});
});
test('composition wrappers and legacy alternative arrays retain correct geometry',()=>{
  const expected=normalizeGraphResponse(line);
  assert.deepEqual(normalizeGraphResponse({composition:line,actions:['untrusted code'],undo:[]}),expected);
  assert.deepEqual(normalizeGraphResponse([line]),expected);
  assert.deepEqual(normalizeGraphResponse({value:{composition:line}}),expected);
});
test('points, segments, rays, vectors and circles preserve coordinates and endpoint order',()=>{
  for(const type of ['line','segment','ray','vector','circle']){
    const result=normalizeGraphResponse([{type,points:[{x:'-2.5',y:'1'},{x:'0',y:'3'}]}]);
    assert.deepEqual(result.shapes,[{type,points:[{x:-2.5,y:1},{x:0,y:3}]}]);
  }
  assert.deepEqual(normalizeGraphResponse([{type:'point',coords:{x:0,y:0}}]).shapes,[{type:'point',points:[{x:0,y:0}]}]);
});
test('circle centre and radius references resolve independently of record order',()=>{
  const result=normalizeGraphResponse([{type:'circle',subElementsIds:{centrePoint:'centre',radiusPoint:'radius'}},{id:'radius',type:'point',coords:{x:2,y:3},subElement:true},{id:'centre',type:'point',coords:{x:0,y:3},subElement:true}]);
  assert.deepEqual(result.shapes,[{type:'circle',points:[{x:0,y:3},{x:2,y:3}]}]);
});
test('malformed references, nonfinite coordinates, duplicate IDs and degenerate lines are rejected',()=>{
  for(const value of [[{type:'line',subElementsIds:{startPoint:'missing',endPoint:'other'}}],[{type:'point',coords:{x:Infinity,y:0}}],[{id:'same',type:'point',coords:{x:0,y:0}},{id:'same',type:'point',coords:{x:1,y:1}}],[{type:'line',points:[{x:1,y:1},{x:1,y:1}]}]])assert.equal(normalizeGraphResponse(value).ok,false);
});
test('action strings are not an executable or accepted substitute for geometry',()=>{
  assert.equal(normalizeGraphResponse({actions:['point(0,0);'],undo:[]}).ok,false);
  assert.equal(normalizeGraphResponse([{type:'expression',code:'anything'}]).reason,'unsupported_graph_shape');
});
