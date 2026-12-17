import {loadAiProvider} from './ai-provider.mjs';
import {createAnswerGenerator} from './ai-answers.mjs';

const provider=await loadAiProvider(new URL('data/',import.meta.url));
if(!provider){console.error('Puter is not configured. Run node backend/connect-ai.mjs first.');process.exitCode=2;}
else{
  try{
    const result=await createAnswerGenerator(provider).classic({question:{id:'provider-check',context:{text:['What is 2 + 2?']},answers:[{id:'a',type:'radio',text:'3'},{id:'b',type:'radio',text:'4'}]}},'provider-check');
    if(result.answerIds.length!==1||result.answerIds[0]!=='b')throw Error('Provider returned an incorrect answer to the check question.');
    console.log('Live cloud AI check passed using '+result.provider+' / '+result.model+'.');
  }catch(error){console.error(error.code??'ai_check_failed',error.message);process.exitCode=1;}
}
// The SDK can retain background handles; this command has no work left after the check.
process.exit(process.exitCode??0);
