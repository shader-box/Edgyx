const {JSDOM}=require(require('path').join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules','jsdom'));
const {pathToFileURL}=require('url');
(async()=>{const dom=new JSDOM('<!doctype html><html><head></head><body></body></html>',{url:'https://fixture.invalid/'});
for(const name of ['window','document','navigator','HTMLInputElement','HTMLIFrameElement','MutationObserver','MouseEvent','KeyboardEvent','Event','CustomEvent','localStorage','sessionStorage'])Object.defineProperty(globalThis,name,{configurable:true,value:dom.window[name]});
globalThis.fetch=async()=>{throw Error('Network disabled in smoke test');};
globalThis.GM_getValue=(name,fallback)=>fallback;
const timer=setTimeout(()=>{console.error('Timed out');process.exit(2);},4000);
try{const loaded=await import(pathToFileURL(require('path').resolve('reconstructed',process.argv[2])).href);if(typeof loaded.nexusOnTop!=='function')throw Error('Missing nexusOnTop');console.log(process.argv[2]+': import OK');clearTimeout(timer);dom.window.close();}catch(error){console.error(error.stack);process.exit(1);}
})();
