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
