'use strict';
// node tests/simulation/tempo90.cjs [n] [seed] [--old-hook|--recent]
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const before=finishStart90;
 let lines=[];
 finishStart90=q=>{lines.push(q.gamePitches90||0);return before(q)};
 const q=(a,p)=>a[Math.floor(a.length*p)],round=x=>+x.toFixed(3);
 function trial(y,i,limit=0){
  yr=y;sel='HH';eraChoice=3;seed=i;initial(true);
  if(old)S.loosePitch90=true;
  doAuto();
  const r=own().find(p=>importId87(p)==='76715');
  if(limit){assert(r);r.limit90={y,n:limit};assert.equal(pitchLimit90(r),limit)}
  lines=[];assert(playYear());
  const rows=seasonRows(y);
  const tally=k=>sum(rows,x=>x.h[k]||0);
  const total=tally('np90'),pa=tally('pa'),games=tally('gs'),arms=tally('startNP90');
  assert.equal(games,lines.length);
  assert.equal(total,tally('seen90'));assert.equal(pa,tally('bf'));
  assert.equal(arms,sum(lines,x=>x));
  for(const {h} of rows){
   if(h.bf)assert(h.np90>=h.bf);
   if(h.gs)assert(h.startNP90<=h.np90&&h.long90<=h.startNP90);
   if(h.pa)assert(h.seen90>=h.pa)
  }
  return {lines,total,pa,games,arms,relief:sum(rows.filter(x=>pitStat(x.h)),x=>x.h.g)-games,ryu:r?.last}
 }
 const allYears={},limits={};
 for(let y=recentOnly90?2023:2001;y<=2026;y++){
  const trials=Array.from({length:n},(_,i)=>trial(y,offset+i));
  const total=k=>sum(trials,x=>x[k]),xs=trials.flatMap(x=>x.lines).sort((a,b)=>a-b);
  allYears[y]=[pitchPace90[y].pace,round(total('total')/total('pa')),round(total('arms')/total('games')),round((total('total')-total('arms'))/total('relief')),q(xs,.5),q(xs,.9),q(xs,.95),q(xs,.99),xs.at(-1),round(total('relief')/total('games'))]
 }
 for(const cap of [0,70,85,100,110]){
  const rr=Array.from({length:n},(_,i)=>trial(2026,offset+i,cap).ryu);
  limits[cap]=[round(sum(rr,r=>r.startNP90)/sum(rr,r=>r.gs)),round(avg(rr.map(r=>r.ip))),Math.max(...rr.map(r=>r.long90))]
 }
 assert(limits[70][0]<limits[0][0]);assert(limits[70][2]<95);
 console.log(JSON.stringify({n,offset,allYears,limits}))
}
new Function('document','assert','n','offset','old','recentOnly90',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||5,+process.argv[3]||210,process.argv.includes('--old-hook'),process.argv.includes('--recent'));
