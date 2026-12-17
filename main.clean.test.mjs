// Run offline with node --test main.clean.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import {
  VERSION, CACHE_TTL, CACHE_KEY, classifyPage, createLoader, readCache, retry,
  wouldSuppressWrite, redemptionError,
} from "./main.clean.js";
import { createServices, encodeMessage, decodeMessage } from "./messages.js";

const page = { href: "https://student.edgenuity.com/" };
const other = { href: "https://example.edmentum.com/" };
const fake = {
  version: async () => ({ version: VERSION }),
  identify: async () => "test-id",
  profile: async () => ({ id: "test-id" }),
  login: async () => ({ error: false }),
  wait: async () => {},
  maxVersionChecks: 2,
};

test("frame, asset, domain and history decisions", () => {
  assert.equal(classifyPage({ ...page, isTop: false }).action, "skip");
  assert.equal(classifyPage({ ...page, isTop: false, frameSources: ["https://items.learnosity.com/"] }).isNova, true);
  assert.equal(classifyPage({ href: "https://nova-player.edgenuity.com/assets/" }).action, "skip");
  assert.equal(classifyPage({ href: "https://example.org/?edgenuity.com" }).action, "skip");
  assert.equal(classifyPage({ href: page.href + "assessments-delivery/ed/assessment/error/contenterror?errorType=ResourceLocked" }).action, "back");
  assert.equal(wouldSuppressWrite("edgenuity", "WrongPageID"), true);
  assert.equal(wouldSuppressWrite("edmentum", "WrongPageID"), false);
});

test("version check retries before requesting an update", async () => {
  let count = 0;
  const waits = [];
  const loader = createLoader({ ...fake, wait: ms => waits.push(ms), version() {
    if (!count++) throw new Error("temporary");
    return { version: "different" };
  }});
  assert.equal((await loader.start(page)).action, "update");
  assert.deepEqual(waits, [1000]);
});

test("cache validation at the TTL boundary, malformed values and identity changes", () => {
  const raw = JSON.stringify({ userId: "a", platform: "edgenuity", data: { ok: true }, timestamp: 0 });
  assert.deepEqual(readCache(raw, "edgenuity", "a", CACHE_TTL), { ok: true });
  assert.equal(readCache(raw, "edgenuity", "a", CACHE_TTL + 1), null);
  assert.equal(readCache(raw, "edgenuity", "b", 0), null);
  assert.equal(readCache(raw, "edmentum", "a", 0), null);
  assert.equal(readCache("broken", "edgenuity", "a", 0), null);
});

test("normal pages reuse a cached response and choose the right module", async () => {
  const storage = new Map([["nexusBetaChannel", "true"]]);
  const logins = [];
  const loader = createLoader({ ...fake, storage, login(fields) {
    logins.push(fields);
    return { error: false };
  }});
  assert.equal((await loader.start(page)).path, "/static/module.js");
  await loader.start(page);
  assert.equal(logins.length, 1);
  assert.equal(logins[0].beta, true);
  assert.equal((await loader.start(other)).path, "/static/module-edmentum.js");
  assert.equal(logins.length, 2);
});

test("Nova and slide contexts skip the cache and ordinary identity lookup", async () => {
  const logins = [];
  const storage = new Map();
  const loader = createLoader({ ...fake, storage, login(fields) {
    logins.push(fields);
    return {};
  }});
  const nova = await loader.start({ href: "https://nova-player.edgenuity.com/" });
  assert.equal(nova.path, "/static/novamodule.js");
  await loader.start({ href: other.href + "content-delivery/slide" });
  assert.equal(logins[0].isNova, true);
  assert.equal(logins[1].isSlide, true);
  assert.deepEqual(logins.map(x => x.userId), ["unknown", "unknown"]);
  assert.equal(storage.size, 0);
});

test("login failure opens activation and redemption clears the cache", async () => {
  const storage = new Map();
  let request;
  const loader = createLoader({ ...fake, storage,
    login: () => ({ error: true, message: "test rejection" }),
    redeem(fields) { request = fields; return {}; },
  });
  assert.equal((await loader.start(page)).action, "activate");
  await loader.activate("demo", "edgenuity");
  assert.equal(request.key, "demo");
  assert.equal(request.userId, "test-id");
  assert.equal(storage.get(CACHE_KEY), "");
  assert.match(redemptionError({status: 429}), /Too many/);
});

test("failed profile reads use exponential delays", async () => {
  const delays = [];
  await assert.rejects(retry(() => { throw Error("test"); }, ms => delays.push(ms)), /Max retries reached/);
  assert.deepEqual(delays, [200, 400, 800, 1600, 3200]);
});

test("encrypted messages round trip through a local stub and reject corruption", async () => {
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const services = createServices(async ({ method, path, body }) => {
    if (method === "GET") return JSON.stringify({ version: VERSION });
    assert.equal(path, "/api/auth/login");
    const fields = await decodeMessage(body, key);
    assert.equal(fields.userId, "test-id");
    return encodeMessage({ error: false }, key);
  }, key);
  const loader = createLoader({ ...fake, ...services });
  assert.equal((await loader.start(page)).action, "module");
  const message = await encodeMessage({ text: "example" }, key);
  await assert.rejects(decodeMessage(message.slice(4), key));
});
