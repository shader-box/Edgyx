import {BackendError} from './store-errors.mjs';

// Validate the bearer with the issuing platform before trusting its subject.
export async function verifyEdgenuityLogin(input,{fetchImpl=fetch,now=Date.now}={}) {
  const deny=()=>new BackendError(401,'platform_verification_failed','Sign in to Edgenuity again or activate with your key.');
  if(input?.platform!=='edgenuity'||typeof input.accessToken!=='string'||input.accessToken.length>12000)throw deny();
  let claims;
  try{
    const parts=input.accessToken.split('.');
    if(parts.length!==3)throw deny();
    claims=JSON.parse(Buffer.from(parts[1],'base64url').toString('utf8'));
  }catch{throw deny();}
  const userId=String(claims.userid??claims.userId??claims.UserId??'');
  if(!/^[a-zA-Z0-9-]{1,128}$/.test(userId)||userId!==String(input.userId)||!Number.isFinite(claims.exp)||claims.exp*1000<=now())throw deny();
  let url;
  if(input.mode==='edgeex'){
    url='https://edgeex-api.edgenuity.com/user-api/student/'+encodeURIComponent(userId);
  }else if(input.mode==='classic'&&/^\d{1,3}$/.test(String(input.realm))){
    url='https://r'+String(input.realm).padStart(2,'0')+'.core.learn.edgenuity.com/lmsapi/sle/api/users/'+encodeURIComponent(userId);
  }else throw deny();
  let response;
  try{
    response=await fetchImpl(url,{headers:{Authorization:'Bearer '+input.accessToken,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(8000)});
  }catch{throw new BackendError(503,'platform_unavailable','Could not verify your Edgenuity login. Try again or enter your key.');}
  if(!response.ok)throw deny();
  let profile;
  try{profile=await response.json();}catch{throw deny();}
  const account=profile?.data?.student??profile?.student??profile?.data?.user??profile?.user??profile?.data??profile;
  const profileId=account?.userId??account?.userid??account?.UserId??account?.id??account?.studentId;
  if(String(profileId)!==userId)throw deny();
  return {userId,platform:'edgenuity'};
}
