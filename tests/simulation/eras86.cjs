'use strict';
// Compare new openings and continuous careers with the packaged KBO season totals.
// Usage: node tests/simulation/eras86.cjs 10 [fresh|career|both] [seed offset]
const fs=require('node:fs'),assert=require('node:assert/strict');
const [n='10',mode='both',offset='0']=process.argv.slice(2);
const read=file=>fs.readFileSync('public/dynasty8/'+file,'utf8');
const sources=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]).filter(f=>f!=='app.js');
function run(){
 let rows=[],seed=1;save=()=>{};
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const fromStart of [true,false]){
  if(mode!=='both'&&fromStart!==(mode==='fresh'))continue;
  const data=[];
  for(let i=1;i<=n;i++){
   seed=i+offset;
   for(let y=2001;y<=2025;y++){
    if(fromStart||y===2001){sel=['SS','HH','LG','BE','LT','HT','SK'][i%7];yr=y;initial()}else rollover();
    doAuto();assert(playYear());
    const arms=Object.values(S.teams).flat().filter(P),bats=Object.values(S.teams).flat().filter(p=>!P(p));
    const total=(k,a=bats)=>sum(a,p=>p.last[k]);
    const count=games(y)*ids().length;
    assert.equal(S.data90?sum(bats,p=>p.last.starts90||0):total('g'),9*count);
    assert.equal(total('gs',arms),count);
    assert.equal(total('hr'),total('hr',arms));
    assert.equal(total('r'),total('ra',arms));
    assert(arms.every(p=>p.last.er<=p.last.ra));
    const reg=bats.filter(p=>p.last.pa>=300),qs=arms.filter(p=>p.last.ip>=80);
    data.push({y,H:total('h'),HR:total('hr'),K:total('k'),BB:total('bb'),AVG:total('h')/total('ab'),ERA:27*total('er',arms)/total('outs',arms),
     PA:total('pa'),R:total('r')/count,B:avg(reg.map(p=>p.ov)),P:avg(qs.map(p=>p.ov)),r:avg(ids().map(t=>S.teams[t].length)),
     w:sum(bats,p=>p.last.war)/ids().length,px:sum(arms,p=>p.last.war)/ids().length,star:reg.filter(x=>x.last.hr>=30).length,
     max:Math.max(...reg.map(p=>p.last.hr)),neg:ids().filter(t=>finances(t).cash<-.05).length});
   }
  }
  const table=Object.groupBy(data,x=>x.y);
  for(const [year,ar] of Object.entries(table)){
   const db=Object.entries(baseline[year]);
   const total=(type,index)=>sum(db.filter(([key])=>key[0]===type),e=>e[1][index]);
   const real={H:total('b',3),HR:total('b',2),K:total('p',4),PA:total('b',5)};
   const result={};
   for(let k of Object.keys(ar[0]).slice(1))result[k]=+avg(ar.map(x=>x[k])).toFixed(4);
   rows.push({mode:fromStart?'fresh':'career',year:+year,real,...result})
  }
 }
 console.log(JSON.stringify(rows))
}
new Function('document','assert','n','mode','offset',sources.map(read).join('\n')+'\n;var render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)})},assert,+n,mode,+offset);
