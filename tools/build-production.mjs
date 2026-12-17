import {spawnSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import JSConfuser from '../backend/node_modules/js-confuser/dist/index.js';
process.env.EDGYX_API_URL='https://api.edgyx.net';
process.env.EDGYX_OBFUSCATE='1';
const result=spawnSync(process.execPath,['tools/build-userscript.mjs'],{stdio:'inherit',env:process.env});
if(result.status!==0)process.exit(result.status||1);
const source=(await readFile('dist/nexus-readable.user.js','utf8')).replaceAll('Nexus','Edgyx').replaceAll('Made with ♥ by Luck','Made by Skyme');
if(!source.includes('host.baseUrl = "https://api.edgyx.net"'))throw Error('Production API URL missing');
if(source.includes('The custom backend must be local.'))throw Error('Local-only backend restriction remains');
const marker='// ==/UserScript==';
const end=source.indexOf(marker)+marker.length;
const metadata=source.slice(0,end);
const resultCode=await JSConfuser.obfuscate(source.slice(end),{
  target:'browser',preset:'medium',renameGlobals:false,
  stringConcealing:true,stringEncoding:true
});
const production=metadata+'\n'+resultCode.code+'\n';
await writeFile('dist/nexus-readable.user.js',production);
await writeFile('website/edgyx.user.js',production);
await writeFile('website/nexus.user.js',production);
console.log('Production loader and embedded modules obfuscated.');
