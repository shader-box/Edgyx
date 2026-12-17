/** Wait for page controls without treating an early render as a missing answer. */
export function waitForAnswerControls(root,probe,{timeoutMs=5000,isCurrent=()=>true,signal}={}) {
  const active=()=>Boolean(root)&&!signal?.aborted&&isCurrent()&&root.isConnected!==false;
  const read=()=>{try{return active()?probe():null;}catch{return null;}};
  const found=read();
  if(found||!active()||timeoutMs<=0)return Promise.resolve(found||null);
  return new Promise(resolve=>{
    let observer,timer,poll,finished=false;
    const finish=value=>{if(finished)return;finished=true;observer?.disconnect();clearTimeout(timer);clearInterval(poll);signal?.removeEventListener('abort',abort);resolve(value);};
    const check=()=>{if(!active())return finish(null);const value=read();if(value)finish(value);};
    const abort=()=>finish(null);
    const browser=root.ownerDocument?.defaultView??globalThis;
    if(browser.MutationObserver){observer=new browser.MutationObserver(check);observer.observe(root,{subtree:true,childList:true,attributes:true,characterData:true});}
    timer=setTimeout(()=>finish(read()||null),timeoutMs);
    poll=setInterval(check,40);
    signal?.addEventListener('abort',abort,{once:true});
    check();
  });
}

/** Keep the application inside its own question, including when its DOM is still rendering. */
export async function findLearnosityContainer(root,item,options={}) {
  const ids=new Set([item?.questionId,...(item?.references??[])].filter(value=>value!=null).map(String));
  return waitForAnswerControls(root,()=>{
    const nodes=[...(root.nodeType===1?[root]:[]),...root.querySelectorAll('[data-reference],[data-lrn-widget-container],[id]')];
    return nodes.find(node=>ids.has(node.getAttribute('data-reference'))||ids.has(node.getAttribute('data-lrn-widget-container'))||ids.has(node.id));
  },options);
}
