const el=id=>document.getElementById(id);
let adminKey='';
async function api(path,body) {
  const response=await fetch('/api/admin/'+path,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+adminKey,...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});
  const data=await response.json();
  if(!response.ok||data.error)throw Error(data.message||'Request failed.');
  return data;
}
const report=error=>el('status').textContent=error.message;
function paragraph(parent,text){const node=document.createElement('p');node.textContent=text;parent.appendChild(node);}
function action(parent,label,handler,danger=false){const node=document.createElement('button');node.textContent=label;node.className=danger?'danger':'secondary';node.addEventListener('click',async()=>{node.disabled=true;try{await handler();await refresh();}catch(error){report(error);}finally{node.disabled=false;}});parent.appendChild(node);}
function displayKey(key){el('issued-key').value=key;el('new-key').hidden=false;el('issued-key').focus();el('issued-key').select();}
async function refresh() {
  const [licenseData,apiData]=await Promise.all([api('licenses'),api('api-keys')]);
  el('licenses').replaceChildren();
  for(const license of licenseData.licenses) {
    const row=document.createElement('div');row.className='entry';
    paragraph(row,`${license.label} · ${license.keyType} · ${license.status} · …${license.keyHint}`);
    paragraph(row,license.userId?`Locked to ${license.platform} / ${license.userId}`:'Not yet bound to a user');
    paragraph(row,license.expiresAt?'Expires '+new Date(license.expiresAt).toLocaleString():'Lifetime');
    if(!license.revokedAt){action(row,'Revoke',()=>api('licenses/'+license.id+'/revoke',{}),true);if(license.userId&&license.status!=='expired')action(row,'Reset user binding',()=>api('licenses/'+license.id+'/reset-binding',{}));if(license.expiresAt)action(row,'Extend 30 days',()=>api('licenses/'+license.id+'/renew',{durationDays:30}));}
    el('licenses').appendChild(row);
  }
  el('api-keys').replaceChildren();
  for(const key of apiData.apiKeys) {
    const row=document.createElement('div');row.className='entry';paragraph(row,`${key.label} · ${key.revokedAt?'revoked':'issued'} · …${key.keyHint}`);paragraph(row,key.scopes.join(', '));
    paragraph(row,key.expiresAt?'Expires '+new Date(key.expiresAt).toLocaleString():'No expiry');
    if(!key.revokedAt)action(row,'Revoke',()=>api('api-keys/'+key.id+'/revoke',{}),true);
    el('api-keys').appendChild(row);
  }
}
el('connect').addEventListener('submit',async event=>{event.preventDefault();adminKey=el('admin-key').value.trim();try{await refresh();el('controls').hidden=false;el('admin-key').value='';el('status').textContent='Connected.';}catch(error){adminKey='';el('controls').hidden=true;report(error);}});
el('issue-license').addEventListener('submit',async event=>{event.preventDefault();try{const userId=el('bind-user').value.trim();const data=await api('licenses',{label:el('label').value.trim(),keyType:el('kind').value,durationDays:Number(el('days').value),...(userId?{userId,platform:el('bind-platform').value}:{})});displayKey(data.key);await refresh();el('status').textContent='License issued.';}catch(error){report(error);}});
el('issue-api').addEventListener('submit',async event=>{event.preventDefault();try{const data=await api('api-keys',{label:el('api-label').value.trim(),durationDays:Number(el('api-days').value),scopes:['answers:extract']});displayKey(data.key);await refresh();el('status').textContent='Service API key issued.';}catch(error){report(error);}});
el('refresh').addEventListener('click',()=>refresh().catch(report));
