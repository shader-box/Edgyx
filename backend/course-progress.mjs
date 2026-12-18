import {BackendError} from './store-errors.mjs';

const statuses=new Set(['completed','bypassed','teacher_completed','current','pending','locked','failed','unknown']);
const invalid=()=>{throw new BackendError(400,'invalid_progress','Invalid course progress snapshot.');};
const text=(value,max=250)=>{if(typeof value!=='string'||value.length>max)invalid();return value.trim();};
export function validateCourseProgress(input,now=Date.now()){
  const enrollmentId=text(input.enrollmentId,64);
  if(!/^[a-z0-9-]{8,64}$/i.test(enrollmentId)||input.source!=='edgeex')invalid();
  const observedAt=input.observedAt??now;
  if(!Number.isSafeInteger(observedAt)||observedAt<now-86400000||observedAt>now+60000)invalid();
  const result={enrollmentId,source:'edgeex',observedAt,activities:[]};
  if(input.title!=null)result.title=text(input.title);
  for(const key of ['percent','completed','remaining','total'])if(input[key]!=null){
    const n=input[key];
    if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>(key==='percent'?100:100000)||(key!=='percent'&&!Number.isInteger(n)))invalid();
    result[key]=n;
  }
  if(result.completed!=null&&result.remaining!=null&&result.total!=null&&result.completed+result.remaining!==result.total)invalid();
  if(input.scannedAt!=null){if(input.scannedAt!==observedAt)invalid();result.scannedAt=observedAt;}
  if(!Array.isArray(input.activities)||input.activities.length>2000)invalid();
  for(const item of input.activities){
    if(!item||typeof item!=='object')invalid();
    const id=text(item.id,100);
    if(!/^[a-z0-9_-]+$/i.test(id)||!statuses.has(item.status))invalid();
    result.activities.push({id,title:text(item.title),lesson:text(item.lesson??''),unit:text(item.unit??''),status:item.status,detail:text(item.detail??'',500),observedAt});
  }
  if(input.current!==undefined){
    if(input.current!==null&&!result.activities.some(a=>a.id===input.current&&a.status==='current'))invalid();
    result.current=input.current;
  }
  return result;
}

export function mergeCourseProgress(previous,input,now=Date.now()){
  const result={...previous,enrollmentId:input.enrollmentId,source:'edgeex',activities:{...previous?.activities},updatedAt:now};
  if(input.observedAt>=(previous?.summaryAt??0)){
    for(const key of ['title','percent','completed','remaining','total','current'])if(input[key]!==undefined)result[key]=input[key];
    result.summaryAt=input.observedAt;
  }
  if(input.scannedAt)result.scannedAt=Math.max(input.scannedAt,result.scannedAt??0);
  for(const activity of input.activities){
    if(activity.observedAt>=(result.activities[activity.id]?.observedAt??0))result.activities[activity.id]=activity;
  }
  if(input.current!==undefined&&input.observedAt>=(previous?.summaryAt??0)){
    for(const [id,activity]of Object.entries(result.activities))if(activity.status==='current'&&id!==input.current)result.activities[id]={...activity,status:'unknown',detail:'Previously current. Awaiting a fresh activity status.'};
  }
  if(Object.keys(result.activities).length>4000)invalid();
  return result;
}
