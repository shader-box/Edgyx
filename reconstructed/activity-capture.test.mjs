import test from 'node:test';
import assert from 'node:assert/strict';
import {installActivityCapture,createActivityInbox} from './activity-capture.js';

const url='https://items.learnosity.com/v2026.1.LTS/activity?&a=get&c=fixture';
const activity={data:{apiActivity:{questionsApiActivity:{questions:[{type:'mcq',reference:'q',validation:{valid_response:{score:1,value:['b']}}}]}}}};
function pageFixture() {
  const messages=[],events=new Map(),parent={postMessage:(data,origin)=>messages.push({data:JSON.parse(data),origin})};parent.parent=parent;
  class XHR extends EventTarget {
    open(method,url){this.url=url;this.method=method;}
    send(body){this.body=body;}
    finish(body,{status=200,json=false}={}){this.status=status;this.responseType=json?'json':'';this.response=body;this.responseText=typeof body==='string'?body:JSON.stringify(body);this.dispatchEvent(new Event('load'));}
  }
  const page={parent,XMLHttpRequest:XHR,location:new URL('https://items.learnosity.com/v2026.1.LTS/xdomain'),document:{referrer:'https://student.ex.edgenuity.com/learning/',querySelectorAll:()=>[]},console,
    addEventListener:(name,fn)=>{if(!events.has(name))events.set(name,[]);events.get(name).push(fn);},
    emit:event=>(events.get('message')??[]).forEach(fn=>fn(event)),
    postMessage:(data,origin)=>messages.push({data:JSON.parse(data),origin}),
  };
  return {page,messages,XHR};
}
test('XHR activity?a=get is captured without changing the page request or its body',()=>{
  const {page,messages,XHR}=pageFixture();installActivityCapture(page);
  const xhr=new XHR();xhr.open('POST',url);xhr.send('existing-signed-request');xhr.finish(activity);
  assert.equal(xhr.body,'existing-signed-request');assert.equal(xhr.url,url);
  assert.ok(messages.length);assert.equal(messages[0].data.type,'nexusActivityResponse');
  assert.deepEqual(JSON.parse(messages[0].data.responseText),activity);
  assert.ok(messages.every(message=>message.origin!=='*'));
});
test('fetch returns the original promise and leaves the response readable by the page',async()=>{
  const {page,messages}=pageFixture();
  const response=new Response(JSON.stringify(activity)),promise=Promise.resolve(response);
  let calls=0;page.fetch=()=>{calls++;return promise;};installActivityCapture(page);
  const returned=page.fetch(url);assert.equal(returned,promise);assert.deepEqual(await(await returned).json(),activity);
  await new Promise(resolve=>setTimeout(resolve,20));
  assert.equal(calls,1);assert.ok(messages.length);
});
test('unrelated requests, failed responses and malformed bodies are not relayed',()=>{
  const {page,messages,XHR}=pageFixture();installActivityCapture(page);
  for(const endpoint of ['https://items.learnosity.com/v2026.1.LTS/questionresponses?a=get','https://foreign.invalid/activity?a=get',url.replace('a=get','a=save')]){
    const xhr=new XHR();xhr.open('POST',endpoint);xhr.send('unchanged');xhr.finish(activity);
  }
  const xhr=new XHR();xhr.open('POST',url);xhr.send();xhr.finish(activity,{status:500});xhr.finish('invalid-json');
  assert.equal(messages.length,0);
});
test('reused XHR uses its current URL and JSON responses; early responses can be replayed to a platform',()=>{
  const {page,messages,XHR}=pageFixture();const capture=installActivityCapture(page);assert.equal(installActivityCapture(page),capture);
  const xhr=new XHR();xhr.open('POST',url);xhr.send();xhr.open('POST',url+'&s=current');xhr.send();xhr.finish(activity,{json:true});
  assert.ok(messages.every(message=>message.data.url.endsWith('s=current')));
  const replay=[];page.emit({origin:'https://student.ex.edgenuity.com',source:{postMessage:(data,origin)=>replay.push({data:JSON.parse(data),origin})},data:{type:'nexusActivityCaptureReady'}});
  assert.equal(replay.length,1);assert.equal(replay[0].origin,'https://student.ex.edgenuity.com');
  page.emit({origin:'https://foreign.invalid',source:{postMessage:()=>assert.fail('Foreign replay')},data:{type:'nexusActivityCaptureReady'}});
});
test('parent inbox retains early activity responses, deduplicates them and rejects foreign senders',async()=>{
  const {page}=pageFixture();page.location=new URL('https://student.ex.edgenuity.com/');
  const inbox=createActivityInbox(page),data={type:'nexusActivityResponse',url,responseText:JSON.stringify(activity)};
  page.emit({origin:'https://foreign.invalid',source:{},data});
  const source={};page.emit({origin:'https://items.learnosity.com',source,data:JSON.stringify(data)});
  const received=[];const unsubscribe=inbox.subscribe(event=>received.push(event));
  page.emit({origin:'https://items.learnosity.com',source,data:JSON.stringify(data)});
  assert.equal(received.length,1);assert.equal(received[0].source,source);assert.deepEqual(received[0].data,data);
  unsubscribe();
});
