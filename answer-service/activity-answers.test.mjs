import test from 'node:test';
import assert from 'node:assert/strict';
import {ActivityInputError, extractActivityAnswers,SUPPORTED_TYPES} from './activity-answers.mjs';

const question = (overrides = {}) => ({
  type:'mcq', metadata:{sheet_reference:'fixture-question'},
  options:[{value:'0', label:'First choice'}, {value:'1', label:'Second choice'}],
  validation:{valid_response:{score:1, value:['1']}},
  ...overrides,
});
const activity = questions => ({data:{apiActivity:{questionsApiActivity:{questions}}}});

test('extracts the accepted MCQ option using the client question reference', () => {
  const result = extractActivityAnswers(activity([question()]));
  assert.deepEqual(result.answers, [{questionId:'fixture-question', type:'mcq', answerValues:['1']}]);
  assert.deepEqual(result.summary, {questions:1, answered:1, unresolved:0});
});
test('deduplicates question copies across the two activity representations', () => {
  const response = activity([question()]);
  response.data.apiActivity.items = [{questions:[question()]}];
  assert.equal(extractActivityAnswers(response).answers.length, 1);
});
test('reads item-only responses and nested response wrappers', () => {
  const response = {data:{apiActivity:{items:[{questions:[question()]}]}}};
  const result = extractActivityAnswers({activityRes:{responseText:JSON.stringify(response)}});
  assert.equal(result.answers[0].questionId, 'fixture-question');
});
test('missing validation remains unresolved without inventing an answer', () => {
  const result = extractActivityAnswers(activity([question({validation:undefined})]));
  assert.deepEqual(result.answers, []);
  assert.equal(result.unresolved[0].reason, 'missing_validation');
});
test('a copy with explicit validation can complete a copy that lacks it', () => {
  const response = activity([question({validation:undefined})]);
  response.data.apiActivity.items = [{questions:[question()]}];
  assert.equal(extractActivityAnswers(response).answers.length, 1);
});
test('conflicting accepted answers are reported instead of silently choosing one', () => {
  const response = activity([question()]);
  response.data.apiActivity.items = [{questions:[question({validation:{valid_response:{score:1, value:['0']}}})]}];
  const result = extractActivityAnswers(response);
  assert.equal(result.answers.length, 0);
  assert.equal(result.unresolved[0].reason, 'conflicting_validation');
});
test('uses the highest explicitly scored alternative and accepts numeric option IDs', () => {
  const result = extractActivityAnswers(activity([question({validation:{valid_response:{score:0, value:['0']}, alt_responses:[{score:2, value:[1]}]}})]));
  assert.deepEqual(result.answers[0].answerValues, ['1']);
});
test('does not accept a validation option that is absent from the question', () => {
  const result = extractActivityAnswers(activity([question({validation:{valid_response:{score:1, value:['missing']}}})]));
  assert.equal(result.unresolved[0].reason, 'answer_option_missing');
});
test('preserves nested text responses, numeric zero and all text blank positions', () => {
  const result = extractActivityAnswers(activity([question({type:'clozetext', validation:{valid_response:{score:1, value:[[{value:'alpha'}, {value:'alternative'}], [{value:0}], '']}}})]));
  assert.deepEqual(result.answers[0].answerValues, ['alpha', '0', '']);
});
test('unknown question types and zero-score answers stay unresolved', () => {
  const result = extractActivityAnswers(activity([
    question({metadata:{sheet_reference:'unsupported'}, type:'unknown-widget'}),
    question({metadata:{sheet_reference:'unscored'}, validation:{valid_response:{score:0,value:['1']}}}),
  ]));
  assert.deepEqual(result.unresolved.map(question => question.reason), ['unsupported_type','missing_scored_response']);
});
test('missing IDs are reported and response_id can be used when metadata is absent', () => {
  const result = extractActivityAnswers(activity([question({metadata:undefined, response_id:'response-fixture'}), question({metadata:undefined})]));
  assert.equal(result.answers[0].questionId, 'response-fixture');
  assert.equal(result.unresolved[0].reason, 'missing_question_reference');
});
test('rejects malformed JSON and unrelated payloads', () => {
  for (const input of ['{', null, {}, {activityRes:{unrelated:[]}}]) {
    assert.throws(() => extractActivityAnswers(input), ActivityInputError);
  }
});
test('matrix, matching, classification, highlight and ordering retain their complete response structure',()=>{
  const values={association:['France','Australia'],classification:[[0,2],[1]],clozeassociation:['one','two'],imageclozeassociation:['a'],imageclozeassociationV2:['b'],choicematrix:[[1],[0,2]],tokenhighlight:[1,3],orderlist:[2,0,1],sortlist:[1,0]};
  for(const [type,value]of Object.entries(values)){
    const result=extractActivityAnswers({questions:[{reference:'q',type,validation:{valid_response:{score:1,value}}}]});
    assert.deepEqual(result.answers[0].answerValues,value,type);
  }
});
test('every declared parser handles its documented scalar or structured validation form',()=>{
  for(const type of SUPPORTED_TYPES){
    const value=type==='graphplotting'?[{type:'point',coords:{x:1,y:2}}]:type==='classification'||type==='choicematrix'?[[0],[1]]:type==='orderlist'||type==='sortlist'||type==='tokenhighlight'?[1,0]:['accepted'];
    const result=extractActivityAnswers({questions:[{reference:'q',type,validation:{valid_response:{score:1,value}}}]});
    assert.equal(result.answers.length,1,type);assert.equal(result.unresolved.length,0,type);
  }
});
test('omitted validation scores use the documented default and response IDs can be keyed in a map',()=>{
  const result=extractActivityAnswers({questions:{q:{type:'shorttext',validation:{valid_response:{value:'accepted'}}}}});
  assert.deepEqual(result.answers,[{questionId:'q',type:'shorttext',answerValues:['accepted']}]);
});
test('unrecognized widget types still preserve explicit response data without claiming the UI can apply it',()=>{
  const response={points:[{x:1,y:2}]};
  const result=extractActivityAnswers({questions:[{reference:'graph',type:'drawing',validation:{valid_response:{score:1,value:response}}}]});
  assert.equal(result.answers.length,0);assert.equal(result.unresolved[0].reason,'unsupported_type');
  assert.deepEqual(result.parsedResponses,[{questionId:'graph',type:'drawing',response}]);
});
test('modern and legacy graph validation resolve line anchors into drawable shapes',()=>{
  const composition=[{id:'a',type:'point',subElement:true,coords:{x:0,y:-8}},{id:'b',type:'point',subElement:true,coords:{x:4,y:0}},{type:'line',subElementsIds:{startPoint:'a',endPoint:'b'}}];
  for(const validation of [{valid_response:{score:1,value:composition}},{valid_responses:[composition],valid_score:'1'},{valid_response:[composition],valid_score:'1'}]){
    const result=extractActivityAnswers({questions:[{reference:'graph',type:'graphplotting',validation}]});
    assert.deepEqual(result.answers[0].answerValues,[{type:'line',points:[{x:0,y:-8},{x:4,y:0}]}]);assert.equal(result.unresolved.length,0);
  }
});
test('invalid graph geometry remains unresolved with a specific reason',()=>{
  const result=extractActivityAnswers({questions:[{reference:'g',type:'graphplotting',validation:{valid_response:{value:[{type:'line',subElementsIds:{startPoint:'missing',endPoint:'also-missing'}}]}}}]});
  assert.equal(result.answers.length,0);assert.equal(result.unresolved[0].reason,'invalid_graph_reference');
});

test('reads keyed question records at every supported activity nesting level',()=>{
  const entry=question({metadata:undefined,reference:undefined});
  for(const input of [
    {questionsApiActivity:{questions:{q:entry}}},
    {items:[{questions:{q:entry}}]},
    {items:{item:{questions:{q:entry}}}},
  ]){
    const result=extractActivityAnswers(input);
    assert.deepEqual(result.answers,[{questionId:'q',type:'mcq',answerValues:['1']}]);
    assert.equal(result.unresolved.length,0);
  }
});

test('equivalent MCQ sets in different orders do not conflict across copies',()=>{
  const first=question({validation:{valid_response:{value:['1','0']}}});
  const second=question({validation:{valid_response:{value:['0','1','0']}}});
  const result=extractActivityAnswers({questions:[first],items:[{questions:[second]}]});
  assert.equal(result.answers.length,1);
  assert.deepEqual(result.answers[0].answerValues,['1','0']);
  assert.equal(result.unresolved.length,0);
});

test('reversed blank positions still conflict, and malformed map entries stay unresolved',()=>{
  const result=extractActivityAnswers({questions:[
    question({type:'clozetext',validation:{valid_response:{value:['first','second']}}}),
    question({type:'clozetext',validation:{valid_response:{value:['second','first']}}}),
  ]});
  assert.equal(result.answers.length,0);
  assert.equal(result.unresolved[0].reason,'conflicting_validation');
  assert.equal(extractActivityAnswers({questionsApiActivity:{questions:{q:null}}}).unresolved[0].reason,'invalid_question');
});

test('question count limit also applies to nested keyed records',()=>{
  const entries=Object.fromEntries(Array.from({length:10001},(_,index)=>['q'+index,question()]));
  assert.throws(()=>extractActivityAnswers({questionsApiActivity:{questions:entries}}),ActivityInputError);
});
