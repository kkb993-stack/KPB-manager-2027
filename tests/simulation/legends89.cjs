'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t='HH',mode=2){yr=y;sel=t;eraChoice=mode;seed=1;initial(true)}
 const byId=id=>all().find(x=>identityKey84(x)===id);
 const cases=[[2001,'SS','95436'],[2003,'SS','95436'],[2010,'LT','71564'],[2018,'BE','76232'],[2021,'SK','51817']];
 for(const [yr0,t,id] of cases){
  const rows=[];
  for(let i=0;i<count;i++){
   yr=yr0;sel=t;eraChoice=3;seed=offset+i;initial(true);
   doAuto();assert(playYear());
   const p=byId(id),h=p.last;assert.equal(h.team,t);assert(h.pa>0);
   rows.push([h.pa,h.avg,h.obp,h.slg,h.ops,h.hr,h.war,h.h,h.rbi,h.sb])
  }
  const report=rows[0].map((_,j)=>+avg(rows.map(a=>a[j])).toFixed(4));
  const pct=j=>[.1,.5,.9].map(fr=>rows.map(a=>a[j]).sort((a,b)=>a-b)[Math.floor(fr*rows.length)]);
  console.log(JSON.stringify({y:yr0,id,t,name:byId(id).name,count,offset,real:baseline[yr0]['b'+id],report,avg:pct(1),hr:pct(5),low:rows.filter(r=>r[5]<=20).length}))
 }
}
new Function('document','assert','count','offset',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||20,+process.argv[3]||401);
