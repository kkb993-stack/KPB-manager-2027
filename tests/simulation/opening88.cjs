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
 let total=0,gone=0,away=0;
 const check=()=>{
  const pool=all().concat(draft().players,draft().founders87||[]);
  assert.equal(new Set(pool.map(p=>p.id)).size,pool.length,'duplicate id '+S.y);
  assert.equal(new Set(pool.map(identityKey84)).size,pool.length,'duplicate source '+S.y)
 };
 for(let y=2001;y<=2026;y++){
  start(y);check();
  assert.equal(draft().players.length,classes[y].length);
  for(const [year,id,name,from,to] of arrivalBook88){
   if(year!==y)continue;
   const p=byId(id);
   assert.equal(p?.name,name,'identity '+id);
   assert(S.teams[to].includes(p),'assignment '+name+' '+id+' '+to+' '+y);
   total++
  }
  for(const [year,id,name] of retiredBy88){
   if(year>y)continue;
   const p=byId(id);if(!p)continue;
   assert.equal(p.name,name);
   assert(p.processed&&p.past88&&p.status==='retired'&&S.retired.includes(p),id+' retired '+y);
   gone++
  }
  for(const [year,id,name,t,lg,back] of leavingBook88)if(year===y){
   const p=byId(id);
   assert.equal(p.name,name);assert.equal(p.status,'abroad',id);
   assert.equal(p.abroad,lg);if(back)assert.equal(p.expat86.back,back);
   away++
  }
  if(y===2013){assert(S.teams.SS.includes(byId('77463')));assert(S.teams.BE.includes(byId('73339')));assert(S.free.includes(byId('97571')))}
  if(y===2015){assert(S.teams.BE.includes(byId('79240')));assert(S.teams.SS.includes(byId('95657')));assert(S.free.includes(byId('76469')))}
  if(y===2024){assert(S.teams.KT.includes(byId('75125')));assert(S.teams.SS.includes(byId('75334')))}
  if(y===2025)assert(S.teams.KT.includes(byId('75334')));
  if(y===2026){assert(S.teams.WO.includes(byId('74163')));assert(S.free.includes(byId('76313')))}
  const snapshot=JSON.stringify(S);S=JSON.parse(snapshot);
  openingMoves88();assert.equal(JSON.stringify(S),snapshot);
  delegateDraft();check();assert(draft().done)
 }
 assert.equal(total,arrivalBook88.length);assert.equal(away,leavingBook88.length);
 for(let y of [2001,2006,2013,2015,2021,2026]){
  start(y,'HH',0);check();
  assert(!S.notes88.some(x=>x[3]));
  const state=JSON.stringify(S);delete S.data88;delete S.movesDone88;
  const legacy=JSON.stringify(S);openingMoves88();assert.equal(JSON.stringify(S),legacy);
  S=JSON.parse(state)
 }
 start(2015,'KT',0);
 assert(S.notes88.some(x=>x[1]==='류택현'&&x[0]==='LG'));
 assert(!openingList88('BE',2001,true).some(x=>x.id==='94204'));
 assert(openingList88('HD',2001,true).some(x=>x.id==='94204'));
 assert(openingList88('BE',2001,true).some(x=>x.id==='95114'));
 assert(openingList88('BE',2001,false).some(x=>x.id==='94204'));
 start(2023);const ryu=byId('76715');
 assert.equal(ryu.status,'abroad');
 doAuto();assert(playYear());rollover();check();assert.equal(S.y,2024);
 assert(S.teams.HH.includes(ryu));assert.equal(ryu.status,'signed');assert(!ryu.expat86);
 start(2006);assert.equal(byId('87760').status,'retired');
 assert(S.teams.LG.includes(byId('95549')));
 console.log({total,gone,away,ryu:'returned',fresh:26});
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
