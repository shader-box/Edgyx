export function parseResponseHeaders(raw) {
  const headers = {};
  const add = (name, value) => {
    const key = String(name).trim().toLowerCase();
    if (key) headers[key] = String(value).trim();
  };
  if (typeof raw === 'string') {
    for (const line of raw.split(/\r?\n/)) {
      const colon = line.indexOf(':');
      if (colon > 0) add(line.slice(0, colon), line.slice(colon + 1));
    }
  } else if (raw && typeof raw === 'object') {
    for (const [key,value] of Object.entries(raw)) add(key,value);
  }
  if (headers['x-error-id']) headers['X-Error-ID'] = headers['x-error-id'];
  return headers;
}

export function createRequestError(path, response = {}, details = null) {
  const status = Number(response?.status) || 0;
  const headers = parseResponseHeaders(response?.responseHeaders);
  let info = details;
  let message = typeof info?.message === 'string' ? info.message : null;
  if (!message && typeof response?.responseText === 'string') {
    try { info = JSON.parse(response.responseText); if (typeof info?.message === 'string') message = info.message; } catch {}
  }
  const error = new Error(message
    ? 'Request to ' + path + ' failed (HTTP ' + status + '): ' + message.slice(0, 350)
    : 'Request to ' + path + ' failed (' + (status ? 'HTTP ' + status : 'network error') + ')');
  error.status = status;
  error.responseHeaders = headers;
  error.errorId = headers['x-error-id'] || null;
  error.code = typeof info?.code === 'string' ? info.code : null;
  return error;
}

// Existing modal content accepts HTML, so escape remote error text before displaying it.
export function formatRequestError(error, fallback = 'The answer request failed. Please try again.') {
  const text = typeof error?.message === 'string' ? error.message : fallback;
  const id = error?.errorId || parseResponseHeaders(error?.responseHeaders)['x-error-id'];
  return (text + (id ? ' Error ID: ' + id : ''))
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
