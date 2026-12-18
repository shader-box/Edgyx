import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createNexusReview } from "./loader.js";

// The downloaded modules are parsed as text only. No real network or account data.
for (const file of ["module.js", "module-edmentum.js", "novamodule.js"]) {
  test(file + " parses and retains its exported entry point", () => {
    const path = fileURLToPath(new URL(file, import.meta.url));
    const check = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
    assert.equal(check.status, 0, check.stderr);
    const text = readFileSync(path, "utf8");
    assert.match(text, /async function nexusOnTop\(/);
    assert.match(text, /export \{ nexusOnTop \}/);
    assert.doesNotMatch(text, /decompressFromUTF16/);
  });
}

test("module selection uses the expected file and ten entry arguments", async () => {
  const urls = [], received = [];
  const review = createNexusReview({
    async fetch(url) {
      urls.push(url);
      return { ok: true, text: async () => "fixture" };
    },
    moduleFixture(text) {
      assert.equal(text, "fixture");
      return { nexusOnTop: (...args) => received.push(args) };
    },
  });
  const server = "https://test.invalid";
  await review.loadModule("edgenuity", {}, server);
  await review.loadModule("edmentum", {}, server);
  await review.loadModule("edgenuity", {}, server, "/static/novamodule.js");
  assert.deepEqual(urls, ["module.js", "module-edmentum.js", "novamodule.js"].map(file => server + "/static/" + file));
  assert.equal(received.length, 3);
  for (const args of received) {
    assert.equal(args.length, 10);
    assert.equal(args[7], server);
  }
});

test("empty fetch response falls back to a userscript GET", async () => {
  const review = createNexusReview({
    fetch: async () => ({ ok: true, text: async () => "" }),
    GM_xmlhttpRequest({ method, onload }) {
      assert.equal(method, "GET");
      onload({ status: 200, responseText: "fallback" });
    },
  });
  assert.equal(await review.downloadModule("fixture"), "fallback");
});

test("activation and update markup stay distinct", () => {
  const review = createNexusReview({});
  const activation = review.activationMarkup(), update = review.updateMarkup();
  assert.match(activation, /id="auth-key"/);
  assert.match(activation, /id="auth-key" type="password"/);
  assert.doesNotMatch(activation, /nexus-loading-modal/);
  assert.doesNotMatch(update, /id="auth-key"/);
  assert.match(update, /Download Update/);
  for (const html of [activation, update]) {
    assert.match(html, /aria-labelledby="ex-title"/);
    assert.doesNotMatch(html, /undefined|\[object Object\]/);
  }
});

test("version comparison", async () => {
  const script = { version: "1.2.0" };
  const review = createNexusReview({
    GM_info: { script },
    GM_xmlhttpRequest: ({ onload }) => onload({ responseText: '{"version":"1.2.0"}' }),
  });
  assert.equal(await review.needsUpdate(), false);
  script.version = "1.1.0";
  assert.equal(await review.needsUpdate(), true);
  script.version = "older";
  assert.equal(await review.needsUpdate(), false);
});

test("cache storage and user match", () => {
  const review = createNexusReview({});
  const cache = new Map();
  review.saveCache(cache.set.bind(cache), "fixture", { ok: true }, "person", "edgenuity");
  const read = name => review.readCache(cache.get.bind(cache), "fixture", 60000, "edgenuity", name);
  assert.deepEqual(read("person").data, { ok: true });
  assert.equal(read("other"), null);
});

test("message round trip with a fresh in-memory key", async () => {
  const review = createNexusReview({});
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const data = { text: "Hello, 世界" };
  const encoded = await review.encryptMessage(data, key);
  assert.deepEqual(await review.decryptMessage(encoded, key), data);
});
