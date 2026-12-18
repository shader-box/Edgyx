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
  section.innerHTML='<div class="ex-progress-heading"><h3>Class progress</h3><button type="button" data-action="refresh">Refresh</button></div><p class="ex-progress-message" role="status">Loading saved classes…</p><label class="ex-course-picker">Class<select aria-label="Tracked class"></select></label><div class="ex-course-detail"></div><p class="ex-progress-note">Tracks the active EdgeEX page and syncs saved progress across devices.</p>';
  about.querySelector('.about-hero')?.after(section);
  const picker=section.querySelector('select'),detail=section.querySelector('.ex-course-detail'),message=section.querySelector('[role="status"]'),refresh=section.querySelector('button');
  let courses=[],selected='',busy=false,collecting=false,lastSent='',lastLoad=0,stopped=false,debounce=0;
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
    detail.innerHTML='<div class="ex-progress-percent"><strong>'+percent+'</strong><span>course completion</span></div><progress max="100" value="'+(c.percent??0)+'" aria-label="Course completion"></progress><div class="ex-progress-counts"><div><strong>'+esc(c.completed??'—')+'</strong><span>Done · EdgeEX total</span></div><div><strong>'+esc(c.remaining??'—')+'</strong><span>Remaining</span></div><div><strong>'+bypassed+'</strong><span>Bypassed · tracked</span></div></div><p class="ex-progress-current"><span>Current activity</span><b>'+esc(current?current.title+' · '+current.lesson:'Not yet observed')+'</b></p><div class="ex-progress-actions"><button type="button" data-action="scan">Sync this page</button><a href="https://student.ex.edgenuity.com/learning/enrollment/'+encodeURIComponent(c.enrollmentId)+'/overview" >Course overview →</a></div><p class="ex-progress-note">'+activities.length+' activity statuses collected · Open lessons in this tab to collect more'+'. Bypassed is separate from completed. EdgeEX totals may include teacher-marked and tested-out work.</p><details class="ex-activity-details"><summary>Activity history</summary><label>Filter<select aria-label="Activity status"><option value="all">All statuses</option>'+Object.entries(labels).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select></label><div class="ex-progress-activities"></div></details><p class="ex-progress-note">Last synced '+esc(new Date(c.updatedAt).toLocaleString())+'</p>';
    const list=detail.querySelector('.ex-progress-activities'),filter=detail.querySelector('select');
    if(wasOpen)detail.querySelector('details').open=true;
    if(oldFilter)filter.value=oldFilter;
    function draw(){
      const values=activities.filter(a=>filter.value==='all'||a.status===filter.value);
      list.innerHTML=values.length?values.map(a=>'<div class="ex-progress-activity"><span><b>'+esc(a.title)+'</b><small>'+esc(a.lesson)+' · '+esc(a.unit)+'</small></span><em data-status="'+a.status+'" title="'+esc(a.detail)+'">'+labels[a.status]+'</em></div>').join(''):'<p>No activities with this status have been collected.</p>';
    }
    filter.onchange=draw;draw();
    detail.querySelector('button').onclick=syncPage;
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
    if(busy||collecting||stopped)return;
    const snapshot=readEdgeExProgress(doc,win.location.href);
    if(!snapshot)return;
    const signature=JSON.stringify({...snapshot,observedAt:0});
    if(signature===lastSent)return;
    collecting=true;
    try{await save(snapshot);lastSent=signature;}catch(error){message.textContent='Sync failed. Retrying automatically: '+error.message;}
    finally{collecting=false;}
  }
  async function syncPage(){
    if(busy||stopped)return;
    busy=true;refresh.disabled=true;
    try{
      await save(readEdgeExProgress(doc,win.location.href));
      await load();
      message.textContent='Active page synced. Open lessons here for activity details, or Course overview here for totals.';
    }catch(error){message.textContent='Sync failed: '+error.message;}
    finally{busy=false;refresh.disabled=false;}
  }
  picker.onchange=()=>{selected=picker.value;render();};
  refresh.onclick=syncPage;
  load().then(collect);
  // Read DOM changes on this page only. Opening another EdgeEX app instance,
  // including an iframe, registers a competing enrollment session.
  const observer=new win.MutationObserver(records=>{
    const outsidePanel=records.some(record=>{
      const node=record.target.nodeType===1?record.target:record.target.parentElement;
      return node&&!menu.contains(node);
    });
    if(!outsidePanel||stopped)return;
    win.clearTimeout(debounce);
    debounce=win.setTimeout(()=>{if(doc.visibilityState!=='hidden')collect();},1000);
  });
  observer.observe(doc.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label']});
  const timer=win.setInterval(()=>{
    if(doc.visibilityState==='hidden')return;
    collect();
    if(!busy&&Date.now()-lastLoad>30000&&about.style.display!=='none')load();
  },15000);
  win.addEventListener('pagehide',()=>{stopped=true;win.clearInterval(timer);win.clearTimeout(debounce);observer.disconnect();},{once:true});
}
