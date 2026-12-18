/** Account lookups recovered from VkgLtlk/jJbP3yX/bnu2wc5 and module equivalents. */
export function createAccountLookups(host = globalThis) {
  const page = host.window || host;
  const document = host.document || page.document;
  const fetch = (...args) => host.fetch ? host.fetch(...args) : page.fetch(...args);
  const atob = host.atob ? host.atob.bind(host) : globalThis.atob;
  const decodeTokenPart = raw => {
    const base64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    return atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
  };
  const cookieParts = () => document.cookie.split(';').map(part=>part.trim());
  const decodeCookie=value=>{try{return decodeURIComponent(value);}catch{return value;}};
  const token = () => cookieParts().find(value => value.startsWith('access_token'))?.split('=')[1]
    || cookieParts().find(value => value.startsWith('EdgeToken'))?.split('=')[1];
  async function edgenuityId() {
    const tokenData = cookieParts().find(value => value.startsWith('TokenData'))?.split('=').slice(1).join('=');
    const data = tokenData ? await JSON.parse(decodeCookie(tokenData)) : null;
    if (data?.UserId) return String(data.UserId);
    let accessToken = token();
    if(!accessToken&&typeof host.GM_cookie?.list==='function'){
      const cookies=await new Promise(resolve=>{
        const timer=setTimeout(()=>resolve([]),3000);
        const finish=items=>{clearTimeout(timer);resolve(items??[]);};
        try{host.GM_cookie.list({url:page.location.href},(items,error)=>finish(error?[]:items))?.then?.(finish,()=>finish([]));}catch{finish([]);}
      });
      accessToken=cookies.find(cookie=>cookie.name==='EdgeToken'||cookie.name.startsWith('access_token'))?.value;
    }
    if (!accessToken) throw Error('Access token not found.');
    const payload = await JSON.parse(decodeTokenPart(decodeCookie(accessToken).split('.')[1]));
    if (!payload?.userid) throw Error('User ID not found in token.');
    return String(payload.userid);
  }
  async function edgenuityProfile() {
    const accessToken = token();
    if (!accessToken) throw Error('Access token not found.');
    const payload = await JSON.parse(decodeTokenPart(accessToken.split('.')[1]));
    const userId = payload?.userid;
    if (!userId) throw Error('User ID not found in token.');
    const isEdgeEx = page.location.href.includes('student.ex');
    let urls;
    if (isEdgeEx) {
      urls = [`https://edgeex-api.edgenuity.com/user-api/student/${userId}`,
        ...(page.STUDENT_ENV?.STUDENT_API_URL ? [`${page.STUDENT_ENV.STUDENT_API_URL}/student/${userId}`] : []),
        `https://student-api.ex.edgenuity.com/api/student/${userId}`,
        `https://edgeex-api.edgenuity.com/student-api/student/${userId}`];
    } else {
      const tokenData = cookieParts().find(value => value.startsWith('TokenData'))?.split('=').slice(1).join('=');
      const realm = tokenData ? (await JSON.parse(tokenData))?.Realm : payload?.Realm;
      if (!realm) throw Error('Realm not found in token data.');
      urls = [`https://r${realm.toString().padStart(2, '0')}.core.learn.edgenuity.com/lmsapi/sle/api/users/${userId}`];
    }
    for (const url of urls) {
      try {
        const response = await fetch(url, { headers: { Accept: 'application/json, text/plain, */*', Authorization: `Bearer ${accessToken}` }, credentials: isEdgeEx ? 'omit' : 'include' });
        if (response.ok) return await response.json();
      } catch {}
    }
    return { id: String(userId) };
  }
  async function edmentumProfile() {
    // The original selects unsafeWindow for Edmentum only.
    const page = host.unsafeWindow || host.window || host;
    let userId = page?.mvcGlobals?.currentUserId ?? page?.userId;
    if (!userId && typeof page?.require === 'function') {
      try { userId = page.require('launch-model')?.ContentUserId; } catch {}
    }
    if (!userId) {
      try {
        for (const name of Object.keys(page)) {
          let value;
          try { value = page[name]; } catch { continue; }
          if (value && typeof value === 'object' && value.ui && value.uai && value.key) { userId = value.ui; break; }
        }
      } catch {}
    }
    if (userId) return { id: String(userId) };
    throw Error('Edmentum user id not found.');
  }
  return { edgenuityId, edgenuityProfile, edmentumProfile };
}
