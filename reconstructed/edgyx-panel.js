export function mountSessionLink(menu,context,readCurrent=()=>null){
  const toggle=menu.querySelector('#sessionLinkToggle');
  const client=context.customBackend;
  if(!toggle||!client)return;
  const state=menu.querySelector('#sessionLinkState');
  const message=menu.querySelector('#sessionLinkMessage');
  const details=menu.querySelector('#sessionLinkDetails');
  const input=menu.querySelector('#sessionLinkCode');
  const row=toggle.closest('.feature');
  let code=null,timer=null,busy=false,sharingUntil=0;
  const approval=menu.querySelector('#sessionLinkApproval'),match=menu.querySelector('#sessionLinkMatch'),revoke=menu.querySelector('#sessionLinkRevoke');
  const approve=menu.querySelector('#sessionLinkApprove'),deny=menu.querySelector('#sessionLinkDeny');
  let pending=null;
  function showSharing(until){
    sharingUntil=Date.parse(until)||0;
    revoke.hidden=sharingUntil<=Date.now();
  }
  function showApproval(request){
    const changed=request?.id!==pending?.id;
    pending=request;
    approval.hidden=!request;
    if(!request)return;
    match.textContent=request.match;
    if(changed){
      if(menu.classList.contains('collapsed'))menu.querySelector('#collapseButton')?.click();
      const featuresTab=menu.querySelector('[data-tab="features"]');
      if(featuresTab&&!featuresTab.classList.contains('active'))featuresTab.click();
      menu.querySelector('#dashboardRelayOptions')?.classList.add('visible');
      approval.scrollIntoView({block:'nearest',behavior:'smooth'});
      message.textContent='Approve only a connection request you made.';
    }
  }
  const ua=navigator.userAgent;
  const metadata={
    device:/iPad|Tablet/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'Tablet':/Mobile|iPhone|Android/.test(ua)?'Phone':'Desktop',
    browser:/FocusBrowser/i.test(ua)?'Focus':/Edg\//.test(ua)?'Edge':/Firefox|FxiOS/.test(ua)?'Firefox':/Chrome|CriOS/.test(ua)?'Chrome':/Safari/.test(ua)?'Safari':'Other',
    version:context.GM_info?.script?.version||'1.5.28'
  };
  function reset(){
    clearInterval(timer);timer=null;code=null;
    input.value='';details.hidden=true;state.textContent='Offline';showSharing(null);showApproval(null);
    row.classList.remove('ex-linked');toggle.textContent='Start link';
  }
  async function pulse(){
    const current=code;
    if(!current||busy)return;
    if(sharingUntil&&sharingUntil<=Date.now())showSharing(null);
    try{
      const result=await client.request('/api/session-link/pulse',{code:current,...(sharingUntil>Date.now()?{current:readCurrent()}: {})});
      if(code===current)showApproval(result.pending??null);
    }
    catch{if(code===current){reset();message.textContent='Connection ended. Start a new link.';}}
  }
  async function start(action='create'){
    const result=await client.request('/api/session-link/'+action,metadata);
    code=result.code;input.value=code;details.hidden=false;
    showSharing(result.sharingUntil);
    showApproval(null);
    state.textContent='Online';row.classList.add('ex-linked');toggle.textContent='Stop link';
    message.textContent='Keep your seed phrase private. It remains valid until regenerated or the license ends.';
    clearInterval(timer);timer=setInterval(pulse,15000);
  }
  toggle.addEventListener('click',async()=>{
    if(busy)return;
    busy=true;toggle.disabled=true;
    try{
      if(code){const current=code;await client.sessionLinkPreference(false);reset();await client.request('/api/session-link/close',{code:current});message.textContent='Link ended. Your phrase is still usable.';}
      else{
        await start();
        await client.sessionLinkPreference(true);
      }
    }catch{reset();message.textContent='Could not connect. Check your license and connection.';}
    finally{busy=false;toggle.disabled=false;}
  });
  menu.querySelector('#sessionLinkRotate').addEventListener('click',async()=>{
    if(busy||!code||!window.confirm('Regenerate your seed phrase? The old phrase will stop working.'))return;
    busy=true;toggle.disabled=true;
    try{await start('rotate');message.textContent='New phrase generated. Previous dashboard access has ended.';}
    catch{message.textContent='Could not regenerate your phrase.';}
    finally{busy=false;toggle.disabled=false;}
  });
  menu.querySelector('#sessionLinkCopy').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(input.value);message.textContent='Code copied.';}
    catch{input.focus();input.select();message.textContent='Copy the selected code.';}
  });
  async function decide(action){
    if(!code||!pending||busy)return;
    const requestId=pending.id;
    busy=true;approve.disabled=true;deny.disabled=true;
    try{
      const result=await client.request('/api/session-link/'+action,{code,requestId,...(action==='approve'?{current:readCurrent()}: {})});
      if(action==='approve')showSharing(result.expiresAt);
      showApproval(null);
      message.textContent=action==='approve'?'Dashboard approved for 30 minutes.':'Dashboard request denied.';
    }catch{message.textContent='Request expired or could not be processed.';showApproval(null);}
    finally{busy=false;approve.disabled=false;deny.disabled=false;}
  }
  approve.addEventListener('click',()=>decide('approve'));
  deny.addEventListener('click',()=>decide('deny'));
  revoke.addEventListener('click',async()=>{
    try{await client.request('/api/session-link/revoke-view',{code});showSharing(null);message.textContent='Course access revoked.';}
    catch{message.textContent='Could not revoke access. Stop the link to disconnect.';}
  });
  window.addEventListener('pagehide',()=>{clearInterval(timer);},{once:true});
  client.sessionLinkPreference().then(async enabled=>{
    if(!enabled||busy||code)return;
    busy=true;toggle.disabled=true;
    try{await start();}
    catch{reset();message.textContent='Could not reconnect. Start the link again.';}
    finally{busy=false;toggle.disabled=false;}
  }).catch(()=>{});
}

export function mountEdgyx(menu,save,frame=null){
  const doc=menu.ownerDocument,header=menu.querySelector('.menu-header'),box=frame||menu,win=box.ownerDocument.defaultView;

  const mark=header.querySelector(".logo").cloneNode();mark.removeAttribute("class");mark.style.cssText="display:block;width:100%;height:100%;object-fit:contain";
  header.querySelector('.logo').outerHTML='<span class="ex-mark" aria-hidden="true">'+mark.outerHTML+'</span>';
  const badge=menu.querySelector('.about-logo-container');
  if(badge)badge.replaceChildren(mark.cloneNode());
  const theme=menu.querySelector('#menuTheme');
  if(theme){
    const palette=doc.createElement('div');
    palette.className='ex-swatches';
    const colors=['#187bee','#ef4444','#16ad72','#9859ec','#f77c32','#0fa6a0','#edc322','#f574ae','#6265df','#ed4569','#009f83','#e6991b','#67748a','#719bbd','#00cdd6'];
    const sync=()=>Array.from(palette.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===theme.selectedIndex)));
    Array.from(theme.options).forEach((opt,i)=>{
      const el=doc.createElement('button');el.type='button';el.title=opt.text;el.setAttribute('aria-label',opt.text);
      el.style.setProperty('--chip',colors[i]||'var(--ex)');
      el.onclick=()=>{theme.selectedIndex=i;theme.dispatchEvent(new doc.defaultView.Event('change',{bubbles:true}));sync()};
      palette.append(el)
    });
    theme.closest('.settings-row').after(palette);
    theme.addEventListener('change',sync);sync();queueMicrotask(sync);
    new MutationObserver(sync).observe(doc.body,{attributes:true,attributeFilter:['class']});
  }
  header.querySelector('.header-text').textContent='Edgyx';
  const grip=doc.createElement('span');
  grip.className='ex-grip';grip.title='Drag to move · Double-click to reset';grip.tabIndex=0;
  grip.setAttribute('aria-label','Move Edgyx with arrow keys. Press Home to reset.');
  header.prepend(grip);
  const icons=['forward','paper-plane','book-open','spell-check','clipboard-list','tasks','pen-nib','folder-open','language','play-circle','clock','user-shield','desktop','comment-alt'];
  menu.querySelectorAll('.feature-content').forEach((row,i)=>{
    const icon=doc.createElement('i');icon.className='ex-icon fas fa-'+(icons[i]||'bolt');icon.setAttribute('aria-hidden','true');row.prepend(icon);
  });
  const tabs=menu.querySelector('#tabs');
  const paths=['M2 11 12 2l10 9-2 2-1-1v9h-5v-7h-4v7H5v-9l-1 1Z','M12 2a10 10 0 1 0 0 20c4 0 1-5 4-6 4 0 6-1 6-5 0-5-5-9-10-9Zm-5 9a1.6 1.6 0 1 1 0-3 1.6 1.6 0 1 1 0 3Zm5-3a1.6 1.6 0 1 1 0-3 1.6 1.6 0 1 1 0 3Zm5 3a1.6 1.6 0 1 1 0-3 1.6 1.6 0 1 1 0 3Z','M12 2a5 5 0 1 0 0 10 5 5 0 1 0 0-10ZM3 21a9 7 0 0 1 18 0Z'];
  tabs.querySelectorAll('button').forEach((b,i)=>{
    b.title=b.textContent.trim();b.setAttribute('aria-label',b.title);
    b.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+paths[i]+'"/></svg>';
    b.addEventListener('click',()=>menu.querySelector('#menuContent').scrollTop=0);
  });
  const about=menu.querySelector('#about'),expiry=header.querySelector('.expiration-text');
  if(about&&expiry)about.querySelector('.about-hero')?.after(expiry);
  const features=menu.querySelector('#features'),rows=[...features.querySelectorAll('.feature')];
  const bar=doc.createElement('div');
  bar.className='ex-tools';
  bar.innerHTML='<label><svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="Search features" placeholder="Search features..."></label><button type="button" aria-pressed="false" title="Show enabled features"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m13 5-6 9h5l-1 5 6-10h-5Z" fill="currentColor" stroke="none"/></svg><span></span></button>';
  features.prepend(bar);
  const search=bar.querySelector('input'),enabled=bar.querySelector('button'),empty=doc.createElement('p');
  empty.className='ex-empty';bar.after(empty);
  function filter(){
    const query=search.value.trim().toLowerCase(),only=enabled.getAttribute('aria-pressed')==='true';
    let count=0,visible=0;
    for(const row of rows){
      const on=row.classList.contains('on');
      if(on)count++;
      const match=(!only||on)&&(row.querySelector('.feature-content').textContent+' '+row.title).toLowerCase().includes(query);
      row.toggleAttribute('data-filtered',!match);if(match)visible++;
    }
    enabled.querySelector('span').textContent=count;
    enabled.setAttribute('aria-label',count+' enabled. '+(only?'Show all':'Show enabled only'));
    empty.hidden=visible>0;empty.textContent=only?'No enabled matches. Click the count to show all.':'No matching features.';
  }
  search.oninput=filter;
  enabled.onclick=()=>{enabled.setAttribute('aria-pressed',String(enabled.getAttribute('aria-pressed')!=='true'));filter()};
  const changes=new MutationObserver(filter);
  rows.forEach(row=>changes.observe(row,{attributes:true,attributeFilter:['class']}));filter();
  const settings=menu.querySelector('#settings');
  const presets=settings.querySelector('.config-presets');
  if(presets){
    presets.classList.add('ex-starting-presets');
    settings.insertBefore(presets,settings.querySelector('.settings-section'));
  }
  for(const section of settings.querySelectorAll('.settings-section')){
    const heading=section.querySelector('.settings-section-header');
    if(!heading)continue;
    const fold=doc.createElement('details'),summary=doc.createElement('summary');
    fold.className='ex-fold';fold.open=!!section.querySelector('#menuTheme');
    section.before(fold);summary.append(heading);fold.append(summary,section);
  }
  const links=about.querySelector('.about-links');
  if(links)about.querySelector('.about-hero').parentElement.insertBefore(links,about.querySelector('.settings-section')||null);
  for(const group of about.querySelectorAll('.settings-section'))if(!group.querySelector('button,input'))group.hidden=true;

  const reduced=win.matchMedia?.('(prefers-reduced-motion: reduce)');
  let drag=null,raf=0,tilt=0,x=0,y=0,tx=0,ty=0;
  function target(a,b){
    tx=Math.round(Math.max(0,Math.min(a,win.innerWidth-box.offsetWidth)));
    ty=Math.round(Math.max(0,Math.min(b,win.innerHeight-box.offsetHeight)));
  }
  function paint(){
    raf=0;
    const dx=tx-x,dy=ty-y,rate=reduced?.matches?1:drag ? .38 : .27;
    x+=dx*rate;y+=dy*rate;
    tilt=reduced?.matches?0:tilt*.65+(drag?Math.max(-3,Math.min(3,dx*.055))*.35:0);
    const done=Math.abs(tx-x)+Math.abs(ty-y)<.4&&Math.abs(tilt)<.05;
    if(done){x=tx;y=ty;tilt=0}
    box.style.left=x+'px';box.style.top=y+'px';
    box.style.rotate=tilt+'deg';
    if(!done)raf=win.requestAnimationFrame(paint);
    else if(!drag){box.classList.remove('ex-moving');save(tx,ty)}
  }
  function schedule(){if(!raf)raf=win.requestAnimationFrame(paint)}
  function begin(){
    const r=box.getBoundingClientRect();x=r.left;y=r.top;
    if(frame){box.classList.add('ex-floating');box.style.left=x+'px';box.style.top=y+'px'}
    box.classList.add('ex-moving');target(x,y)
  }
  header.onpointerdown=e=>{
    if(drag||e.button!==0||e.target.closest('button,a,input,select'))return;
    e.preventDefault();header.setPointerCapture(e.pointerId);begin();
    drag={id:e.pointerId,x:e.screenX,y:e.screenY,left:x,top:y};menu.classList.add('ex-held');
  };
  header.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    target(drag.left+e.screenX-drag.x,drag.top+e.screenY-drag.y);schedule()
  };
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;menu.classList.remove('ex-held');schedule()
  }
  header.onpointerup=header.onpointercancel=header.onlostpointercapture=release;
  function reset(){
    win.cancelAnimationFrame(raf);raf=0;tilt=0;box.style.rotate='';box.classList.remove('ex-moving');
    if(frame){box.classList.remove('ex-floating');box.style.left=box.style.top=''}
    else{begin();target(18,18);schedule()}
  }
  grip.ondblclick=reset;
  grip.onkeydown=e=>{
    if(e.key==='Home'){e.preventDefault();reset();return}
    const offset={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];
    if(offset){e.preventDefault();begin();target(x+offset[0],y+offset[1]);schedule()}
  };
  if(frame){
    doc.documentElement.classList.add('ex-demo');
    win.addEventListener('resize',reset);
  }
  let tap;
  header.addEventListener('pointerdown',e=>{
    tap=menu.classList.contains('collapsed')&&e.button===0&&!e.target.closest('button,a,.ex-grip')?[e.screenX,e.screenY]:null;
  });
  header.addEventListener('pointermove',e=>{
    if(tap&&Math.hypot(e.screenX-tap[0],e.screenY-tap[1])>5)tap=null;
  });
  header.addEventListener('pointerup',e=>{
    if(tap&&Math.hypot(e.screenX-tap[0],e.screenY-tap[1])<=5&&menu.classList.contains('collapsed'))collapse.click();
    tap=null;
  });
  header.addEventListener('pointercancel',()=>{tap=null});
  const collapse=menu.querySelector('#collapseButton');
  let wasSmall;
  function syncSize(){
    const small=menu.classList.contains('collapsed');
    if(wasSmall===small)return;
    wasSmall=small;
    collapse.title=small?'Expand Edgyx':'Minimize Edgyx';
    collapse.setAttribute('aria-label',collapse.title);
    collapse.setAttribute('aria-expanded',String(!small));
    frame?.classList.toggle('ex-small',small);
    if(!small&&(!frame||frame.classList.contains('ex-floating'))){
      const left=Math.max(0,Math.min(parseFloat(box.style.left)||0,win.innerWidth-346));
      const top=Math.max(0,Math.min(parseFloat(box.style.top)||0,win.innerHeight-(frame?Math.min(530,win.innerHeight*.86):Math.min(610,win.innerHeight*.92))));
      box.style.left=left+'px';box.style.top=top+'px';
    }
  }
  syncSize();
  new MutationObserver(syncSize).observe(menu,{attributes:true,attributeFilter:['class']});
}

export function renderEdgyxToast(el,message,duration=3000,kind='default'){
  if(!el)return;
  const raw=String(message);
  const text=raw.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,'').replace(/^Nexus:\s*/i,'');
  const preset=/^Applied "(.+)" preset$/.exec(text);
  if(kind==='default'){
    if(/^❌/.test(raw))kind='error';
    else if(/^⚠/.test(raw))kind='warning';
    else if(preset||/^✅/.test(raw)||/^Successfully/.test(text))kind='success';
    else if(duration<=0||/^⏳/.test(raw))kind='busy';
  }
  const icons={
    success:'M5 12l5 5L20 7',
    warning:'M12 3 2 21h20L12 3Zm0 6v5m0 3v.2',
    error:'M6 6l12 12M18 6 6 18',
    busy:'M20 12a8 8 0 1 1-8-8',
    default:'M12 11v6m0-10v.2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'
  };
  if(!Object.hasOwn(icons,kind))kind='default';
  clearTimeout(el.exTimer);
  el.dataset.tone=kind;
  el.setAttribute('role',kind==='error'?'alert':'status');
  el.innerHTML='<div class="nexustoast-icon"><svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[kind]+'"/></svg></div><span class="nexustoast-message"></span><button type="button" class="toast-close" aria-label="Dismiss notification"><svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>';
  el.querySelector('.nexustoast-message').textContent=preset?preset[1]+' preset applied':text;
  const close=()=>{clearTimeout(el.exTimer);el.classList.remove('toast-show')};
  el.querySelector('.toast-close').onclick=close;
  el.classList.add('toast-show');
  if(duration>0){
    const line=el.ownerDocument.createElement('div');
    line.className='ex-dismiss-time';
    line.style.animationDuration=duration+'ms';
    el.append(line);
    el.exTimer=setTimeout(close,duration);
  }
}
