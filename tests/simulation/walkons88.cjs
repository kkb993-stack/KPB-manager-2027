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
 let checked=0;
 for(let y=2001;y<=2026;y++){
  start(y);
  for(const [id,[yr0,t,pos]] of Object.entries(walkOnBook88)){
   if(y!==yr0)continue;
   const p=byId(id);assert(p,id+' missing');
   assert(S.teams[t].includes(p),p.name+' '+y);
   assert.equal(p.age,y-(master.get(id)?.[2]||form26Data87.entries[id][1]));
   if(pos)assert.equal(P(p),P({pos}),p.name+' '+id);
   assert.equal(p.undrafted,true);assert.equal(p.draftYear,y);
   assert.equal(p.origin,'육성 계약');checked++
  }
 }
 assert.equal(checked,170);
 start(2020);
 for(const [id,h] of [['78168',1030],['62415',870]]){
  const p=byId(id);
  assert.equal(p.draftYear,undefined);
  assert.equal(resumeTotals88(p).past.h,h);
  assert(routeNote88(p).includes('육성 계약'))
 }
 start(2001);
 let active=0;
 for(let y=2001;y<=2026;y++){
  if(y>2001)rollover();
  for(const [id,[yr0,t,pos]] of Object.entries(walkOnBook88)){
   if(y!==yr0)continue;
   const p=byId(id);
   assert(p,id+' missing '+y);
   assert(S.teams[t].includes(p),p.name+' '+y+' '+p.oldTeam);
   assert.equal(p.draftYear,y,id);
   assert.equal(p.undrafted,true);active++
  }
  doAuto();assert(playYear())
 }
 assert.equal(active,checked);
 console.log({checked,active})
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
