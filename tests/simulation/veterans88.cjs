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
 start(2001,'SS');
 let bat=0,pitch=0;
 for(const [id,str] of Object.entries(veteranData88)){
  const rows=olderRows88(id);
  assert.equal(rows.length*24,str.length);
  const keys=new Set();
  for(const h of rows){
   assert(h.y<2000&&h.y>=1982&&h.team&&h.archiveClub88);
   assert(Object.values(h).every(v=>typeof v!=='number'||Number.isFinite(v)));
   const key=h.y+'-'+!!h.unknownPitchRole;
   assert(!keys.has(key));keys.add(key);
   if(h.unknownPitchRole){
    pitch++;assert.equal(type86({},h),'pitch');assert(h.outs>=0)
   }else{
    bat++;assert(h.hr<=h.h&&h.h<=h.ab&&h.ab<=h.pa)
   }
   assert(h.war==null)
  }
 }
 assert.equal(bat,883);assert.equal(pitch,691);assert.equal(Object.keys(veteranData88).length,317);
 const lee=byId('95436'),song=byId('89770');
 assert.deepEqual(statsHistory86(lee).map(x=>x.h.y),[2000,1999,1998]);
 assert.equal(statsHistory86(song).at(-1).h.k,72);
 const oldLee=resumeTotals88(lee);
 assert.deepEqual([oldLee.first,oldLee.last,oldLee.past.h,oldLee.past.hr],[1995,2000,849,182]);
 assert.equal(olderRows88('95436')[0].hr,54);
 assert.equal(olderRows88('89770')[0].outs,560);
 assert.equal(resumeTotals88(song).first,1989);
 assert(pastCareer87(lee).includes('1995–2000'));
 assert.equal(earlierYears88({...lee,replay:true}).length,0);
 assert.equal(earlierYears88({...lee,draftYear:2001}).length,0);
 assert.equal(earlierYears88({...lee,name:'다른 이름'}).length,0);
 assert(!lifetimeTable88(lee).includes('2001–'));
 doAuto();assert(playYear());
 const now=resumeTotals88(lee);
 assert.equal(now.overall.hr,182+lee.last.hr);assert.equal(now.past.hr,182);
 assert.equal(recordMilestones88(lee).some(x=>x.k==='hr'&&x.m===200),lee.last.hr>=18);
 const old=JSON.stringify(S);
 lifetimeTable88(lee);lifetimeTable88(song);pastCareer87(song);
 assert.equal(JSON.stringify(S),old);
 start(2026);
 const career=id=>resumeTotals88({id,name:master.get(id)[1],history:[]}).past;
 const a=career('95436'),b=career('89770');
 assert.deepEqual([a.years,a.h,a.hr,a.rbi,a.pa],[15,2156,467,1498,8270]);
 assert.deepEqual([b.years,b.w,b.sv,b.ip,b.k],[21,210,103,9009,2048]);
 start(2016,'SS');
 const p=byId('95436');
 assert.equal(eligibleLegend(p),null);
 p.history=[{y:2016,team:'SS',g:20,pa:74,h:20,hr:5,war:.8}];
 const prize=eligibleLegend(p);
 assert.equal(prize.mark88,'421홈런');assert.equal(prize.seasons,14);
 assert.equal(prize.war,.8);assert.equal(prize.first,1995);
 assert.equal(eligibleLegend({...p,moved:true}),null);
 assert.equal(eligibleLegend({...p,history:[{...p.history[0],team:'BE'}]}),null);
 delete S.data88;assert.equal(eligibleLegend(p),null);
 console.log({bat,pitch,hit:a.h,hr:a.hr,w:b.w,k:b.k,war:prize.war});
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
