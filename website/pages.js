const q = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const menu = q('#menu');
function setMenu(open) {
  q('#links').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Content stays visible if animation support or JavaScript is unavailable.
if ('IntersectionObserver' in window && !reduced.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('revealed');
      reveal.unobserve(target);
    }
  }, {rootMargin:'0px 0px 24px'});
  all('[data-reveal]').forEach(section => reveal.observe(section));
}
function activate(group, selected) {
  for (const button of group) button.setAttribute('aria-pressed', String(button === selected));
}

if (q('[data-plans]')) {
  const types = all('[data-plan]');
  const terms = all('[data-term]');
  const notice = q('#copyStatus');
  const help = notice.textContent;
  const copy = q('#copy');
  const manual = q('#copyText');
  let copyTimer;
  function resetCopy() {
    clearTimeout(copyTimer);
    copy.classList.remove('copied');
    copy.querySelector('span').textContent = 'Copy';
    manual.hidden = true;
    notice.textContent = help;
  }
  let type = q('[data-plan][aria-pressed=true]');
  let term = q('[data-term][aria-pressed=true]');
  let request;
  function update(animate = true) {
    activate(types, type);
    activate(terms, term);
    const kind = type.dataset.plan;
    const duration = term.dataset.term;
    const priceFor = button => '$' + button.dataset[kind.toLowerCase()];
    for (const button of terms) button.querySelector('strong').textContent = priceFor(button);
    q('#kind').textContent = kind + ' key';
    q('#duration').textContent = duration;
    q('#slots').textContent = kind === 'Service' ? 'Up to 5 accounts' : '1 account';
    q('#selection').textContent = kind + ' key · ' + duration;
    q('#price').textContent = priceFor(term);
    q('#timing').textContent = duration === 'Lifetime' ? 'This key has no scheduled expiry.' :
      'Your ' + duration + ' start when we issue the key.';
    request = `Edgyx ${kind} key · ${duration} · ${q('#slots').textContent} · ${priceFor(term)} USD`;
    resetCopy();
    if (animate && !reduced.matches) {
      const ticket = q('.ticket');
      ticket.classList.remove('flash');
      requestAnimationFrame(() => requestAnimationFrame(() => ticket.classList.add('flash')));
    }
  }
  for (const button of types) button.onclick = () => { type = button; update(); };
  for (const button of terms) button.onclick = () => { term = button; update(); };
  copy.onclick = async () => {
    const text = request;
    resetCopy();
    try {
      await navigator.clipboard.writeText(text);
      if (request !== text) return;
      copy.classList.add('copied');
      copy.querySelector('span').textContent = 'Copied';
      notice.textContent = 'Copied. Paste your selection in Discord to ask about availability.';
      copyTimer = setTimeout(resetCopy, 4000);
    } catch {
      if (request !== text) return;
      notice.textContent = 'Clipboard access is blocked. Copy the selected text below.';
      manual.value = text;
      manual.hidden = false;
      manual.focus();
      manual.select();
    }
  };
  update(false);
}

if (q('#colors')) {
  const palette = {Blue:'#2383f6', Indigo:'#7269db', Purple:'#9859ec', Pink:'#eb6296', Orange:'#f48138', Teal:'#11a99e'};
  for (const [name, color] of Object.entries(palette)) {
    const button = document.createElement('button');
    button.title = name;
    button.setAttribute('aria-label', name);
    button.setAttribute('aria-pressed', String(name === 'Blue'));
    button.style.setProperty('--swatch', color);
    button.onclick = () => {
      q('.theme-demo').style.setProperty('--chip',color);
      q('.theme-label b').textContent = name;
      activate(all('#colors button'), button);
      document.dispatchEvent(new CustomEvent('edgyx-theme', {detail:name}));
    };
    q('#colors').append(button);
  }
}

const search = q('input[type=search]');
if (search) {
  const groups = all('[data-filter]');
  let group = 'All';
  function filter() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const card of all('[data-group]')) {
      card.hidden = (group !== 'All' && card.dataset.group !== group) || !card.textContent.toLowerCase().includes(query);
      if (!card.hidden) visible++;
    }
    q('#empty').hidden = visible > 0;
  }
  for (const button of groups) button.onclick = () => {
    group = button.dataset.filter;
    activate(groups, button);
    filter();
  };
  search.oninput = filter;
  q('#empty button').onclick = () => { search.value = ''; groups[0].click(); search.focus(); };
}

const browsers = all('[data-browser]');
for (const button of browsers) button.onclick = () => {
  const browser = button.dataset.browser;
  activate(browsers, button);
  q('#browser').textContent = browser;
  q('#permission').textContent = browser === 'Firefox' ?
    'Open Add-ons and themes, select Extensions and check that Tampermonkey is enabled and can access your course site.' :
    `Open ${browser.toLowerCase()}://extensions and select Tampermonkey details. Turn on Allow User Scripts if shown and check site access for your course.`;
};
browsers[0]?.click();

const sessionForm=q('#sessionLinkForm');
if(sessionForm){
  const input=q('#pairCode'),title=q('#linkedTitle'),status=q('#linkedStatus'),unlink=q('#unlinkDashboard');
  const metrics=q('#sessionMetrics');
  const requestButton=q('#requestCourseAccess'),courseStatus=q('#courseAccessStatus'),courseData=q('#courseData');
  const approvalBox=q('#courseApproval'),approvalMatch=q('#approvalMatch');
  const coursePicker=q('#dashboardCourse'),activityFilter=q('#dashboardActivityFilter');
  let code=null,timer=null,accessCode=null,courses=[],selectedCourse=0;
  let requestToken=null,approvalTimer=null,requesting=false,autoRequest=false,requestEpoch=0;
  function clearApproval(cancel=false){
    requestEpoch++;
    clearInterval(approvalTimer);approvalTimer=null;requesting=false;
    const token=requestToken;requestToken=null;approvalBox.hidden=true;
    if(cancel&&token)fetch('https://api.edgyx.net/api/session-link/cancel',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}',credentials:'omit'}).catch(()=>{});
  }
  function lockCourse(message='Approve course access in the installed panel to view your progress here.'){
    clearApproval(true);
    const previousAccess=accessCode,phrase=code;
    if(previousAccess&&phrase)fetch('https://api.edgyx.net/api/session-link/release',{method:'POST',headers:{Authorization:'Bearer '+previousAccess,'X-Session-Link':phrase,'Content-Type':'application/json'},body:'{}',credentials:'omit'}).catch(()=>{});
    accessCode=null;courses=[];selectedCourse=0;courseData.hidden=true;
    coursePicker.replaceChildren();q('#dashboardActivities').replaceChildren();
    for(const id of ['activeClass','activeActivity','dashboardPercent','dashboardCompleted','dashboardRemaining','dashboardBypassed','courseSyncStatus','courseAccessExpiry'])q('#'+id).textContent='';
    q('#dashboardProgress').value=0;courseStatus.textContent=message;
    requestButton.hidden=false;requestButton.disabled=false;
  }
  function renderCourse(){
    const current=courses[selectedCourse];
    q('#dashboardPercent').textContent=current?.percent==null?'Unknown':current.percent+'%';
    q('#dashboardProgress').value=current?.percent??0;
    q('#dashboardCompleted').textContent=current?.completed??'Unknown';
    q('#dashboardRemaining').textContent=current?.remaining??'Unknown';
    q('#dashboardBypassed').textContent=current?.bypassed??'Unknown';
    q('#courseSyncStatus').textContent=current?.updatedAt?'Last course sync '+new Date(current.updatedAt).toLocaleString():'Open your EdgeEX course overview to collect totals.';
    const labels={completed:'Completed',teacher_completed:'Teacher marked',bypassed:'Bypassed',current:'Current'};
    const items=(current?.activities??[]).filter(item=>activityFilter.value==='all'||item.status===activityFilter.value);
    const list=q('#dashboardActivities');list.replaceChildren();
    for(const item of items){
      const row=document.createElement('div');row.className='course-history-row';
      const details=document.createElement('div'),name=document.createElement('strong'),lesson=document.createElement('small'),label=document.createElement('b');
      name.textContent=item.title;lesson.textContent=item.lesson||'';label.textContent=labels[item.status]||item.status;
      details.append(name,lesson);row.append(details,label);list.append(row);
    }
    if(!items.length){const empty=document.createElement('p');empty.textContent='No matching activity history has been observed.';list.append(empty);}
  }
  async function refreshCourses(){
    const current=accessCode,phrase=code;
    if(!current||!phrase)return;
    try{
      const response=await fetch('https://api.edgyx.net/api/session-link/details',{headers:{Authorization:'Bearer '+current,'X-Session-Link':phrase},cache:'no-store',credentials:'omit'});
      if(accessCode!==current||code!==phrase)return;
      if(!response.ok){lockCourse('Course access expired, was revoked, or the panel is offline. Request approval again.');return;}
      const data=await response.json();
      if(accessCode!==current||code!==phrase)return;
      const previous=courses[selectedCourse]?.title;
      courses=data.courses;
      const found=courses.findIndex(course=>course.title===previous);
      selectedCourse=found>=0?found:Math.max(0,courses.findIndex(course=>course.active));
      coursePicker.replaceChildren(...courses.map((course,i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=course.title;return option;}));
      if(!courses.length){const option=document.createElement('option');option.textContent='No saved classes';coursePicker.append(option);}
      coursePicker.value=String(selectedCourse);
      const active=courses.find(course=>course.active);
      q('#activeClass').textContent=active?.title||data.current.course||'Not currently observed';
      q('#activeActivity').textContent=data.current.activity||active?.current||'Not currently observed';
      q('#courseAccessExpiry').textContent='Access expires '+new Date(data.expiresAt).toLocaleTimeString()+'. Course totals are reported by EdgeEX; bypassed activities are tracked separately.';
      courseStatus.textContent='Course access approved. Updates refresh automatically.';
      requestButton.hidden=true;
      courseData.hidden=false;renderCourse();
    }catch{if(accessCode===current){lockCourse('Could not refresh course details. Request approval again.');}}
  }
  async function pollApproval(){
    const token=requestToken;
    if(!token)return;
    try{
      const response=await fetch('https://api.edgyx.net/api/session-link/poll',{headers:{Authorization:'Bearer '+token},credentials:'omit',cache:'no-store'});
      if(token!==requestToken)return;
      if(!response.ok){lockCourse('Approval expired. Request access again.');return;}
      const data=await response.json();
      if(token!==requestToken)return;
      if(data.state==='denied'){lockCourse('Connection request denied.');return;}
      if(data.state==='approved'){
        clearApproval(false);accessCode=data.access;requestButton.hidden=true;refreshCourses();
      }
    }catch{if(token===requestToken)courseStatus.textContent='Waiting for the panel. Retrying.';}
  }
  async function requestCourse(){
    if(!code||requesting||requestToken||accessCode)return;
    requesting=true;requestButton.disabled=true;
    const phrase=code,epoch=++requestEpoch;
    courseStatus.textContent='Sending approval request…';
    try{
      const response=await fetch('https://api.edgyx.net/api/session-link/request',{method:'POST',headers:{Authorization:'Bearer '+phrase,'Content-Type':'application/json'},body:'{}',credentials:'omit'});
      const data=await response.json();
      if(epoch!==requestEpoch||phrase!==code){
        if(data.requestToken)fetch('https://api.edgyx.net/api/session-link/cancel',{method:'POST',headers:{Authorization:'Bearer '+data.requestToken,'Content-Type':'application/json'},body:'{}',credentials:'omit'}).catch(()=>{});
        return;
      }
      if(!response.ok)throw Error(data.message||'Unable to request approval.');
      requestToken=data.requestToken;approvalMatch.textContent=data.match;approvalBox.hidden=false;
      requestButton.hidden=true;courseStatus.textContent='Approve the matching request in your installed panel.';
      approvalTimer=setInterval(pollApproval,4000);
    }catch(error){if(epoch===requestEpoch)courseStatus.textContent=error.message;}
    finally{if(epoch===requestEpoch){requesting=false;requestButton.disabled=false;}}
  }
  requestButton.addEventListener('click',requestCourse);
  q('#cancelCourseRequest').addEventListener('click',()=>lockCourse('Connection request canceled.'));
  coursePicker.addEventListener('change',()=>{selectedCourse=Number(coursePicker.value)||0;renderCourse();});
  activityFilter.addEventListener('change',renderCourse);
  q('#lockCourseData').addEventListener('click',()=>lockCourse());
  function disconnect(){
    autoRequest=false;
    lockCourse();
    clearInterval(timer);timer=null;code=null;input.value='';
    title.textContent='No connected session';status.textContent='Enter your seed phrase to view live device status.';
    metrics.hidden=true;
    unlink.hidden=true;
  }
  async function refresh(){
    const current=code;
    if(!current)return;
    try{
      const response=await fetch('https://api.edgyx.net/api/session-link/status',{headers:{Authorization:'Bearer '+current},cache:'no-store',credentials:'omit'});
      if(code!==current)return;
      if(!response.ok){
        if(response.status===404){disconnect();status.textContent='The link expired or ended. Start a new link in Edgyx.';return;}
        throw Error('Connection failed');
      }
      const data=await response.json();
      if(code!==current)return;
      title.textContent=data.connected?'Panel online':'Panel offline';
      status.textContent=data.connected?'Receiving live updates':'No recent updates. Your phrase remains valid.';
      metrics.hidden=false;
      q('#sessionDevice').textContent=data.device;
      q('#sessionBrowser').textContent=data.browser;
      q('#sessionVersion').textContent=data.version;
      q('#sessionPlatform').textContent=data.platform==='edgenuity'?'Edgenuity':'Edmentum';
      q('#sessionHeartbeats').textContent=String(data.heartbeats);
      const duration=Math.max(0,Math.floor((Date.parse(data.lastSeen)-Date.parse(data.startedAt))/60000));
      q('#sessionUptime').textContent=Math.floor(duration/60)+'h '+duration%60+'m';
      q('#sessionStarted').textContent='Started '+new Date(data.startedAt).toLocaleString();
      q('#sessionLastSeen').textContent=new Date(data.lastSeen).toLocaleString();
      q('#sessionState').textContent=data.connected?'Online':'Offline';
      unlink.hidden=false;
      if(accessCode)refreshCourses();
      if(data.connected&&autoRequest){autoRequest=false;requestCourse();}
    }catch{
      if(code===current)status.textContent='Could not reach Session Link. Retrying.';
    }
  }
  sessionForm.addEventListener('submit',event=>{
    event.preventDefault();
    const next=input.value.trim().toLowerCase().replace(/\s+/g,'.');
    if(!/^[a-z]+(?:\.[a-z]+){5}$/.test(next)){status.textContent='Enter the complete six-word seed phrase from your updated panel.';return;}
    lockCourse();clearInterval(timer);code=next;input.value='';unlink.hidden=false;
    autoRequest=true;metrics.hidden=true;title.textContent='Connecting';status.textContent='Checking the panel…';
    refresh();timer=setInterval(refresh,15000);
  });
  unlink.addEventListener('click',disconnect);
}

const deviceTabs = q('.device-tabs');
if (deviceTabs) {
  const devices = all('[data-device]');
  const guides = all('[data-install-guide]');
  function selectDevice(id) {
    const selected = Array.from(devices).find(button => button.dataset.device === id);
    if (!selected) return;
    activate(devices, selected);
    for (const guide of guides) guide.hidden = guide.id !== id;
  }

  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const requestedGuide = window.location.hash.slice(1);
  selectDevice(['desktop-install', 'ios-install'].includes(requestedGuide) ?
    requestedGuide : appleMobile ? 'ios-install' : 'desktop-install');
  deviceTabs.hidden = false;

  for (const button of devices) {
    button.onclick = () => {
      selectDevice(button.dataset.device);
      history.replaceState(null, '', '#' + button.dataset.device);
    };
  }
  window.addEventListener('hashchange', () => selectDevice(window.location.hash.slice(1)));

  const scriptUrl = q('#iosScriptUrl');
  const copyUrl = q('#copyIosScript');
  const copyLabel = copyUrl.querySelector('span');
  const status = q('#iosCopyStatus');
  let copyTimeout;
  copyUrl.onclick = async () => {
    clearTimeout(copyTimeout);
    copyLabel.textContent = 'Copy URL';
    copyUrl.classList.remove('copied');
    try {
      await navigator.clipboard.writeText(scriptUrl.value);
      copyLabel.textContent = 'Copied';
      copyUrl.classList.add('copied');
      status.textContent = 'Edgyx script URL copied.';
      copyTimeout = setTimeout(() => {
        copyLabel.textContent = 'Copy URL';
        copyUrl.classList.remove('copied');
        status.textContent = 'You can also select the address to copy it manually.';
      }, 3500);
    } catch {
      scriptUrl.focus();
      scriptUrl.select();
      scriptUrl.setSelectionRange(0, scriptUrl.value.length);
      status.textContent = 'Select and copy the address above.';
    }
  };
}

// Reveal short connections between fixed points near the pointer. The points
// are anchored to the page, so moving the mouse never drags the pattern along.
function addPointerEffects() {
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const mesh = document.createElement('canvas');
  const ctx = mesh.getContext('2d');
  if (!ctx) return;
  mesh.className = 'background-links';
  mesh.setAttribute('aria-hidden','true');
  const radius = 260;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  mesh.width = mesh.height = Math.round(2 * radius * scale);
  ctx.scale(scale,scale);
  ctx.strokeStyle = '#97bcee';
  ctx.lineWidth = 0.9;
  document.body.append(mesh);

  // Generate just the nearby area regardless of document length. The same
  // cell always returns the same offset, including after scrolling.
  function offset(a,b) {
    const v = Math.sin(a*127.1 + b*311.7)*43758.5453;
    return v - Math.floor(v);
  }
  const step = 120;
  let mouseX, mouseY, frame, timer;
  function paint() {
    frame = 0;
    const x = Math.round(mouseX), y = Math.round(mouseY + window.scrollY);
    const col = Math.floor(x/step), row = Math.floor(y/step);
    mesh.style.transform = `translate3d(${x-radius}px,${y-radius-window.scrollY}px,0)`;
    ctx.clearRect(0,0,radius*2,radius*2);
    const points = [];
    for (let i = col-2; i <= col+2; i++) {
      for (let j = row-2; j <= row+2; j++) {
        const dx = (i+.1+.8*offset(i,j))*step-x;
        const dy = (j+.1+.8*offset(j+41,i))*step-y;
        const distance = Math.hypot(dx,dy);
        if (distance < radius) points.push({dx,dy,weight:1-distance/radius});
      }
    }
    for (const [index,a] of points.entries()) {
      for (let j = index+1; j < points.length; j++) {
        const b = points[j];
        const distance = Math.hypot(a.dx-b.dx,a.dy-b.dy);
        if (distance > 180) continue;
        const opacity = .26 * Math.sqrt(a.weight*b.weight) * Math.min(1,(180-distance)/60);
        if (opacity < .012) continue;
        ctx.globalAlpha = opacity;
        ctx.beginPath();
        ctx.moveTo(radius+a.dx,radius+a.dy);
        ctx.lineTo(radius+b.dx,radius+b.dy);
        ctx.stroke();
      }
    }
    mesh.classList.add('visible');
    clearTimeout(timer);
    timer = setTimeout(hide,230);
  }
  function hide() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    frame = 0;
    mesh.classList.remove('visible');
  }
  window.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !enabled.matches || e.buttons) return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!frame) frame = requestAnimationFrame(paint);
  }, {passive:true});
  q('.demo iframe')?.addEventListener('pointerenter',hide);
  window.addEventListener('pointerdown',hide);
  window.addEventListener('scroll',hide,{passive:true});
  document.documentElement.addEventListener('pointerleave',hide);
  window.addEventListener('blur',hide);
  enabled.addEventListener('change',hide);
}
addPointerEffects();
