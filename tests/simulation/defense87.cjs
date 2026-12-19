// From the repository root: node tests/simulation/defense87.cjs
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.resolve(__dirname,'../../public/dynasty8',file),'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
const order=['roles86.js','defenseData87.js','defense87.js','engine.js'];
assert.deepEqual(files.filter(f=>order.includes(f)),order);
const inputs=new Map();
const document={addEventListener(){},getElementById(id){
 if(!inputs.has(id))inputs.set(id,{value:'',checked:['autoF','autoD'].includes(id)});
 return inputs.get(id)
}};
function run(){
 save=()=>{};notify=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y){yr=y;sel='SS';seed=1;initial()}
 const raw=JSON.stringify(people);
 const index=new Map(),clubs={};
 let changed=0,secondary=0,checked=0;
 for(const [key,roles] of defenseMap87){
  const [id,t,year]=key.split('/'),y=+year;
  assert(y>=2001&&y<=2025);
  const rows=master.get(id)[4],source=rows.filter(x=>x[0]===y);
  assert.equal(source.length,1,key);
  assert.equal(source[0][1],t);
  assert(baseline[y]['b'+id]&&!baseline[y]['p'+id]&&!winterRoles86.has(key));
  assert.equal(roles.length,new Set(roles).size);
  assert(roles.every(r=>field82.includes(r)&&r!=='DH'));
  if(roleLedger86.has(key))assert.equal(roles[0],roleLedger86.get(key));
  const pos=source[0][2],old=roleLedger86.get(key)||pos;
  if(roles[0]!==old){
   changed++;clubs[t]=(clubs[t]||0)+1
  }
  if(roles.length>1)secondary++;
  const p={id,pos,historical86:true};
  assert.equal(rosterRole86(p,y,t,rows),roles[0]);
  assert.equal(rosterRole86(p,y,t,[]),pos);
  assert.equal(rosterRole86(p,y,'XX',rows),pos);
  assert.equal(rosterRole86({...p,pos:'SP'},y,t,rows),'SP');
  for(const patch of [{plan:{role:'SS'}},{editor85:true},{draftYear:y},{replay:true},{history:[{y}]}])
   assert.equal(rosterRole86({...p,...patch},y,t,rows),pos);
  if(!index.has(y))index.set(y,[]);
  index.get(y).push({id,key,roles})
 }
 assert(!defenseMap87.has('50167/WO/2025')&&!defenseMap87.has('51302/WO/2025'));
 assert(!defenseMap87.has('62360/SS/2025')&&!defenseMap87.has('65040/SS/2025'));
 assert.deepEqual(defenseMap87.get('77532/LT/2008'),['LF','RF']);
 assert.deepEqual(defenseMap87.get('54408/SS/2025'),['2B','SS','3B']);
 start(2001);
 assert(!all().some(p=>p.defense87));
 const makeRole=defenseRole87,makeBackup=attachDefense87;
 for(const mode of ['off','main','all']){
  // Baselines use the same script set and random seed, changing only the two
  // creation hooks. These isolated bindings never reach the user's browser.
  defenseRole87=mode==='off'?p=>p.pos:makeRole;
  attachDefense87=mode==='all'?makeBackup:()=>{};
  const slots={teams:0,primary:0,secondary:0,dh:0,generic:0,cover:0};
  const coverage=[],usage={starters:0,bench:0,secondaryGames:0};
  for(let y=2001;y<=2025;y++){
   start(y+1);
   if(mode==='all'){
    const byID=new Map(all().map(p=>[p.id,p]));
    for(const {id,key,roles} of index.get(y)){
     const p=byID.get(id);
     assert.equal(p?.pos,roles[0],key);
     assert.equal(statsHistory86(p).find(x=>x.real&&x.h.y===y)?.h.role,roles[0],key);
     if(roles.length>1)assert.deepEqual(p.defense87,roles);
     for(const role of roles.slice(1)){
      assert(natural82(p,role)&&cost82(p,role)===0);
      assert(!secondary87({...p,pos:'SP'},role));
      assert(!secondary87({...p,editor85:true},role))
     }
     checked++
    }
   }
   doAuto();
   const open=new Map();
   for(const t of ids()){
    const l=lineup82(t);slots.teams++;
    assert.equal(new Set(l.field).size,l.field.length);
    assert.equal(field82.filter(r=>[...l.roles.values()].includes(r)).length,9);
    for(const p of l.field){
     const r=l.roles.get(p);
     open.set(p.id,r?'starters':'bench');
     if(!r)continue;
     if(r===p.pos)slots.primary++;
     else if(r==='DH')slots.dh++;
     else if(secondary87(p,r))slots.secondary++;
     else if(natural82(p,r))slots.generic++;
     else{slots.cover++;coverage.push([S.y,t,p.id,p.name,p.pos,r])}
    }
   }
   if(mode==='all'){
    assert(playYear());
    for(const t of ids())for(const p of yearPlayers86(t)){
     if(!p.defense87||!open.has(p.id))continue;
     const g=sum(Object.entries(p.last.roleGames||{}),([r,n])=>secondary87(p,r)?n:0);
     if(g){usage[open.get(p.id)]++;usage.secondaryGames+=g}
    }
   }
  }
  console.log(mode,JSON.stringify({slots,coverage}));
  if(mode==='all'){
   assert(usage.starters>0&&usage.bench>0);
   console.log('game',JSON.stringify(usage))
  }
 }
 assert.equal(checked,defenseMap87.size);
 assert.equal(JSON.stringify(people),raw);
 console.log('seasons',JSON.stringify({checked,changed,secondary,clubs}));
 // A user can pick a proven secondary or a new position. A demoted teammate
 // keeps their assignment even if their defensive history qualifies them.
 for(const role of ['SS','LF']){
  start(2026);doAuto();
  const find=id=>own().find(p=>p.id===id);
  const p=find('54408'),q=find('62234');
  assert(registration86(q,'farm'));
  $('level8').value='pick';$('role8').value=role;$('duration8').value='1';planSave(p);
  assert.equal(p.plan.role,role);assert.equal(cost82(p,role)===0,role==='SS');
  S=JSON.parse(JSON.stringify(S));before8();restoreIdentity83();restoreScouts85();
  const l=lineup82('SS');
  assert.equal(l.roles.get(find('54408')),role);assert(l.farm.includes(find('62234')));
  assert(playYear());assert(find('54408').last.roleGames[role]>0);
  assert.equal(find('62234').last.squad86,2);assert.equal(find('62234').last.g,0)
 }
}
new Function('assert','document',files.map(read).join('\n')+'\nvar close=()=>{},render=()=>{},dlg=()=>{};('+run.toString()+')()')(assert,document);
