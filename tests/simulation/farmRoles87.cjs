// node tests/simulation/farmRoles87.cjs [optional trusted 8.6 game folder]
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=(dir,name)=>fs.readFileSync(path.join(dir,name),'utf8');
const cases=[
 [2001,58,'SK','71809','RP','OF','OF'],[2001,67,'LT','75553','RP','OF','RP'],
 [2001,69,'HT','75648','SP','OF','OF'],[2001,91,'HT','71664','SP','DH','SP'],
 [2002,94,'SS','72450','SP','OF','SP'],[2003,31,'LT','78745','SP','OF','OF'],
 [2003,44,'HD','73350','RP','IF','IF'],[2003,66,'HT','77621','RP','IF','RP'],
 [2004,33,'BE','74240','SP','IF','IF'],[2004,41,'BE','74244','SP','OF','SP'],
 [2006,28,'BE','76257','RP','IF','RP'],[2007,47,'SK','61186','SP','OF','OF'],
 [2008,44,'WO','d2008_44','SP','IF','SP'],[2009,57,'SK','63605','RP','OF','RP']
];
// Verify that a stale player link or name collision cannot add a path.
for(const mutation of ['none','role','name','round','school','team','id','source','birth','occupied']){
 const row=['곽국희','OF','성남고',7,'SK'],link=['곽국희','성남고','71809'];
 const ctx={classes:{2001:{58:row}},prospectIds84:{d2001_58:link},birth83:{71809:1982},entryPaths87:new Map()};
 if(mutation==='role')row[1]='SP';
 if(mutation==='name')row[0]='김민수';
 if(mutation==='school')row[2]='경북고';
 if(mutation==='round')row[3]=6;
 if(mutation==='team')row[4]='SS';
 if(mutation==='id')row[5]='71809';
 if(mutation==='source')link[2]='95436';
 if(mutation==='birth')ctx.birth83[71809]=1976;
 if(mutation==='occupied')ctx.entryPaths87.set('d2001_58',{first:'C'});
 vm.runInNewContext(read(root,'farmRoles87.js'),ctx);
 assert.equal(ctx.entryPaths87.get('d2001_58')?.first,mutation==='none'?'OF':mutation==='occupied'?'C':undefined)
}
function boot(dir,run,prior){
 const files=[...read(dir,'index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 if(dir===root){
  const order=['roleFix87.js','farmBio87.js','farmRoles87.js','engine.js'];
  assert.deepEqual(files.filter(x=>order.includes(x)),order)
 }
 const controls=new Map(),document={addEventListener(){},getElementById(id){
  if(!controls.has(id))controls.set(id,{value:'',checked:['autoD','autoF'].includes(id)});
  return controls.get(id)
 }};
 const source=files.map(f=>read(dir,f)).join('\n');
 return new Function('assert','document','cases','prior',source+`
 var close=()=>{},render=()=>{},dlg=()=>{};save=()=>{};notify=()=>{};
 let farmSeed;
 Math.random=()=>((farmSeed=Math.imul(farmSeed,1664525)+1013904223>>>0)/4294967296);
 function fresh(y,t){
  yr=y;sel=t;eraChoice=2;farmSeed=15;initial()
 }
 return (${run.toString()})()`)(assert,document,cases,prior)
}
function legacy(){
 const result=[];
 for(const [year,team,id] of [[2001,'SK','d2001_58'],[2002,'BE','d2002_56']]){
  fresh(year,team);doAuto();
  const p=own().find(q=>q.id===id);
  assert(p,id);p.plan={level:'suggest',role:P(p)?'SP':'RF',until:year+1};
  assert(playYear());result.push([id,JSON.stringify(S)])
 }
 return result
}
function test(){
 const restore=json=>{S=JSON.parse(json);before8();restoreIdentity83();restoreScouts85()};
 const signed=id=>own().find(q=>q.id===id);
 let direct=0,farm=0,delegated=0;
 for(const [y,i,t,source,arm,bat,first] of cases){
  const id='d'+y+'_'+i;
  fresh(y,t);
  while(draft().guide86[draft().pick]!==id){
   assert(!draft().done,id);assert(take(draft().guide86[draft().pick]))
  }
  const pending=JSON.stringify(S);
  for(const choice of [arm,bat,'auto',undefined]){
   restore(pending);
   const candidate=candidates().find(q=>q.id===id);
   assert.equal(identityKey84(candidate),source);
   assert.deepEqual(candidate.paths83,[arm,bat],id);
   assert.equal(candidate.openingChoice87,first);
   const pre=[candidate.ov,candidate.pot,candidate.scout,candidate.talent85];
   const p=take(id,choice);
   assert.equal(p.pos,p.entryRole83);
   assert(!p.paths83&&!p.openingChoice87);
   if(choice==='auto')assert([arm,bat].includes(p.pos));else assert.equal(p.pos,choice||first);
   doAuto();restore(JSON.stringify(S));
   const q=signed(id);
   assert.deepEqual([q.ov,q.pot,q.scout,q.talent85],pre,id+' reroll');
   assert.equal(q.pos,p.pos);assert.equal(identityKey84(q),source);
   assert.equal(all().filter(x=>identityKey84(x)===source).length,1);
   assert.equal(draft().history.find(x=>x.id===id).pos,p.pos);
   if(!choice||choice==='auto'){delegated++;continue}
   const selected=JSON.stringify(S);
   const role=({IF:'2B',OF:'RF',RP:'MR'})[choice]||choice;
   $('role8').value=role;$('level8').value='pick';$('duration8').value='1';
   planSave(q);assert.equal(q.plan.role,role);
   assert(playYear());const h=q.last;
   assert(h.roleGames?.[role]>0,id+' '+role+' '+JSON.stringify(h.roleGames));
   assert(choice===arm?h.outs>0&&h.pa==null:h.pa>0&&h.outs==null,id);
   // JSON serializes a rounded WAR of -0 as 0.
   restore(JSON.stringify(S));assert.deepEqual(signed(id).last,{...h,war:h.war===0?0:h.war});
   direct++;
   restore(selected);const reserve=signed(id);
   assert(registration86(reserve,'farm'));assert(playYear());
   const second=reserve.last;
   assert.equal(second.squad86,2);assert.equal(second.g,0);
   assert(choice===arm?second.farm86.ip>0&&second.farm86.pa==null:
    second.farm86.pa>0&&second.farm86.ip==null,id+' farm');
   farm++
  }
 }
 fresh(2002,'BE');doAuto();restore(JSON.stringify(S));
 const rookie=signed('d2002_56'),veteran=all().find(p=>p.id==='95436');
 assert.equal(all().filter(p=>p.name==='이승엽').length,2);
 assert.equal(identityKey84(rookie),'76231');
 assert.deepEqual([rookie.age,rookie.pos,rookie.school],[20,'OF','부산고']);
 assert.equal(historicalTalent85(rookie),null);assert(!rookie.paths83&&!rookie.entryRole83);
 assert.equal(historicalTalent85(veteran)[1],99);
 assert.deepEqual([veteran.age,veteran.pos,veteran.jersey],[26,'1B',36]);
 const cho=all().find(p=>identityKey84(p)==='76360');
 assert.equal(cho.pos,'SP');assert(!cho.entryRole83);
 fresh(2004,'LG');doAuto();
 const namesake=signed('d2004_51');
 assert(namesake?.name==='임성민'&&namesake.pos==='SP'&&identityKey84(namesake)!=='75648');
 for(const [id,json] of prior){
  const snap=p=>[p.id,p.pos,p.plan,p.history,p.last,p.salary,p.jersey];
  S=JSON.parse(json);const before=snap(signed(id));restore(json);
  assert.deepEqual(snap(signed(id)),before);assert(!signed(id).paths83)
 }
 console.log('farmRoles87',JSON.stringify({players:cases.length,direct,farm,delegated,legacy:prior.length}))
}
boot(root,test,process.argv[2]?boot(process.argv[2],legacy):[]);
