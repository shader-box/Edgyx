const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path');
const deps=process.env.NEXUS_DECODE_DEPS||path.join(process.env.LOCALAPPDATA,'Temp','nexus-read-c1c55ca0-238f-4231-a0e3-bda430aceb83','node_modules');
const {JSDOM}=require(path.join(deps,'jsdom'));
test('EdgeEX rendered labels distinguish bypassed, teacher-marked and completed cards',async()=>{
 const {readEdgeExProgress}=await import('../reconstructed/course-progress.js');
 const dom=new JSDOM('<header><h1>History</h1></header><p id="course-completion-score">64.98%</p><p id="activities-completed-value">170/256</p><p id="activities-remaining-value">86/256</p><main><h3>Unit 4</h3><h4>India</h4><div aria-label="You have pretested out of this activity."><button data-testid="activity-card-button"><span data-testid="activity-title" id="activity-title-1">Instruction</span><svg id="complete-icon-1"></svg><div role="status"></div></button></div><button data-testid="activity-card-button"><span data-testid="activity-title" id="activity-title-2">Summary</span><div aria-label="This activity has been scored and marked complete by a teacher."></div></button><button data-testid="activity-card-button"><span data-testid="activity-title" id="activity-title-3">Assignment</span><div role="status">Completed activity</div></button><button data-testid="activity-card-button"><span data-testid="assessment-title" id="activity-title-4">Quiz</span><div role="status">Current activity (overdue)</div></button><button data-testid="activity-card-button"><span data-testid="assessment-title" id="activity-title-5">Test</span><svg id="complete-icon-5"></svg></button></main>');
 try{
  const snapshot=readEdgeExProgress(dom.window.document,'https://student.ex.edgenuity.com/learning/enrollment/course-test-123');
  assert.equal(snapshot.percent,64.98);assert.equal(snapshot.total,256);assert.equal(snapshot.remaining,86);
  assert.deepEqual(snapshot.activities.map(a=>a.status),['bypassed','teacher_completed','completed','current','unknown']);
  assert.equal(snapshot.current,'4');assert.equal(snapshot.activities[0].lesson,'India');
  assert.equal(readEdgeExProgress(dom.window.document,'https://student.edgenuity.com/'),null);
 }finally{dom.window.close();}
});
test('collection and manual sync only read the active page and never open an EdgeEX session',async()=>{
 const {mountCourseProgress}=await import('../reconstructed/course-progress.js');
 const {mergeCourseProgress}=await import('../backend/course-progress.mjs');
 const dom=new JSDOM('<header><h1>History</h1></header><main><p id="course-completion-score">64.98%</p></main><div id="menu"><div id="about"><div class="about-hero"></div></div></div>',{url:'https://student.ex.edgenuity.com/learning/enrollment/course-test-123',pretendToBeVisual:true});
 const win=dom.window,doc=win.document,calls=[],posts=[];
 let saved={enrollmentId:'course-test-123',title:'History',source:'edgeex',percent:60,completed:170,remaining:86,total:256,activities:{old:{id:'old',title:'Instruction',lesson:'India',unit:'Unit 4',status:'bypassed'}},updatedAt:Date.now()};
 const create=doc.createElement.bind(doc);
 doc.createElement=(tag,...args)=>{assert.notEqual(tag.toLowerCase(),'iframe','Tracker must not create a background page');return create(tag,...args);};
 win.open=()=>assert.fail('Tracker must not open another tab');
 win.fetch=()=>assert.fail('Tracker must not fetch or launch an EdgeEX page');
 const api={async request(route,body){calls.push(route);assert.equal(route,'/api/progress');if(body){posts.push(body);saved=mergeCourseProgress(saved,{...body,activities:body.activities.map(a=>({...a,observedAt:body.observedAt}))});return {course:saved};}return {courses:[saved]};}};
 const settle=()=>new Promise(resolve=>setTimeout(resolve,30));
 try{
  mountCourseProgress(doc.querySelector('#menu'),{customBackend:api},{doc,win});
  await settle();
  assert.equal(saved.percent,64.98);assert.equal(saved.completed,170);assert.equal(saved.activities.old.status,'bypassed');
  assert.equal(doc.querySelectorAll('iframe').length,0);
  const overview=doc.querySelector('.ex-progress-actions a');
  assert.equal(overview.getAttribute('target'),null,'Overview must reuse the active tab');
  const count=posts.length;
  doc.querySelector('.ex-progress-actions button').click();await settle();
  assert.equal(posts.length,count+1,'Manual sync saves the visible page');
  doc.querySelector('#course-completion-score').textContent='65%';
  await new Promise(resolve=>setTimeout(resolve,1150));
  assert.equal(saved.percent,65,'Dynamic page changes synchronize without opening another page');
  const finalCount=posts.length;await new Promise(resolve=>setTimeout(resolve,1150));
  assert.equal(posts.length,finalCount,'Panel rendering must not feed back into collection');
  assert.ok(calls.length>=4);
 }finally{win.dispatchEvent(new win.Event('pagehide'));win.close();}
});
