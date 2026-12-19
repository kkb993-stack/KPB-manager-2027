'use strict';
// Independent in-memory openings. No browser, save files or network.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const scripts=Array.from(read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g),m=>m[1]);
assert.equal(scripts.pop(),'app.js');
assert.deepEqual(scripts.filter(f=>/^(class85|identity87|engine|entry87)\.js$/.test(f)),
 ['class85.js','identity87.js','engine.js','entry87.js']);
const restore=read('app.js').match(/^function restore\(s\)\{[\s\S]*?^\}/m)?.[0];
assert(restore,'app restore not found');

// Compare identical game code with and without this patch. Before means the
// 8.7 opening pool with no new links or exception, not a released version.
function boot(enabled){
 const doc={getElementById:()=>({value:'검증',checked:false}),addEventListener(){}};
 const ctx=vm.createContext({document:doc,assert,console});
 for(const f of scripts){
  if(!enabled&&f==='identity87.js'){ctx.distinctOpening87=()=>false;continue}
  vm.runInContext(read(f),ctx,{filename:f});
 }
 return vm.runInContext(restore+'\n('+game.toString()+')()',ctx);
}
function game(){
 save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const players=()=>all().concat(draft().players,draft().founders87||[]);
 const candidate=id=>draft().players.find(p=>p.id===id);
 const bySource=id=>players().filter(p=>identityKey84(p)===id);
 const one=id=>{const p=bySource(id);assert.equal(p.length,1,S.y+' source '+id);return p[0]};
 return {
  start(y){
   seed=8700+y;yr=y;sel='SS';eraChoice=2;initial(true);
   assert(S.historyFirst86);assert.equal(draft().pick,0);
   assert.equal(draft().players.length,classes[y].length);
   return Object.fromEntries(draft().players.map(p=>[p.id,identityKey84(p)]))
  },
  inspect(){
   const local=new Set(),keys=new Set();
   // Renewals can also be returned by foreigners() as the very same object.
   const pool=players().concat(foreigners().filter(p=>!S.foreignFree.includes(p)));
   for(const p of pool){
    const id=identityKey84(p);
    assert(!local.has(p.id),S.y+' duplicate local '+p.id);local.add(p.id);
    assert(!keys.has(id),S.y+' duplicate source '+id);keys.add(id)
   }
   const rows=Object.keys(baseline[S.y]);
   return {rows:rows.length,seasons:new Set(rows.map(r=>r.slice(1))).size,
    missing:rows.filter(r=>!keys.has(r.slice(1))).join(',')}
  },
  check(id,name,team,pos,age,local,school,source,draftTeam,draftAge,signed=false){
   const p=one(id),d=one(source);
   assert.equal(p.name,name);assert.equal(p.age,age);assert.equal(p.ageEstimated,false);
   if(id!==source){
    assert(S.teams[team].includes(p));assert.equal(p.pos,pos);assert.notEqual(d,p)
   }
   assert.equal(d.name,name);assert.equal(d.id,local);assert.equal(d.school,school);
   assert.equal(d.age,draftAge);
   if(signed){
    assert(S.teams[draftTeam].includes(d),S.y+' signed '+local);
    assert(draft().history.some(h=>h.id===local&&h.team===draftTeam))
   }else{
    assert.equal(candidate(local),d);
    if(id===source)assert.equal(p.pos,pos);
    if(id==='72448')assert.equal(d.paths83.join('/'),'SP/RF')
   }
  },
  sign(){
   delegateDraft();assert(draft().done);
   // Pre-expansion NC and KT have no first-team slots in these two winters.
   const outside=classes[S.y].filter(r=>!S.teams[r[4]]&&!(r[4]==='HD'&&S.y===2008));
   const reserved=S.data87?draft().founders87||[]:draft().players;
   assert.equal(reserved.length,outside.length);
   if(S.data87)assert.equal(draft().players.length,0);
   for(const p of reserved)assert(outside.some(r=>r[0]===p.name&&r[2]===p.school&&(!S.data87||p.oldTeam===r[4])))
  },
  saveFixture(keys,signed){
   S.watch=keys;
   if(signed)for(const key of keys){
    const p=all().concat(draft().founders87||[]).find(q=>q.id===key);
    p.history.push({y:S.y,war:1.23});p.awards.push({y:S.y,code:'test'});
    p.years=3;p.salary=1.5
   }
   return JSON.stringify(S)
  },
  loadFixture(data,targets,signed){
   const snapshot=JSON.parse(data);
   const original=JSON.stringify(snapshot.draft.history);
   const prior=Object.values(snapshot.teams).flat().concat(snapshot.draft.players,snapshot.draft.founders87||[]);
   const fields=p=>JSON.stringify([p.id,p.pos,p.history,p.awards,p.years,p.salary]);
   const old=targets.map(([key])=>fields(prior.find(p=>p.id===key)));
   restore(snapshot);restore(JSON.parse(JSON.stringify(S)));
   assert.equal(JSON.stringify(draft().history),original);
   targets.forEach(([key,id],i)=>{
    const p=one(id);
    assert.equal(p.id,key);assert(S.watch.includes(key));
    if(signed){
     assert.equal(fields(p),old[i]);assert(draft().history.some(e=>e.id===key))
    }else{
     assert.equal(candidate(key),p);
     assert.equal(p.pos,prior.find(q=>q.id===key).pos);
     if(id==='72448')assert.equal(p.paths83.join('/'),'SP/RF')
    }
   });
   if(S.y===2011&&targets[0][0]==='77759'){
    assert.equal(one('61896').age,19);
    assert.equal(bySource('77759').length,0);
    assert.equal(statsHistory86(one('61896'),true).length,0)
   }
  },
  choose(role){
   const p=candidate('d2002_71');
   while(turn()&&recordedPick86(candidates())!==p)selectPlayer(recordedPick86(candidates()));
   assert.equal(take(p.id,role),p);assert.equal(p.pos,role);assert.equal(p.entryRole83,role);
   assert.equal(one('72448'),p)
  },
  follow(first,later,year,school,otherSchool){
   delegateDraft();
   const original=one(first);
   S.watch=[original.id];
   assert.equal(original.school,school);
   while(S.y<year){
    delegateDraft();assert(draft().done);assert(playYear());rollover()
   }
   const prior=one(first),rookie=one(later);
   assert.equal(prior,original);assert.equal(prior.name,rookie.name);
   assert(prior.history.length>0);assert.equal(rookie.history.length,0);
   assert.equal(rookie.school,otherSchool);assert.equal(candidate(rookie.id),rookie);
   const originalHistory=JSON.stringify(prior.history);
   delegateDraft();restore(JSON.parse(JSON.stringify(S)));
   assert.equal(JSON.stringify(one(first).history),originalHistory);
   assert(S.watch.includes(one(first).id));assert(!S.watch.includes(one(later).id));
   assert.equal(one(later).draftYear,year)
  },
  extra(){
   if([2017,2018,2025].includes(S.y))assert.equal(one('67504').pos,'IF');
   if(S.y===2019){
    const a=one('69627'),b=one('69500');
    assert.equal(a.school,'경남고');assert.equal(a.age,19);assert.equal(a.pos,'OF');
    assert.equal(b.school,'경성대');assert.equal(b.age,23);assert.equal(b.pos,'OF')
   }
   if(S.y===2022)assert.equal(one('67504').pos,'3B');
   if(S.y===2011)assert.equal(one('77759').school,'인하대');
   if(S.y===2019)assert.equal(one('67644').school,'경희대');
   if(S.y===2001){
    assert(!distinctOpening87(2001,'60757','김경태'));
    assert(!distinctOpening87(2001,'98128','동명이인'));
    assert(!distinctOpening87(2002,'98128','김경태'))
   }
  }
 }
}

const cases={
 2001:[['98128','김경태','LG','RP',26,'d2001_77','신일고','d2001_77','HT',19],
       ['71202','이대현','BE','C',19,'d2001_39','청원정보','71202','BE',19]],
 2002:[['72448','이태호','SS','SP',19,'d2002_71','경동고','72448','SS',19]],
 2011:[['77759','최진호','HH','RP',27,'d2011_70','중앙고','61896','SK',19]],
 2019:[['67644','이정훈','HT','C',25,'d2019_20','경남고','69035','KT',19]],
 2022:[['50641','장재혁','HT','RP',21,'d2022_92','경북고','52417','SS',20],
       ['69500','김민수','LT','OF',26,'d2022_105','연세대','52303','WO',24]],
 2023:[['53569','서동욱','LT','C',23,'d2023_83','신일고','53999','NC',19]]
};
const before=boot(false),after=boot(true);
const extraTargets={2017:[['67504','67504']],2019:[['d2019_79','69627'],['69500','69500']]};
let rows=0,seasons=0,prospects=0,oldLinks=0,newLinks=0,fixtures=0;
const numeric=map=>Object.values(map).filter(k=>/^\d+$/.test(k)).length;
for(let y=2001;y<=2025;y++){
 const group=cases[y]||[],old=before.start(y),now=after.start(y);
 const base=before.inspect(),patched=after.inspect();
 const missing=group.map(([id,,,pos])=>(pos==='RP'?'p':'b')+id);
 if(y===2011)missing.push('b77759');
 assert.deepEqual(base.missing.split(',').filter(Boolean).sort(),missing.sort());
 assert.equal(patched.missing,'');assert.equal(base.rows,patched.rows);
 const targets=group.map(q=>[q[5],q[7]]).concat(extraTargets[y]||[]);
 assert.deepEqual({...old,...Object.fromEntries(targets)},{...now},y+' changed unrelated links');
 for(const row of group)after.check(...row);
 after.extra();
 const keys=targets.map(q=>q[0]);
 const pending=keys.length&&before.saveFixture(keys,false);
 before.sign();after.sign();
 assert.equal(after.inspect().missing,'');
 for(const row of group)after.check(...row,true);
 if(keys.length){
  const signed=before.saveFixture(keys,true);
  for(const [data,done] of [[pending,false],[signed,true]]){
   after.loadFixture(data,targets,done);fixtures++;
   if(y===2011){
    // Pre-8.3 central high-school draftee incorrectly used the Hanwha ID.
    after.loadFixture(data.replaceAll('"d2011_70"','"77759"'),[['77759','61896']],done);
    fixtures++
   }
  }
 }
 rows+=patched.rows;seasons+=patched.seasons;prospects+=Object.keys(now).length;
 oldLinks+=numeric(old);newLinks+=numeric(now);
 console.log(y,patched.rows,Object.keys(now).length,numeric(old),numeric(now),base.missing||'-')
}
for(const choice of ['SP','RF']){after.start(2002);after.choose(choice)}
after.start(2007);after.follow('77759','61896',2011,'인하대','중앙고');
after.start(2017);after.follow('67644','69035',2019,'경희대','경남고');
assert.equal(rows,13526);assert.equal(seasons,11674);assert.equal(newLinks-oldLinks,8);
console.log({rows,seasons,prospects,oldLinks,newLinks,fixtures});

// Optional arguments are original 8.2 and/or 8.6 public/dynasty8 directories.
for(const source of process.argv.slice(2)){
 const get=file=>fs.readFileSync(path.join(source,file),'utf8');
 const src=get('index.html');
 const old82=src.includes('history.js?v=8.2');
 assert(old82||src.includes('history.js?v=8.6'));
 const doc={getElementById:()=>({value:'검증',checked:false}),addEventListener(){}};
 const legacy=vm.createContext({document:doc});
 for(const [,f] of src.matchAll(/<script src="\.\/([^"?]+\.js)/g)){
  if(f!=='app.js')vm.runInContext(get(f),legacy,{filename:f})
 }
 function generate(year,key){
  save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
  let seed=year;
  Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  yr=year;sel=orders[yr][0];eraChoice=false;initial();
  S.watch=[key];
  const pending=JSON.stringify(S);
  if(!take(key))throw Error('Unavailable legacy choice '+key);
  return [pending,JSON.stringify(S)]
 }
 const run=vm.runInContext('('+generate.toString()+')',legacy);
 let count=0;
 for(const [year,group] of Object.entries(cases))for(const row of group){
  const key=old82&&year==='2011'?'77759':row[5];
  const pair=run(+year,key);
  for(const [i,raw] of pair.entries()){
   after.loadFixture(raw,[[key,row[7]]],!!i);count++
  }
 }
 for(const [year,group] of Object.entries(extraTargets))for(const [key,id] of group){
  const pair=run(+year,key);
  for(const [i,raw] of pair.entries()){
   after.loadFixture(raw,[[key,id]],!!i);count++
  }
 }
 console.log(source,count,'original build save fixtures passed')
}
