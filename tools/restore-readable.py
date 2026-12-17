from pathlib import Path
import re
base=Path('reconstructed')
for filename in ['module.js','module-edmentum.js']:
 p=base/filename;s=p.read_text(encoding='utf-8');s='import { createAccountLookups } from "./account-lookups.js";\n'+s
 for name in ['edgenuityId','edgenuityProfile','edmentumProfile']:
  s=re.sub(r'async function '+name+r'\(\) \{\s*throw new Error\("Offline review: live account lookup omitted"\);\s*\}', 'async function '+name+'() {\n  return createAccountLookups().'+name+'();\n}',s)
 p.write_text(s,encoding='utf-8')
p=base/'loader.js';s=p.read_text(encoding='utf-8');s='import { createAccountLookups } from "./account-lookups.js";\n'+s
for name in ['edgenuityId','edgenuityProfile']:
 s=s.replace('return host.'+name+'();','return typeof host.'+name+' === "function" ? host.'+name+'() : createAccountLookups(host).'+name+'();')
a=s.index('    const page = host.window;',s.index('async function edmentumProfile'));b=s.index('\n  }',a)
s=s[:a]+'    return createAccountLookups(host).edmentumProfile();'+s[b:]
key='NkZCcW5HMHoyOWNVcDE0S2xzZWt0U3drcWg0OG9xYUQ='
s=s.replace('SECRET_KEY_BASE64: host.fixtureKeyBase64,','SECRET_KEY_BASE64: host.fixtureKeyBase64 ?? "'+key+'",')
for name in ['module.js','module-edmentum.js','novamodule.js']:
 p2=base/name;x=p2.read_text(encoding='utf-8').replace('"[key omitted]"','"'+key+'"');p2.write_text(x,encoding='utf-8')
s=s.replace('  function omittedPageHook() {\n    host.onPageHook?.();\n  }','''  function installPageStorageHook() {
    if (host.onPageHook) return host.onPageHook();
    const Storage = host.Storage ?? window.Storage;
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "RecentPageID" || key === "WrongPageID") return;
      return originalSetItem.call(this, key, value);
    };
  }''').replace('omittedPageHook();','installPageStorageHook();')
s=s.replace('      : await host.moduleFixture(await downloadModule(moduleUrl, api.GM_xmlhttpRequest));','''      : host.moduleFixture
        ? await host.moduleFixture(await downloadModule(moduleUrl, api.GM_xmlhttpRequest))
        : await importDownloadedModule(await downloadModule(moduleUrl, api.GM_xmlhttpRequest));''')
pos=s.index('  /* dyStn3c');s=s[:pos]+'''  async function importDownloadedModule(source) {
    const URL = host.URL ?? globalThis.URL;
    const Blob = host.Blob ?? globalThis.Blob;
    const objectUrl = URL.createObjectURL(new Blob([source], { type: "application/javascript" }));
    try { return await import(objectUrl); }
    finally { URL.revokeObjectURL(objectUrl); }
  }
'''+s[pos:]
p.write_text(s,encoding='utf-8')
