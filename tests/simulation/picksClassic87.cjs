// node tests/simulation/picksClassic87.cjs [optional trusted 8.6 game directory]
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=(dir,name)=>fs.readFileSync(path.join(dir,name),'utf8');
const cases=[
 [2004,39,'김용국','HH','OF','청주기계공고'],
 [2004,54,'김웅비','SK','SP','경기고',1985,'78690'],
 [2004,62,'이동훈','LT','3B','경남상고'],
 [2005,19,'김현중','SS','C','성남고',1986,'75419'],
 [2005,52,'김기남','HD','C','원광대',1982,'75326'],
 [2005,55,'박병일','SS','IF','대구상원고',1985,'75465'],
 [2006,50,'김남영','SK','OF','천안북일고',1987,'76833'],
 [2006,56,'김성환','HH','IF','경희대',1982],
 [2006,66,'현승민','SS','C','덕수정보고',1987,'76443'],
 [2006,71,'김창호','SS','OF','광주진흥고']
];
// Never rewrite the later name if the row, identity or date no longer matches.
for(const change of ['name','role','school','round','team','foreignKey','event','draft','profile','birth','taken','ledger','path','active']){
 const key='d2006_66',id='76443',row=['현철민','C','덕수정보',8,'SS'];
 const ctx={classes:{2006:{66:row},2004:[]},people:[],prospectIds84:{},birth83:{},farmKeys87:new Set(),
  entryPaths87:new Map(),form26Data87:{team:{},hitters:{},pitchers:{},entries:{}}};
 const j=['name','role','school','round','team','foreignKey'].indexOf(change);
 if(j>=0)row[j]='different';
 if(change==='event')ctx.prospectIds84[key]=['현철민','덕수정보','22222'];
 if(change==='draft')ctx.classes[2004].push(['선수','C','덕수정보',8,'SS',id]);
 if(change==='profile')ctx.farmKeys87.add(key);
 if(change==='birth')ctx.birth83[id]=1986;
 if(change==='taken')ctx.prospectIds84.d2004_0=['선수','덕수정보',id];
 if(change==='ledger')ctx.people.push([id,'선수',1987,0,[]]);
 if(change==='path')ctx.entryPaths87.set(key,{first:'OF'});
 if(change==='active')ctx.form26Data87.entries[id]=[1];
 const before=JSON.stringify(ctx);
 vm.runInNewContext(read(root,'picksClassic87.js'),ctx);
 assert.equal(JSON.stringify(ctx),before,change);
 assert.equal(ctx.farmKeys87.has(key),change==='profile')
}
function boot(dir,run,prior){
 const files=[...read(dir,'index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 if(dir===root){
  const order=['farmBio87.js','picksClassic87.js','engine.js'];
  assert.deepEqual(files.filter(f=>order.includes(f)),order)
 }
 const fields=new Map(),document={addEventListener(){},getElementById(k){
  if(!fields.has(k))fields.set(k,{value:'',checked:['autoD','autoF'].includes(k)});
  return fields.get(k)
 }};
 const source=files.map(f=>read(dir,f)).join('\n');
 return new Function('assert','document','cases','prior',source+`
 var render=()=>{},close=()=>{},dlg=()=>{};save=()=>{};notify=()=>{};
 let classicSeed;
 Math.random=()=>((classicSeed=Math.imul(classicSeed,1664525)+1013904223>>>0)/4294967296);
 function fresh(y,t='SS'){yr=y;sel=t;eraChoice=2;classicSeed=45;initial()}
 return (${run.toString()})()`)(assert,document,cases,prior)
}
function old(){
 const out=[];
 for(const [y,t,id] of [[2004,'LT','d2004_62'],[2005,'SS','d2005_55'],[2006,'SS','d2006_66']]){
  fresh(y,t);doAuto();
  const p=own().find(q=>q.id===id);assert(p,id);
  p.plan={level:'suggest',role:p.pos==='C'?'C':'2B',until:y+1};
  assert(playYear());out.push([id,JSON.stringify(S)])
 }
 return out
}
function verify(){
 const restore=json=>{S=JSON.parse(json);before8();restoreIdentity83();restoreScouts85()};
 for(const y of [2004,2005,2006]){
  fresh(y);
  const before=all().map(identityKey84);
  doAuto();restore(JSON.stringify(S));
  for(const [,i,name,t,pos,school,birth,id] of cases.filter(c=>c[0]===y)){
   const key='d'+y+'_'+i,source=id||key;
   assert(!before.includes(source));
   assert.equal(farmKeys87.has(key),!!birth);
   assert.equal(birth83[source],birth);
   assert.equal(prospectIds84[key]?.[2],id);
   const rows=all().filter(p=>identityKey84(p)===source);
   assert.equal(rows.length,1,key);
   const p=rows[0];
   assert(S.teams[t].includes(p),key);
   assert.deepEqual([p.id,p.name,p.pos,p.school],[key,name,pos,school],key);
   if(birth)assert.deepEqual([p.age,p.ageEstimated],[y-birth,false]);
   assert.equal(draft().history.filter(q=>q.id===key&&q.name===name).length,1,key);
   if(key!=='d2005_55')assert(!p.entryRole83)
  }
 }
 for(const [key,other] of [['d2004_55','78850'],['d2004_63','78823'],['d2005_54','60102'],
  ['d2004_51','75648'],['d2004_62','75554'],['d2006_56','97257']]){
  assert(!prospectIds84[key],key);
  assert.notEqual(events83[key]?.[2],other,key)
 }
 assert.equal(birth83.d2006_67,1983);
 for(const choice of ['RP','IF','auto']){
  fresh(2005);const key='d2005_55';
  while(draft().guide86[draft().pick]!==key){
   assert(!draft().done);assert(take(draft().guide86[draft().pick]))
  }
  const candidate=candidates().find(q=>q.id===key);
  assert.deepEqual(candidate.paths83,['RP','IF']);
  assert.equal(candidate.openingChoice87,'IF');
  const values=[candidate.ov,candidate.pot,candidate.scout];
  const p=take(key,choice);doAuto();restore(JSON.stringify(S));
  const signed=own().find(q=>q.id===key);
  assert.equal(signed.pos,choice==='auto'?p.entryRole83:choice);
  assert.equal(signed.pos,signed.entryRole83);
  assert.deepEqual([signed.ov,signed.pot,signed.scout],values);
  const role=P(signed)?'MR':'2B',winter=JSON.stringify(S);
  $('role8').value=role;$('level8').value='pick';$('duration8').value='1';
  planSave(signed);assert(playYear());
  assert(signed.last.roleGames[role]>0);
  assert(P(signed)?signed.last.outs>0&&signed.last.pa==null:signed.last.pa>0&&signed.last.outs==null);
  restore(winter);
  const reserve=own().find(q=>q.id===key);
  assert(registration86(reserve,'farm'));assert(playYear());
  assert.equal(reserve.last.g,0);
  const farm=reserve.last.farm86;
  assert(P(reserve)?farm.ip>0&&farm.pa==null:farm.pa>0&&farm.ip==null)
 }
 for(const [key,json] of prior){
  const state=()=>{const p=own().find(q=>q.id===key);
   return [p.id,p.sourceId,p.name,p.age,p.pos,p.school,p.history,p.last,p.plan,p.jersey,p.salary]};
  S=JSON.parse(json);const before=state();restore(json);assert.deepEqual(state(),before,key)
 }
 console.log('picksClassic87',JSON.stringify({cases:cases.length,linked:cases.filter(c=>c[7]).length,major:3,farm:3,legacy:prior.length}))
}
boot(root,verify,process.argv[2]?boot(process.argv[2],old):[]);
