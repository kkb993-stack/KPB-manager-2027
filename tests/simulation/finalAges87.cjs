'use strict';
// Run from the repository root. No real saves or browser storage are used.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const order=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(order.pop(),'app.js');
const deps=['farmBio87.js','finalAges87.js','engine.js','league8.js'];
assert.deepEqual(order.filter(f=>deps.includes(f)),deps);
const expected=[
 // KBO ID, name, previous estimate, confirmed year, draft year, draft index.
 ["53844","김건웅",2000,2000,2023,44],
 ["53460","강준서",2000,2000,2023,47],
 ["52402","김상민",2003,2003,2022,82],
 ["67768","김태욱",1998,1998,2017,5],
 ["53469","박권후",2004,2004,2023,17],
 ["54460","김호진",2005,2005,2024,53],
 ["53204","박민준",2000,2002,2023,78],
 ["54614","김두현",2001,2003,2024,105],
 ["54595","이선우",2005,2005,2024,62],
 ["54304","박범준",2005,2004,2024,88],
 ["54306","심휘윤",2005,2005,2024,108],
 ["54608","김민재",2001,2003,2024,75],
 ["54213","박지호",2001,2003,2024,41],
 ["55712","이승현",2005,2002,0,-1],
 ["55710","이민재",2002,2004,2025,101],
 ["53411","박진우",2004,2003,2023,107],
 ["55506","한승현",2006,2006,2025,83],
 ["55224","이선우",2006,2006,2025,45],
 ["55216","김성재",2006,2006,2025,75],
 ["53309","서유신",2000,2000,2023,105],
 ["54467","정민성",2005,2005,2024,33],
 ["55566","김태현",2006,2005,2025,3],
 ["55568","박세현",2006,2006,2025,13]
];
assert.equal(new Set(expected.map(z=>z[0])).size,23);
assert.equal(expected.filter(z=>z[2]!==z[3]).length,9);

function checkGuards(){
 const script=new vm.Script(read('finalAges87.js'));
 for(const kind of ['id','name','estimate','foreign','year','club','birth','missing','same']){
  const row=['55566','김태현',2006,0,[[2025,'LT','RP',64]]];
  const ctx={people:[row],birth83:{}};
  if(kind==='id')row[0]='55568';
  if(kind==='name')row[1]='동명이인';
  if(kind==='estimate')row[2]=1997;
  if(kind==='foreign')row[3]=1;
  if(kind==='year')row[4][0][0]=2024;
  if(kind==='club')row[4][0][1]='HH';
  if(kind==='birth')ctx.birth83['55566']=1997;
  if(kind==='missing')row[4]=[];
  const before=JSON.stringify(ctx);
  // A later script owns bio82. A premature read must fail in this test.
  const scope=vm.createContext(ctx);
  vm.runInContext("Object.defineProperty(globalThis,'bio82',{get(){throw Error('early bio82')}})",scope);
  script.runInContext(scope);
  if(kind==='same'){
   assert.equal(row[2],2005);assert.equal(ctx.birth83['55566'],2005);
   const after=JSON.stringify(ctx);script.runInContext(scope);
   assert.equal(JSON.stringify(ctx),after);
  }else assert.equal(JSON.stringify(ctx),before,kind);
 }
}
checkGuards();

function boot(before,legacyRoot){
 const ctx=vm.createContext({assert,expected,console,document:{
  addEventListener(){},getElementById(){return {value:'검증',checked:false}}
 }});
 const source=legacyRoot?file=>fs.readFileSync(path.join(legacyRoot,file),'utf8'):read;
 const files=legacyRoot?[...source('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]):order;
 for(const file of files){
  if(file==='app.js'||(before&&file==='finalAges87.js'))continue;
  vm.runInContext(source(file),ctx,{filename:file});
 }
 const restore=source('app.js').match(/^function restore\(s\)\{[\s\S]*?^\}/m)?.[0];
 assert(restore);
 return vm.runInContext(restore+'\n('+runtime.toString()+')()',ctx);
}
function runtime(){
 save=()=>{};globalThis.dlg=()=>{};globalThis.render=()=>{};
 let seed;
 Math.random=()=>(seed=seed*16807%2147483647)/2147483647;
 const roster=()=>all().concat(draft().players);
 const lookup=id=>roster().filter(p=>identityKey84(p)===id);
 const births=new Map(expected.map(([id,,,year])=>[id,year]));
 const keep=p=>[p.id,p.name,p.pos,p.salary,p.years,p.history,p.awards];
 return {
  ledger(before){
   const untouched=people.filter(row=>!births.has(row[0]));
   const previous=Object.entries(birth83).filter(([id])=>!births.has(id));
   for(const [id,name,old,birth,y,i] of expected){
    const row=people.filter(p=>p[0]===id);
    assert.equal(row.length,1,id);
    assert.equal(row[0][1],name,id);
    assert.equal(row[0][2],before?old:birth,id);
    assert.equal(birth83[id],before?undefined:birth,id);
    assert(!bio82[id]?.[0],id+' conflicts with later bio82');
    if(y)assert.equal(classes[y][i][5],id,id+' draft key');
   }
   const missing=people.filter(p=>!birth83[p[0]]&&!bio82[p[0]]?.[0]);
   assert.equal(missing.length,before?expected.length:0);
   return JSON.stringify([untouched,previous,classes,events83]);
  },
  start(y){
   seed=87000+y;yr=y;sel='SS';eraChoice=2;initial(true);
   return draft().players.map(p=>p.id).sort().join('|');
  },
  check(y){
   for(const [id,name,,birth,year] of expected){
    const owners=lookup(id);
    assert(owners.length<2,id+' duplicated');
    if(year===y)assert.equal(owners.length,1,id+' missing from draft');
    if(!owners.length)continue;
    const [p]=owners;
    assert.equal(p.name,name,id);assert.equal(p.age,y-birth,id);
    assert.equal(p.ageEstimated,false,id+' estimated');
   }
   if(y===2024){
    const [p]=lookup('54706');assert(p);
    assert.equal(p.school,'경북고');assert.equal(p.age,19);
    assert.equal(p.pos,'C');assert.equal(lookup('55712').length,0);
   }
   if(y===2025||y===2026){
    const p=lookup('55712');assert.equal(p.length,1);
    assert.equal(p[0].pos,'IF');assert.equal(p[0].age,y-2002);
    assert.equal(p[0].ageEstimated,false);
   }
  },
  oldCatcher(signed){
   const p=lookup('55712')[0];
   assert.equal(p.name,'이승현');assert.equal(p.school,'경북고');assert.equal(p.pos,'C');
   S.watch=[p.id];
   if(signed){
    delegateDraft();assert(draft().done);
    p.salary=1.3;p.years=3;p.history.push({y:2024,war:.4});
    p.awards.push({y:2024,code:'legacy'});
   }
   return [JSON.stringify(S),JSON.stringify(keep(p)),JSON.stringify(draft().history)];
  },
  checkCatcher([raw,record,history]){
   restore(JSON.parse(raw));restore(JSON.parse(JSON.stringify(S)));
   const players=lookup('54706');
   assert.equal(players.length,1);
   const p=players[0];
   assert.equal(JSON.stringify(keep(p)),record);
   assert.equal(JSON.stringify(draft().history),history);
   assert.equal(S.watch[0],p.id);assert.equal(p.id,'55712');
   assert.equal(p.age,19);assert.equal(p.ageEstimated,false);
   assert.equal(lookup('55712').length,0);
  },
  snapshot(){
   const relevant=roster().filter(p=>births.has(identityKey84(p)));
   const keys=relevant.map(p=>p.id);
   S.watch=keys.slice();delete S.data87;
   for(const p of relevant.filter(p=>!draft().players.includes(p))){
    p.history.push({y:S.y-1,war:.3});p.awards.push({y:S.y-1,code:'fixture'});
    p.salary=2.3;p.years=2;
   }
   return [JSON.stringify(S),JSON.stringify(relevant.map(keep))];
  },
  reload([raw,records]){
   const state=JSON.parse(raw),watch=JSON.stringify(state.watch);
   restore(state);restore(JSON.parse(JSON.stringify(S)));
   const relevant=roster().filter(p=>births.has(identityKey84(p)));
   assert.equal(JSON.stringify(relevant.map(keep)),records);
   assert.equal(JSON.stringify(S.watch),watch);
  }
 };
}
const live=boot(false),old=boot(true);
assert.equal(live.ledger(false),old.ledger(true),'unrelated data changed');
let saves=0;
for(const year of [2017,2022,2023,2024,2025,2026]){
 assert.equal(live.start(year),old.start(year),year+' changed class keys');
 live.check(year);
 live.reload(old.snapshot());live.check(year);saves++;
}
let legacySaves=0;
// Optional argument is a standalone, unmodified public/dynasty8 directory
// from 8.6. Generate fixtures in memory with that release's own engine.
if(process.argv[2]){
 const legacy=boot(false,path.resolve(process.argv[2]));
 for(const signed of [false,true]){
  legacy.start(2024);
  live.checkCatcher(legacy.oldCatcher(signed));legacySaves++;
 }
}
console.log('finalAges87 OK',{confirmed:expected.length,changed:9,guards:8,saves,legacySaves});
