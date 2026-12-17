import { createNexusReview } from "./loader.js";

async function runLocalNexus() {
  const status = document.getElementById("status");
  if (!status || status.dataset.started) return;
  status.dataset.started = "true";
  try {
    const platform = location.pathname.split("/").pop();
    const values = new Map();
    const trace = document.getElementById("hook-trace");
    function record(message) {
      if (!trace) return;
      const entry = document.createElement("li");
      entry.textContent = message;
      trace.prepend(entry);
      if (trace.childElementCount > 50) trace.lastElementChild.remove();
    }
    const localFetch = async (url, options) => {
      const target = new URL(url, location.origin);
      if (target.origin !== location.origin) throw Error("Expected loopback service");
      const label = (options?.method ?? "GET") + " " + target.pathname;
      try {
        const response = await fetch(target, options);
        record(label + " · HTTP " + response.status);
        return response;
      } catch (error) {
        record(label + " · network error");
        throw error;
      }
    };
    async function readJson(path) {
      const response = await localFetch(path);
      if (!response.ok) throw Error("HTTP " + response.status + " from " + path);
      return response.json();
    }
    const session = await readJson("/local-session");
    const host = {
      window: { location: { href: platform === "edmentum" ? "https://edmentum.com/" : "https://edgenuity.com/" } },
      document, navigator, alert: text => { status.textContent = text; },
      baseUrl: location.origin, fixtureKeyBase64: session.key, fetch: localFetch,
      getAccount(requestedPlatform) {
        const platformForPage = platform === "nova" ? "edgenuity" : platform;
        if (requestedPlatform !== platformForPage) throw Error("Account platform mismatch");
        return readJson("/api/account/" + platform);
      },
      GM_getValue(name, fallback) {
        record("Storage read · " + (values.has(name) ? "hit" : "miss"));
        return values.has(name) ? values.get(name) : fallback;
      },
      GM_setValue(name, value) {
        values.set(name, value);
        record("Storage write");
      },
      GM_info: { script: { version:"1.2.0" } }, GM_registerMenuCommand: () => {},
      GM_addStyle: () => {}, GM_xmlhttpRequest({method,url,data,headers,onload,onerror}) {
        localFetch(url,{method,body:data,headers}).then(async response => {
          if (!response.ok) throw Error("HTTP " + response.status);
          onload({status:response.status,responseText:await response.text()});
        }).catch(onerror);
      },
      async importLocalModule(url) {
        const pathname = {
          edgenuity: "/static/module.js",
          edmentum: "/static/module-edmentum.js",
          nova: "/static/novamodule.js",
        }[platform];
        const target = new URL(url, location.origin);
        if (!pathname || target.href !== location.origin + pathname) {
          throw Error("Unexpected local module URL");
        }
        const module = await import(target.href);
        record("Loaded module · " + target.pathname);
        return module;
      }
    };
    status.textContent = "Checking local version and signing in…";
    await createNexusReview(host).initialize({isNova:platform === "nova",isSlide:false});
  } catch (error) { status.textContent = "Local run failed: " + error.message; }
}
runLocalNexus();
