from pathlib import Path
import re
p=Path('reconstructed/module.js');s=p.read_text(encoding='utf-8')
s=s.replace('function helper197() {\n  throw new Error("Offline review: network interception omitted");\n}', '''// KikeSd: observe EdgeEx GraphQL responses through the existing response handler.
function helper197() {
  if (!window.location.href.includes("student.ex")) return;
  const originalFetch = window.fetch;
  window.fetch = new Proxy(originalFetch, {
    async apply(target, thisArg, args) {
      return V3njigr([target, thisArg, args], { KT6Qh89: state192 });
    },
  });
}''')
s=s.replace('function helper200() {\n  throw new Error("Offline review: network interception omitted");\n}', '''// BXvdcVM/VLTBuQs: suppress the original session-log endpoint.
function helper200() {
  const isSessionLog = url => !!url && url.includes(state198);
  const originalFetch = window.fetch;
  window.fetch = new Proxy(originalFetch, {
    apply(target, thisArg, args) {
      const input = args[0];
      const url = typeof input === "string" ? input
        : input instanceof Request ? input.url
        : input instanceof URL ? input.href : undefined;
      if (isSessionLog(url)) return Promise.resolve(new Response(null, { status: 204, statusText: "No Content" }));
      return target.apply(thisArg, args);
    },
  });
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...args) {
    const href = typeof url === "string" ? url : url?.href;
    if (isSessionLog(href)) return originalOpen.call(this, "GET", "data:text/plain,", ...args);
    return originalOpen.call(this, method, url, ...args);
  };
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const originalBeacon = navigator.sendBeacon.bind(navigator);
    try {
      navigator.sendBeacon = function (url, data) {
        const href = typeof url === "string" ? url : url?.href;
        if (isSessionLog(href)) return true;
        return originalBeacon(url, data);
      };
    } catch {}
  }
}''')
s=s.replace('function helper401() {\n  throw new Error("Offline review: live account lookup omitted");\n}', '''function helper401(name) {
  const cookie = document.cookie.split("; ").find(value => value.startsWith(name + "="));
  if (!cookie) return null;
  return cookie.slice(cookie.indexOf("=") + 1) || null;
}''')
x=Path('originals/module.decoded.js').read_text(encoding='utf-8');a=x.index('    ["DPXbqW"]: function');a=x.index('\n',a)+1;b=x.index('\n    },',a);body=x[a:b]
body=body.replace('      [[], _HepyC[54]] = MGAxiNK;\n','').replace('_HepyC[54]["UYrK5B"]','decodeStudentToken')
globals={'iuyoaRy':'window','PprnIX2':'document','v8eliC':'String','pcWfyj1':'sessionStorage','EVJnCN':'JSON'}
for key,value in globals.items():body=body.replace('saMItX_("'+key+'")',value)
rename={'B1rCHkx':'launchData','pmc1q5':'index','Pc3K7d6':'storageKey','yukjjsI':'storedValue','OpJYiKw':'storedUser','bLj9bN':'profile','eh6HOg':'name','TccqBP':'givenName','MfwNtA':'familyName','hrwOfF':'cookie','Ma0anq':'accessToken','nwyHr2':'payload','EGo3N3':'username','RI1NN1':'navbarTitle','UMn1DD':'userTitle','_HepyC':'value'}
for old,new in rename.items():body=re.sub(r'\b'+old+r'\b',new,body)
body=re.sub(r'\["([A-Za-z_$][\w$]*)"\]',r'.\1',body)
replacement='''function decodeStudentToken(token) {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64 + "=".repeat((4 - base64.length % 4) % 4)));
  } catch { return null; }
}
function helper265() {
'''+body+'\n}'
s=s.replace('function helper265() {\n  throw new Error("Offline review: live account lookup omitted");\n}',replacement)
s=s.replace('    /* Proctoring bypass omitted */','''    // Original LockdownBrowser launch-page branch, recovered from nexusOnTop.
    if (window.location.href.includes("LockdownBrowser/Launch")) {
      if (scriptInfo && scriptInfo.script.isNative) {
        showToast("Proctorio detected, bypassing...", 4500);
        const beginButton = document.querySelector('rds-button.button.begin[type="primary"]');
        const agreeButton = document.querySelector("div.test_start_button.agree_button");
        const button = agreeButton || beginButton;
        if (button) {
          const interval = setInterval(() => {
            if (!button.hasAttribute("disabled")) {
              clearInterval(interval);
              button.click();
            }
          }, 100);
        }
        return;
      }
      showModal("Proctorio Detected", "The proctor bypass is available for purchase as a separate addon on our website. If you already have it, make sure to follow the bypass-specific installation instructions on the website.", [{
        text: "Okay!", color: "success",
        onClick: () => document.getElementById("nexusmodal").classList.remove("modal--show"),
      }]);
    }''')
p.write_text(s,encoding='utf-8')
