'use strict';
// Repository root: node tests/simulation/openDraft91.cjs [--quick] [--clubs]
const assert=require('node:assert/strict'),fs=require('node:fs');
const read=file=>fs.readFileSync('public/dynasty8/'+file,'utf8');
const files=Array.from(read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g),m=>m[1]);
assert.equal(files.at(-1),'app.js');
const source=files.map(file=>file==='app.js'?read(file).replace(/\bboot\(\)\s*;?\s*$/,''):read(file)).join('\n');

function verify(quick,clubs){
 save=()=>{};render=()=>{};dlg=()=>{};close=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function begin(y,t='SS',m=4){
  yr=y;sel=t;eraChoice=m;seed=611;initial(true)
 }
 const owners=d=>d.queue.map(([t])=>t).sort();
 const keys=d=>d.players.map(identityKey84).sort();
 function roundTrip(){
  const before=JSON.stringify(S);
  restore(JSON.parse(before));
  const old=JSON.parse(before).draft;
  for(const k of ['guide86','queue','pick','history','open91','stages91'])assert.deepEqual(draft()[k],old[k],k);
  assert.deepEqual(keys(draft()),keys(old))
 }
 function complete(){
  const d=draft();
  assert(d.done);assert.equal(d.history.length,d.queue.length);
  assert.equal(new Set(d.history.map(q=>q.id)).size,d.history.length);
  assert(d.history.every((q,i)=>q.no===i+1&&q.round===d.queue[i][1]&&q.overall87===i+1));
  assert(Math.abs(S.draftCost-myPicks().reduce((s,p)=>s+pickCost84(p.round),0))<.001);
  if(S.y>=2023)for(const t of ids())assert(d.history.some(q=>q.team===t&&q.college));
 }
 assert.equal(eraChoice,4);
 const first=[],oldModes=[];
 for(let y=2001;y<=2026;y++){
  begin(y,'SS',3);
  const old=draft(),teamRights=owners(old),playerIds=keys(old);
  begin(y);
  const d=draft();
  assert(S.open91&&S.historyFirst86&&S.timeline89&&d.open91);
  assert.deepEqual(owners(d),teamRights);
  assert.deepEqual(keys(d),playerIds);
  assert(d.queue.every(q=>q[1]>0));
  assert.equal(d.queue.length,d.guide86.length);
  assert.deepEqual([...d.guide86].sort(),[...old.guide86].sort());
  const seen=new Set();
  while(turn()){
   const [team]=turn(),pool=candidates();
   assert(pool.length>0);
   if(!seen.has(team)){
    first.push(pool.length);seen.add(team);
    assert(pool.length>1,y+' '+team+' forced first pick');
    assert.equal(pool.length,d.players.length)
   }
   const {p,recorded}=draftDecision89(pool,team,'balanced');
   assert(recorded);
   selectPlayer(p,null,'recorded')
  }
  autoPick();complete();
  assert(ids().every(t=>seen.has(t)));
  assert.equal(d.players.length,0);
  if(y===2012||y===2014)assert.equal(d.founders87.length,y===2012?17:18);
  if([2012,2013,2014,2015].includes(y)){
   assert.equal(d.history.filter(h=>h.stage87==='우선 지명').length,2);
   assert.equal(d.history.filter(h=>h.stage87==='특별 지명').length,y%2?3:5)
  }
 }
 console.log('Opening years',26,'first turns incl. founders',first.length,'min',Math.min(...first),'max',Math.max(...first));
 for(let m=0;m<=3;m++){
  begin(2006,'SS',m);autoPick();
  assert(!S.open91&&!draft().open91);
  assert.equal(candidates().length,m?1:67);
  assert.equal(turn()[1],m?0:1);
  oldModes.push(candidates().length)
 }
 console.log('2006 SS prior modes 0–3',oldModes);
 for(const id of ['76715','76232']){
  begin(2006);
  const expected=draft().players.length;
  assert.equal(expected,73);
  autoPick(1);assert.equal(draft().pick,1);
  autoPick();assert.deepEqual(turn(),['SS',1]);
  assert.equal(draft().pick,6);assert.equal(candidates().length,67);
  assert.equal(draft().queue.filter(q=>q[0]==='SS').length,10);
  assert.equal(draft().history.length,6);
  assert.equal(take(id).id,id);
  assert.equal(myPicks()[0].source89,'manual');
  roundTrip();delegateDraft();complete();
  assert.equal(draft().history.filter(q=>q.id===id).length,1)
 }
 console.log('2006 SS skipped six opposing clubs, selected Ryu or Yang from 67 candidates');
 begin(2006,'SS',3);
 const unchanged=JSON.stringify(draft().players),rights=owners(draft());
 assert(canOpenDraft91());assert.equal(setOpenDraft91(true),'now');
 assert.equal(JSON.stringify(draft().players),unchanged);
 assert.deepEqual(owners(draft()),rights);assert(!canOpenDraft91());
 roundTrip();autoPick();assert.equal(candidates().length,67);assert(take('76232'));
 delegateDraft();complete();
 begin(2006,'SS',3);
 assert(take(candidates()[0].id));
 const started=JSON.stringify(draft());
 assert(!canOpenDraft91());assert.equal(setOpenDraft91(true),'next');
 assert.equal(JSON.stringify(draft()),started);
 roundTrip();doAuto();assert(playYear());rollover();
 assert(draft().open91);assert(draft().queue.every(q=>q[1]>0));
 console.log('Immediate and deferred conversions OK');
 if(clubs){
  const choices=[];
  for(let y=2001;y<=2026;y++)for(const t of league(y)){
   begin(y,t);autoPick();
   const d=draft(),pool=candidates();
   assert.equal(turn()[0],t);
   assert(pool.length>1&&pool.length===d.players.length);
   choices.push(pool.length);
   const ownChoice=pool.find(p=>!p.paths83&&p.id!==d.guide86?.[d.pick]);
   assert(ownChoice&&take(ownChoice.id));
   assert.equal(myPicks()[0].id,ownChoice.id);
   autoPick();assert(d.done||candidates().length>1)
  }
  console.log('Fresh saves and manual picks',choices.length,'min',Math.min(...choices),'max',Math.max(...choices))
 }
 if(quick)return;
 begin(2001,'HH');
 const starts=[];
 for(let y=2001;y<=2026;y++){
  if(y>2001)rollover();
  assert.equal(S.y,y);
  const d=draft();
  assert(d.open91);assert(d.queue.every(q=>q[1]>0));
  if(y>2001){
   const prev=S.career[0].finalOrder.slice().reverse().map(t=>t==='HD'&&y===2008?'WO':t);
   assert.deepEqual(d.order.filter(t=>prev.includes(t)),prev)
  }
  autoPick();starts.push(candidates().length);
  assert(candidates().length>1);
  doAuto();complete();
  if([2006,2012,2014,2015,2023].includes(y))roundTrip();
  assert(playYear())
 }
 console.log('26 consecutive seasons HH, minimum first turn',Math.min(...starts))
}
const doc={addEventListener(){},getElementById:()=>({value:'',checked:true,addEventListener(){}})};
new Function('document','assert','quick','clubs',source+'\n('+verify.toString()+')(quick,clubs)')(doc,assert,process.argv.includes('--quick'),process.argv.includes('--clubs'));
