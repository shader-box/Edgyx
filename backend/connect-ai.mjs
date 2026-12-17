import {getAuthToken} from '@heyputer/puter.js/src/init.cjs';
import {mkdir,writeFile} from 'node:fs/promises';

console.log('Complete the Puter sign-in opened by the official SDK. The token will be saved locally, never printed.');
const token=await getAuthToken();
await mkdir(new URL('data/',import.meta.url),{recursive:true});
await writeFile(new URL('data/ai.json',import.meta.url),JSON.stringify({token,models:['openai/gpt-4o-mini','openai/gpt-4.1-mini']},null,2)+'\n',{mode:0o600});
console.log('Puter connected. Restart node backend/server.mjs, then run node backend/check-ai.mjs.');
