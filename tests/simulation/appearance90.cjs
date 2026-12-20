'use strict';
// node tests/simulation/appearance90.cjs [seeds] [first seed] [game directory] [--old] [--all] [--choo]
const fs=require('node:fs'),assert=require('node:assert/strict');
const args=process.argv.slice(2).filter(k=>!k.startsWith('--'));
const read=f=>fs.readFileSync((args[2]||'public/dynasty8')+'/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // Exercise an isolated late-inning order. A healthy, qualified replacement
 // takes the entire slot. No re-entry, no extra start, no artificial PA.
 function benchCheck(){
  const rng=Math.random;
  Math.random=()=>0;
  try{
   const entry=(role,i,v)=>({x:{id:'fixture'+i,pos:role},h:{g:0},val:v,role,field:v,contact:0,slug:0,info90:{hand:i%2}});
   const first=field82.map((r,i)=>entry(r,i,61)),old=first[0];
   const weak=entry('C',9,86),injured=entry('C',10,97),limit=entry('C',11,96),gm=entry('C',12,95);
   injured.rest=5;gm.x.plan={level:'pick'};
   const day={b:[...first,weak,injured,limit,gm]};
   const lineup=(b,r)=>({...b,role:r});
   const log=(b,r)=>b.h.roleGames={[r]:1};
   const game={defense:70,...substitutions90(day,first,new Set([limit]),lineup,log)};
   for(let i=0;i<9;i++)assert.equal(game.hit(5,0,{}).x,day.b[i].x);
   const pinch=game.hit(8,-1,{});
   assert.equal(pinch.x,weak.x);assert.equal(pinch.h.ph90,1);assert.equal(pinch.info90,weak.info90);
   assert.equal(pinch.h.subRoles90.C,1);assert.equal(old.h.starts90,1);
   for(let i=0;i<9;i++)assert.notEqual(game.hit(9,5,{}).x,old.x);
   assert.equal(weak.h.g,1);assert(game.defense>70);
   for(const q of [injured,limit,gm])assert.equal(q.h.g,0);
   const fielders=field82.map((r,i)=>entry(r,i,68)),reserve=entry('C',9,90);
   const home={defense:60,...substitutions90({b:[...fielders,reserve]},fielders,new Set(),lineup,log)};
   home.defend90(6,2);assert.equal(reserve.h.g,0);
   home.defend90(7,2);assert.equal(reserve.h.def90,1);assert.equal(reserve.h.pa,undefined);
   home.defend90(8,2);assert.equal(reserve.h.g,1);
  }finally{Math.random=rng}
 }
 const cases=[[2001,'SS','95436'],[2003,'SS','95436'],[2010,'LT','71564'],[2018,'BE','76232'],[2021,'SK','51817']];
 if(choo)cases.push([2022,'SK','51817']);
 if(long)for(let y=2001;y<=2026;y++)if(!cases.some(row=>row[0]===y))cases.push([y,'HH','']);
 const pct=(a,f)=>[.1,.5,.9].map(r=>a.map(f).sort((a,b)=>a-b)[Math.floor(r*a.length)]);
 for(const [year,t,id] of cases){
  const rows=[],stats=[];
  for(let i=0;i<count;i++){
   yr=year;sel=t;eraChoice=3;seed=offset+i;initial(true);S.data90=!old;
   if(!old&&!i&&year===2001)benchCheck();
   doAuto();assert(playYear());
   const allRows=seasonRows(year);
   const b=allRows.filter(x=>!pitStat(x.h)).map(x=>x.h);
   const arms=allRows.filter(x=>pitStat(x.h)).map(x=>x.h);
   for(const k of ['h','hr','bb','hbp','k','pa'])assert.equal(sum(b,h=>h[k]),sum(arms,h=>h[k==='pa'?'bf':k]||0));
   const p=all().find(x=>identityKey84(x)===id);
   const n=ids().length*games(year);
   for(const h of b){
    assert(h.g<=games(year)&&Number.isFinite(h.war));
    assert.equal(h.g,sum(Object.values(h.roleGames),v=>v));
    assert.equal(h.pa,h.ab+h.bb+h.hbp+h.sf+h.sac);
    if(!old){
     assert.equal(h.g,(h.starts90||0)+(h.ph90||0)+(h.def90||0));
     assert((h.ph90||0)<=h.pa);
     assert(creditDays90(h)>=h.g);
     if(h.squad86===2)assert(creditDays90(h)<=sum(h.callups86,c=>c.days));
     assert.equal(sum(Object.values(h.subRoles90||{}),v=>v),(h.ph90||0)+(h.def90||0));
    }
   }
   const by=k=>sum(b,h=>h[k]||0)/n;
   if(!old){assert.equal(by('starts90'),9);for(const t of ids())assert.equal(sum(b,h=>h.team===t?h.starts90||0:0),9*games(year))}
   else assert.equal(by('g'),9);
   // Appearances, PH, defense, PA, HR, R, WAR per team-game; batting average,
   // qualifiers, full credits, unadjusted and adjusted estimated days per team.
   stats.push([by('g'),by('ph90'),by('def90'),by('pa'),by('hr'),by('r'),by('war'),sum(b,h=>h.h)/sum(b,h=>h.ab),b.filter(h=>h.pa>=paCut(year)).length/ids().length,sum(b,h=>h.credit)/ids().length,sum(b,h=>Math.min(160,Math.round(h.g*1.65)))/ids().length,sum(b,h=>Math.min(160,Math.round(old?h.g*1.65:creditDays90(h))))/ids().length]);
   if(id){
    const h=p.last;
    assert.equal(h.team,t);assert(h.pa>0);
    rows.push([h.g,h.starts90||0,h.ph90||0,h.def90||0,h.pa,h.avg,h.hr,h.war,h.injury||0])
   }
  }
  const report=a=>a[0].map((_,j)=>+avg(a.map(x=>x[j])).toFixed(4));
  const out={year,n:count,old,sim:report(stats)};
  if(year===2026&&typeof form26Data87!=='undefined'){
   out.actualG=+(sum(Object.values(form26Data87.hitters),h=>h[1])/ids().length/games(year)).toFixed(3)
  }else if(baseline[year]){
   const b=Object.entries(baseline[year]).filter(([k])=>k.startsWith('b')).map(([,v])=>v);
   out.actualG=+(sum(b,h=>h[0])/ids().length/games(year)).toFixed(3)
  }
  if(id)Object.assign(out,{id,real:baseline[year]['b'+id],player:report(rows),g:pct(rows,h=>h[0]),pa:pct(rows,h=>h[4])});
  console.log(JSON.stringify(out));
 }
}
new Function('document','assert','count','offset','old','long','choo',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+args[0]||20,+args[1]||1,process.argv.includes('--old'),process.argv.includes('--all'),process.argv.includes('--choo'));

