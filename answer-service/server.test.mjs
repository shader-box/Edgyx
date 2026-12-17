import test, {before, after} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {request as httpRequest} from 'node:http';
import vm from 'node:vm';
import {createAnswerServer} from './server.mjs';

let server, origin;
const payload = {data:{apiActivity:{questionsApiActivity:{questions:[{
  type:'mcq', metadata:{sheet_reference:'fixture-question'}, options:[{value:'a'}, {value:'b'}],
  validation:{valid_response:{score:1, value:['b']}},
}]}}}};
before(async () => {
  server = createAnswerServer({maxBodyBytes:2048});
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});
after(async () => {
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
});
const post = (body, headers = {}) => fetch(origin + '/api/answers/learnosity', {
  method:'POST', headers:{'Content-Type':'application/json', ...headers}, body,
});

test('local HTTP endpoint returns the extracted answer in client format', async () => {
  const response = await post(JSON.stringify({activityRes:payload}));
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.deepEqual(result.answers, [{questionId:'fixture-question', type:'mcq', answerValues:['b']}]);
  assert.equal(result.source, 'activity-validation');
});
test('missing validation returns an unresolved question through HTTP', async () => {
  const input = structuredClone(payload);
  delete input.data.apiActivity.questionsApiActivity.questions[0].validation;
  const response = await post(JSON.stringify(input));
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.answers.length, 0);
  assert.equal(result.unresolved[0].reason, 'missing_validation');
});
test('invalid JSON, content types, methods and routes have explicit responses', async () => {
  assert.equal((await post('{')).status, 400);
  assert.equal((await post('{}', {'Content-Type':'text/plain'})).status, 415);
  assert.equal((await fetch(origin + '/api/answers/learnosity')).status, 405);
  assert.equal((await fetch(origin + '/unknown')).status, 404);
});
test('oversized requests are rejected with and without a declared content length', async () => {
  assert.equal((await post('x'.repeat(4096))).status, 413);
  const status = await new Promise((resolve, reject) => {
    const request = httpRequest(origin + '/api/answers/learnosity', {method:'POST', headers:{'Content-Type':'application/json'}}, response => {
      response.resume();
      response.on('end', () => resolve(response.statusCode));
    });
    request.on('error', reject);
    request.write('x'.repeat(1200));
    request.end('x'.repeat(1200));
  });
  assert.equal(status, 413);
});
test('the service rejects foreign origins and host headers', async () => {
  assert.equal((await post(JSON.stringify(payload), {Origin:'https://foreign.invalid'})).status, 403);
  // fetch may replace Host; use the HTTP client to exercise the actual header check.
  const status = await new Promise((resolve, reject) => {
    const request = httpRequest(origin + '/health', {headers:{Host:'foreign.invalid'}}, response => {
      response.resume();
      response.on('end', () => resolve(response.statusCode));
    });
    request.on('error', reject);
    request.end();
  });
  assert.equal(status, 403);
});
test('health check and paste page are served locally', async () => {
  assert.equal((await (await fetch(origin + '/health')).json()).status, 'ok');
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Activity answer reader/);
  assert.match(response.headers.get('content-security-policy'), /script-src 'self'/);
});
test('the paste page submits JSON and renders the server result as text', async () => {
  const nodes = Object.fromEntries(['reader','submit','status','results','output','activity'].map(id => [id, {textContent:'', hidden:true, disabled:false}]));
  let submit;
  nodes.reader.addEventListener = (type, handler) => {submit = handler;};
  nodes.activity.value = JSON.stringify(payload);
  const script = await (await fetch(origin + '/app.js')).text();
  vm.runInNewContext(script, {document:{getElementById:id=>nodes[id]}, fetch:(path, options)=>fetch(origin+path, options)});
  await submit({preventDefault(){}});
  assert.equal(nodes.submit.disabled, false);
  assert.equal(nodes.results.hidden, false);
  assert.equal(nodes.status.textContent, '1 answered · 0 unresolved · 1 questions');
  assert.equal(JSON.parse(nodes.output.textContent).answers[0].questionId, 'fixture-question');
});
