import test from "node:test";
import assert from "node:assert/strict";
import { VERSION, CACHE_KEY, createLoader, wouldSuppressWrite } from "./main.clean.js";
import { createServices, decodeMessage, encodeMessage } from "./messages.js";

const newKey = () => crypto.subtle.generateKey(
  { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
);

async function fixture(platform) {
  const key = await newKey();
  const session = { id: "fixture-a" };
  const requests = [];
  const values = new Map();
  const storage = {
    get: name => values.get(name),
    set(name, value) {
      if (!wouldSuppressWrite(platform, name)) values.set(name, value);
    },
  };
  const services = createServices(async ({ method, path, body }) => {
    if (method === "GET" && path === "/api/version") return JSON.stringify({ version: VERSION });
    if (method !== "POST" || !["/api/auth/login", "/api/auth/redeem"].includes(path)) {
      throw Error("Unexpected fixture request");
    }
    const { userId } = await decodeMessage(body, key);
    requests.push({ path, userId });
    return encodeMessage({ error: userId !== session.id }, key);
  }, key);
  function identify() {
    if (session.id === null) throw Error("Session unavailable");
    return session.id;
  }
  const loader = createLoader({
    ...services, storage, identify, profile: () => ({ id: identify() }),
    wait: () => {}, maxVersionChecks: 1,
  });
  const start = () => loader.start({ href: "https://fixture." + platform + ".com/" });
  return { start, session, storage, requests, activate: () => loader.activate("demo", platform) };
}

for (const platform of ["edgenuity", "edmentum"]) {
  test(platform + " isolates cached results across account changes and lookup failures", async () => {
    const { start, session, storage, requests, activate } = await fixture(platform);
    storage.set("RecentPageID", "fixture");
    assert.equal(storage.get("RecentPageID"), platform === "edgenuity" ? undefined : "fixture");
    assert.equal((await start()).action, "module");
    assert.ok(storage.get(CACHE_KEY));
    assert.equal((await start()).action, "module");
    for (session.id of [null, "", "unknown"]) {
      assert.equal((await start()).action, "activate");
    }
    session.id = "fixture-b";
    assert.equal((await start()).action, "module");
    assert.deepEqual(requests.map(r => r.userId), ["fixture-a", "fixture-b"]);
    await activate();
    session.id = "fixture-c";
    await activate();
    assert.deepEqual(requests.slice(2).map(r => r.userId), ["fixture-b", "fixture-c"]);
  });
}

test("fixture keys are non-exportable and reject cross-session messages and tampering", async () => {
  const key = await newKey();
  await assert.rejects(crypto.subtle.exportKey("raw", key), { name: "InvalidAccessError" });
  const message = await encodeMessage({ id: "fixture" }, key);
  await assert.rejects(decodeMessage(message, await newKey()), { name: "OperationError" });
  const bytes = Buffer.from(message, "base64");
  bytes[bytes.length - 1] ^= 1;
  await assert.rejects(decodeMessage(bytes.toString("base64"), key), { name: "OperationError" });
});

