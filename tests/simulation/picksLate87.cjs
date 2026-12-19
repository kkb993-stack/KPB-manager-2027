'use strict';
// Exercise real script order without app startup, network or durable storage.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=(dir,f)=>fs.readFileSync(path.join(dir,f),'utf8');
const links=[
 // Local key, KBO ID (or birth only), birth, recipient, role, school and name.
 ["d2012_31","62430",1993,"SS","SP","울산공고","김지훈"],
 ["d2012_62","62304",1993,"WO","IF","북일고","길민세"],
 ["d2012_64","62657",1993,"HT","OF","선린인터넷고","김경탁"],
 ["d2012_72",null,1993,"LG","SP","신일고","송상훈"],
 ["d2012_75","62258",1989,"BE","OF","탐라대","신동규"],
 ["d2012_83","62537",1990,"LT","C","성균관대","윤여운"],
 ["d2012_84","62255",1988,"BE","SP","건국대","장우람"],
 ["d2012_85","62464",1989,"SS","SP","영남대","노승현"],
 ["d2012_88","62770",1993,"HH","IF","북일고","윤승열"],
 ["d2013_21","63102",1990,"NC","IF","원광대","김정수"],
 ["d2013_89","67206",1994,"BE","IF","신일고","계정웅"],
 ["d2013_93","63494",1990,"SS","IF","고려대","라준성"],
 ["d2014_31","64613",1991,"HT","SP","연세대","박상옥"],
 ["d2014_93","64244",1989,"BE","IF","전MIN","최형록"],
 ["d2014_98","64743",1995,"HH","IF","경남고","정우석"],
 ["d2015_16","65591",1990,"LT","SP","전TEX","안태경"],
 ["d2015_49","65548",1987,"LT","SP","일본경제대","석지형"],
 ["d2015_51","64092",1990,"LG","C","오사카학원대","정규식"],
 ["d2015_108","67890",1996,"SK","SP","유신고","남지훈"],
 ["d2015_113","65414",1992,"SS","IF","고려대","배진호"],
 ["d2016_51","66703",1993,"HH","SP","디지털문예대","염진우"],
 ["d2016_84","66243",1994,"BE","IF","중앙대","양구열"],
 ["d2017_40","67049",1994,"KT","SP","경희대","한승훈"],
 ["d2017_58","67412",1994,"SS","C","제주국제대","최종현"],
 ["d2017_86","51006",1998,"WO","IF","장충고","김대현"],
 ["d2017_100","67096",1993,"KT","SP","건국대","이성욱"],
 ["d2018_87","68301",1999,"WO","SP","배명고","이재승"],
 ["d2019_36","69984",2000,"NC","SP","북일고","최재익"],
 ["d2020_86","50395",2000,"WO","SP","광주동성고","김동은"]
];
const held=["d2012_30","d2012_74","d2013_71","d2013_78","d2013_80","d2014_90","d2014_104","d2014_113","d2014_114","d2015_112","d2017_96","d2017_105","d2017_107","d2018_104","d2019_105"];
assert.equal(links.length+held.length,44);
assert.equal(new Set(links.map(r=>r[1]).filter(Boolean)).size,28);
function guards(){
 const apply=new vm.Script(read(root,'picksLate87.js'));
 for(const change of ['name','school','club','round','role','local','class','event','owner','roster','team','entry','pitchers','hitters','birth','key','reserved']){
  const id='50395',key='d2020_86',row=['김대한','SP','동성고',8,'WO'];
  const data={team:{},entries:{},pitchers:{},hitters:{}};
  const ctx={people:[],classes:{2020:[]},prospectIds84:{},birth83:{},farmKeys87:new Set(),form26Data87:data};
  ctx.classes[2020][86]=row;
  const i=['name','role','school','round','club','local'].indexOf(change);
  if(i>=0)row[i]='different';
  else if(change==='class')ctx.classes[2020][0]=[...row,id];
  else if(change==='event')ctx.prospectIds84[key]=['김대한','동성고','99999'];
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
 for(const change of ['name','club','season','birth','missing','valid']){
  const p=['62537','윤수강',1990,0,[[2012,'LT']]];
  const ctx={people:[p],classes:{2012:[]},prospectIds84:{},birth83:{},farmKeys87:new Set(),
             form26Data87:{team:{},entries:{},pitchers:{},hitters:{}}};
  ctx.classes[2012][83]=['윤여운','C','성균관대',9,'LT'];
  if(change==='name')p[1]='다른선수';
  if(change==='club')p[4][0][1]='SK';
  if(change==='season')p[4][0][0]=2014;
  if(change==='birth')p[2]=1989;
  if(change==='missing')ctx.people=[];
  apply.runInNewContext(ctx);
  assert.equal(ctx.prospectIds84.d2012_83?.[2],change==='valid'?'62537':undefined,change);
 }
}
guards();
function boot(dir,legacy){
 const ctx=vm.createContext({console,assert,document:{getElementById(){return {value:'검증',checked:false}},addEventListener(){}}});
 const files=[...read(dir,'index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 if(!legacy){
  const deps=['farmBio87.js','picksLate87.js','engine.js'];
  assert.deepEqual(files.filter(f=>deps.includes(f)),deps);
 }
 for(const f of files){
  if(legacy&&f==='picksLate87.js')continue;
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
   if(S.y===2012)assert.equal(owners('69399').length,0);
   if(S.y===2018)assert.equal(owners('52004').length,0);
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
   const separate=prior.some(p=>p.id==='62537');
   restore(snap);restore(JSON.parse(JSON.stringify(S)));
   assert.equal(JSON.stringify(draft().history),history);
   for(const [k,expected] of records){
    if(!signed&&separate&&k==='d2012_83'){
     assert.equal(owners('62537').length,1);
     assert(!find(k),k+' duplicated pending draft');
     assert(!S.watch.includes(k)&&S.watch.includes('62537'),k+' remapped watch');
     continue;
    }
    const p=find(k);assert(p,k+' restored');
    assert.equal(JSON.stringify(stamp(p)),expected,k+' saved record');
    assert(S.watch.includes(k),k+' restored watch');
    if(signed&&!data87)assert.equal(identityKey84(p),k,k+' reassigned signed career');
    if(data87){
     const event=events83[k];
     if(event&&event[0]===p.name&&event[1]===p.school&&!(separate&&k==='d2012_83'))assert.equal(identityKey84(p),event[2],k+' matching source');
     else assert.equal(identityKey84(p),k,k+' stale name or school');
    }
   }
   if(separate)assert.equal(owners('62537').length,1);
  },
  later(y){
   const expected=y===2019?'69399':'52004';
   assert.equal(owners(expected).length,1);
  }
 };
}
const live=boot(root,false),old=boot(process.argv[2]||root,true);
let saves=0;
for(let y=2012;y<=2020;y++){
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
for(const y of [2019,2022]){live.start(y);live.later(y)}
console.log('picksLate87 OK',{ids:28,birthOnly:1,held:held.length,saves,legacy:!!process.argv[2]});
