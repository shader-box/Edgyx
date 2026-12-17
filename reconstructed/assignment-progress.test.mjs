import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('./module.js',import.meta.url),'utf8');
const assignment=source.slice(source.indexOf('async function handleQuestions('),source.indexOf('/* n2li_B'));
async function runAssignment({applied=true,response={answers:[{questionId:'fixture'}]}}={}) {
  const timers=new Map(),progress=[],notices=[],requests=[];
  let sequence=0;
  const host={GM_getValue:(name,fallback)=>fallback};
  const frame={contentDocument:{querySelector:()=>null},contentWindow:{}};
  const context=vm.createContext({
    host,frame,autoAssignmentGuessUnknownSetting:'guessing',
    setTimeout(fn,delay){const id=++sequence;timers.set(id,{fn,delay});return id;},
    clearTimeout:id=>timers.delete(id),
    requestJson:async(host,path,payload)=>{requests.push({path,payload});return response;},
    locateQuestion:async()=>applied,
    helper223(){},helper358(){progress.push('check');return [];},
    helper356:async()=>progress.push('complete'),helper201:()=>true,
    showModal:(...args)=>notices.push(args),showToast(){},discordEvent(){},
    console:{error(){},warn(){}},
  });
  vm.runInContext(assignment,context);
  await context.handleQuestions(host,frame,[{id:'fixture'}],{});
  return {timers,progress,notices,requests};
}
test('assignment does not advance after a returned answer fails to apply',async()=>{
  const result=await runAssignment({applied:false});
  assert.deepEqual(result.progress,[]);
  assert.equal(result.timers.size,0);
  assert.equal(result.notices[0][0],'Answer Could Not Be Applied');
});
test('assignment successful application retains the existing progression path',async()=>{
  const result=await runAssignment();
  assert.deepEqual(result.progress,['check','complete']);
  assert.deepEqual([...result.timers.values()].map(timer=>timer.delay),[250]);
  assert.equal(result.notices.length,0);
  assert.equal(result.requests[0].payload.useAi,false);
});
test('malformed assignment responses stop progression and clear loading timers',async()=>{
  const result=await runAssignment({response:{answers:'invalid'}});
  assert.deepEqual(result.progress,[]);
  assert.equal(result.timers.size,0);
  assert.equal(result.notices.length,1);
});
