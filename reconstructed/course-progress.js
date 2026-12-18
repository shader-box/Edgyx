// Read EdgeEX's rendered course UI. No question content or platform credentials are stored.
export function readEdgeExProgress(doc,url){
  const enrollmentId=new URL(url).pathname.match(/\/learning\/enrollment\/([a-z0-9-]+)/i)?.[1];
  if(!enrollmentId)return null;
  const clean=node=>(node?.textContent??'').replace(/\s+/g,' ').trim();
  const result={enrollmentId,source:'edgeex',observedAt:Date.now(),activities:[]};
  const title=clean(doc.querySelector('header h1,header h4,[role="banner"] h1'));
  if(title)result.title=title;
  const percent=clean(doc.querySelector('#course-completion-score,#current-progress-value'));
  if(/^\d+(\.\d+)?%$/.test(percent))result.percent=parseFloat(percent);
  for(const [id,key]of [['activities-completed-value','completed'],['activities-remaining-value','remaining']]){
    const match=clean(doc.getElementById(id)).match(/^(\d+)\s*\/\s*(\d+)$/);
    if(match){result[key]=Number(match[1]);result.total=Number(match[2]);}
  }
  let unit='',lesson='';
  for(const node of doc.querySelectorAll('main h3,main h4,main [data-testid="activity-card-button"]')){
    if(node.tagName==='H3'){unit=clean(node);continue;}
    if(node.tagName==='H4'){lesson=clean(node);continue;}
    const titleNode=node.querySelector('[data-testid="activity-title"],[data-testid="assessment-title"]');
    const id=titleNode?.id?.replace(/^activity-title-/,'')||node.getAttribute('data-test')?.split(' ')[0];
    if(!id)continue;
    const label=clean(node.querySelector('[role="status"]'))||clean(node.querySelector('svg title'));
    const ancestor=node.closest('[aria-label*="pretested out"],[aria-label*="bypassed"],[aria-label*="Bypassed"]');
    const teacher=[...node.querySelectorAll('[aria-label]')].some(n=>/marked complete by a teacher/i.test(n.getAttribute('aria-label')));
    // Pretested-out cards use the same circle-check icon as completed cards.
    let status='unknown',detail=label;
    if(ancestor||/bypass|tested out/i.test(label)){status='bypassed';detail=ancestor?.getAttribute('aria-label')||label;}
    else if(teacher){status='teacher_completed';detail='Scored and marked complete by a teacher';}
    else if(/current activity/i.test(label))status='current';
    else if(/failed pretest/i.test(label))status='failed';
    else if(/completed activity/i.test(label))status='completed';
    else if(/locked/i.test(label))status='locked';
    else if(/not started|upcoming|future|incomplete|overdue/i.test(label))status='pending';
    const activity={id,title:clean(titleNode)||'Activity',lesson,unit,status,detail};
    result.activities.push(activity);
    if(status==='current')result.current=id;
  }
  return result;
}

export function mountCourseProgress(menu,ctx,{doc=document,win=window}={}){
  const api=ctx.customBackend;
  if(!api||doc.getElementById('edgyx-course-progress'))return;
  const about=menu.querySelector('#about');
  if(!about)return;
  const section=doc.createElement('section');section.id='edgyx-course-progress';section.className='ex-progress';
  section.innerHTML='<div class="ex-progress-heading"><h3>Class progress</h3><button type="button" data-action="refresh">Refresh</button></div><p class="ex-progress-message" role="status">Loading saved classes…</p><label class="ex-course-picker">Class<select aria-label="Tracked class"></select></label><div class="ex-course-detail"></div><p class="ex-progress-note">Progress syncs to your Edgyx account across devices. EdgeEX only.</p>';
  about.querySelector('.about-hero')?.after(section);
  const picker=section.querySelector('select'),detail=section.querySelector('.ex-course-detail'),message=section.querySelector('[role="status"]'),refresh=section.querySelector('button');
  let courses=[],selected='',busy=false,lastSent='',lastLoad=0,stopped=false;
  const attempts=new Map();
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={completed:'Completed',bypassed:'Bypassed',teacher_completed:'Teacher marked',current:'Current',pending:'Remaining',locked:'Locked',failed:'Failed pretest',unknown:'Unknown'};
  function render(){
    const old=picker.value||selected;
    const wasOpen=detail.querySelector('details')?.open,oldFilter=detail.querySelector('select')?.value;
    picker.replaceChildren(...courses.map(c=>{const o=doc.createElement('option');o.value=c.enrollmentId;o.textContent=c.title||'EdgeEX class';return o;}));
    selected=courses.some(c=>c.enrollmentId===old)?old:courses[0]?.enrollmentId??'';picker.value=selected;
    picker.parentElement.hidden=!courses.length;
    const c=courses.find(c=>c.enrollmentId===selected);
    if(!c){detail.innerHTML='<p>Open an EdgeEX class to start tracking. Saved classes will appear here on your other devices.</p>';return;}
    const activities=Object.values(c.activities??{}),bypassed=activities.filter(a=>a.status==='bypassed').length;
    const current=activities.find(a=>a.id===c.current&&a.status==='current')||activities.find(a=>a.status==='current');
    const percent=c.percent==null?'—':c.percent+'%';
    detail.innerHTML='<div class="ex-progress-percent"><strong>'+percent+'</strong><span>course completion</span></div><progress max="100" value="'+(c.percent??0)+'" aria-label="Course completion"></progress><div class="ex-progress-counts"><div><strong>'+esc(c.completed??'—')+'</strong><span>Done · EdgeEX total</span></div><div><strong>'+esc(c.remaining??'—')+'</strong><span>Remaining</span></div><div><strong>'+bypassed+'</strong><span>Bypassed · tracked</span></div></div><p class="ex-progress-current"><span>Current activity</span><b>'+esc(current?current.title+' · '+current.lesson:'Not yet observed')+'</b></p><div class="ex-progress-actions"><button type="button" data-action="scan">Sync EdgeEX</button><a href="https://student.ex.edgenuity.com/learning/enrollment/'+encodeURIComponent(c.enrollmentId)+'/overview" target="_blank" rel="noopener">Course overview ↗</a></div><p class="ex-progress-note">'+activities.length+' activity statuses collected'+(c.scannedAt?' · Last course scan '+esc(new Date(c.scannedAt).toLocaleString()):' · Open lessons or sync to collect more')+'. Bypassed is separate from completed. EdgeEX totals may include teacher-marked and tested-out work.</p><details class="ex-activity-details"><summary>Activity history</summary><label>Filter<select aria-label="Activity status"><option value="all">All statuses</option>'+Object.entries(labels).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select></label><div class="ex-progress-activities"></div></details><p class="ex-progress-note">Last synced '+esc(new Date(c.updatedAt).toLocaleString())+'</p>';
    const list=detail.querySelector('.ex-progress-activities'),filter=detail.querySelector('select');
    if(wasOpen)detail.querySelector('details').open=true;
    if(oldFilter)filter.value=oldFilter;
    function draw(){
      const values=activities.filter(a=>filter.value==='all'||a.status===filter.value);
      list.innerHTML=values.length?values.map(a=>'<div class="ex-progress-activity"><span><b>'+esc(a.title)+'</b><small>'+esc(a.lesson)+' · '+esc(a.unit)+'</small></span><em data-status="'+a.status+'" title="'+esc(a.detail)+'">'+labels[a.status]+'</em></div>').join(''):'<p>No activities with this status have been collected.</p>';
    }
    filter.onchange=draw;draw();
    detail.querySelector('button').onclick=()=>scan(c.enrollmentId);
  }
  async function load(){
    try{const data=await api.request('/api/progress');courses=data.courses;lastLoad=Date.now();render();message.textContent='Saved to your account';}
    catch(error){message.textContent='Could not load progress: '+error.message;}
  }
  async function save(snapshot){
    if(!snapshot||(!snapshot.title&&snapshot.percent==null&&!snapshot.activities.length))return;
    const data=await api.request('/api/progress',snapshot);
    courses=[data.course,...courses.filter(c=>c.enrollmentId!==data.course.enrollmentId)];render();message.textContent='Saved to your account';
  }
  async function collect(){
    if(busy||stopped)return;
    const snapshot=readEdgeExProgress(doc,win.location.href);
    if(!snapshot)return;
    const signature=JSON.stringify({...snapshot,observedAt:0});
    if(signature===lastSent)return;
    try{await save(snapshot);lastSent=signature;}catch(error){message.textContent='Sync failed. Retrying automatically: '+error.message;}
  }
  const pause=ms=>new Promise(resolve=>win.setTimeout(resolve,ms));
  async function until(check,timeout=20000){
    const end=Date.now()+timeout;
    while(Date.now()<end&&!stopped){const value=check();if(value)return value;await pause(150);}
    throw Error('EdgeEX did not load the course data. Open the course map and progress overview, then refresh.');
  }
  async function scan(enrollmentId){
    if(busy)return;
    if(win.location.hostname!=='student.ex.edgenuity.com'){message.textContent='Open the course overview link and use Sync EdgeEX there to refresh all statuses.';return;}
    busy=true;refresh.disabled=true;message.textContent='Reading EdgeEX course progress…';
    attempts.set(enrollmentId,Date.now());
    const frame=doc.createElement('iframe');frame.name='edgyx-course-reader';frame.title='EdgeEX progress reader';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.style.cssText='position:fixed;left:-20000px;top:0;width:1100px;height:800px;pointer-events:none;opacity:0';
    const base='/learning/enrollment/'+enrollmentId;
    async function open(path,selector){
      frame.src=win.location.origin+path; if(!frame.isConnected)doc.body.append(frame);
      return until(()=>{try{const d=frame.contentDocument;return d?.location.pathname===path&&d.querySelector(selector)?d:null;}catch{return null;}});
    }
    try{
      const overview=await open(base+'/overview','#activities-completed-value');
      await save(readEdgeExProgress(overview,frame.src));
      const map=await open(base,'#course-completion-score');
      await until(()=>map.querySelector('h3 button[aria-expanded]'));
      let complete=true;
      for(const button of map.querySelectorAll('h3 button[aria-expanded]')){
        if(button.getAttribute('aria-expanded')==='false'){button.click();await pause(250);}
      }
      // Expand only lesson disclosures. Never launch, answer, or submit an activity.
      await pause(500);
      const lessons=[...map.querySelectorAll('h4 button[aria-label^="Lesson:"]')];
      if(!lessons.length)throw Error('EdgeEX lesson list is unavailable. Open the course map and try again.');
      const all=new Map();
      for(let i=0;i<lessons.length;i++){
        message.textContent='Reading lesson '+(i+1)+' of '+lessons.length+'…';
        const button=lessons[i],card=button.closest('h4').parentElement;
        if(button.getAttribute('aria-expanded')==='false')button.click();
        try{await until(()=>card.querySelector('[data-testid="activity-card-button"]'),5000);}catch{complete=false;}
        const snapshot=readEdgeExProgress(map,frame.src);
        for(const a of snapshot.activities)all.set(a.id,a);
        if(button.getAttribute('aria-expanded')==='true')button.click();
        await pause(100);
      }
      const snapshot=readEdgeExProgress(map,frame.src);snapshot.activities=[...all.values()];
      const current=snapshot.activities.find(a=>a.status==='current');snapshot.current=current?.id??null;
      if(complete)snapshot.scannedAt=snapshot.observedAt;
      await save(snapshot);
      message.textContent=complete?'Course synced to your account':'Partial sync saved. Some lessons did not load. Try Sync EdgeEX again.';
    }catch(error){message.textContent='Course sync failed: '+error.message;}
    finally{frame.remove();busy=false;refresh.disabled=false;}
  }
  picker.onchange=()=>{selected=picker.value;render();};
  refresh.onclick=async()=>{await collect();await load();};
  load().then(async()=>{
    await collect();
    const id=readEdgeExProgress(doc,win.location.href)?.enrollmentId;
    const saved=courses.find(c=>c.enrollmentId===id);
    if(id&&win.location.hostname==='student.ex.edgenuity.com'&&Date.now()-(saved?.scannedAt??0)>300000)scan(id);
  });
  const timer=win.setInterval(()=>{
    if(doc.visibilityState==='hidden')return;
    collect();
    if(!busy&&Date.now()-lastLoad>30000&&about.style.display!=='none')load();
    const id=readEdgeExProgress(doc,win.location.href)?.enrollmentId;
    if(id&&!busy&&Date.now()-(courses.find(c=>c.enrollmentId===id)?.scannedAt??0)>300000&&Date.now()-(attempts.get(id)??0)>60000)scan(id);
  },15000);
  win.addEventListener('pagehide',()=>{stopped=true;win.clearInterval(timer);},{once:true});
}
