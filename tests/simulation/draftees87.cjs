'use strict';
// In-memory draft, signing and restore tests. The optional argument is an
// original 8.6 public/dynasty8 directory for legacy saves. No IndexedDB.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=(dir,file)=>fs.readFileSync(path.join(dir,file),'utf8');
const scripts=dir=>Array.from(read(dir,'index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g),m=>m[1]);
const expected={
 d2002_58:['72853',1982,'OF'],
 d2003_34:['73650',1984,'SP'],
 d2003_45:['76460',1983,'SP'],
 d2004_42:['74368',1984,'SP'],
 d2005_57:['75853',1986,'SP'],
 d2006_43:['76667',1987,'IF'],
 d2007_22:['77559',1988,'SP'],
 d2007_25:['77264',1988,'IF'],
 d2007_41:['77268',1988,'IF'],
 d2007_53:['77256',1985,'SP'],
 d2008_29:['78767',1989,'SP'],
 d2008_30:['78440',1988,'SP'],
 d2008_55:['62569',1989,'SS'],
 d2009_28:['79557',1986,'SP'],
 d2010_30:['60265',1990,'SP'],
 d2010_36:['60466',1987,'SP'],
 d2010_44:['60412',1987,'OF'],
 d2011_43:['61402',1988,'SS'],
 d2011_72:['61763',1992,'SP'],
 d2012_40:['62432',1992,'LF'],
 d2013_12:['63797',1994,'SP'],
 d2013_50:['63334',1994,'OF'],
 d2013_87:['63794',1994,'IF'],
 d2014_46:['64023',1991,'OF'],
 d2014_91:['64697',1996,'IF'],
 d2014_101:['64669',1990,'IF'],
 d2015_28:['65896',1996,'SP'],
 d2015_96:['65622',1992,'OF'],
 d2015_107:['65902',1992,'OF'],
 d2016_28:['66367',1997,'SP'],
 d2016_77:['66943',1997,'SP'],
 d2016_92:['66631',1997,'OF'],
 d2016_96:['66114',1997,'IF'],
 d2016_109:['66403',1991,'SS'],
 d2017_42:['67554',1998,'OF'],
 d2017_74:['67716',1998,'OF'],
 d2017_80:['67094',1994,'OF'],
 d2017_81:['67118',1998,'SP'],
 d2017_102:['67564',1997,'SP'],
 d2017_108:['67422',1998,'IF'],
 d2018_21:['68454',1999,'SP'],
 d2018_73:['68707',1999,'IF'],
 d2019_51:['69430',2000,'SP'],
 d2019_61:['69404',1999,'SP'],
 d2019_68:['69208',1999,'SP'],
 d2019_77:['69518',2000,'C'],
 d2019_93:['69305',1999,'IF']
};
const exclusions=['d2003_69','d2004_58','d2014_114','d2020_78'];

// One wrong identity field, an occupied reference or conflicting birth year
// must also suppress the role correction. Test with a tiny in-memory book.
function guardChecks(){
 const run=read(root,'draftees87.js'),old=['전준호','IF','진흥고',7,'SK'];
 for(const mutation of ['name','role','school','round','club','key','claimed','event','birth','roster']){
  const row=old.slice(),key='d2005_57',id='75853';
  const ctx={classes:{2005:[]},prospectIds84:{},people:[],birth83:{}};
  ctx.classes[2005][57]=row;
  if(mutation==='name')row[0]='동명이인';
  if(mutation==='role')row[1]='RF';
  if(mutation==='school')row[2]='다른학교';
  if(mutation==='round')row[3]=8;
  if(mutation==='club')row[4]='SS';
  if(mutation==='key')row[5]='other';
  if(mutation==='claimed')ctx.classes[2005][4]=[...old,id];
  if(mutation==='event')ctx.prospectIds84[key]=[old[0],old[2],'other'];
  if(mutation==='birth')ctx.birth83[id]=1980;
  if(mutation==='roster')ctx.people.push([id,'다른선수',1986]);
  const before=JSON.stringify(ctx);
  vm.runInNewContext(run,ctx);
  assert.equal(JSON.stringify(ctx),before,mutation+' must block a stale association');
 }
}
guardChecks();
function boot(dir,old=false){
 const files=scripts(dir);
 assert.equal(files.pop(),'app.js');
 if(!old){
  const dependencies=['class85.js','identity87.js','draftees87.js','form26Data87.js','arrival26_87.js','engine.js'];
  assert.deepEqual(files.filter(f=>dependencies.includes(f)),dependencies);
 }
 const document={getElementById(){return {value:'회귀',checked:false}},addEventListener(){}};
 const ctx=vm.createContext({assert,document,console});
 for(const file of files){
  if(old&&file==='draftees87.js')continue;
  vm.runInContext(read(dir,file),ctx,{filename:file});
 }
 const restore=read(dir,'app.js').match(/^function restore\(s\)\{[\s\S]*?^\}/m)?.[0];
 assert(restore);
 return vm.runInContext(restore+'\n('+game.toString()+')()',ctx);
}

function game(){
 save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pool=()=>all().concat(draft().players,draft().founders87||[]);
 const get=key=>pool().find(p=>p.id===key);
 const owners=id=>pool().filter(p=>identityKey84(p)===id);
 const saved=p=>JSON.stringify([p.id,p.pos,p.entryRole83,p.history,p.awards,p.years,p.salary,p.draftYear]);
 return {
  arrivals(){
   assert.equal(draft26Links87.length,25);
   return Object.fromEntries(draft26Links87.map(([y,i,n,s,r,t,id])=>{
    assert.equal(form26Data87.entries[id][0],n);
    const row=classes[y][i];
    assert(row[0]===n&&row[2]===s&&row[3]===r&&row[4]===t&&!row[5]);
    return ['d'+y+'_'+i,[id,form26Data87.entries[id][1],row[1]]]
   }))
  },
  start(y){
   seed=87000+y;yr=y;sel='SS';eraChoice=2;initial(true);
   assert.equal(draft().pick,0);
   return draft().players.map(p=>p.id).sort().join('|')
  },
  check(group,fresh){
   for(const [key,[id,birth,role]] of Object.entries(group)){
    const [y,i]=key.slice(1).split('_'),row=classes[y][i];
    assert(!row[5],key+' must keep a local draft ID');
    const event=events83[key];
    assert(event&&event[0]===row[0]&&event[1]===row[2]&&event[2]===id,key+' source');
    assert.equal(birth83[id],birth,key);
    const p=get(key);
    assert(p&&p.name===row[0]&&p.school===row[2],key+' roster');
    assert.equal(p.sourceId,id,key);
    assert.equal(owners(id).length,1,key+' duplicate');
    assert.equal(p.age,S.y-birth,key+' age');
    assert.equal(p.ageEstimated,false,key+' estimated');
    if(fresh)assert.equal(p.pos,role,key+' opening role');
    assert(!statsHistory86(p,true).length,key+' unexpected real stats');
   }
  },
  excluded(keys){
   for(const key of keys){
    const p=get(key);
    if(key==='d2003_69'){
     assert(p&&p.name==='김형준'&&p.school==='대구상고'&&p.pos==='SP');
     assert.equal(identityKey84(p),'60469');
     assert.notEqual(identityKey84(p),'68912');
    }else if(key==='d2004_58'){
     assert(p&&p.name==='김태우'&&p.school==='중앙고'&&p.pos==='IF');
     assert.equal(identityKey84(p),'74536');
    }else if(key==='d2020_78'){
     assert(p&&p.name==='김성민'&&p.school==='진흥고'&&p.pos==='SP');
     assert.equal(identityKey84(p),'50294');
    }else assert(p&&!events83[key]&&identityKey84(p)===key,key+' unrelated link');
   }
   assert.equal(owners('66627').length,0);
  },
  snapshot(keys,signed){
   S.watch=keys.slice();
   if(signed){
    delegateDraft();assert(draft().done);
    for(const key of keys){
     const p=get(key);
     if(!p.draftYear)continue;
     p.history.push({y:S.y,war:.75});
     p.awards.push({y:S.y,code:'fixture'});p.salary=1.8;p.years=3;
     if(key==='d2005_57'){p.pos='CF';p.entryRole83='CF'}
    }
   }
   return JSON.stringify(S)
  },
  restoreCheck(raw,group){
   const snapshot=JSON.parse(raw);
   const prior=Object.values(snapshot.teams).flat().concat(snapshot.draft.players,snapshot.draft.founders87||[]);
   const before=JSON.stringify(snapshot.draft.history),watch=JSON.stringify(snapshot.watch);
   const frozen=new Map(Object.keys(group).map(key=>[key,saved(prior.find(p=>p.id===key))]));
   restore(snapshot);restore(JSON.parse(JSON.stringify(S)));
   assert.equal(JSON.stringify(draft().history),before);
   assert.equal(JSON.stringify(S.watch),watch);
   for(const [key,a] of frozen)assert.equal(saved(get(key)),a,key+' saved role/contract');
  },
  opening(arrivals){
   for(const [id,birth] of Object.values(arrivals)){
    const p=owners(id);assert.equal(p.length,1,id+' 2026 opening');
    assert.equal(p[0].age,2026-birth,id);
   }
  }
 }
}

const live=boot(root),old=boot(process.argv[2]||root,true);
const arrivals=live.arrivals(),all={...expected,...arrivals};
assert.equal(Object.keys(arrivals).length,25);
assert.equal(Object.keys(expected).length,47);
assert.equal(new Set(Object.values(all).map(r=>r[0])).size,72);
let years=0,saves=0;
for(let y=2002;y<=2025;y++){
 const group=Object.fromEntries(Object.entries(all).filter(([key])=>key.startsWith('d'+y+'_')));
 const keys=Object.keys(group),skipped=exclusions.filter(key=>key.startsWith('d'+y+'_'));
 const before=old.start(y),after=live.start(y);
 if(!process.argv[2])assert.equal(after,before,y+' changed local keys');
 live.excluded(skipped);live.check(group,true);
 if(!keys.length)continue;
 years++;
 live.snapshot(keys,true);live.check(group,false);
 const pending=old.snapshot(keys,false),signed=old.snapshot(keys,true);
 for(const snapshot of [pending,signed]){
  live.restoreCheck(snapshot,group);
  live.check(group,false);
  saves++;
 }
}
live.start(2026);live.opening(arrivals);
console.log('draftees87 OK',{linked:Object.keys(expected).length,arrivals:Object.keys(arrivals).length,years,saves,legacy:!!process.argv[2]});
