// In-memory regression. Run with node tests/simulation/entryRoles87.cjs.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
const order=['identity87.js','roleFix87.js','arrival26_87.js','roles86.js','engine.js','entry87.js'];
assert.deepEqual(scripts.filter(x=>order.includes(x)),order);
const controls=new Map(),document={addEventListener(){},getElementById(id){
 if(!controls.has(id))controls.set(id,{value:'',checked:['autoD','autoF'].includes(id)});
 return controls.get(id)
}};
function run(){
 save=()=>{};notify=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t='LT',mode=2){yr=y;sel=t;seed=15;eraChoice=mode;initial()}
 function restore(){
  S=JSON.parse(JSON.stringify(S));before8();restoreIdentity83();restoreScouts85()
 }
 const expected={
  2001:{93357:'RP'},2004:{70738:'OF'},2005:{71202:'C'},2008:{77263:'RP',99152:'OF'},
  2011:{60757:'RP',60630:'C'},2012:{77641:'RP'},2013:{76262:'RP',78536:'1B',61962:'OF'},
  2015:{77869:'OF',65707:'3B'},2016:{64861:'RP',62926:'C',78536:'1B'},
  2018:{64793:'C',79130:'RP'},2020:{64041:'RP',68211:'C'},2025:{50901:'IF'},
  2026:{64793:'C',67504:'IF'}
 };
 const byId=id=>all().find(p=>identityKey84(p)===id);
 const mismatches=[],classesCount={};
 for(let y=2001;y<=2026;y++){
  start(y);doAuto();
  const pool=[...all(),...draft().players,...(draft().founders87||[]),...foreigners()];
  const source=new Map(pool.map(p=>[importId87(p),p]));
  const book=y===2026?form26Data87:null;
  const ids=book?Object.keys(book.team):new Set(Object.keys(baseline[y]).map(s=>s.slice(1)));
  for(const id of ids){
   const p=source.get(id);
   assert(p,'missing '+y+'/'+id);
   const a=book?book.pitchers[id]:baseline[y]['p'+id],b=book?book.hitters[id]:baseline[y]['b'+id];
   const games=a?.[book?1:0]||0,pa=b?.[book?0:5]||0;
   const kind=p.classYear?'draft':p.opening87||'roster';
   classesCount[kind]=(classesCount[kind]||0)+1;
   if((games||pa)&&P(p)!==(games>pa))mismatches.push([y,id,p.pos])
  }
  for(const [id,role] of Object.entries(expected[y]||{}))assert.equal(byId(id)?.pos,role,y+'/'+id);
  if(y===2026){
   const p=byId('64793');
   assert(S.teams.LG.includes(p));assert.equal(p.age,35);assert.equal(p.opening87,'return');
   assert.equal(source.get('67504').name,p.name);
   assert.equal(pool.filter(q=>importId87(q)==='64793').length,1);
   const previous=statsHistory86(p,true);
   assert.equal(previous.length,8);
   assert(previous.every(q=>q.real&&q.h.team===(q.h.y===2014?'HH':'SS')&&q.h.role==='C'));
   p.pos='1B';p.plan={level:'suggest',role:'1B',until:y};p.editor85=true;
   restore();openingPool87();
   assert.equal(byId('64793').pos,'1B');assert.equal(byId('64793').plan.role,'1B')
  }
 }
 // Later conversions are not retroactively applied to the start of a career.
 assert.deepEqual(mismatches,[[2006,'71202','C'],[2015,'79544','1B'],[2024,'51359','SP']]);
 for(const [key,role] of missingFieldIndex87){
  const [id,t,y]=key.split('/');
  assert(!master.get(id)[4].some(r=>r[0]===+y),key+' now has a people row');
  const record=statsHistory86({id,history:[]},true).find(x=>x.h.y===+y);
  assert(record?.real&&record.h.pa!=null,key);
  assert.equal(record.h.team,t,key);assert.equal(record.h.role,role,key);
  assert.equal(missingField87(id,+y,'XX'),undefined)
 }
 console.log('historical first',JSON.stringify({classesCount,mismatches,ledgerRoles:missingFieldIndex87.size}));
 const paths=[
  [2002,'SS','72461','RP','IF','RP'],[2002,'LT','72546','SP','SS','SS'],
  [2005,'BE','75258','RP','OF','RP'],[2008,'SS','77466','RP','OF','RP'],
  [2015,'KT','65062','RP','C','RP'],[2016,'NC','66928','RP','SS','RP'],
  [2019,'BE','69238','SP','OF','OF'],[2025,'LG','55122','RP','C','RP']
 ];
 let played=0,delegated=0;
 for(const [year,team,id,arm,bat,first] of paths){
  start(year,team);
  while(draft().guide86[draft().pick]!==id){
   assert(!draft().done);
   assert(take(draft().guide86[draft().pick]))
  }
  const pending=JSON.stringify(S);
  for(const choice of [arm,bat,'auto',undefined]){
   S=JSON.parse(pending);restore();
   const candidate=candidates().find(p=>p.id===id);
   assert.deepEqual(candidate.paths83,[arm,bat]);
   assert.equal(candidate.openingChoice87,first);
   const p=take(id,choice);
   assert(p&&!p.paths83&&!p.openingChoice87);
   assert.equal(p.pos,p.entryRole83);
   if(choice!=='auto')assert.equal(p.pos,choice||first);
   else assert([arm,bat].includes(p.pos));
   doAuto();restore();
   assert.equal(byId(id).pos,p.pos);assert.equal(draft().history.find(h=>h.id===id).pos,p.pos);
   assert.equal(all().filter(q=>identityKey84(q)===id).length,1);
   if(choice==='auto'||!choice){delegated++;continue}
   const role=({RP:'MR',IF:'2B',OF:'RF'})[choice]||choice;
   $('role8').value=role;$('level8').value='pick';$('duration8').value='1';
   planSave(byId(id));assert.equal(byId(id).plan.role,role);
   assert(playYear());const h=byId(id).last;
   assert(h.roleGames?.[role]>0,id+' '+role+' '+JSON.stringify(h.roleGames));
   assert(choice===arm?h.outs>0&&h.pa==null:h.pa>0&&h.outs==null,id);
   restore();assert.deepEqual(byId(id).last,h);played++
  }
 }
 // Pre-existing alternatives must retain their original paths.
 start(2001,'SK',0);
 for(const [id,bat] of [['d2001_3','OF'],['d2001_9','1B'],['d2001_87','1B']]){
  const p=candidates().find(q=>q.id===id);
  assert.deepEqual(p.paths83,['SP',bat]);assert(!p.openingChoice87)
 }
 console.log('choices',JSON.stringify({played,delegated}))
}
new Function('document','assert',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+run.toString()+')()')(document,assert);
