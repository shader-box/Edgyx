import { createAccountLookups } from "./account-lookups.js";
/**
 * Static review of main scrtip.js, Nexus 1.2.0.
 * Reconstructed names are inferred. See README.md for exclusions and verification.
 * The host supplies offline fixtures. Importing does not start the userscript.
 */
export function createNexusReview(host) {
  const {
    GM_xmlhttpRequest,
    GM_info,
    GM_listValues,
    GM_setValue,
    GM_getValue,
    GM_registerMenuCommand,
    GM_addStyle,
    GM_addValueChangeListener,
    GM_cookie,
    window,
    document,
    alert,
    navigator,
    HTMLIFrameElement,
    MutationObserver,
  } = host;
  /* G7JQo5 */
  function isEdgenuity() {
    return window.location.href.includes("edgenuity");
  }
  /* waT2ym8 */
  function isNova() {
    const frames = Array.from(document.querySelectorAll("iframe.x-origin-frame"));
    for (const item of frames) {
      if (item instanceof HTMLIFrameElement && item.src.includes("items.learnosity.com")) {
        return true;
      }
    }
    return window.location.href.includes("nova-player");
  }
  /* UI7lis */
  function isSlide() {
    return window.location.href.includes("content-delivery/slide");
  }
  /* qdT9dz */
  function skipFrame() {
    if (isNova()) {
      return false;
    }
    if (window.top === window.self) {
      return false;
    }
    return true;
  }
  const defaultBaseUrl = "http://127.0.0.1:4181";
  const overrideBaseUrl = null;
  /* StwEQJ */
  function apiBase() {
    return overrideBaseUrl || config._bakedBaseUrl || defaultBaseUrl;
  }
  const config = {
    BRAND_NAME: "Edgyx",
    _bakedBaseUrl: host.baseUrl ?? defaultBaseUrl,
    get BASE_URL() {
      return apiBase();
    },
    PURCHASE_KEY_URL: "https://edgyx.net/pricing/",
    SUPPORT_URL: "https://discord.gg/WGvuBQnsE9",
    SECRET_KEY_BASE64: host.fixtureKeyBase64 ?? "NkZCcW5HMHoyOWNVcDE0S2xzZWt0U3drcWg0OG9xYUQ=",
    MAX_RETRY_ATTEMPTS: 5,
    RETRY_DELAY: 1000,
  };
  const endpoints = {
    get VERSION() {
      return "" + config.BASE_URL + "/api/version";
    },
    get AUTH_REDEEM() {
      return "" + config.BASE_URL + "/api/auth/redeem";
    },
    get AUTH_LOGIN() {
      return "" + config.BASE_URL + "/api/auth/login";
    },
    get SCRIPT_UPDATE() {
      return "" + config.BASE_URL + "/edgyx.user.js";
    },
  };
  function decodeTokenPart(raw) {
    const value2 = raw.replace(/-/g, "+").replace(/_/g, "/");
    return atob(value2 + "=".repeat((4 - (value2.length % 4)) % 4));
  }
  function base64Bytes(encodedText) {
    const decoded = atob(encodedText);
    return Uint8Array.from(decoded, (c) => c.charCodeAt(0));
  }
  /* TaRGlmV */
  function encodeBase64(bytes) {
    let value2 = "";
    for (let index = 0; index < bytes.length; index++) {
      value2 += String.fromCharCode(bytes[index]);
    }
    return btoa(value2);
  }
  /* HyjA3qe → wuSCQ1 */
  async function importKey() {
    const keyBytes = base64Bytes(config.SECRET_KEY_BASE64);
    return crypto.subtle.importKey(
      "raw",
      keyBytes,
      {
        name: "AES-GCM",
      },
      false,
      ["encrypt", "decrypt"],
    );
  }
  /* ySdqO2 → ogWMsA */
  async function encryptMessage(payload, key2) {
    const iv2 = crypto.getRandomValues(new Uint8Array(12)),
      plaintext = new TextEncoder().encode(JSON.stringify(payload)),
      ciphertext = await crypto.subtle.encrypt(
        {
          name: "AES-GCM",
          iv: iv2,
        },
        key2,
        plaintext,
      ),
      envelope = new Uint8Array(iv2.length + ciphertext.byteLength);
    envelope.set(iv2, 0);
    envelope.set(new Uint8Array(ciphertext), iv2.length);
    return encodeBase64(envelope);
  }
  /* IFLD8ml → pAUacdM */
  async function decryptMessage(encoded, key2) {
    const bytes = base64Bytes(encoded),
      iv2 = bytes.slice(0, 12),
      ciphertext = bytes.slice(12),
      plaintext = await crypto.subtle.decrypt(
        {
          name: "AES-GCM",
          iv: iv2,
        },
        key2,
        ciphertext,
      );
    return await JSON.parse(new TextDecoder().decode(plaintext));
  }
  /* HwXbRC → ylFPSfp */
  async function login(options, request2 = GM_xmlhttpRequest, registerMenu = GM_registerMenuCommand) {
    if (request2.customBackend) return request2.customBackend.login();
    const pageUrl = window.location.href;
    let userId2 = null;
    if (host.getAccount) {
      userId2 = (await lookupAccount(options.platform)).id;
    } else if (pageUrl.includes("edgenuity.com") && !options.isEdgenuityNova) {
      userId2 = await retry(edgenuityId);
    } else {
      if (pageUrl.includes("edmentum.com") && !options.isEdmentumSlide) {
        const value2 = await retry(edmentumProfile);
        userId2 = value2?.id || value2?.studentId || value2?.userId;
      } else {
        if (!options.isEdgenuityNova && !options.isEdmentumSlide) {
          throw new Error("Unsupported platform.");
        }
      }
    }
    const key2 = await importKey();
    let beta2 = false;
    try {
      beta2 =
        typeof GM_getValue === "function" && String(GM_getValue("nexusBetaChannel", false)) === "true";
    } catch {}
    const fields = {
        userId: String(userId2 || "unknown"),
        isNova: options.isEdgenuityNova || false,
        isSlide: options.isEdmentumSlide || false,
        platform: options.platform,
        noModule: options.noModule || false,
        beta: beta2,
      },
      encrypted = await encryptMessage(fields, key2);
    if (fields.userId) {
      registerMenu("" + config.BRAND_NAME + ": Copy user ID", () => {
        navigator.clipboard.writeText(fields.userId);
        alert("User ID copied to clipboard.");
      });
    }
    return await new Promise((resolve2, reject2) => {
      request2({
        method: "POST",
        url: "" + endpoints.AUTH_LOGIN,
        data: encrypted,
        headers: {
          "Content-Type": "text/plain",
        },
        onload: async (response2) => {
          try {
            const value2 = response2.responseText,
              response3 = await decryptMessage(value2, key2);
            response3.error
              ? reject2(new Error(response3.message || "Authentication failed."))
              : resolve2(response3);
          } catch (error2) {
            reject2(error2);
          }
        },
        onerror: (response2) => {
          reject2(new Error("Network error during authentication."));
        },
      });
    });
  }
  async function lookupAccount(platform) {
    const account = await host.getAccount(platform);
    if (typeof account?.id !== "string" || !account.id.trim()) {
      throw new Error("Account lookup returned no user ID.");
    }
    return account;
  }
  /* VkgLtlk → q9xSOj */
  async function edgenuityId() {
    if (host.getAccount) return (await lookupAccount("edgenuity")).id;
    return typeof host.edgenuityId === "function" ? host.edgenuityId() : createAccountLookups(host).edgenuityId();
  }
  /* jJbP3yX → MKoYukf */
  async function edgenuityProfile() {
    if (host.getAccount) return lookupAccount("edgenuity");
    return typeof host.edgenuityProfile === "function" ? host.edgenuityProfile() : createAccountLookups(host).edgenuityProfile();
  }
  /* bnu2wc5 → IAXE0s */
  async function edmentumProfile() {
    if (host.getAccount) return lookupAccount("edmentum");
    if (typeof host.edmentumProfile === "function") return host.edmentumProfile();
    return createAccountLookups(host).edmentumProfile();
  }
  let profilePromise = null;
  /* L8D1rwi → JyWxWHt */
  async function loadProfile() {
    if (host.getAccount) {
      return window.location.href.includes("edmentum.com") ? edmentumProfile() : edgenuityProfile();
    }
    if (profilePromise) {
      return profilePromise;
    }
    profilePromise = (async () => {
      const href2 = window.location.href;
      if (href2.includes("edgenuity.com")) {
        return await retry(edgenuityProfile);
      } else {
        if (href2.includes("edmentum.com")) {
          return await retry(edmentumProfile);
        } else {
          throw new Error("Unsupported platform.");
        }
      }
    })();
    profilePromise.catch(() => {
      profilePromise = null;
    });
    return profilePromise;
  }
  /* OYfpkgZ → h43eaLh */
  async function retry(operation, maxAttempts = 5) {
    let attempt = 0,
      lastError;
    const sleep = (arg1) => {
      return new Promise((resolve2) => {
        return setTimeout(resolve2, arg1);
      });
    };
    while (attempt < maxAttempts)
      try {
        return await operation();
      } catch (error2) {
        lastError = error2;
        attempt++;
        const value2 = Math.pow(2, attempt) * 100;
        await sleep(value2);
      }
    throw new Error(
      "Max retries reached: " + (lastError instanceof Error ? lastError.message : String(lastError)),
    );
  }
  const cacheLifetime = 30 * 60 * 1000;
  /* wAcCoYE → D0j4HgR */
  async function cacheIdentity(platform2) {
    if (host.getAccount) return (await lookupAccount(platform2)).id;
    if (platform2 === "edgenuity") {
      try {
        return await edgenuityId();
      } catch {
        return "";
      }
    }
    return "__platform__:" + platform2;
  }
  /* pRTLWo */
  function readCache(getValue, key2, maxAge, platform2, userId2) {
    try {
      const value2 = getValue(key2, "");
      if (!value2) {
        return null;
      }
      const parsed = JSON.parse(value2);
      if (
        !parsed ||
        typeof parsed.timestamp !== "number" ||
        !parsed.data ||
        typeof parsed.userId !== "string" ||
        parsed.platform !== platform2
      ) {
        return null;
      }
      if (Date.now() - parsed.timestamp > maxAge) {
        return null;
      }
      if (userId2 && parsed.userId !== userId2) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }
  /* JrmbqU */
  function saveCache(setValue, key2, data2, userId2, platform2) {
    try {
      setValue(
        key2,
        JSON.stringify({
          data: data2,
          userId: userId2,
          platform: platform2,
          timestamp: Date.now(),
        }),
      );
    } catch {}
  }
  /* JpYFlnq → JLr2kr0 */
  function clearAuthCache(setValue, key2 = "nexusAuthCache") {
    try {
      setValue(key2, "");
    } catch {}
  }
  /* b9XBte → Q66h5P */
  async function loginWithCache(options, request2, getValue, setValue, registerMenu, cacheOptions = {}) {
    if (request2?.customBackend) return login(options, request2, registerMenu);
    const storageKey2 = cacheOptions.storageKey ?? "nexusAuthCache",
      ttlMs2 = cacheOptions.ttlMs ?? cacheLifetime,
      platform2 = options.platform,
      userId2 = await cacheIdentity(platform2),
      cached = readCache(getValue, storageKey2, ttlMs2, platform2, userId2);
    if (cached) {
      if (userId2 && !userId2.startsWith("__platform__:")) {
        registerMenu("" + config.BRAND_NAME + ": Copy user ID", () => {
          navigator.clipboard.writeText(userId2);
          alert("User ID copied to clipboard.");
        });
      }
      return cached.data;
    }
    const response2 = await login(options, request2, registerMenu);
    saveCache(setValue, storageKey2, response2, userId2, platform2);
    return response2;
  }
  const overlayStyles = `
#nexus-overlay.ex-access{all:initial;position:fixed;inset:0;z-index:2147483647;isolation:isolate;color:#f3f4f6;font:15px/1.55 "Segoe UI",system-ui,sans-serif;overflow:auto;color-scheme:dark;display:grid;grid-template-rows:auto 1fr auto;background:#101113;background-image:radial-gradient(ellipse at 18% 15%,#33383f55,transparent 52%),radial-gradient(ellipse at 88% 90%,#26334350,transparent 55%),linear-gradient(145deg,#1b1d20,#101113 52%,#181b20)}
#nexus-overlay.ex-access *{box-sizing:border-box;font:inherit;color:inherit;text-align:left;letter-spacing:normal;text-shadow:none;box-shadow:none;margin:0;padding:0;border:0;background:none;float:none}
#nexus-overlay.ex-access:before{content:"";position:absolute;z-index:-1;inset:0;pointer-events:none;background-image:linear-gradient(#ffffff03 1px,transparent 1px),linear-gradient(90deg,#ffffff03 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(transparent,#0008,transparent)}
#nexus-overlay.ex-access:after{content:"";position:absolute;z-index:-1;pointer-events:none;left:12%;top:16%;width:65%;height:65%;background:radial-gradient(ellipse,#6187b114,transparent 67%);animation:ex-atmosphere 16s ease-in-out infinite alternate}
#nexus-overlay.ex-access :is(button,a,summary){cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}
#nexus-overlay.ex-access :is(button,a,summary):focus-visible{outline:2px solid #8abbef;outline-offset:4px}
#nexus-overlay.ex-access [hidden]{display:none!important}
#nexus-overlay.ex-access .ex-line{display:flex;align-items:center;gap:14px}
#nexus-overlay.ex-access .ex-bar{padding:19px clamp(20px,5vw,76px);border-bottom:1px solid #ffffff0b;font-size:12px;color:#a5abb4;animation:ex-arrive .5s both}
#nexus-overlay.ex-access .ex-brand{margin-right:auto;font-size:21px;font-weight:750;letter-spacing:-.8px;color:#f8fafc;gap:10px}
#nexus-overlay.ex-access .ex-brand img{width:34px;height:34px;border-radius:9px}
#nexus-overlay.ex-access .ex-bar a{padding:6px 0;transition:color .2s}
#nexus-overlay.ex-access #nexus-header-close{width:30px;height:30px;text-align:center;border-radius:50%;border:1px solid #ffffff12;color:#a5abb4;font-size:20px;line-height:1;transition:background .2s,transform .2s}
#nexus-overlay.ex-access #nexus-header-close:hover{background:#ffffff0b;transform:rotate(90deg)}
#nexus-overlay.ex-access .ex-card{display:block;position:relative;align-self:center;justify-self:center;width:min(490px,calc(100vw - 36px));margin:40px auto;overflow:hidden;border-radius:26px;border:1px solid #ffffff20;background:linear-gradient(155deg,#ffffff09,transparent 45%),linear-gradient(145deg,#24272c,#1a1d21 75%);box-shadow:0 28px 80px -32px #000b,0 1px 0 #ffffff0a inset;animation:ex-card-in .65s cubic-bezier(.18,.75,.2,1) both}
#nexus-overlay.ex-access .ex-card:before{content:"";position:absolute;top:0;left:22%;right:22%;height:1px;background:linear-gradient(90deg,transparent,#c5d7ed88,transparent)}
#nexus-overlay.ex-access .ex-form{padding:clamp(25px,5vw,40px);min-width:0}
#nexus-overlay.ex-access .ex-card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:31px}
#nexus-overlay.ex-access .ex-emblem{position:relative;display:grid;place-items:center;width:66px;height:66px}
#nexus-overlay.ex-access .ex-emblem:before{content:"";position:absolute;inset:0;border:1px solid #ffffff14;border-radius:20px;transform:rotate(-10deg);animation:ex-emblem-drift 7s ease-in-out infinite alternate}
#nexus-overlay.ex-access .ex-emblem:after{content:"";position:absolute;inset:4px;border:1px solid #ffffff14;background:linear-gradient(135deg,#ffffff0b,#ffffff02);border-radius:16px;transform:rotate(6deg)}
#nexus-overlay.ex-access .ex-emblem img{position:relative;z-index:1;width:42px;height:42px;border-radius:11px}
#nexus-overlay.ex-access .ex-badge{display:flex;align-items:center;gap:7px;padding:6px 10px;border:1px solid #ffffff12;border-radius:30px;background:#ffffff03;font:10px/1.5 ui-monospace,Consolas,monospace;letter-spacing:.8px;color:#b2bbc7}
#nexus-overlay.ex-access .ex-badge:before{content:"";width:5px;height:5px;border-radius:50%;background:#83b6ed;animation:ex-dot 3s ease-in-out infinite}
#nexus-overlay.ex-access .ex-eyebrow{display:block;font:10px/1.5 ui-monospace,Consolas,monospace;letter-spacing:2.4px;color:#98a5b6;margin-bottom:12px}
#nexus-overlay.ex-access h1{font-size:clamp(31px,5vw,38px);font-weight:700;letter-spacing:-1.8px;line-height:1.12;margin:0 0 15px;animation:ex-arrive .6s .08s both}
#nexus-overlay.ex-access h1 em{font:inherit;background:linear-gradient(110deg,#f8fafc,#9eabbc);background-clip:text;-webkit-background-clip:text;color:transparent}
#nexus-overlay.ex-access p{font-size:13px;color:#a9b1bd;line-height:1.75}
#nexus-overlay.ex-access .ex-intro{max-width:350px;animation:ex-arrive .6s .14s both}
#nexus-overlay.ex-access label{display:flex;align-items:center;justify-content:space-between;margin:27px 0 9px;font-size:12px;font-weight:600;color:#d4d9e1}
#nexus-overlay.ex-access .ex-key{background:#121518;border:1px solid #ffffff20;border-radius:12px;padding:0 15px;gap:10px;transition:border-color .2s,background .2s}
#nexus-overlay.ex-access .ex-key:focus-within{border-color:#7ea4d0;background:#14181d}
#nexus-overlay.ex-access .ex-key:has(.error){border-color:#d88787;animation:ex-shake .24s ease-in-out}
#nexus-overlay.ex-access #auth-key{height:53px;min-width:0;width:100%;flex:1;outline:none;color:#f7f9fc;font:13px ui-monospace,Consolas,monospace;letter-spacing:.5px}
#nexus-overlay.ex-access #auth-key::placeholder{color:#626d7a}
#nexus-overlay.ex-access #ex-reveal{font-size:11px;color:#9fb6d0;font-weight:600;padding:8px 0}
#nexus-overlay.ex-access .ex-action{display:flex;align-items:center;justify-content:center;gap:14px;position:relative;overflow:hidden;width:100%;min-height:52px;padding:14px 20px;background:linear-gradient(110deg,#2774d6,#1966ca);border:1px solid #86b9f333;border-radius:12px;font-size:13px;font-weight:650;color:#fff;margin-top:23px;box-shadow:0 1px 0 #ffffff16 inset;transition:transform .22s,background .22s,border-color .22s}
#nexus-overlay.ex-access .ex-action:after{content:"→";font-size:18px;font-weight:400;transition:transform .22s}
#nexus-overlay.ex-access .ex-action:hover{transform:translateY(-2px);background:linear-gradient(110deg,#3281e4,#2675d9);border-color:#b6d4f56b}
#nexus-overlay.ex-access .ex-action:hover:after{transform:translateX(4px)}
#nexus-overlay.ex-access .ex-action:active{transform:translateY(0) scale(.99)}
#nexus-overlay.ex-access .ex-action[aria-busy=true]{background:#294563;cursor:progress;transform:none}
#nexus-overlay.ex-access .ex-action[aria-busy=true]:before{content:"";width:14px;height:14px;border-radius:50%;border:2px solid #ffffff30;border-top-color:#e6f1ff;animation:ex-spin .8s linear infinite}
#nexus-overlay.ex-access .ex-action[aria-busy=true]:after{content:"";position:absolute;bottom:0;left:0;height:2px;width:45%;background:#bddbff;animation:ex-progress 1.15s ease-in-out infinite alternate}
#nexus-overlay.ex-access #nexus-status:not(:empty){margin-top:13px;padding:10px 12px;border:1px solid #ffffff12;border-radius:9px;background:#ffffff03;font-size:12px;color:#f2aaa4;overflow-wrap:anywhere;animation:ex-arrive .2s both}
#nexus-overlay.ex-access #nexus-status.success{color:#9dd4bc}
#nexus-overlay.ex-access .ex-action[data-done]{background:#315747;border-color:#9dd4bc44}
#nexus-overlay.ex-access .ex-action[data-done]:after{content:"✓"}
#nexus-overlay.ex-access .ex-safe{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:13px;font-size:10px;color:#858f9d}
#nexus-overlay.ex-access .ex-safe svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:1.5}
#nexus-overlay.ex-access .ex-update-steps{display:flex;gap:22px;padding-top:23px;margin-top:25px;border-top:1px solid #ffffff10}
#nexus-overlay.ex-access .ex-update-steps span{display:flex;gap:8px;align-items:center;font-size:11px;color:#a3adba}
#nexus-overlay.ex-access .ex-update-steps b{font:10px ui-monospace,Consolas,monospace;color:#728298}
#nexus-overlay.ex-access a:hover,#nexus-overlay.ex-access summary:hover{color:#fff}
#nexus-overlay.ex-access .ex-foot{padding:20px clamp(20px,5vw,76px);font-size:10px;color:#727c89;justify-content:space-between;flex-wrap:wrap;gap:8px}
#nexus-overlay.ex-access #ex-help{display:flex;justify-content:space-between;align-items:center;width:100%;padding:18px 0 0;margin-top:23px;border-top:1px solid #ffffff12;font-size:11px;color:#aab4c2}
#nexus-overlay.ex-access #ex-help:after{content:"";width:6px;height:6px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:rotate(45deg);transition:transform .22s;margin-right:3px}
#nexus-overlay.ex-access #ex-help[aria-expanded=true]:after{transform:rotate(225deg)}
#nexus-overlay.ex-access #ex-answer{padding-top:12px;font-size:12px;animation:ex-arrive .24s both}
@keyframes ex-card-in{from{opacity:0;transform:translateY(20px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes ex-arrive{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@keyframes ex-atmosphere{to{transform:translate(18%,8%) scale(1.15)}}
@keyframes ex-emblem-drift{to{transform:rotate(4deg)}}
@keyframes ex-dot{50%{opacity:.45}}
@keyframes ex-spin{to{transform:rotate(360deg)}}
@keyframes ex-progress{to{transform:translateX(123%)}}
@keyframes ex-shake{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
@media(max-width:480px){#nexus-overlay.ex-access .ex-bar{padding:15px 20px}#nexus-overlay.ex-access .ex-bar a{font-size:11px}#nexus-overlay.ex-access .ex-card{margin:24px auto;border-radius:22px}#nexus-overlay.ex-access .ex-card-top{margin-bottom:24px}#nexus-overlay.ex-access .ex-foot{justify-content:center;text-align:center}}
@media(prefers-reduced-motion:reduce){#nexus-overlay.ex-access,#nexus-overlay.ex-access *,#nexus-overlay.ex-access:after,#nexus-overlay.ex-access *:before,#nexus-overlay.ex-access *:after{animation:none!important;transition:none!important}#nexus-overlay.ex-access .ex-action[aria-busy=true]:after{width:100%}}
`;
  function accessPage(update) {
    const help='https://edgyx.net/download/';
    const logo=GM_xmlhttpRequest?.customBackend?.logoUrl || 'https://edgyx.net/logo.png';
    return `<div id="nexus-overlay" class="ex-access" role="dialog" aria-modal="true" aria-labelledby="ex-title">
      <div class="ex-line ex-bar"><div class="ex-line ex-brand"><img src="${logo}" alt="">Edgyx</div>
      <a href="${help}" target="_blank" rel="noopener">Setup guide ↗</a>
      <button type="button" id="nexus-header-close" aria-label="Close">×</button></div>
      <div class="ex-card"><div class="ex-form">
        <div class="ex-card-top"><div class="ex-emblem" aria-hidden="true"><img src="${logo}" alt=""></div><span class="ex-badge">${update?'UPDATE READY':'ACCOUNT ACCESS'}</span></div>
        <span class="ex-eyebrow">${update?'THE NEXT VERSION':'MAKE IT YOURS'}</span>
        ${update ? '<h1 id="ex-title">A fresh version<br>of <em>Edgyx.</em></h1><p class="ex-intro">Your next update is ready. Install it, refresh your course page, and pick up where you left off.</p><a class="ex-action" target="_blank" rel="noopener" href="'+endpoints.SCRIPT_UPDATE+'">Download Update</a><div class="ex-update-steps"><span><b>01</b> Install the update</span><span><b>02</b> Refresh your course</span></div>' :
        '<h1 id="ex-title">Your key to<br><em>Edgyx.</em></h1><p class="ex-intro">Enter your license key to connect this account.<br>Your settings are ready when you are.</p><label for="auth-key">License key</label><div class="ex-line ex-key"><input id="auth-key" type="password" autocomplete="off" spellcheck="false" placeholder="Edgyx-…" aria-describedby="nexus-status"><button type="button" id="ex-reveal" aria-pressed="false">Show</button></div><button type="button" class="ex-action" id="nexus-redeem">Activate license</button><div id="nexus-status" role="status" aria-live="polite"></div><p class="ex-safe"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>Linked to your Edgenuity account</p><button type="button" id="ex-help" aria-controls="ex-answer" aria-expanded="false">Where can I find my key?</button><p id="ex-answer" hidden>Use the key you received when your license was issued. If you lost it, ask the person who issued it for a replacement.</p>'}
        </div></div>
        <div class="ex-line ex-foot"><span>Made by Skyme</span><span>To disable Edgyx, turn it off in Tampermonkey.</span></div>
    </div>`;
  }
  function activationMarkup(){return accessPage(false)}
  function updateMarkup(){return accessPage(true)}
  function setStatus(message,kind,input){
    const status=document.getElementById('nexus-status');
    status.textContent=message;
    status.className=kind;
    input.classList.toggle('error',kind==='error');
    input.setAttribute('aria-invalid',String(kind==='error'));
  }
  function setLoading(button,loading){
    button.classList.toggle('disabled',loading);
    button.disabled=loading;
    button.setAttribute('aria-busy',String(loading));
    button.textContent=loading?'Checking your key…':'Activate license';
    document.getElementById('auth-key').disabled=loading;
    document.getElementById('ex-reveal').disabled=loading;
  }
  function closeOverlay(){document.getElementById('nexus-overlay')?.remove()}

  async function redeemKey(licenseKey) {
    if (GM_xmlhttpRequest.customBackend) {
      await GM_xmlhttpRequest.customBackend.redeem(licenseKey);
      clearAuthCache(GM_setValue);
      return;
    }
    const profile = await loadProfile();
    if (!profile) {
      throw new Error("Failed to fetch user data, try again!");
    }
    const fields = {
        key: licenseKey,
        userId: String(profile.id || profile.studentId || profile.userId || "unknown"),
        name: profile.firstName ? "" + profile.firstName + " " + profile.lastName : "",
        username: profile.userName || "",
        email: profile.email || "",
        platform: isEdgenuity() ? "edgenuity" : "edmentum",
      },
      key2 = await importKey(),
      encrypted = await encryptMessage(fields, key2);
    return new Promise((resolve2, reject2) => {
      GM_xmlhttpRequest({
        method: "POST",
        url: endpoints.AUTH_REDEEM,
        data: encrypted,
        headers: {
          "Content-Type": "text/plain",
        },
        onload: async (response2) => {
          try {
            const response3 = await decryptMessage(response2.responseText, key2);
            if (!response3.error) {
              clearAuthCache(GM_setValue);
              resolve2();
            } else {
              const value2 = response3.message || "Invalid key, try again!";
              reject2(new Error(value2));
            }
          } catch (error2) {
            reject2(error2);
          }
        },
        onerror: (response2) => {
          let value2;
          if (!navigator.onLine) {
            value2 = "No internet connection. Please check your network and try again.";
          } else {
            if (response2.status === 0 || response2.status === void 0) {
              value2 = "Unable to reach the server. It may be down or blocked \u2014 try again later.";
            } else {
              if (response2.status === 200) {
                value2 = "Reached max user limit, or you already have an active key.";
              } else {
                response2.status === 403
                  ? (value2 = "Access denied (403). Your request was blocked by the server.")
                  : response2.status === 400
                    ? (value2 =
                        "Key not found, is expired, or is revoked. Please check your key and try again.")
                    : response2.status === 429
                      ? (value2 = "Too many requests (429). Please wait a moment and try again.")
                      : response2.status >= 500
                        ? (value2 = "Server error (" + response2.status + "). Please try again later.")
                        : (value2 = "Request failed (" + response2.status + "). Please try again.");
              }
            }
          }
          const value3 = response2.statusText || response2.responseText;
          if (value3) {
            value2 += " \u2014 " + value3;
          }
          reject2(new Error(value2));
        },
      });
    });
  }
  /* ak0PdJK → QvPCPe */
  async function submitKey(input, button) {
    if (button.classList.contains("disabled")) {
      return;
    }
    const licenseKey = input.value.trim();
    if (!licenseKey || licenseKey.length < 4) {
      setStatus("Please enter a valid license key", "error", input);
      return;
    }
    input.type="password";
    const reveal=document.getElementById("ex-reveal");
    reveal.textContent="Show";
    reveal.setAttribute("aria-pressed","false");
    setLoading(button, true);
    try {
      await redeemKey(licenseKey);
      if(!button.isConnected)return;
      button.setAttribute("aria-busy","false");
      button.dataset.done="true";
      button.textContent="✓ License activated";
      input.value="";
      setStatus("Success! Reloading...", "success", input);
      setTimeout(() => {
        return window.location.reload();
      }, 1100);
    } catch (error2) {
      if(!button.isConnected)return;
      setLoading(button, false);
      setStatus(error2.message || "Activation failed. Try again.", "error", input);
    }
  }
  /* XVtvPz → Bk1FgD */
  async function activateNative(licenseKey) {
    try {
      await redeemKey(licenseKey);
    } catch (error2) {
      console.log("" + config.BRAND_NAME + ": Error redeeming key:", error2);
      alert("" + config.BRAND_NAME + ": " + error2);
      throw error2;
    }
  }
  /* TaN3CMj → WzAUuhj */
  function showOverlay(updateRequired = false, loginError = null) {
    GM_addStyle(overlayStyles);
    const markup = updateRequired ? updateMarkup() : activationMarkup();
    document.body.insertAdjacentHTML("beforeend", markup);
    const overlay = document.getElementById("nexus-overlay");
    if (!overlay) {
      return;
    }
    if(!updateRequired&&loginError){
      const note=document.createElement('p');
      note.className='ex-restore-error';
      note.style.cssText='color:#f0b78a;font-size:12px;line-height:1.5';
      note.textContent='Automatic sign-in could not finish. '+(loginError.payload?.message||loginError.message||'Enter your key to continue.');
      const input=overlay.querySelector('#auth-key');
      input?.closest('form')?.prepend(note);
      if(!note.isConnected)input?.parentElement?.parentElement?.append(note);
    }
    const stopEvent = (arg1) => {
        return arg1.stopPropagation();
      },
      eventNames = [
        "click",
        "mousedown",
        "mouseup",
        "pointerdown",
        "pointerup",
        "touchstart",
        "touchend",
        "keydown",
        "keyup",
        "keypress",
        "focusin",
        "focusout",
      ];
    for (const item of eventNames) overlay.addEventListener(item, stopEvent, false);
    const htmlStyle = document.documentElement.style.cssText,
      bodyStyle = document.body.style.cssText;
    document.documentElement.style.cssText += `
    overflow: hidden !important;
    height: 100% !important;
    width: 100% !important;
    position: relative !important;
    transform: none !important;
    zoom: 1 !important;
  `;
    document.body.style.cssText += `
    overflow: hidden !important;
    height: 100% !important;
    width: 100% !important;
    position: relative !important;
    transform: none !important;
    zoom: 1 !important;
  `;
    const closeButton = document.getElementById("nexus-close-btn"),
      headerClose = document.getElementById("nexus-header-close"),
      close = () => {
        closeOverlay();
        document.documentElement.style.cssText = htmlStyle;
        document.body.style.cssText = bodyStyle;
      };
    if (closeButton) {
      closeButton.addEventListener("click", close);
    }
    if (headerClose) {
      headerClose.addEventListener("click", close);
    }
    if (!updateRequired) {
      const authKeyElement = document.getElementById("auth-key"),
        redeemElement = document.getElementById("nexus-redeem");
      if (authKeyElement && redeemElement) {
        const reveal=document.getElementById("ex-reveal");
        const help=overlay.querySelector("#ex-help"),answer=overlay.querySelector("#ex-answer");
        help.onclick=()=>{
          answer.hidden=!answer.hidden;
          help.setAttribute("aria-expanded",String(!answer.hidden));
        };
        reveal.onclick=()=>{
          const visible=authKeyElement.type==="password";
          authKeyElement.type=visible?"text":"password";
          reveal.textContent=visible?"Hide":"Show";
          reveal.setAttribute("aria-pressed",String(visible));
        };
        authKeyElement.focus();
        redeemElement.addEventListener("click", (event2) => {
          event2.preventDefault();
          submitKey(authKeyElement, redeemElement);
        });
        authKeyElement.addEventListener("keypress", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            submitKey(authKeyElement, redeemElement);
          }
        });
        authKeyElement.addEventListener("input", () => {
          authKeyElement.classList.remove("error", "success");authKeyElement.removeAttribute("aria-invalid");
          const status = document.getElementById("nexus-status");
          if (status) {
            status.className = "nexus-status";
            status.innerHTML = "";
          }
        });
      }
    }
    const keyInput = new MutationObserver(() => {
      if (!document.body.contains(overlay)) {
        document.documentElement.style.cssText = htmlStyle;
        document.body.style.cssText = bodyStyle;
        keyInput.disconnect();
      }
    });
    keyInput.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }
  function installPageStorageHook() {
    if (host.onPageHook) return host.onPageHook();
    const Storage = host.Storage ?? window.Storage;
    const marker = Symbol.for("nexus.storage-filter.v1");
    const originalSetItem = Storage.prototype.setItem;
    if (originalSetItem[marker]) return;
    Storage.prototype.setItem = function (key, value) {
      if (key === "RecentPageID" || key === "WrongPageID") return;
      return originalSetItem.call(this, key, value);
    };
    Object.defineProperty(Storage.prototype.setItem, marker, { value: true });
  }
  async function requestVersion(url) {
    return new Promise((resolve, reject) =>
      GM_xmlhttpRequest({
        method: "GET",
        url,
        onload: (response) => resolve(response.responseText),
        onerror: reject,
      }),
    );
  }
  /* Vshl1l → KaGhki3 */
  async function needsUpdate() {
    try {
      const value2 = await requestVersion(endpoints.VERSION),
        { version: remoteVersion } = await JSON.parse(value2),
        value3 = GM_info.script.version;
      const remote = String(remoteVersion).match(/^\d+(?:\.\d+)*$/);
      const local = String(value3).match(/^\d+(?:\.\d+)*$/);
      if (!remote || !local) return false;
      const a = remote[0].split('.').map(Number), b = local[0].split('.').map(Number);
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
      }
      return false;
    } catch (error2) {
      console.error("" + config.BRAND_NAME + ": Failed to check for updates");
      throw Error("Version check failed: "+(error2?.message || String(error2)));
    }
  }
  /* Bhbz2p_ → z_eJtpu */
  async function downloadModule(url, request = GM_xmlhttpRequest) {
    try {
      const response = await host.fetch(url);
      if (response.ok) {
        const text = await response.text();
        if (text) return text;
      }
    } catch {}
    return new Promise((resolve, reject) => {
      const fail = (message) => {
        alert(config.BRAND_NAME + ": " + message);
        reject(new Error(message));
      };
      request({
        method: "GET",
        url,
        onload(response) {
          if (response.status >= 200 && response.status < 300 && response.responseText)
            resolve(response.responseText);
          else fail("Failed to download module from server (HTTP " + response.status + ")");
        },
        onerror() {
          fail("Network error while downloading module. Check your internet connection.");
        },
      });
    });
  }
  async function importDownloadedModule(source) {
    const URL = host.URL ?? globalThis.URL;
    const Blob = host.Blob ?? globalThis.Blob;
    const objectUrl = URL.createObjectURL(new Blob([source], { type: "application/javascript" }));
    try { return await import(objectUrl); }
    finally { URL.revokeObjectURL(objectUrl); }
  }
  /* dyStn3c → T0Y2aA3 */
  /* _KsUWvy → OYlgnH */
  async function loadModule(platform2, api, baseUrl, overridePath) {
    const modulePath =
        overridePath || "/static/module" + (platform2 !== "edgenuity" ? "-" + platform2 : "") + ".js",
      moduleUrl = "" + baseUrl + modulePath;
    const loadedModule = host.importLocalModule
      ? await host.importLocalModule(moduleUrl)
      : host.moduleFixture
        ? await host.moduleFixture(await downloadModule(moduleUrl, api.GM_xmlhttpRequest))
        : await importDownloadedModule(await downloadModule(moduleUrl, api.GM_xmlhttpRequest));
    if (loadedModule.nexusOnTop) {
      await loadedModule.nexusOnTop(
        api.GM_xmlhttpRequest,
        api.GM_getValue,
        api.GM_setValue,
        api.GM_addStyle,
        api.GM_addValueChangeListener,
        api.GM_listValues,
        api.GM_registerMenuCommand,
        baseUrl,
        api.GM_info,
        api.GM_cookie,
      );
    } else {
      const error2 = new Error("Module loaded but is invalid (missing entry point)");
      console.error("" + config.BRAND_NAME + ":", error2);
      alert("" + config.BRAND_NAME + ": " + error2.message);
      throw error2;
    }
  }
  /* cFytbX0 → G3rr_sm */
  async function wait(milliseconds) {
    return new Promise((resolve2) => {
      return setTimeout(resolve2, milliseconds);
    });
  }
  const userscriptApi = {
    GM_xmlhttpRequest: GM_xmlhttpRequest,
    GM_getValue: GM_getValue,
    GM_setValue: GM_setValue,
    GM_addStyle: GM_addStyle,
    GM_addValueChangeListener: GM_addValueChangeListener,
    GM_listValues: GM_listValues,
    GM_registerMenuCommand: GM_registerMenuCommand,
    GM_info: GM_info,
    GM_cookie: typeof GM_cookie !== "undefined" ? GM_cookie : void 0,
  };
  /* VV70gql → tcn540 */
  async function initialize(page, attempt = 0) {
    try {
      const updateRequired = await needsUpdate();
      if (updateRequired) {
        if (GM_info.script.isNative) {
          return alert(
            "" +
              config.BRAND_NAME +
              ": An update is required. Please contact support. (update_required: " +
              GM_info.script.version +
              ")",
          );
        }
        return showOverlay(true);
      }
    } catch (error2) {
      console.error(error2);
      if(attempt>=2)throw error2;
      console.error("" + config.BRAND_NAME + ": Failed to check for updates, retrying...");
      await wait(1000*(attempt+1));
      return initialize(page,attempt+1);
    }
    let session;
    try {
      if (page.isNova && GM_xmlhttpRequest.customBackend && window.location.hostname === "nova-player.edgenuity.com" && window.top !== window.self) {
        await loadModule("edgenuity", userscriptApi, config.BASE_URL, "/static/novamodule.js");
        return;
      }
      const platform = isEdgenuity() ? "edgenuity" : "edmentum",
        options = {
          platform,
          isEdgenuityNova: page.isNova,
          isEdmentumSlide: page.isSlide,
          noModule: true,
        };
      session =
        page.isNova || page.isSlide
          ? await login(options)
          : await loginWithCache(
              options,
              GM_xmlhttpRequest,
              GM_getValue,
              GM_setValue,
              GM_registerMenuCommand,
            );
      if (page.isNova) {
        await loadModule("edgenuity", userscriptApi, config.BASE_URL, "/static/novamodule.js");
      } else {
        const { error: loginError } = session;
        if (loginError) {
          throw new Error("Failed to load module content");
        }
        await loadModule(platform, userscriptApi, config.BASE_URL);
      }
    } catch (error2) {
      if (session && !session.error) {
        console.error("" + config.BRAND_NAME + ": Module loading failed:", error2);
        alert("" + config.BRAND_NAME + ": Failed to load module. Please try refreshing the page.");
        return;
      }
      console.error("" + config.BRAND_NAME + ": Authentication failed:", error2);
      if (GM_info.script.isNative) {
        return activateNative(GM_info.script.key);
      }
      return showOverlay(false,error2);
    }
    console.log("" + config.BRAND_NAME + ": Successfully logged in.");
  }
  async function startNexus() {
    try {
      if (skipFrame()) {
        return;
      }
      try {
        const url2 = new URL(window.location.href);
        if (
          url2.pathname.toLowerCase() === "/assessments-delivery/ed/assessment/error/contenterror" &&
          url2.searchParams.get("errorType")?.toLowerCase() === "resourcelocked"
        ) {
          window.history.go(-1);
          return;
        }
      } catch {}
      const novaPage = isNova(),
        slidePage = isSlide();
      if (novaPage && window.location.href.includes("assets")) {
        return;
      }
      if (!novaPage && !slidePage) {
        console.log(
          "%c" + config.BRAND_NAME + " %c· Ready",
          "color: lightblue; font-size: 48px; font-weight: bold;",
          "color: #94a3b8; font-size: 18px;",
        );
        console.log("" + config.BRAND_NAME + ": Script has started.");
      }
      if (isEdgenuity()) {
        installPageStorageHook();
      }
      await initialize({
        isNova: novaPage,
        isSlide: slidePage,
      });
    } catch (error2) {
      console.error("" + config.BRAND_NAME + ": Fatal error:", error2);
      alert(
        "" +
          config.BRAND_NAME +
          " Error: " +
          (error2 instanceof Error ? error2.message : String(error2)),
      );
    }
  }
  return {
    loadProfile,
    installPageStorageHook,
    importDownloadedModule,
    startNexus,
    isNova,
    isSlide,
    skipFrame,
    initialize,
    loadModule,
    downloadModule,
    needsUpdate,
    retry,
    readCache,
    saveCache,
    showOverlay,
    activationMarkup,
    updateMarkup,
    closeOverlay,
    encryptMessage,
    decryptMessage,
  };
}
