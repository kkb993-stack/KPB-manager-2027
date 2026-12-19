'use strict';
// Recreate both opening modes for every team, including the 2027 continuation class.
// Read the browser's actual script order. Never open or modify a user's storage.
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/';
const files=[...fs.readFileSync(dir+'index.html','utf8').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
const engine=files.map(f=>fs.readFileSync(dir+f,'utf8')).join('\n');
function run(){
 let seed=77;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 save=()=>{};
 function rookieCheck(){
  const players=[...draft().players,...all().filter(p=>p.draftYear===S.y)];
  assert.equal(intake84.length,110);
  assert.equal(new Set(intake84.map(x=>x[2])).size,110);
  for(const [i,[name,school,kbo,birth]] of intake84.entries()){
   const matches=players.filter(p=>p.id==='d2026_'+i);
   assert.equal(matches.length,1,name);
   const p=matches[0];
   assert.deepEqual([p.name,p.school,p.sourceId,p.age,p.ageEstimated],[name,school,kbo,S.y-birth,false],name);
  }
 }
 for(const mode of [false,true]){
  let count=0,starts=0,deficits=0;
  for(let y=2001;y<=2027;y++)for(const t of league(y)){
   yr=y;sel=t;eraChoice=mode;initial();
   const id=[yr,sel,mode].join('-');
   if(yr===2026){
    rookieCheck();
    for(const p of [...draft().players,...all().filter(p=>p.draftYear===S.y)]){
     delete p.sourceId;p.age=1;p.ageEstimated=true;
    }
    S=JSON.parse(JSON.stringify(S));before8();restoreIdentity83();rookieCheck();
    if(t==='WO'&&!mode){
     const reserve=draftReserve84();
     assert.equal(reserve.toFixed(2),'16.74');
     const dummy={id:'fixture',salary:1,oldTeam:t};
     const cash=finances().cash;
     S.fees[t]=cash-1-16.7;
     assert.match(legal(dummy,t,1),/16\.74/);
     S.fees[t]=cash-1-16.8;
     assert.equal(legal(dummy,t,1),'');
     S.fees[t]=0;
    }
   }
   doAuto();assert(draft().done,id);
   if(yr===2026)rookieCheck();
   assert.equal(draftReserve84(),0);
   assert(playYear(),id);
   const a=all(),seen=new Set(a.map(identityKey84));
   assert.equal(seen.size,a.length,id);
   for(const p of own())assert(Number.isFinite(p.last.war),id);
   if(finances().cash<-.001)deficits++;
   count++;if(y<=2026)starts++
  }
  console.log({mode,count,starts,deficits})
 }
}
new Function('document','assert',engine+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},assert);
