'use strict';
// Exercise real script order without app startup, network or durable storage.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=(dir,f)=>fs.readFileSync(path.join(dir,f),'utf8');
const links=[
 ["d2001_38","75164",1982,"LG","IF","속초상고","이윤호"],
 ["d2001_73","75414",1982,"SS","IF","청주기계공고","박재민"],
 ["d2002_2","72840",1979,"SK","SP","인천고-건국대","김지완"],
 ["d2002_18","72846",1979,"SK","SP","경주고-경남대","곽철병"],
 ["d2002_30",null,1983,"LG","SP","인천고","이시몬"],
 ["d2002_52","72642",1982,"HT","SP","제주관광대","박상중"],
 ["d2002_74",null,1983,"SK","IF","경남고","유희상"],
 ["d2002_98","76955",1984,"HT","SP","덕수정보고","남궁훈"],
 ["d2002_103","72353",1983,"HD","SP","부천고","송선목"],
 ["d2003_36","78019",1984,"HD","OF","덕수정보고","김한상"],
 ["d2003_47",null,1984,"LT","C","인창고","박민철"],
 ["d2003_51","77704",1984,"HH","IF","덕수정보고","김동훈"],
 ["d2003_52",null,1984,"HD","IF","경남상고","최창우"],
 ["d2003_61","77412",1984,"SS","C","대구상고","곽동현"],
 ["d2003_69","60469",1984,"SS","SP","대구상고","김형준"]
];
const held=[
 'd2001_27','d2001_31','d2001_40','d2001_46','d2001_47','d2001_49','d2001_52','d2001_54','d2001_55','d2001_59','d2001_60','d2001_62','d2001_63','d2001_64','d2001_65','d2001_68','d2001_70','d2001_71','d2001_72','d2001_75','d2001_76','d2001_77','d2001_79','d2001_80','d2001_81','d2001_84','d2001_86','d2001_88','d2001_89','d2001_90','d2001_92','d2001_93','d2001_94','d2001_97','d2001_98','d2001_100',
 'd2002_27','d2002_38','d2002_46','d2002_54','d2002_61','d2002_62','d2002_64','d2002_65','d2002_66','d2002_68','d2002_69','d2002_70','d2002_72','d2002_73','d2002_75','d2002_80','d2002_81','d2002_86','d2002_88','d2002_89','d2002_91','d2002_92','d2002_93','d2002_95','d2002_100','d2002_101',
 'd2003_38','d2003_39','d2003_40','d2003_41','d2003_43','d2003_48','d2003_49','d2003_53','d2003_54','d2003_59','d2003_60','d2003_65','d2003_67','d2003_68','d2003_70','d2003_72','d2003_74'
];
assert.equal(links.length+held.length,94);
assert.equal(new Set(links.map(r=>r[1]).filter(Boolean)).size,11);
function guards(){
 const apply=new vm.Script(read(root,'picksEarly87.js'));
 for(const change of ['name','school','club','round','role','local','class','event','owner','roster','team','entry','pitchers','hitters','birth','key','reserved']){
  const id='72840',key='d2002_2',row=['김지완','1B','인천고-건국대',0,'SK'];
  const data={team:{},entries:{},pitchers:{},hitters:{}};
  const ctx={people:[],classes:{2002:[]},prospectIds84:{},birth83:{},farmKeys87:new Set(),form26Data87:data};
  ctx.classes[2002][2]=row;
  const i=['name','role','school','round','club','local'].indexOf(change);
  if(i>=0)row[i]='different';
  else if(change==='class')ctx.classes[2002][0]=[...row,id];
  else if(change==='event')ctx.prospectIds84[key]=['김지완','인천고-건국대','99999'];
  else if(change==='owner')ctx.prospectIds84.d2013_1=['다른선수','다른학교',id];
  else if(change==='roster')ctx.people.push([id,'다른선수',2000]);
  else if(change==='birth')ctx.birth83[id]=2001;
  else if(change==='key')ctx.birth83[key]=1998;
  else if(change==='reserved')ctx.farmKeys87.add(key);
  else data[change==='entry'?'entries':change][id]=true;
  const before=JSON.stringify(ctx),count=ctx.farmKeys87.size;
  apply.runInNewContext(ctx);
  assert.equal(JSON.stringify(ctx),before,change);
  assert.equal(ctx.farmKeys87.size,count,change);
 }
}
guards();
function boot(dir,legacy){
 const ctx=vm.createContext({console,assert,document:{getElementById(){return {value:'검증',checked:false}},addEventListener(){}}});
 const files=[...read(dir,'index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 if(!legacy){
  const deps=['farmBio87.js','picksEarly87.js','engine.js'];
  assert.deepEqual(files.filter(f=>deps.includes(f)),deps);
 }
 for(const f of files){
  if(legacy&&f==='picksEarly87.js')continue;
  vm.runInContext(read(dir,f),ctx,{filename:f});
 }
 const restore=read(dir,'app.js').match(/^function restore\(s\)\{[\s\S]*?^\}/m)?.[0];
 assert(restore);
 return vm.runInContext(restore+'\n('+game.toString()+')()',ctx);
}
function game(){
 save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
 let seed;
 Math.random=()=>(seed=seed*16807%2147483647)/2147483647;
 const pool=()=>all().concat(draft().players,draft().founders87||[]);
 const find=k=>pool().find(p=>p.id===k);
 const owners=id=>pool().filter(p=>identityKey84(p)===id);
 const stamp=p=>[p.id,p.name,p.pos,p.school,p.entryRole83,p.draftYear,p.years,p.salary,p.history,p.awards];
 return {
  start(y){
   seed=87100+y;yr=y;sel='SS';eraChoice=2;initial(true);
   return draft().players.map(p=>p.id).sort().join('|');
  },
  verify(group,untouched,signed){
   for(const [k,id,birth,team,role,school,name] of group){
    const p=find(k),[y,i]=k.slice(1).split('_'),row=classes[y][i];
    assert(p&&!row[5]&&farmKeys87.has(k),k+' local key');
    assert.equal(p.name,name,k+' name');assert.equal(p.school,school,k+' school');
    assert.equal(birth83[id||k],birth,k+' birth');
    assert.equal(p.age,S.y-birth,k+' age');assert.equal(p.ageEstimated,false,k);
    assert.equal(identityKey84(p),id||k,k+' source');
    assert.equal(owners(id||k).length,1,k+' duplicate');
    if(id){
     assert.equal(events83[k][2],id,k);
     assert.equal(Object.values(events83).filter(v=>v[2]===id).length,1);
     assert(!Object.values(classes).flat().some(r=>r[5]===id));
    }else assert(!events83[k]&&!p.sourceId);
    if(!signed)assert.equal(p.pos,role,k+' role');
    else{
     assert(S.teams[team].includes(p),k+' recipient');
     assert(draft().history.some(e=>e.id===k&&e.team===team),k+' history');
    }
    assert.equal(statsHistory86(p,true).length,0,k+' future stats');
   }
   for(const k of untouched){
    const p=find(k);
    assert(p&&!events83[k]&&identityKey84(p)===k,k+' unverified identity');
   }
   if(S.y===2001)assert.equal(owners('75819').length,0);
  },
  sign(){delegateDraft();assert(draft().done)},
  fixture(group,signed,data87=false){
   const keys=group.map(r=>r[0]);S.watch=keys.slice();
   if(signed){
    this.sign();
    for(const k of keys){
     const p=find(k);assert(p,k+' old pick');
     p.years=3;p.salary=2.5;p.history.push({y:S.y,war:.75});
     p.awards.push({y:S.y,code:'fixture'});
    }
   }
   if(!data87)delete S.data87;
   return JSON.stringify(S);
  },
  reload(raw,signed,data87=false){
   const snap=JSON.parse(raw);
   const prior=Object.values(snap.teams).flat().concat(snap.draft.players,snap.draft.founders87||[]);
   const keys=snap.watch.slice(),history=JSON.stringify(snap.draft.history);
   const records=new Map(keys.map(k=>[k,JSON.stringify(stamp(prior.find(p=>p.id===k)))]));
   restore(snap);restore(JSON.parse(JSON.stringify(S)));
   assert.equal(JSON.stringify(draft().history),history);
   for(const [k,expected] of records){
    const p=find(k);assert(p,k+' restored');
    assert.equal(JSON.stringify(stamp(p)),expected,k+' saved record');
    assert(S.watch.includes(k),k+' restored watch');
    if(signed&&!data87)assert.equal(identityKey84(p),k,k+' reassigned signed career');
    if(data87){
     const event=events83[k];
     if(event&&event[0]===p.name&&event[1]===p.school)assert.equal(identityKey84(p),event[2],k+' matching source');
     else assert.equal(identityKey84(p),k,k+' stale name or school');
    }
   }
  },
  later(){
   const expected='75819';
   assert.equal(owners(expected).length,1);
  }
 };
}
const live=boot(root,false),old=boot(process.argv[2]||root,true);
let saves=0;
for(let y=2001;y<=2003;y++){
 const group=links.filter(p=>p[0].startsWith('d'+y+'_'));
 const untouched=held.filter(k=>k.startsWith('d'+y+'_'));
 const after=live.start(y),before=old.start(y);
 if(!process.argv[2])assert.equal(after,before,y+' keys');
 live.verify(group,untouched,false);live.sign();live.verify(group,untouched,true);
 for(const data87 of process.argv[2]?[false]:[false,true]){
  for(const signed of [false,true]){
   old.start(y);
   live.reload(old.fixture(group,signed,data87),signed,data87);saves++;
  }
 }
}
live.start(2005);live.later();
console.log('picksEarly87 OK',{ids:11,birthOnly:4,held:held.length,saves,legacy:!!process.argv[2]});
