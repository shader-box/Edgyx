/**
 * The original passes a hard-coded key to Web Crypto. This reconstruction
 * takes a CryptoKey from its caller so it can be tested with a temporary key.
 * It never contacts a server. The transport works with relative paths.
 */

function toBase64(bytes) {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
}

function fromBase64(text) {
  return Uint8Array.from(atob(text), char => char.charCodeAt(0));
}

// ySdqO2. The first twelve bytes are the initialization vector.
export async function encodeMessage(value, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plain = new TextEncoder().encode(JSON.stringify(value));
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain);
  const envelope = new Uint8Array(iv.length + cipher.byteLength);
  envelope.set(iv);
  envelope.set(new Uint8Array(cipher), iv.length);
  return toBase64(envelope);
}

// IFLD8ml
export async function decodeMessage(text, key) {
  const bytes = fromBase64(text);
  const iv = bytes.slice(0, 12);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, bytes.slice(12));
  return JSON.parse(new TextDecoder().decode(plain));
}

// request({ method, path, headers?, body? }) resolves to response text.
// No transport, destination or key is provided by default.
export function createServices(request, key) {
  async function post(path, fields) {
    const text = await request({
      method: "POST",
      path,
      headers: { "Content-Type": "text/plain" },
      body: await encodeMessage(fields, key),
    });
    return decodeMessage(text, key);
  }
  return {
    version: async () => JSON.parse(await request({ method: "GET", path: "/api/version" })),
    login: fields => post("/api/auth/login", fields),
    redeem: fields => post("/api/auth/redeem", fields),
  };
}
