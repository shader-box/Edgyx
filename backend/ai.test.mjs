import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {createAiProvider,loadAiProvider} from './ai-provider.mjs';
import {createAnswerGenerator} from './ai-answers.mjs';
import {LicenseStore} from './license-store.mjs';
import {createBackendServer} from './server.mjs';

const entry=(id='q',extra={})=>({reference:id,type:'mcq',stimulus:'What is 2 + 2?',options:[{value:'a',label:'3'},{value:'b',label:'4'}],...extra});
const completion=answers=>({message:{content:JSON.stringify({answers})}});
const answer=(questionId='q',value=['b'])=>({questionId,responseJson:JSON.stringify(value)});
const classic={question:{id:'q',context:{text:['What is 2 + 2?']},answers:[{id:'a',type:'radio',text:'3'},{id:'b',type:'radio',text:'4'}]}};

// Only the cloud transport is substituted. Production always calls the official Puter SDK.
test('provider sends strict JSON options and falls back after a missing model',async()=>{
  const calls=[];
  const provider=createAiProvider({models:['missing','working'],delay:async()=>{},chat:async(messages,options)=>{
    calls.push(options);if(calls.length===1)throw {status:404};return completion([answer()]);
  }});
  const result=await provider.generate([{role:'user',content:'test'}],{type:'object'});
  assert.equal(result.model,'working');assert.equal(calls.length,2);
  assert.equal(calls[1].outputFormat.strict,true);assert.equal(calls[1].stream,false);
  assert.equal(calls[1].testMode,undefined);assert.equal(calls[1].max_tokens,1600);
});

test('provider does not retry credentials, quota exhaustion, or long rate-limit delays',async()=>{
  for(const [failure,code]of [[{status:401},'ai_credentials'],[{code:'insufficient_funds'},'ai_quota_exhausted'],[{status:429,response:{headers:new Headers({'Retry-After':'60'})}},'ai_rate_limited']]){
    let calls=0;
    const provider=createAiProvider({delay:async()=>{},chat:async()=>{calls++;throw failure;}});
    await assert.rejects(provider.generate([],{}),error=>error.code===code);
    assert.equal(calls,1);
  }
});

test('timeouts, caller cancellation, and invalid JSON have explicit provider errors',async()=>{
  const provider=createAiProvider({timeoutMs:15,chat:()=>new Promise(()=>{})});
  await assert.rejects(provider.generate([],{}),error=>error.code==='ai_timeout');
  const controller=new AbortController();controller.abort();
  await assert.rejects(provider.generate([],{},{signal:controller.signal}),error=>error.code==='ai_timeout');
  const invalid=createAiProvider({chat:async()=>({message:{content:'not JSON'}})});
  await assert.rejects(invalid.generate([],{}),error=>error.code==='ai_invalid_response');
});

test('concurrent cloud calls are bounded',async()=>{
  const releases=[];
  const provider=createAiProvider({chat:()=>new Promise(resolve=>releases.push(resolve))});
  const first=provider.generate([],{}),second=provider.generate([],{});
  await assert.rejects(provider.generate([],{}),error=>error.code==='ai_busy');
  for(const resolve of releases)resolve(completion([]));await Promise.all([first,second]);
});

test('activity fallback preserves explicit validation and sends only missing question content',async()=>{
  let sent;
  const generator=createAnswerGenerator(createAiProvider({chat:async messages=>{sent=messages;return completion([answer('missing')]);}}));
  const result=await generator.learnosity({activityRes:{questions:[entry('known',{validation:{valid_response:{value:['a']}}}),entry('missing')]},questionContext:{missing:{passage:'Useful context',authToken:'PRIVATE_TOKEN',userId:'PRIVATE_USER'}},components:{text:'x<sup>2</sup>',password:'PRIVATE_PASSWORD'}},'owner');
  assert.equal(result.summary.answered,2);assert.equal(result.ai.generated,1);
  assert.deepEqual(result.answers.find(item=>item.questionId==='known').answerValues,['a']);
  const payload=JSON.parse(sent[1].content);
  assert.equal(payload.questions.length,1);assert.equal(payload.questions[0].questionId,'missing');
  assert.match(payload.questions[0].components.text,/x\^\(2\)/);
  assert.ok(!JSON.stringify(sent).includes('PRIVATE_'));
});

test('AI values pass the existing parser and reject invalid MCQ selections',async()=>{
  for(const value of [['invented'],['a','b'],['b','b'],[{}],true,null]){
    const generator=createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('q',value)])}));
    const result=await generator.learnosity({questions:[entry()]},'owner');
    assert.equal(result.answers.length,0);assert.equal(result.unresolved.length,1);
  }
});

test('scalar single-choice and single-blank model responses normalize without weakening validation',async()=>{
  const generator=createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('q','b')])}));
  assert.deepEqual((await generator.classic(classic,'owner')).answerIds,['b']);
  assert.deepEqual((await generator.learnosity({questions:[entry()]},'owner')).answers[0].answerValues,['b']);
  const text=createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('q',0)])}));
  const single=await text.learnosity({questions:[entry('q',{type:'clozetext',template:'{{response}}'})]},'owner');
  assert.deepEqual(single.answers[0].answerValues,['0']);
  const multi=await text.learnosity({questions:[entry('q',{type:'clozetext',template:'{{response}} {{response}}'})]},'owner');
  assert.equal(multi.answers.length,0);
});

test('unscored longtext claims include the visible topic and receive writing instructions',async()=>{
  let sent;
  const claim='Individual freedoms should be protected through clear limits on security measures.';
  const generator=createAnswerGenerator(createAiProvider({chat:async messages=>{sent=messages;return completion([answer('claim',claim)]);}}));
  const input={questions:[entry('claim',{type:'longtextV2',stimulus:'Write a clear claim that responds to this writing prompt.',validation:{scoring_type:'manual'}})],questionContext:{claim:{question:'Should individual freedoms be sacrificed in the name of national security?',passage:''}}};
  const result=await generator.learnosity(input,'owner');
  assert.deepEqual(result.answers[0].answerValues,[claim]);assert.equal(result.ai.generated,1);assert.equal(result.unresolved.length,0);
  assert.match(sent[0].content,/several valid positions/);
  assert.match(JSON.parse(sent[1].content).questions[0].context.question,/national security/);
});

test('blank manual writing validation uses AI and an abstention identifies the actual AI outcome',async()=>{
  const question=entry('claim',{type:'longtextV2',validation:{valid_response:{value:['']}}});
  const solved=await createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('claim','A defensible claim.')])})).learnosity({questions:[question]},'owner');
  assert.equal(solved.answers[0].answerValues[0],'A defensible claim.');
  const unresolved=await createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('claim',null)])})).learnosity({questions:[question]},'owner');
  assert.equal(unresolved.unresolved[0].reason,'ai_no_answer');assert.equal(unresolved.unresolved[0].validationReason,'empty_response');
});

test('empty validation routes MCQ, dropdown and structured questions to AI',async()=>{
  for(const [extra,value]of [
    [{multiple_responses:true},['a','b']],
    [{type:'clozedropdown',template:'{{response}}',possible_responses:[['red','blue']]},['blue']],
    [{type:'association',possible_responses:['France']},['France']],
    [{type:'graphplotting'},[{type:'point',coords:{x:1,y:2}}]],
  ]){
    let calls=0;
    const generator=createAnswerGenerator(createAiProvider({chat:async()=>{calls++;return completion([answer('q',value)]);}}));
    const result=await generator.learnosity({questions:[entry('q',{...extra,validation:{valid_response:{score:1,value:[]}}})]},'owner');
    assert.equal(calls,1,extra.type??'mcq');assert.equal(result.ai.attempted,1);
    const expected=extra.type==='graphplotting'?[{type:'point',points:[{x:1,y:2}]}]:value;
    assert.deepEqual(result.answers[0].answerValues,expected);assert.equal(result.unresolved.length,0);
  }
});

test('malformed or obsolete validation can use AI while conflicting accepted answers remain unresolved',async()=>{
  let calls=0;
  const generator=createAnswerGenerator(createAiProvider({chat:async()=>{calls++;return completion([answer()]);}}));
  for(const value of [[{unexpected:true}],['removed-option']]){
    const result=await generator.learnosity({questions:[entry('q',{validation:{valid_response:{value}}})]},'owner');
    assert.deepEqual(result.answers[0].answerValues,['b']);
  }
  const before=calls;
  const conflict=await generator.learnosity({questions:[entry('q',{validation:{valid_response:{value:['a']}}}),entry('q',{validation:{valid_response:{value:['b']}}})]},'owner');
  assert.equal(calls,before);assert.equal(conflict.unresolved[0].reason,'conflicting_validation');
});

test('an empty-key outline checklist selects a real option without calling AI',async()=>{
  const question=entry('q',{stimulus:'What did you include in your outline? Check all that apply.',multiple_responses:true,options:[{value:'a',label:'I included my thesis statement.'},{value:'b',label:'I created topic sentences.'}],validation:{valid_response:{value:[]}}});
  const generator=createAnswerGenerator(createAiProvider({chat:async()=>{throw Error('An empty-key self-check must not call AI.');}}));
  const result=await generator.learnosity({questions:[question]},'owner');
  assert.equal(result.ai.attempted,0);assert.equal(result.unresolved.length,0);
  assert.equal(result.answers[0].source,'unscored-random');assert.equal(result.answers[0].answerValues.length,1);
  assert.ok(['a','b'].includes(result.answers[0].answerValues[0]));
  assert.deepEqual((await generator.learnosity({questions:[question]},'owner')).answers[0].answerValues,result.answers[0].answerValues);
  const supplied=await createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('q',['a','b'])])})).learnosity({questions:[{...question,validation:undefined}],questionContext:{q:{ownWork:'The supplied outline contains a thesis statement and topic sentences.'}}},'owner');
  assert.deepEqual(supplied.answers[0].answerValues,['a','b']);assert.equal(supplied.unresolved.length,0);
});

test('a personal checklist does not block AI generation for another question on the page',async()=>{
  const reflection=entry('self',{stimulus:'What did you include in your outline?',multiple_responses:true,options:[{value:'a',label:'I included a thesis.'}],validation:{valid_response:{value:[]}}});
  let count;
  const generator=createAnswerGenerator(createAiProvider({chat:async messages=>{count=JSON.parse(messages[1].content).questions.length;return completion([answer('fact')]);}}));
  const result=await generator.learnosity({questions:[reflection,entry('fact',{validation:{valid_response:{value:[]}}})]},'owner');
  assert.equal(count,1);assert.equal(result.ai.attempted,1);assert.equal(result.ai.generated,1);
  assert.ok(result.answers.some(item=>item.questionId==='fact'&&item.source==='ai'));
  assert.ok(result.answers.some(item=>item.questionId==='self'&&item.source==='unscored-random'));assert.equal(result.unresolved.length,0);
});

test('random checklist selection respects authored minimums and works without a cloud provider',async()=>{
  const question=entry('self',{stimulus:'What did you include in your outline?',multiple_responses:true,min_selection:2,max_selection:2,options:[{value:'a',label:'I included a thesis.'},{value:'b',label:'I added evidence.'},{value:'c',label:'I wrote a conclusion.'}],validation:{valid_response:{score:1,value:[]}}});
  const result=await createAnswerGenerator(null).learnosity({questions:[question]},'owner');
  assert.equal(result.summary.answered,1);assert.equal(result.ai.attempted,0);
  const values=result.answers[0].answerValues;
  assert.equal(values.length,2);assert.equal(new Set(values).size,2);assert.ok(values.every(value=>['a','b','c'].includes(value)));
});

test('multi-select, text blanks, matrix indexes, and graph geometry retain their response forms',async()=>{
  const cases=[
    [entry('q',{multiple_responses:true,min_selection:2}),['a','b']],
    [entry('q',{type:'clozetext',template:'{{response}} and {{response}}'}),['0','second']],
    [entry('q',{type:'choicematrix',stems:['First','Second']}),[[0],[1]]],
    [entry('q',{type:'graphplotting'}),[{type:'line',points:[{x:0,y:-8},{x:4,y:0}]}]],
  ];
  for(const [question,value]of cases){
    const generator=createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('q',value)])}));
    const result=await generator.learnosity({questions:[question]},'owner');
    assert.equal(result.summary.answered,1,question.type);assert.deepEqual(result.answers[0].answerValues,value);
  }
});

test('invalid positions, indices and degenerate geometry remain unresolved',async()=>{
  for(const [type,value,extra]of [
    ['clozetext',['one'],{template:'{{response}} {{response}}'}],
    ['choicematrix',[[8]],{stems:['row']}],
    ['classification',[[0],[0]],{possible_responses:['a','b']}],
    ['graphplotting',[{type:'line',points:[{x:1,y:1},{x:1,y:1}]}],{}],
  ]){
    const generator=createAnswerGenerator(createAiProvider({chat:async()=>completion([answer('q',value)])}));
    assert.equal((await generator.learnosity({questions:[entry('q',{type,...extra})]},'owner')).answers.length,0,type);
  }
});

test('bad, duplicate and unknown model references cannot enter the answer list',async()=>{
  for(const items of [[answer('unknown')],[answer(),answer()],[{questionId:'q',responseJson:'broken'}]]){
    const generator=createAnswerGenerator(createAiProvider({chat:async()=>completion(items)}));
    const result=await generator.learnosity({questions:[entry()]},'owner');
    assert.equal(result.answers.length,0);assert.equal(result.ai.code,'ai_invalid_response');
  }
});

test('cache includes owner and question content and coalesces repeated requests',async()=>{
  let calls=0;
  const generator=createAnswerGenerator(createAiProvider({chat:async()=>{calls++;return completion([answer()]);}}));
  const input={questions:[entry()]};
  await Promise.all([generator.learnosity(input,'owner'),generator.learnosity(input,'owner')]);
  await generator.learnosity(input,'owner');assert.equal(calls,1);
  await generator.learnosity(input,'another-owner');assert.equal(calls,2);
  await generator.learnosity({questions:[entry('q',{stimulus:'Changed content'})]},'owner');assert.equal(calls,3);
});

test('no provider leaves valid activity answers intact and explains missing generation',async()=>{
  const generator=createAnswerGenerator(null);
  const result=await generator.learnosity({questions:[entry()]},'owner');
  assert.equal(result.ai.code,'ai_not_configured');assert.equal(result.unresolved.length,1);
  await assert.rejects(generator.classic(classic,'owner'),error=>error.code==='ai_not_configured');
  const known=await generator.learnosity({questions:[entry('q',{validation:{valid_response:{value:['b']}}})]},'owner');
  assert.equal(known.answers.length,1);assert.equal(known.ai,undefined);
});

test('classic route returns only existing choice IDs and requires actual question content',async()=>{
  const generator=createAnswerGenerator(createAiProvider({chat:async()=>completion([answer()])}));
  assert.deepEqual((await generator.classic(classic,'owner')).answerIds,['b']);
  await assert.rejects(generator.classic({questionIds:['q']},'owner'),error=>error.code==='invalid_question');
  await assert.rejects(generator.classic({question:{...classic.question,answers:[]}},'owner'),error=>error.code==='unsupported_question');
});

test('real HTTP generation requires a valid license and reaches the provider adapter',async t=>{
  let calls=0;
  const provider=createAiProvider({chat:async()=>{calls++;return completion([answer()]);}});
  const store=new LicenseStore(),server=createBackendServer({store,adminKey:randomBytes(32).toString('base64url'),aiProvider:provider});
  server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));store.close();});
  const origin='http://127.0.0.1:'+server.address().port;
  const post=(route,body,token)=>fetch(origin+route,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
  assert.equal((await post('/api/answers/quick',classic)).status,401);assert.equal(calls,0);
  const issued=store.createLicense({keyType:'normal'}),session=store.redeem({key:issued.key,userId:'fixture-user',platform:'edgenuity'});
  const response=await post('/api/answers/quick',classic,session.sessionToken);
  assert.equal(response.status,200);assert.deepEqual((await response.json()).answerIds,['b']);
  const activity=await post('/api/answers/learnosity',{activityRes:{questions:[entry()]}},session.sessionToken);
  assert.equal((await activity.json()).ai.generated,1);assert.equal(calls,2);
  store.revokeLicense(issued.license.id);
  assert.equal((await post('/api/answers/quick',classic,session.sessionToken)).status,401);assert.equal(calls,2);
});

test('empty environment and absent configuration do not construct a cloud client',async()=>{
  assert.equal(await loadAiProvider(new URL('nonexistent-data/',import.meta.url),{}),null);
});
