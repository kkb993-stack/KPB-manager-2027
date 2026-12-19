// node tests/simulation/picksMiddle87.cjs [optional trusted 8.6 game directory]
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=(dir,name)=>fs.readFileSync(path.join(dir,name),'utf8');
const checks=[
 [2007,24,'위대한','SK','SP',1987],[2007,27,'성민규','HT','OF',1982,'77670'],
 [2007,28,'조성원','HD','C',1988,'78335'],[2007,31,'김경택','HH','SP',1988],
 [2007,42,'김상준','SS','OF',1988,'77423'],[2007,52,'장동웅','HH','C',1988,'61047'],
 [2007,58,'정윤혁','SS','IF',1988],[2007,59,'전준수','HT','OF',1988,'61600'],
 [2008,28,'민성기','WO','SP',1989,'78366'],[2008,40,'심세준','LT','SP',1982],
 [2008,46,'김동현','SS','IF',1986,'78413'],[2008,58,'이상원','HT','IF',1989,'64067'],
 [2008,59,'이종선','WO','IF',1985,'78304'],[2009,24,'장민제','HH','SP',1990,'79764'],
 [2009,33,'배상현','BE','IF',1990,'79246'],[2009,59,'김진솔','LT','OF',1990,'63008'],
 [2009,60,'곽동성','WO','SP',1985],[2009,61,'안우주','LG','SP',1989,'63665'],
 [2009,65,'위대한','WO','IF',1984],[2009,67,'이성훈','SS','SP',1989],
 [2010,54,'강백산','BE','OF',1991,'65309'],[2010,55,'김문홍','SK','IF',1987,'60897'],
 [2010,59,'김경도','HH','IF',1991,'64728'],[2010,62,'김건효','BE','IF',1991,'64905'],
 [2010,66,'최유진','HT','OF',1991],
 [2010,67,'유재상','HH','C',1989,'63110'],[2010,69,'안상민','LT','OF',1991,'64059'],
 [2011,19,'오태선','SS','SP',1992,'61458'],[2011,28,'백세웅','LT','IF',1992,'61567']
];
// Conflicting identities must not modify the draft template, even its school.
for(const mutation of ['name','role','school','round','team','native','link','elsewhere','birth','prior','path','ledger','active']){
 const key='d2011_19',row=['오태선','SP','인천고',3,'SS'],id='61458';
 const ctx={classes:{2011:{19:row},2007:[]},people:[],prospectIds84:{},birth83:{},farmKeys87:new Set(),entryPaths87:new Map(),
  form26Data87:{team:{},hitters:{},pitchers:{},entries:{}}};
 const j=['name','role','school','round','team','native'].indexOf(mutation);
 if(j>=0)row[j]='different';
 if(mutation==='link')ctx.prospectIds84[key]=['오태선','인천고','11111'];
 if(mutation==='elsewhere')ctx.classes[2007].push(['선수','SP','김해고',3,'SS',id]);
 if(mutation==='birth')ctx.birth83[id]=1990;
 if(mutation==='prior')ctx.prospectIds84.d2007_0=['선수','김해고',id];
 if(mutation==='path')ctx.entryPaths87.set(key,{first:'OF'});
 if(mutation==='ledger')ctx.people.push([id,'동명이인',1992,0,[]]);
 if(mutation==='active')ctx.form26Data87.pitchers[id]=[1];
 const before=JSON.stringify(ctx);
 vm.runInNewContext(read(root,'picksMiddle87.js'),ctx);
 assert.equal(JSON.stringify(ctx),before,mutation);
 assert.equal(ctx.farmKeys87.size,0)
}
for(const mutation of ['ok','alias','birth','firstYear','firstClub','missing']){
 const key='d2008_46',record=['78413','김주현',1986,0,[[2008,'SS','3B',63]]];
 const ctx={classes:{2008:{46:['김동현','IF','한양대',5,'SS']}},people:[record],
  prospectIds84:{},birth83:{},farmKeys87:new Set(),entryPaths87:new Map(),
  form26Data87:{team:{},hitters:{},pitchers:{},entries:{}}};
 if(mutation==='alias')record[1]='김동현';
 if(mutation==='birth')record[2]=1985;
 if(mutation==='firstYear')record[4][0][0]=2007;
 if(mutation==='firstClub')record[4][0][1]='LG';
 if(mutation==='missing')ctx.people=[];
 vm.runInNewContext(read(root,'picksMiddle87.js'),ctx);
 assert.equal(ctx.prospectIds84[key]?.[2],mutation==='ok'?'78413':undefined,mutation)
}
function boot(dir,run,legacy){
 const files=[...read(dir,'index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 if(dir===root){
  const order=['farmRoles87.js','picksMiddle87.js','engine.js'];
  assert.deepEqual(files.filter(f=>order.includes(f)),order)
 }
 const fields=new Map(),document={addEventListener(){},getElementById(k){
  if(!fields.has(k))fields.set(k,{value:'',checked:['autoD','autoF'].includes(k)});
  return fields.get(k)
 }};
 const source=files.map(f=>read(dir,f)).join('\n');
 return new Function('assert','document','checks','legacy',source+`
 var render=()=>{},close=()=>{},dlg=()=>{};save=()=>{};notify=()=>{};
 let midSeed;
 Math.random=()=>((midSeed=Math.imul(midSeed,1664525)+1013904223>>>0)/4294967296);
 function fresh(y,t='HT'){yr=y;sel=t;eraChoice=2;midSeed=24;initial()}
 return (${run.toString()})()`)(assert,document,checks,legacy)
}
function old(){
 const out=[];
 for(const [y,t,key] of [[2008,'SS','d2008_46'],[2011,'SS','d2011_19'],[2007,'HT','d2007_27']]){
  fresh(y,t);doAuto();
  const p=own().find(q=>q.id===key);
  assert(p,key);p.plan={level:'suggest',role:P(p)?'SP':'RF',until:y+1};
  assert(playYear());out.push([key,JSON.stringify(S)])
 }
 return out
}
function test(){
 const restore=json=>{S=JSON.parse(json);before8();restoreIdentity83();restoreScouts85()};
 for(let y=2007;y<=2011;y++){
  fresh(y);
  const roster=all().map(identityKey84);
  const targets=checks.filter(c=>c[0]===y);
  doAuto();restore(JSON.stringify(S));
  for(const [,i,name,t,pos,birth,id] of targets){
   const key='d'+y+'_'+i,source=id||key;
   assert(farmKeys87.has(key));assert(!roster.includes(source));
   assert.equal(birth83[source],birth);
   assert.equal(prospectIds84[key]?.[2],id);
   const rows=all().filter(p=>identityKey84(p)===source);
   assert.equal(rows.length,1,key);
   const p=rows[0];
   assert(S.teams[t].includes(p),key);
   assert.deepEqual([p.id,p.name,p.pos,p.age,p.ageEstimated],[key,name,pos,y-birth,false],key);
   assert.equal(draft().history.filter(e=>e.id===key).length,1,key);
   if(key==='d2011_19')assert.equal(p.school,'김해고');
   if(key==='d2007_52')assert.equal(p.school,'천안북일고');
   if(['78413','78366','79764'].includes(id))assert(earlierName87(id,p.name));
   if(key!=='d2007_27')assert(!p.entryRole83)
  }
 }
 for(const k of ['d2007_37','d2007_57','d2008_48','d2010_53','d2010_70','d2011_71']){
  assert(!prospectIds84[k],k)
 }
 assert.equal(prospectIds84.d2009_57[2],'63605');
 assert.equal(classes[2010][74][2],'구미전자공고');
 assert(!prospectIds84.d2010_74&&!birth83.d2010_74);
 for(const choice of ['RP','OF','auto']){
  fresh(2007);const key='d2007_27';
  while(draft().guide86[draft().pick]!==key){
   assert(!draft().done);assert(take(draft().guide86[draft().pick]))
  }
  const candidate=candidates().find(q=>q.id===key);
  assert.deepEqual(candidate.paths83,['RP','OF']);
  const p=take(key,choice);doAuto();restore(JSON.stringify(S));
  const signed=own().find(q=>q.id===key);
  assert.equal(signed.pos,choice==='auto'?p.entryRole83:choice);
  assert.equal(signed.pos,signed.entryRole83);
  assert.equal(signed.pot,candidate.pot);
  const role=P(signed)?'MR':'RF';
  $('role8').value=role;$('level8').value='pick';$('duration8').value='1';
  planSave(signed);assert(playYear());
  assert(signed.last.roleGames[role]>0);
  assert(P(signed)?signed.last.outs>0&&signed.last.pa==null:signed.last.pa>0&&signed.last.outs==null)
 }
 for(const [key,json] of legacy){
  const state=()=>{const p=own().find(q=>q.id===key);
   return [p.id,p.sourceId,p.age,p.pos,p.school,p.history,p.last,p.plan,p.jersey,p.salary]};
  S=JSON.parse(json);const prior=state();restore(json);assert.deepEqual(state(),prior,key)
 }
 console.log('picksMiddle87',JSON.stringify({cases:checks.length,linked:checks.filter(c=>c[6]).length,roles:3,legacy:legacy.length}))
}
boot(root,test,process.argv[2]?boot(process.argv[2],old):[]);
