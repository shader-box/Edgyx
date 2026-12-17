import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const classic = readFileSync(new URL('./module.js', import.meta.url),'utf8');
const cacheSource = classic.slice(classic.indexOf('async function fetchClassicAssessmentAnswerIds('),classic.indexOf('/* laDewZ6 */'));
function classicFixture(requestJson) {
  const values = new Map();
  const context = vm.createContext({requestJson, SharedState:{getInstance:()=>({get:key=>values.get(key),set:(key,value)=>values.set(key,value)})}});
  vm.runInContext(cacheSource,context);
  return {load:(ids,host={})=>context.fetchClassicAssessmentAnswerIds(host,ids),values};
}

test('classic answer cache refreshes for another assessment and reuses the same question set',async()=>{
  const calls=[];
  const fixture=classicFixture(async(host,path,payload)=>{
    calls.push(Array.from(payload.questionIds));
    return {answerIds:payload.questionIds.map(id=>id+'_1_A')};
  });
  assert.deepEqual(Array.from(await fixture.load(['a','b','a'])),['a_1_A','b_1_A']);
  await fixture.load(['b','a']);
  assert.deepEqual(Array.from(await fixture.load(['c'])),['c_1_A']);
  assert.deepEqual(calls,[['a','b'],['c']]);
  assert.deepEqual(Array.from(fixture.values.get('answerIds')),['c_1_A']);
});
test('classic answer cache reuses an empty lookup and retries a failed lookup',async()=>{
  let calls=0;
  const fixture=classicFixture(async()=>{
    calls++;
    if(calls===1)throw Error('Fixture failure');
    return {answerIds:[]};
  });
  await assert.rejects(fixture.load(['a']),/Fixture failure/);
  await fixture.load(['a']);
  await fixture.load(['a']);
  assert.equal(calls,2);
});
test('classic concurrent lookups share a request and older responses cannot replace the new cache',async()=>{
  const pending=new Map();
  let calls=0;
  const fixture=classicFixture(async(host,path,payload)=>{
    calls++;
    return new Promise(resolve=>pending.set(payload.questionIds[0],resolve));
  });
  const old=fixture.load(['a']),same=fixture.load(['a']),current=fixture.load(['b']);
  assert.equal(calls,2);
  pending.get('b')({answerIds:['b_1_A']});
  await current;
  pending.get('a')({answerIds:['a_1_A']});
  await Promise.all([old,same]);
  assert.deepEqual(Array.from(fixture.values.get('answerIds')),['b_1_A']);
});
test('classic malformed response is rejected before it can populate the answer cache',async()=>{
  const fixture=classicFixture(async()=>({answerIds:'invalid'}));
  await assert.rejects(fixture.load(['a']),/Invalid stored-answer response/);
  assert.deepEqual(Array.from(fixture.values.get('answerIds')),[]);
});

test('classic local lookup failure permits content fallback without suppressing auth failures',async()=>{
  let calls=0;
  const fixture=classicFixture(async()=>{calls++;throw Object.assign(Error('No lookup database'),{status:501,code:'feature_unavailable'});});
  assert.deepEqual(Array.from(await fixture.load(['q'],{customBackend:{}})),[]);
  await fixture.load(['q'],{customBackend:{}});assert.equal(calls,1);
  const denied=classicFixture(async()=>{throw Object.assign(Error('Expired license'),{status:401});});
  await assert.rejects(denied.load(['q'],{customBackend:{}}),/Expired license/);
});

const edmentum=readFileSync(new URL('./module-edmentum.js',import.meta.url),'utf8');
const edmentumSource=edmentum.slice(edmentum.indexOf('function helper224('),edmentum.indexOf('/* Vsl7S4l */'));
function edmentumFixture(requestJson) {
  const context=vm.createContext({requestJson});
  vm.runInContext(edmentumSource,context);
  return context;
}
test('Edmentum sends unique item IDs from assessment and practice manifests',async()=>{
  const calls=[];
  const fixture=edmentumFixture(async(host,path,payload)=>{calls.push({path,ids:Array.from(payload.questionIds)});return {answers:[]};});
  await fixture.fetchEdmentumAnswers({}, {ItemSummaries:[{ItemId:42},{ItemId:null}],Elements:[{ItemId:'42'},{ItemId:43},{ItemId:''}]});
  assert.deepEqual(calls,[{path:'/api/answers/edmentum/fetch',ids:['42','43']}]);
  await fixture.fetchEdmentumAnswers({},null);
  assert.equal(calls.length,1);
});
test('Edmentum matches complete string and numeric IDs without partial or missing matches',()=>{
  const fixture=edmentumFixture(async()=>({answers:[]}));
  const answers=[{questionId:42},{questionId:'43'},{questionId:null},null];
  assert.deepEqual(Array.from(fixture.selectEdmentumAnswers(answers,'42')),[answers[0]]);
  assert.deepEqual(Array.from(fixture.selectEdmentumAnswers(answers,43)),[answers[1]]);
  for(const id of [null,'','42junk'])assert.equal(fixture.selectEdmentumAnswers(answers,id).length,0);
});
test('Edmentum rejects malformed backend answer lists',async()=>{
  const fixture=edmentumFixture(async()=>({answers:{questionId:42}}));
  await assert.rejects(fixture.fetchEdmentumAnswers({}, {Elements:[{ItemId:42}]}),/Invalid answer list/);
});
