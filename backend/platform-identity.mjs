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
  if(!/^[a-zA-Z0-9-]{1,128}$/.test(userId)||userId!==String(input.userId))throw deny();
  if(claims.exp!=null&&(!Number.isFinite(Number(claims.exp))||Number(claims.exp)*1000<=now()))throw deny();
  const suffix=encodeURIComponent(userId);
  const urls=[
    'https://edgeex-api.edgenuity.com/user-api/student/'+suffix,
    'https://student-api.ex.edgenuity.com/api/student/'+suffix,
    'https://edgeex-api.edgenuity.com/student-api/student/'+suffix
  ];
  const realm=input.realm??claims.Realm??claims.realm;
  if(/^\d{1,3}$/.test(String(realm))){
    urls.unshift('https://r'+String(realm).padStart(2,'0')+'.core.learn.edgenuity.com/lmsapi/sle/api/users/'+suffix);
  }
  let unavailable=false;
  const signal=AbortSignal.timeout(10000);
  for(const url of urls){
    try{
      const response=await fetchImpl(url,{headers:{Authorization:'Bearer '+input.accessToken,Accept:'application/json'},redirect:'error',signal});
      if(!response.ok)continue;
      const profile=await response.json();
      const account=profile?.data?.student??profile?.student??profile?.data?.user??profile?.user??profile?.data??profile;
      const profileId=account?.userId??account?.userid??account?.UserId??account?.id??account?.studentId;
      if(String(profileId)===userId)return {userId,platform:'edgenuity'};
    }catch{unavailable=true;}
    if(signal.aborted)break;
  }
  if(unavailable)throw new BackendError(503,'platform_unavailable','Could not verify your Edgenuity login. Try again or enter your key.');
  throw deny();
}
