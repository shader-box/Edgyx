import http from "node:http";
import { randomBytes, createSecretKey } from "node:crypto";
import { readFile } from "node:fs/promises";
import { encodeMessage, decodeMessage } from "./messages.js";

const port = Number(process.env.NEXUS_LOCAL_PORT || 4178);
const origin = "http://127.0.0.1:" + port;
const secret = randomBytes(32);
const key = createSecretKey(secret).toCryptoKey({ name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
const platforms = ["edgenuity", "edmentum", "nova"];
const accounts = new Map(
  platforms.map(platform => [platform, { id: "localhost-" + platform }]),
);
const modules = new Map([["/static/module.js", "edgenuity"], ["/static/module-edmentum.js", "edmentum"], ["/static/novamodule.js", "nova"]]);
const loader = await readFile(new URL("./reconstructed/loader.js", import.meta.url), "utf8");
const accountSource = (await readFile(new URL("./reconstructed/account-lookups.js", import.meta.url), "utf8")).replace("export function createAccountLookups", "function createAccountLookups");
const client = await readFile(new URL("./local-client.js", import.meta.url), "utf8");
const localModule = await readFile(new URL("./local-demo-module.js", import.meta.url), "utf8");
const meta = ["// ==UserScript==", "// @name Nexus localhost", "// @version 1.2.0",
  "// @match " + origin + "/demo/*", "// @grant none", "// @run-at document-idle", "// ==/UserScript=="].join("\n");

http.createServer(async (req, res) => {
  const send = (status, type, value) => {
    res.writeHead(status, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff", "Cross-Origin-Resource-Policy": "same-origin",
      "X-Frame-Options": "DENY" });
    res.end(value);
  };
  if (req.headers.host !== new URL(origin).host || (req.headers.origin && req.headers.origin !== origin) ||
      req.headers["sec-fetch-site"] === "cross-site") return send(403, "text/plain", "Local origin required");
  const path = new URL(req.url, origin).pathname;
  try {
    if (req.method === "GET") {
      if (path === "/" || platforms.some(p => path === "/demo/" + p)) {
        return send(200, "text/html", '<!doctype html><meta charset="utf-8"><title>Nexus localhost</title><h1>Nexus localhost</h1><p><a href="/nexus-local.user.js">Install the local Tampermonkey script</a></p><nav>' +
          platforms.map(p => '<a href="/demo/'+p+'">'+p+'</a>').join(" · ") + '</nav><p role="status" id="status">Choose a platform to run the loader.</p>' +
          (path === "/" ? "" : '<section aria-labelledby="hook-heading"><h2 id="hook-heading">Request and storage activity</h2><ol id="hook-trace"></ol></section><script type="module" src="/local-client.js"></script>'));
      }
      if (path === "/nexus-local.user.js") return send(200, "application/javascript", meta + "\n(() => {\n" + accountSource + "\n" + loader.replace(/^import .*;$/m, "").replace("export function createNexusReview", "function createNexusReview") + "\n" + client.replace(/^import .*;$/m,"") + "\n})();");
      if (path === "/account-lookups.js") return send(200, "application/javascript", await readFile(new URL("./reconstructed/account-lookups.js", import.meta.url), "utf8"));
      if (path === "/loader.js" || path === "/local-client.js") return send(200, "application/javascript", path === "/loader.js" ? loader : client);
      if (path === "/api/version") return send(200, "application/json", JSON.stringify({version:"1.2.0"}));
      if (path === "/local-session") return send(200, "application/json", JSON.stringify({key:secret.toString("base64")}));
      const accountMode = path.match(/^\/api\/account\/(edgenuity|edmentum|nova)$/)?.[1];
      if (accountMode) return send(200, "application/json", JSON.stringify(accounts.get(accountMode)));
      if (modules.has(path)) {
        return send(200, "application/javascript",
          "const platform = " + JSON.stringify(modules.get(path)) + ";\n" + localModule);
      }
    }
    if (req.method === "POST" && path === "/api/auth/login") {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        if ((size += chunk.length) > 16384) return send(413,"text/plain","Too large");
        chunks.push(chunk);
      }
      const fields = await decodeMessage(Buffer.concat(chunks).toString(), key);
      const mode = fields.isNova === true && fields.platform === "edgenuity" ? "nova" : fields.platform;
      const accepted = ["edgenuity", "edmentum"].includes(fields.platform) &&
        accounts.has(mode) && accounts.get(mode).id === fields.userId;
      return send(200,"text/plain", await encodeMessage({error:!accepted, message:accepted?"OK":"Unknown local account"},key));
    }
    send(404,"text/plain","Unknown route");
  } catch {
    send(400,"text/plain","Invalid local request");
  }
}).listen(port, "127.0.0.1", () => console.log("Nexus localhost running at " + origin));
