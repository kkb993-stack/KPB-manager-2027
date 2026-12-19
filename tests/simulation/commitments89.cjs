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
 let checked=0,annual=0,waiting=0,highest=0,held=0;
 for(let y=2021;y<=2026;y++){
  start(y,'SK',2);
  const roster=Object.values(S.teams).flat();
  for(const [id,name,t,kind,from,to,,,,,amounts] of commitments89){
   if(y<from||y>to)continue;
   const p=byId(id);
   assert.equal(p.name,name);
   if(kind==='FA'&&from===y){assert(S.free.includes(p)&&!!p.group);assert(!p.priorFA89);waiting++;continue}
   assert(S.teams[t].includes(p));
   assert.equal(p.priorFA89.kind,kind);
   assert.equal(p.years,to-y+1);
   assert.equal(p.locked,y);checked++;
   if(amounts[y]){assert.equal(p.salary,amounts[y]);assert.equal(p.priorFA89.known,true);annual++}
  }
  for(const p of roster)if(p.rights89?.status==='held'){assert(p.priorFA89);held++}
  for(const [t,[count,mean,top,...list]] of Object.entries(teamSurvey89[y]||{})){
   assert(count>0&&mean>0);
   for(const [id,name] of list){
    const p=byId(id);
    assert.equal(p?.name,name);
    if(p.group){assert(!p.announced89);continue}
    assert.equal(p.announced89,y);
    assert(S.teams[t].includes(p));assert.equal(p.salary,top/10000);highest++
   }
  }
  if(y===2022){
   assert.equal(byId('77829').salary,81);
   assert.equal(signedAdvance89('SK'),81);
   assert.equal(signedAdvance89('SS'),0);
   assert(finances().cash+.001>=draftReserve84());
   assert.equal(byId('51817').salary,27)
  }
  if(y===2026){
   assert.equal(byId('76232').salary,42);
   assert.equal(byId('76715').salary,21);
   assert.equal(byId('76715').years,6);
   assert.equal(byId('78224').years,2);
   assert(!byId('65357')?.priorFA89)
  }
 }
 assert.equal(held,25);assert.equal(highest,42);
 start(2024,'HH',3);
 for(let y=2024;y<=2026;y++){
  const r=byId('76715');
  assert.equal(r.years,2032-y);
  assert.equal(r.salary,[25,20,21][y-2024]);
  assert.equal(r.faCount,0);assert(!r.group);
  if(y===2026)break;
  doAuto();assert(playYear());rollover();
 }
 start(2022,'SK',3);doAuto();assert(playYear());rollover();
 assert.equal(signedAdvance89('SK'),0);assert.equal(byId('77829').salary,10);
 assert.deepEqual([byId('77829').years,byId('77829').post89],[3,true]);
 assert.equal(byId('62404').salary,20);
 start(2026,'BE',0);assert.equal(byId('78224').oldTeam,'BE');assert(!byId('78224').priorFA89);
 console.log(JSON.stringify({checked,annual,waiting,highest,held}));
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
