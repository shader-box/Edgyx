import {createAccountLookups} from './account-lookups.js';
import {createRequestError} from './request-errors.js';

const CUSTOM_BACKEND_SETTING = 'customLearnosityBackend';

function localBackendUrl(input) {
  let url;
  try { url = new URL(input); } catch { throw Error('Enter a valid local backend URL.'); }
  if (url.protocol !== 'http:' || !['127.0.0.1','localhost'].includes(url.hostname) || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw Error('Use a local backend origin such as http://127.0.0.1:4181.');
  }
  return url.origin;
}
function backendPlatform(href) {
  if (href.includes('edmentum.com')) return 'edmentum';
  if (href.includes('nova-player')) return 'nova';
  if (href.includes('.ex.edgenuity.com')) return 'edgeex';
  if (href.includes('edgenuity.com')) return 'edgenuity';
  throw Error('Open the platform page before connecting the local answer backend.');
}
function profileId(profile) {
  const id = profile?.id ?? profile?.studentId ?? profile?.userId;
  if (id == null || !String(id).trim() || String(id) === 'unknown') throw Error('Could not read the current platform user ID.');
  return String(id);
}
async function localJson(request, baseUrl, path, payload, sessionToken) {
  return new Promise((resolve, reject) => {
    request({
      method:'POST', url:baseUrl + path, anonymous:true, timeout:20000,
      headers:{'Content-Type':'application/json', Origin:baseUrl, ...(sessionToken ? {Authorization:'Bearer ' + sessionToken} : {})},
      data:JSON.stringify(payload),
      onload(response) {
        let result;
        try { result = JSON.parse(response.responseText); }
        catch { reject(createRequestError(path,response)); return; }
        if (response.status < 200 || response.status >= 300 || result?.error) reject(createRequestError(path,response,result));
        else resolve(result);
      },
      onerror:response=>reject(createRequestError(path,response)),
      ontimeout:()=>reject(new Error('The local answer backend did not respond. Check that it is running.')),
    });
  });
}

export function registerCustomBackendMenus(host, accounts = createAccountLookups(host)) {
  if (typeof host.GM_registerMenuCommand !== 'function') return;
  host.GM_registerMenuCommand('Custom answers: connect local backend', async () => {
    try {
      const existing = host.GM_getValue(CUSTOM_BACKEND_SETTING, null);
      const entered = host.window.prompt('Local answer backend URL', existing?.baseUrl || 'http://127.0.0.1:4181');
      if (entered == null) return;
      const baseUrl = localBackendUrl(entered.trim());
      const key = host.window.prompt('License key issued by your custom backend');
      if (key == null || !key.trim()) return;
      const platform = backendPlatform(host.window.location.href);
      const profile = await (platform === 'edmentum' ? accounts.edmentumProfile() : accounts.edgenuityProfile());
      const userId = profileId(profile);
      const response = await localJson(host.GM_xmlhttpRequest,baseUrl,'/api/auth/redeem',{key:key.trim(),userId,platform});
      if (typeof response?.sessionToken !== 'string' || !response.features?.includes('answers:extract')) throw Error('This license does not grant answer extraction.');
      host.GM_setValue(CUSTOM_BACKEND_SETTING,{baseUrl,sessionToken:response.sessionToken,expiresAt:response.sessionExpiresAt,userId,platform});
      host.window.alert('Local Learnosity answers connected for ' + platform + ' / ' + userId + '. Reload this page to use them.');
    } catch (error) { host.window.alert(error.message || 'Could not connect the local answer backend.'); }
  });
  host.GM_registerMenuCommand('Custom answers: disconnect local backend', async () => {
    const config = host.GM_getValue(CUSTOM_BACKEND_SETTING, null);
    if (config?.sessionToken) {
      try { await localJson(host.GM_xmlhttpRequest,localBackendUrl(config.baseUrl),'/api/auth/logout',{},config.sessionToken); } catch {}
    }
    host.GM_setValue(CUSTOM_BACKEND_SETTING,null);
    host.window.alert('Local Learnosity answers disconnected. Reload this page.');
  });
}

export async function requestCustomLearnosity(context, path, payload, loadProfile, href = globalThis.location?.href ?? globalThis.window?.location?.href ?? '') {
  if (!['/api/answers/learnosity','/api/answers/improv'].includes(path)) return null;
  const config = context.GM_getValue?.(CUSTOM_BACKEND_SETTING, null);
  if (!config) return null;
  const baseUrl = localBackendUrl(config.baseUrl);
  if (typeof config.sessionToken !== 'string' || !Number.isFinite(Date.parse(config.expiresAt)) || Date.parse(config.expiresAt) <= Date.now()) {
    throw Error('Local answer session expired. Use “Custom answers: connect local backend” in the userscript menu.');
  }
  const platform = backendPlatform(href);
  if (platform !== config.platform || profileId(await loadProfile()) !== config.userId) {
    throw Error('The local answer session belongs to another platform/user. Reconnect it from this account.');
  }
  // The local service reads the activity response; it does not need the original ID/AI lookup.
  if (path === '/api/answers/improv') return {answers:[]};
  const result = await localJson(context.GM_xmlhttpRequest,baseUrl,path,payload,config.sessionToken);
  if (!Array.isArray(result?.answers)) throw Error('The local answer backend returned an invalid answer list.');
  return result;
}
