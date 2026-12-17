import {readFile} from 'node:fs/promises';
import {BackendError} from './license-store.mjs';

export async function loadAiProvider(directory,env=process.env) {
  let settings={};
  try{settings=JSON.parse(await readFile(new URL('ai.json',directory),'utf8'));}
  catch(error){if(error.code!=='ENOENT')throw Error('Invalid backend/data/ai.json configuration.');}
  const token=env.PUTER_AUTH_TOKEN||settings.token;
  if(!token)return null;
  if(typeof token!=='string'||token.length<8||token.length>16000)throw Error('Invalid Puter token configuration.');
  const {init}=await import('@heyputer/puter.js/src/init.cjs');
  const puter=init(token);
  return createAiProvider({chat:puter.ai.chat.bind(puter.ai),models:env.AI_MODELS?.split(',')||settings.models});
}

export function createAiProvider({chat,models=['openai/gpt-4o-mini','openai/gpt-4.1-mini'],timeoutMs=14000,delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))}) {
  if(typeof chat!=='function'||!Array.isArray(models)||!models.length||models.length>3||models.some(model=>typeof model!=='string'||!model.trim()))throw Error('Invalid AI provider configuration.');
  let active=0;
  return {
    name:'puter',
    async generate(messages,schema,{signal}={}) {
      if(active>=2)throw new BackendError(429,'ai_busy','Two AI requests are already running. Try again shortly.');
      active++;
      const controller=new AbortController();
      const abort=()=>controller.abort();
      signal?.addEventListener('abort',abort,{once:true});
      if(signal?.aborted)abort();
      const timer=setTimeout(abort,timeoutMs);
      // Race as well as signal the SDK so an unresponsive transport cannot hold a slot indefinitely.
      const cancelled=new Promise((_,reject)=>controller.signal.addEventListener('abort',()=>reject(new BackendError(504,'ai_timeout','AI request timed out or was cancelled.')),{once:true}));
      const work=async()=>{
        for(let attempt=0;attempt<models.length+1;attempt++){
          if(controller.signal.aborted)throw new BackendError(504,'ai_timeout','AI request timed out or was cancelled.');
          const model=models[Math.min(attempt,models.length-1)];
          try{
            const response=await chat(messages,{model,stream:false,normalize:true,max_tokens:1600,temperature:0,
              outputFormat:{type:'json_schema',name:'question_answers',strict:true,schema},signal:controller.signal});
            const content=response?.message?.content??response?.choices?.[0]?.message?.content;
            const text=Array.isArray(content)?content.filter(part=>part.type==='text').map(part=>part.text).join(''):content;
            if(typeof text!=='string'||text.length>100000)throw new BackendError(502,'ai_invalid_response','AI returned missing or oversized content.');
            let data;
            try{data=JSON.parse(text);}catch{throw new BackendError(502,'ai_invalid_response','AI returned invalid JSON.');}
            return {data,model,provider:'puter'};
          }catch(error){
            if(error instanceof BackendError)throw error;
            const code=String(error?.code??error?.error?.code??'');
            const status=Number(error?.status??error?.statusCode??error?.response?.status);
            if(status===401||status===403||/auth|permission|token/.test(code))throw new BackendError(503,'ai_credentials','Puter rejected the backend token. Update PUTER_AUTH_TOKEN.');
            if(status===402||/insufficient_funds|usage_limit|quota/.test(code))throw new BackendError(503,'ai_quota_exhausted','The Puter allowance is exhausted. No alternate paid provider was called.');
            if(controller.signal.aborted)throw new BackendError(504,'ai_timeout','AI request timed out or was cancelled.');
            const retryable=[404,408,429,500,502,503,504].includes(status)||/network|model_not_found|rate_limit|unavailable/.test(code);
            if(!retryable||attempt===models.length)throw new BackendError(502,'ai_provider_failed','The AI provider could not complete this request.');
            // Respect long retry instructions by returning to the caller instead of retrying early.
            const header=error?.response?.headers?.get?.('retry-after');
            const seconds=header==null?0:Number.isFinite(Number(header))?Number(header):Math.max(0,(Date.parse(header)-Date.now())/1000);
            if(seconds>2)throw new BackendError(429,'ai_rate_limited','Puter rate limit reached. Wait before trying again.');
            await delay(Math.max(250,Number.isFinite(seconds)?seconds*1000:250));
          }
        }
      };
      try{
        if(controller.signal.aborted)throw new BackendError(504,'ai_timeout','AI request timed out or was cancelled.');
        return await Promise.race([work(),cancelled]);
      }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);active--;}
    },
  };
}
