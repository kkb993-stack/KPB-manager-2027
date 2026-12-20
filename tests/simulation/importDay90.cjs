'use strict';
// Run from the repository root: node tests/simulation/importDay90.cjs [--quick]
// Ignores user saves. Every observed appearance is counted from the roster,
// including substitutes and call-ups. Only regular-season results are tested.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.at(-1),'app.js');
assert.equal(scripts.length,new Set(scripts).size);
const source=scripts.map(f=>f==='app.js'?read(f).replace(/\bboot\(\)\s*;?\s*$/,''):read(f)).join('\n');
function test(quick){
 save=()=>{};render=()=>{};dlg=()=>{};
 let rng;
 Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
 const run=match,regressions=[],warnings=[],counts={};
 const limit=(year,t)=>{
  if(t==='NC'&&(year===2013||year===2014)||t==='KT'&&(year===2015||year===2016))return 3;
  return year>=2020?3:2
 };
 // Observe actual stat lines, independent of the engine's eligibility list.
 match=function(a,b,n=11,keep=true){
  if(!keep)return run(a,b,n,false);
  const year=S.y,byYear=counts[year];
  const records=[a.st.id,b.st.id].map(team=>[team,S.teams[team].filter(p=>p.foreign&&!p.asia).map(p=>[p,p.last?.g||0,p.last?.gs||0])]);
  const result=run(a,b,n,true);
  for(const [team,lines] of records){
   let used=0,starts=0;
   for(const [p,g,gs] of lines){
    const change=(p.last?.g||0)-g,started=(p.last?.gs||0)-gs;
    assert(change===0||change===1);assert(started>=0&&started<=change);
    used+=change;starts+=started
   }
   const cap=limit(year,team);
   assert.equal(regularGameLimit85(team),cap,year+' '+team);
   assert(used<=cap&&starts<=1,year+' '+team+' foreign players '+used+' starters '+starts);
   byYear.max=Math.max(byYear.max,used);
   byYear.participation+=used
  }
  byYear.games++;
  return result
 };
 function sample(year,club,seed){
  const byYear=counts[year]??={seasons:0,games:0,participation:0,max:0,swaps:0};
  const g0=byYear.games;
  yr=year;sel=club;eraChoice=3;faChoice='official';rng=seed;initial(true);
  assert(S.data90&&S.timeline89);doAuto();
  const lines=()=>own().filter(p=>p.foreign&&!p.asia).map(p=>[p.name,p.last.role,p.last.g,p.last.gs||0,p.last.squad86]);
  let r=playYear(true),firstHalf=[],outgoing;
  if(r==='break'){
   firstHalf=lines();outgoing=S.mid86.id;
   restore(JSON.parse(JSON.stringify(S)));
   const replacement=S.mid86.offers[0].q.id;
   S.mid86.choice=replacement;r=playYear(true);
   assert.equal(S.swap86.outId,outgoing);assert.equal(S.swap86.inId,replacement);
   byYear.swaps++
  }
  assert(r&&S.phase==='result');
  assert.equal(byYear.games-g0,ids().length*games(year)/2);
  byYear.seasons++;
  const final=lines(),both=firstHalf.concat(final);
  const appeared=(name,k=2)=>both.some(row=>row[0]===name&&row[k]>0);
  if(year===2001&&club==='LT'&&seed===292){
   assert(appeared('기론',3),'Sixth starter did not receive a start');
  }else if(year===2002&&club==='HH'&&seed===293){
   assert(appeared('파라')&&appeared('피코타'),'One reliever monopolized the last foreign slot');
   if(firstHalf.length&&firstHalf.some(q=>q[0]==='파라')&&!final.some(q=>q[0]==='파라')){
    assert(final.some(row=>row[0]===S.swap86.in&&row[2]>0),'Replacement did not pitch')
   }
  }else if(year===2001&&club==='HH'&&seed===291){
   assert(appeared('누네스'),'Resting starter blocked closer');
  }else{
   for(const row of final)if(row[4]===1&&!row[2])warnings.push([year,club,seed,row[0],row[1]]);
   return
  }
  regressions.push([year,club,seed,firstHalf,final])
 }
 if(quick){
  for(const [year,team,seed] of [[2001,'LT',292],[2002,'HH',293],[2001,'HH',291]])sample(year,team,seed)
 }else{
  for(const y of [2001,2002])for(const club of ['SS','HH','LT','LG','BE','HD','HT','SK'])for(let n=291;n<=293;n++)sample(y,club,n);
  for(let y=2013;y<=2020;y++)for(const club of ['NC','HH',y>=2015?'KT':'LT'])sample(y,club,311);
 }
 // Check the day a reserve starter is ruled out. A rejected sixth starter
 // must not be offered as his own replacement from the reserve pool.
 const originalAvailability=armUnavailable87;
 const absences=[];
 for(const forced of [false,true]){
  const seed=forced?292:275;
  let rejected,checked=false;
  match=function(...args){
   const result=run(...args);
   if(rejected){
    const {q,gs}=rejected;
    assert.equal(q.h.gs,gs,'Unavailable sixth starter returned as own replacement');
    absences.push([seed,forced?'injected':'natural',gs,q.h.gs,q.rest]);
    checked=true;rejected=null
   }
   return result
  };
  armUnavailable87=function(q,keep,start){
   const selected=!checked&&keep&&start&&q.x.name==='기론'&&q.lastSpot90===q.day87;
   if(forced&&selected){
    q.rest=10;rejected={q,gs:q.h.gs};return true
   }
   const skip=originalAvailability(q,keep,start);
   if(selected&&skip&&q.rest>0)rejected={q,gs:q.h.gs};
   return skip
  };
  yr=2001;sel='LT';eraChoice=3;faChoice='official';rng=seed;initial(true);doAuto();assert(playYear(false));
  if(forced)assert(checked,'No sixth starter available for the injury branch')
 }
 console.log('Injury checks',JSON.stringify(absences));
 console.log('Checked',JSON.stringify(regressions));
 console.log('Seasons',JSON.stringify(counts));
 console.log('First team, no appearances',JSON.stringify(warnings));
 console.log('Total',JSON.stringify(Object.values(counts).reduce((a,r)=>[a[0]+r.seasons,a[1]+r.games,a[2]+r.swaps],[0,0,0])))
}
const doc={addEventListener(){},getElementById:id=>({addEventListener(){},value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})};
new Function('document','assert','quick',source+'\n('+test.toString()+')(quick)')(doc,assert,process.argv.includes('--quick'));
