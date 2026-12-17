const el=id=>document.getElementById(id);
let session=null;
async function api(path,body,method='POST') {
  const headers={};if(body!==undefined)headers['Content-Type']='application/json';
  if(session?.sessionToken)headers.Authorization='Bearer '+session.sessionToken;
  const response=await fetch(path,{method,headers,...(body!==undefined?{body:JSON.stringify(body)}:{})});
  const data=await response.json();
  if(!response.ok||data.error)throw Object.assign(new Error(data.message||'Request failed.'),{status:response.status});
  return data;
}
function clearSession() {
  session=null;sessionStorage.removeItem('custom-backend-session');
  el('read-button').disabled=true;el('logout').hidden=true;el('remove-service').hidden=true;
  el('output').hidden=true;el('output').textContent='';
}
function showSession(data) {
  el('read-button').disabled=!data.features.includes('answers:extract');
  el('logout').hidden=false;el('remove-service').hidden=!data.isService;
  el('license-status').textContent=`Active for ${data.platform} / ${data.userId} · ${data.isService?'Service':'Normal'} · ${data.expiresAt?'Expires '+new Date(data.expiresAt).toLocaleString():'Lifetime'}`;
}
el('activate').addEventListener('submit',async event=>{
  event.preventDefault();el('activate-button').disabled=true;
  clearSession();
  try {
    const data=await api('/api/auth/redeem',{key:el('key').value.trim(),userId:el('user').value.trim(),platform:el('platform').value});
    session=data;sessionStorage.setItem('custom-backend-session',JSON.stringify({sessionToken:data.sessionToken}));
    el('key').value='';showSession(data);
  }catch(error){el('license-status').textContent=error.message;}
  finally{el('activate-button').disabled=false;}
});
el('logout').addEventListener('click',async()=>{
  try{await api('/api/auth/logout',{});}catch{}
  clearSession();el('license-status').textContent='Signed out. Your key remains locked to your user ID.';
});
el('remove-service').addEventListener('click',async()=>{
  try{const data=await api('/api/auth/remove-service',{userId:session.userId,platform:session.platform});clearSession();el('license-status').textContent=data.message;}
  catch(error){el('license-status').textContent=error.message;}
});
el('reader').addEventListener('submit',async event=>{
  event.preventDefault();el('read-button').disabled=true;el('output').hidden=true;
  try {
    const activityRes=JSON.parse(el('activity').value);
    const data=await api('/api/answers/learnosity',{activityRes});
    el('status').textContent=`${data.summary.answered} answered · ${data.summary.unresolved} unresolved`+(data.ai?.status==='error'?' · '+data.ai.message:'');
    el('output').textContent=JSON.stringify(data,null,2);el('output').hidden=false;
  }catch(error){el('status').textContent=error.message;if(error.status===401||error.status===403){clearSession();el('license-status').textContent=error.message;}}
  finally{el('read-button').disabled=!session?.features?.includes('answers:extract');}
});
(async()=>{
  try{session=JSON.parse(sessionStorage.getItem('custom-backend-session'));if(session?.sessionToken){const data=await api('/api/auth/session',undefined,'GET');session={...data,sessionToken:session.sessionToken};showSession(data);}}
  catch{clearSession();el('license-status').textContent='Activate your license to continue.';}
})();
