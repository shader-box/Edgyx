import test from 'node:test';
import assert from 'node:assert/strict';
import {validateCourseProgress,mergeCourseProgress} from './course-progress.mjs';
const now=Date.now(),base={enrollmentId:'course-test-123',source:'edgeex',observedAt:now,activities:[]};
test('progress validates counts and rejects arbitrary statuses and oversized data',()=>{
  assert.equal(validateCourseProgress({...base,percent:64.98,completed:170,remaining:86,total:256},now).total,256);
  for(const patch of [{percent:101},{completed:-1},{total:5,completed:4,remaining:4},{activities:[{id:'a',title:'Quiz',status:'yes'}]},{activities:[],title:'x'.repeat(251)}])assert.throws(()=>validateCourseProgress({...base,...patch},now),e=>e.code==='invalid_progress');
});
test('partial visits retain totals and statuses, newer observations can reverse completion',()=>{
  const first=validateCourseProgress({...base,percent:64.98,completed:170,remaining:86,total:256,activities:[{id:'a',title:'Instruction',status:'bypassed'}]},now);
  let saved=mergeCourseProgress(null,first,now);
  saved=mergeCourseProgress(saved,validateCourseProgress({...base,observedAt:now+100,activities:[{id:'b',title:'Quiz',status:'current'}]},now),now);
  assert.equal(saved.total,256);assert.equal(saved.activities.a.status,'bypassed');
  saved=mergeCourseProgress(saved,validateCourseProgress({...base,observedAt:now+200,activities:[{id:'a',title:'Instruction',status:'pending'}]},now),now);
  saved=mergeCourseProgress(saved,first,now);
  assert.equal(saved.activities.a.status,'pending');assert.equal(saved.activities.b.status,'current');
});
