'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.resolve(__dirname,'../../public/dynasty8',name),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
const moduleName='recentAges87.js',patch=read(moduleName);
assert.deepEqual(scripts.filter(n=>['ages87.js',moduleName,'engine.js'].includes(n)),['ages87.js',moduleName,'engine.js']);
const expected={"52125":1993,"52257":1994,"52707":1993,"52710":1998,"53040":1994,"53211":1993,"53233":1996,"53322":1994,"53505":2000,"53506":1992,"53587":2000,"53645":1996,"53664":1994,"53712":1992,"53716":1993,"53734":1990,"53833":1995,"53927":1994,"53955":1995,"54134":1991,"54243":1998,"54295":1995,"54452":1996,"54507":2001,"54612":1994,"54615":1993,"54664":1996,"54666":1995,"54920":1994,"54930":1992};
const ctx=vm.createContext({document:{getElementById:()=>({value:''}),addEventListener(){}},console,assert,expected});
for(const file of scripts){
 if(file===moduleName){
  const get=()=>JSON.parse(vm.runInContext('JSON.stringify({people,birth83,classes})',ctx));
  const before=get(),desired=get();
  for(const [id,birth] of Object.entries(expected)){
   const rows=desired.people.filter(p=>p[0]===id);assert.equal(rows.length,1);
   assert(!rows[0][2]&&!desired.birth83[id],id+' already set');
   rows[0][2]=desired.birth83[id]=birth
  }
  vm.runInContext(patch,ctx,{filename:file});
  assert.deepEqual(get(),desired);
  vm.runInContext(patch,ctx,{filename:file});
  assert.deepEqual(get(),desired);
  // Test all six guard conditions with one isolated original row at a time.
  for(const id of Object.keys(expected)){
   const src=before.people.find(p=>p[0]===id);
   for(const mutate of [
    (p,b)=>{b[id]=1999},p=>p[2]=1988,p=>p[1]+='x',p=>p[4][0][0]++,p=>p[4][0][1]='XX',p=>p[0]='other'
   ]){
    const input={people:[structuredClone(src)],birth83:{}};
    mutate(input.people[0],input.birth83);
    const copy=structuredClone(input);
    vm.runInNewContext(patch,input);
    assert.deepEqual(input,copy)
   }
  }
 }else vm.runInContext(read(file),ctx,{filename:file})
}
vm.runInContext('('+test.toString()+')()',ctx);
function test(){
 save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
 let seed=202487;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const seen=new Set(),byYear={};
 for(yr=2022;yr<=2025;yr++){
  eraChoice=2;sel='SS';initial(true);
  const pool=all().concat(draft().players,foreigners().filter(p=>!S.foreignFree.includes(p)));
  for(const [id,b] of Object.entries(expected)){
   const z=master.get(id),[y]=z[4][0];
   if(y!==yr)continue;
   assert.equal(z[2],b);assert.equal(birth83[id],b);
   assert(baseline[y]['b'+id]||baseline[y]['p'+id]);
   const linked=pool.filter(p=>identityKey84(p)===id);
   assert.equal(linked.length,1,id);
   const p=linked[0];assert.equal(p.name,z[1]);assert.equal(p.age,y-b);assert.equal(p.ageEstimated,false);
   const old=JSON.parse(JSON.stringify(p));
   old.age=40;old.ageEstimated=true;identify83(old);assert.equal(old.age,y-b);
   assert.equal(old.id,p.id);assert.equal(old.ageEstimated,false);
   old.status='retired';old.age=40;identify83(old);assert.equal(old.age,40);
   seen.add(id);byYear[y]=(byYear[y]||0)+1
  }
 }
 assert.equal(seen.size,30);
 console.log('Recent ages checked',seen.size,byYear)
}
