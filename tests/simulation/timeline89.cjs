'use strict';
// At repository root: node tests/simulation/timeline89.cjs [--previous=path] [--quick]
const fs=require('node:fs'),assert=require('node:assert/strict');
function launch(dir,fn,options={}){
 const read=f=>fs.readFileSync(dir+'/'+f,'utf8');
 const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.at(-1),'app.js');
 const source=files.map(f=>f==='app.js'?read(f).replace(/\bboot\(\)\s*;?\s*$/,''):read(f)).join('\n');
 let text=source+'\nsave=()=>{}; render=()=>{}; dlg=()=>{}; let seed89=1; Math.random=()=>((seed89=Math.imul(seed89,1664525)+1013904223>>>0)/4294967296);'+
  'function begin89(y,t="HH",m=3,s=1){yr=y;sel=t;eraChoice=m;seed89=s;initial(true)};return ('+fn.toString()+')(opts)';
 const document={addEventListener(){},getElementById:id=>({addEventListener(){},value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})};
 return new Function('document','assert','opts',text)(document,assert,options)
}
function legacy(){
 const states=[],fingerprints=[];
 for(const mode of [0,1,2])for(const y of [2001,2006,2012,2014,2015,2023,2026]){
  begin89(y,'HH',mode);
  assert.equal(!!S.era,mode!==0);
  assert.equal(!!S.historyFirst86,mode===2);
  assert.equal(!!draft().guide86,mode===2);
  assert(!S.timeline89);
  autoPick(1);
  if(y===2006||y===2014||y===2026)states.push(JSON.stringify(S));
  delegateDraft();
  fingerprints.push(draft().history.map(x=>[x.team,x.round,x.id,x.pos].join('|')).join(','))
 }
 return {states,fingerprints}
}
function run({old,quick}){
 const roundTrip=()=>{
  const before=JSON.stringify(S.draft),charge=S.draftCost;
  restore(JSON.parse(JSON.stringify(S)));
  assert.deepEqual(S.draft.queue,JSON.parse(before).queue);
  assert.deepEqual(S.draft.history,JSON.parse(before).history);
  assert.deepEqual(S.draft.guide86,JSON.parse(before).guide86);
  assert.equal(S.draftCost,charge);
 };
 const clean=()=>{
  const d=draft(),keys=all().concat(d.founders87||[]).map(identityKey84);
  assert.equal(new Set(keys).size,keys.length,'duplicate '+S.y);
  assert(d.done);
  if(S.timeline89)assert.equal(d.players.length,0,'undrafted '+S.y);
  assert.equal(d.history.length,d.queue.length,'skipped '+S.y);
  const expected=myPicks().reduce((a,x)=>a+pickCost84(x.round),0);
  assert.ok(Math.abs(S.draftCost-expected)<.001,'cost '+S.y);
  if(S.y>=2023&&d.history.length)for(const t of ids())
   assert(d.history.some(x=>x.team===t&&x.college),'college '+S.y+' '+t)
 };
 if(old){
  for(const data of old.states){
   restore(JSON.parse(data));
   assert(!S.timeline89);
   const original=JSON.parse(data);
   for(const k of ['era','historyFirst86'])assert.equal(S[k],original[k]);
   for(const k of ['queue','history','guide86'])assert.deepEqual(S.draft[k],original.draft[k]);
   roundTrip();delegateDraft();clean()
  }
 }
 for(let y=2001;y<=2026;y++){
  begin89(y);
  assert(S.historyFirst86&&S.timeline89);
  const hints=draft().guide86.slice();
  assert.equal(hints.length,classes[y].length);
  autoPick(1);autoPick();
  const next=draftDecision89(candidates(),S.team,'balanced');
  const chosen=delegateDraft();
  assert.equal(chosen[0]?.id,next.p?.id);
  assert.deepEqual(draft().history.map(x=>x.id),hints);
  assert(draft().history.every(x=>x.source89==='recorded'));
  clean();
  if(y===2001){
   const expected={'71564':'1B','51817':'OF','77463':'1B'};
   for(const [id,pos] of Object.entries(expected))assert.equal(all().find(x=>identityKey84(x)===id).pos,pos)
  }
 }
 console.log('First year, guide and full delegation OK',26);
 const first2006=()=>{
  begin89(2006,'LT');
  autoPick();
  assert.deepEqual(turn(),['LT',0]);
  take(candidates()[0].id);autoPick();
  assert.deepEqual(turn(),['LT',1])
 };
 first2006();
 const yang=candidates().find(p=>identityKey84(p)==='76232');
 take(yang.id);roundTrip();
 const next=turn()?.[0]!==S.team;
 assert(next);autoPick(1);
 assert.equal(draft().history.at(-1).name,'류현진');
 autoPick();roundTrip();
 const expected=draftDecision89(candidates(),S.team,'balanced');
 const chosen=delegateDraft('balanced');
 assert.equal(chosen[0].id,expected.p.id);
 clean();
 const na=draft().history.find(x=>x.name==='나승현');
 assert(na&&na.round<=3,'passed first-round pick');
 assert.equal(na.source89,'scout');
 assert.equal(draft().history.find(x=>x.id===yang.id).source89,'manual');
 console.log('Manual Yang 1R, Ryu 1R and Na',na.round+'R');
 for(const path of ['SP','1B']){
  begin89(2001,'LT');autoPick();
  take(candidates()[0].id);autoPick();
  const lee=candidates().find(p=>identityKey84(p)==='71564');
  assert(lee.paths83.includes(path));
  assert.equal(take(lee.id,path).pos,path);
  roundTrip();delegateDraft();clean();
  assert.equal(own().find(p=>identityKey84(p)==='71564').pos,path)
 }
 // Every trade and roster constraint still derives from the save, including
 // a moved first-round pick for three years over the cap.
 begin89(2024,'LG');S.startYear=2023;
 S.career=[{}, {finalOrder:['SS','HH','SK','LT','LG','BE','WO','HT','KT','NC']}];
 S.streak.NC=3;makeDraft();
 assert.equal(draft().queue[0][0],'KT');
 assert.equal(draft().queue[9][0],'NC');
 assert(draft().queue.some(([t,r])=>t==='LG'&&r===1));
 roundTrip();delegateDraft();clean();
 if(quick)return;
 for(const mode of [2,3]){
  begin89(2001,'HH',mode);
  let slots=0,exact=0,club=0;
  const founders=[];
  for(let y=2001;y<=2027;y++){
   if(y!==2001)rollover();
   assert.equal(S.y,y);
   if(founders.length){
    const set=new Set(all().map(identityKey84));
    assert(founders.every(id=>set.has(id)));
    founders.length=0
   }
   const d=draft();
   if(mode===3){
    if(y===2027)assert(!d.guide86);
    else assert.equal(d.guide86.length,d.queue.length)
   }
   if(mode===2&&y>2001)assert(!d.guide86);
   const rights=new Map();
   for(const [i,[,,,r,t,id]] of classes[y].entries()){
    rights.set(id||'d'+y+'_'+i,[t==='HD'&&y===2008?'WO':t,r]);
    rights.set('d'+y+'_'+i,[t==='HD'&&y===2008?'WO':t,r])
   }
   doAuto();clean();
   if(y<=2026){
    for(const q of d.history){
     const [t,r]=rights.get(q.id)||[];
     slots++;club+=Number(q.team===t);exact+=Number(q.team===t&&q.round===r);
     if(mode===3){
      assert(['scout','recorded'].includes(q.source89));
      if(q.source89==='recorded')assert.equal(d.guide86[q.no-1],q.id)
     }
    }
   }
   if(y===2012||y===2014){
    founders.push(...d.founders87.map(identityKey84));
    assert.equal(founders.length,y===2012?16:17);
    roundTrip();clean()
   }
   if(y===2027){
    assert(!d.history.some(q=>q.source89==='recorded'))
   }
   assert(playYear())
  }
  console.log({mode,slots,club,exact});
  assert(slots>=2400);
  if(mode===3)assert(club>slots*.92);
  rollover();assert.equal(S.y,2028);
  S.replay=true;makeDraft();assert(!draft().guide86);
  assert(draft().players.every(p=>p.replay));delegateDraft();
  assert(!draft().history.some(q=>q.source89==='recorded'))
 }
}
const previous=process.argv.find(t=>t.startsWith('--previous='))?.split('=')[1];
const old=previous?launch(previous,legacy):null;
const dir='public/dynasty8';
if(old){
 const current=launch(dir,legacy);
 const diffs=old.fingerprints.filter((r,i)=>r!==current.fingerprints[i]).length;
 console.log('Previous saves',old.states.length,'draft deltas',diffs,'of',old.fingerprints.length)
}
launch(dir,run,{old,quick:process.argv.includes('--quick')});
