'use strict';
// Run from project root using Node 22 or later. No local save access.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../../public/dynasty8',f),'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
assert.equal(files.filter(f=>f==='positions90.js').length,1);
function test(){
 save=()=>{};let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(year,t='HH',mode=3){yr=year;sel=t;seed=701;eraChoice=mode;initial()}
 const byId=id=>all().find(x=>x.id===id);
 const old=JSON.stringify(people);
 const totals={opened:0,options:0,importRole:0,international:0,years:0,choices:0,starts:{}};
 for(let y=2001;y<=2026;y++){
  start(y);totals.years++;
  if(y===2001)for(let [id,[t,n,current,raw='DH']] of Object.entries(winterField90)){
   const p=byId(id);assert(p,id);
   assert.deepEqual([p.name,p.pos],[n,current],id);
   const a=master.get(id)[4].filter(r=>r[0]===2000);
   assert.deepEqual(a.map(r=>[r[1],r[2]]),[[t,raw]],id);
   const q={id,name:n,pos:raw};
   for(const patch of [{historical86:true},{pos:'SP'},{name:n+'2'},{editor85:true},{draftYear:y},{replay:true},{plan:{role:'DH'}},{history:[{}]}]){
    const other={...q,...patch};assert.equal(firstField90(other,2000,t),other.pos)
   }
   assert.equal(firstField90(q,2000,'XX'),raw);
   assert.equal(firstField90(q,2001,t),raw);
   delete S.data90;assert.equal(firstField90(q,2000,t),raw);S.data90=true;
   totals.opened++
  }
  const pool=foreigners();
  const roles=pool.map(p=>[p.id,p.pos]);assert.deepEqual(foreigners().map(p=>[p.id,p.pos]),roles);
  const peopleNow=new Map(all().concat(pool).map(p=>[p.id,p]));
  for(let [id,extras] of Object.entries(fieldOptions90[y]||{})){
   const p=peopleNow.get(id);assert(p,id);
   assert(!P(p)&&!p.draftYear&&!p.replay);
   assert.equal(extras.length,new Set(extras).size);
   for(const r of extras){
    assert(field82.includes(r)&&r!=='C'&&r!=='DH');
    assert.equal(cost82(p,r),0,y+' '+id+' '+r);
    assert.equal(cost82({...p,plan:{level:'pick',role:r}},r),0);
    for(const patch of [{editor85:true},{pos:'SP'},{replay:true},{name:'다른 사람'},{draftYear:y},{historical86:true}]){
     assert.equal(coversField90({...p,...patch},r),false)
    }
    delete S.data90;assert.equal(coversField90(p,r),false);S.data90=true;
    totals.options++
   }
  }
  for(const p of pool){
   const z=master.get(p.id);if(!z?.[3]||z[1]!==p.name||P(p)||p.replay||S.foreignFree.includes(p)||y>2025)continue;
   const f=z[4].filter(r=>r[0]===y);
   if(f.length!==1||!baseline[y]?.['b'+p.id]?.[5]||baseline[y]?.['p'+p.id])continue;
   const [r]=f,original=r[2];
   assert.equal(p.pos,entryRow87(p.id,z[4],r),p.name+' '+y);
   if(original!==p.pos)totals.importRole++;
   for(const patch of [{editor85:true},{replay:true},{history:[{}]},{draftYear:y},{plan:{role:'DH'}}]){
    const other={...p,pos:original,...patch};importField90(other);assert.equal(other.pos,original)
   }
   const other={...p,pos:original};delete S.data90;importField90(other);assert.equal(other.pos,original);S.data90=true;
   totals.international++
  }
  const checks={2001:{'71543':'1B','71419':'CF'},2022:{'52712':'CF','52366':'RF','52904':'LF'},2023:{'53827':'LF'},2024:{'54529':'RF','54944':'1B'},2025:{'55734':'CF'}};
  for(const [id,r] of Object.entries(checks[y]||{}))assert.equal(peopleNow.get(id)?.pos,r,id);
  if(y===2018){
   const p=byId('60558');assert.equal(p.pos,'1B');assert.equal(cost82(p,'RF'),0);assert.equal(cost82(p,'LF'),0)
  }
  if(y===2001||y===2022){
   doAuto();
   S=JSON.parse(JSON.stringify(S));before8();restoreIdentity83();restoreScouts85();
   assert(playYear());
   for(const [id,r] of y===2001?[['94106','SS'],['91523','SS'],['71543','1B']]:[['52712','CF']]){
    const p=byId(id),h=p.last;
    assert(h&&h.pa>0,id);assert(h.roleGames?.[r]>0,id+' '+r);
    assert.equal(sum(Object.values(h.roleGames),x=>x),h.g);
    totals.starts[id]=[h.team,h.g,h.pa,r,h.roleGames[r]]
   }
  }
 }
 for(let id of ['d2001_9','d2001_87'])for(let choice of ['SP','1B',null]){
  start(2001,'SK',0);const p=take(id,choice);assert(p,id);
  const r=p.pos;assert(choice?choice===r:['SP','1B'].includes(r));
  doAuto();p.plan={level:'pick',role:r,until:2001};
  S=JSON.parse(JSON.stringify(S));before8();restoreIdentity83();restoreScouts85();
  const q=byId(id);assert.equal(q.pos,r);assert.equal(q.plan.role,r);
  assert.equal(lineup82('SK').roles.get(q),r);assert(playYear());assert(q.last.roleGames?.[r]>0);
  assert.equal(!!pitStat(q.last),r==='SP');
  const snapshot=JSON.stringify(q.last);
  rollover();assert.equal(byId(id).pos,r);assert.equal(JSON.stringify(byId(id).history.find(h=>h.y===2001)),snapshot);
  totals.choices++
 }
 assert.equal(JSON.stringify(people),old);
 assert(totals.opened>=25&&totals.options>=600&&totals.importRole>=40);
 console.log(JSON.stringify(totals))
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
