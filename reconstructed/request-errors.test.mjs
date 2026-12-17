import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createRequestError,formatRequestError,parseResponseHeaders} from './request-errors.js';

test('headers retain an error ID regardless of raw formatting or case',()=>{
  assert.equal(parseResponseHeaders('Content-Type: application/json\r\nx-error-id: fixture-id')['X-Error-ID'],'fixture-id');
  assert.equal(parseResponseHeaders({'X-ERROR-ID':'fixture-id'})['x-error-id'],'fixture-id');
});
test('HTTP 400 details survive and modal text is escaped',()=>{
  const error=createRequestError('/api/answers/learnosity',{status:400,responseText:JSON.stringify({code:'invalid_activity',message:'Missing <activityRes>'}),responseHeaders:'x-error-id: fixture-id'});
  assert.equal(error.status,400);assert.equal(error.code,'invalid_activity');
  assert.match(formatRequestError(error),/HTTP 400/);
  assert.match(formatRequestError(error),/Missing &lt;activityRes&gt;/);
  assert.match(formatRequestError(error),/fixture-id/);
  assert.doesNotMatch(formatRequestError(error),/undefined|<activityRes>/);
});
for(const [file,end]of [['module.js','/* yc9rkd */'],['module-edmentum.js','/* hWQ7NLm */']]) {
  test(file+' preserves answer endpoint status, body message and headers',async()=>{
    const source=readFileSync(new URL(file,import.meta.url),'utf8');
    const requestSource=source.slice(source.indexOf('async function requestJson('),source.indexOf(end,source.indexOf('async function requestJson(')));
    const context=vm.createContext({requestCustomLearnosity:async()=>null,createRequestError,importKey:async()=>({}),encryptMessage:async()=>'fixture',loadProfile:async()=>({id:'fixture-user'}),decryptMessage:async()=>{throw Error('Plain server response');}});
    vm.runInContext(requestSource,context);
    const host={baseURL:'https://fixture.invalid',GM_xmlhttpRequest:request=>queueMicrotask(()=>request.onload({status:400,responseHeaders:'X-Error-ID: fixture-id',responseText:'{"message":"Activity data missing"}'}))};
    await assert.rejects(context.requestJson(host,'/api/answers/learnosity',{}),error=>error.status===400&&error.errorId==='fixture-id'&&error.message.includes('Activity data missing'));
  });
}
test('Learnosity failure modal reports an HTTP error without inventing an error ID',async()=>{
  const source=readFileSync(new URL('./module.js',import.meta.url),'utf8');
  const requestSource=source.slice(source.indexOf('async function getLearnosityAnswers('),source.indexOf('/* qGv71eT'));
  const error=createRequestError('/api/answers/learnosity',{status:400,responseText:'{"message":"Activity data missing"}'}),notices=[];
  const context=vm.createContext({formatRequestError,requestJson:async()=>{throw error;},showModal:(...args)=>notices.push(args)});
  vm.runInContext(requestSource,context);
  await assert.rejects(context.getLearnosityAnswers({}, {}, 1, {}));
  assert.match(notices[0][1],/HTTP 400/);
  assert.doesNotMatch(notices[0][1],/Error ID:|undefined/);
});
