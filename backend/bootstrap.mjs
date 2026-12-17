import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import path from 'node:path';

export async function loadBackendCredentials(directory) {
  await mkdir(directory,{recursive:true,mode:0o700});
  const target=path.join(directory,'bootstrap.json');
  const supplied=process.env.CUSTOM_BACKEND_ADMIN_KEY;
  if(supplied) {
    if(supplied.length<32)throw Error('CUSTOM_BACKEND_ADMIN_KEY must contain at least 32 characters.');
    return {adminKey:supplied,credentialPath:null};
  }
  try {
    await writeFile(target,JSON.stringify({adminKey:'adm_'+randomBytes(32).toString('base64url')},null,2)+'\n',{flag:'wx',mode:0o600});
  } catch(error) {if(error.code!=='EEXIST')throw error;}
  const credentials=JSON.parse(await readFile(target,'utf8'));
  if(typeof credentials.adminKey!=='string'||credentials.adminKey.length<32)throw Error('Invalid administrator credentials in '+target);
  return {adminKey:credentials.adminKey,credentialPath:target};
}
