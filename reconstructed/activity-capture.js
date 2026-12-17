/** Capture only the activity response already requested by the page. No replay or extra requests. */
export function installActivityCapture(page) {
  const marker='__nexusActivityCaptureV1';
  if(page[marker])return page[marker];
  const limit=8*1024*1024,recent=new Map(),xhrUrls=new WeakMap(),watched=new WeakSet();
  const allowedOrigin=origin=>{try{return /(^|\.)(edgenuity\.com|edmentum\.com)$/.test(new URL(origin).hostname);}catch{return false;}};
  const targets=new Set(['https://student.edgenuity.com','https://student.ex.edgenuity.com','https://nova-player.edgenuity.com']);
  try{const ref=new URL(page.document.referrer).origin;if(allowedOrigin(ref))targets.add(ref);}catch{}
  try{for(const origin of Array.from(page.location.ancestorOrigins??[]))if(allowedOrigin(origin))targets.add(origin);}catch{}
  const activityUrl=value=>{
    try{const url=new URL(typeof value==='string'?value:value?.url,page.location.href);
      return url.hostname==='items.learnosity.com'&&/\/activity\/?$/.test(url.pathname)&&url.searchParams.get('a')==='get'?url.href:null;
    }catch{return null;}
  };
  function deliver(message) {
    const envelope=JSON.stringify(message);
    // The existing listener accepts JSON strings from the Learnosity origin.
    if(page.location.hostname!=='items.learnosity.com')page.postMessage(envelope,page.location.origin);
    let target=page.parent;
    for(let depth=0;target&&target!==page&&depth<8;depth++){
      for(const origin of targets)try{target.postMessage(envelope,origin);}catch{}
      if(target.parent===target)break;
      target=target.parent;
    }
  }
  function record(url,value) {
    let responseText;
    try{responseText=typeof value==='string'?value:JSON.stringify(value);if(!responseText||responseText.length>limit)return;
      const body=JSON.parse(responseText),activity=body?.data?.apiActivity??body?.apiActivity??body;
      if(!activity||(!Array.isArray(activity.questionsApiActivity?.questions)&&!Array.isArray(activity.questions)&&!Array.isArray(activity.items)))return;
    }catch{return;}
    const message={type:'nexusActivityResponse',url,responseText};
    recent.delete(url);recent.set(url,message);
    let bytes=[...recent.values()].reduce((sum,item)=>sum+item.responseText.length,0);
    while(recent.size>12||bytes>limit*2){const [key,old]=recent.entries().next().value;recent.delete(key);bytes-=old.responseText.length;}
    deliver(message);
  }
  if(typeof page.fetch==='function'){
    const nativeFetch=page.fetch;
    page.fetch=function(...args){
      const promise=Reflect.apply(nativeFetch,this,args),url=activityUrl(args[0]);
      if(url)Promise.resolve(promise).then(response=>{
        if(response.ok)response.clone().text().then(text=>record(url,text)).catch(()=>{});
      }).catch(()=>{});
      return promise;
    };
  }
  const proto=page.XMLHttpRequest?.prototype;
  if(proto?.open){
    const nativeOpen=proto.open;
    proto.open=function(method,url,...args){xhrUrls.set(this,activityUrl(url));return Reflect.apply(nativeOpen,this,[method,url,...args]);};
    const nativeSend=proto.send;
    proto.send=function(...args){
      if(!watched.has(this)){watched.add(this);this.addEventListener('load',()=>{
        const url=xhrUrls.get(this);if(!url)return;
        if(this.status<200||this.status>=300)return;
        try{record(url,this.responseType==='json'?this.response:this.responseText);}catch{}
      });}
      return Reflect.apply(nativeSend,this,args);
    };
  }
  page.addEventListener('message',event=>{
    if(event.data?.type!=='nexusActivityCaptureReady'||!allowedOrigin(event.origin)||!event.source)return;
    targets.add(event.origin);
    for(const message of recent.values())try{event.source.postMessage(JSON.stringify(message),event.origin);}catch{}
  });
  const api={size:()=>recent.size};
  Object.defineProperty(page,marker,{value:api,configurable:true});
  return api;
}

/** Keep early frame responses until the UI module and license have initialized. */
export function createActivityInbox(page) {
  const recent=new Map(),listeners=new Set();
  const notify=(listener,event)=>{try{Promise.resolve(listener(event)).catch(error=>page.console?.error('[Nexus] Activity handling failed:',error));}catch(error){page.console?.error('[Nexus] Activity handling failed:',error);}};
  page.addEventListener('message',event=>{
    if(event.origin!=='https://items.learnosity.com'&&event.origin!==page.location.origin)return;
    let data;
    try{data=typeof event.data==='string'?JSON.parse(event.data):event.data;}catch{return;}
    if(data?.type!=='nexusActivityResponse'||typeof data.responseText!=='string'||data.responseText.length>8*1024*1024)return;
    try{const url=new URL(data.url);if(url.hostname!=='items.learnosity.com'||!/\/activity\/?$/.test(url.pathname)||url.searchParams.get('a')!=='get')return;}catch{return;}
    const previous=recent.get(data.url);
    if(previous?.data.responseText===data.responseText)return;
    const captured={origin:event.origin,source:event.source,data};
    recent.delete(data.url);recent.set(data.url,captured);
    let bytes=[...recent.values()].reduce((sum,item)=>sum+item.data.responseText.length,0);
    while(recent.size>12||bytes>16*1024*1024){const key=recent.keys().next().value;bytes-=recent.get(key).data.responseText.length;recent.delete(key);}
    for(const listener of listeners)notify(listener,captured);
  });
  return {
    subscribe(listener){
      listeners.add(listener);
      const latestByFrame=new Map();
      for(const event of recent.values())latestByFrame.set(event.source,event);
      for(const event of latestByFrame.values())notify(listener,event);
      for(const frame of page.document.querySelectorAll('iframe'))try{frame.contentWindow?.postMessage({type:'nexusActivityCaptureReady'},'https://items.learnosity.com');}catch{}
      return ()=>listeners.delete(listener);
    },
  };
}
