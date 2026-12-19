'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t='HH',mode=2){yr=y;sel=t;eraChoice=mode;seed=1;initial(true)}
 const byId=id=>all().find(x=>identityKey84(x)===id);
 let real=0,estimated=0,approvals=0;
 for(let y=2001;y<=2026;y++){
  start(y,'HH');
  const v=previousSalary89[y]||{};
  for(const [id,cash] of Object.entries(v)){
   const p=byId(id);
   assert(rightLedger89[y].ok.includes(id));
   assert(p&&p.group&&p.status==='free',y+' '+id);
   assert(Number.isInteger(cash)&&cash>0);
   assert.equal(p.prev,cash/10000);assert.equal(p.baseSource89,'자료 대조');real++
  }
  for(const p of S.free.filter(p=>p.group)){
   approvals++;
   if(!v[p.id]){assert.equal(p.baseSource89,'게임 추정');estimated++}
   assert.equal(charge(p,p.oldTeam),0);
   if(y<=2020)assert.equal(protectCount(p,'SS'),y>=2005&&y<=2011?18:20);
   for(let t of ids())if(t!==p.oldTeam){
    const extra=['NC2013','NC2014','KT2015','KT2016'].includes(t+y);
    const graded=y>=2021;
    const cash=y<=2011?4.5:graded?({A:3,B:2,C:1.5})[p.group]:3;
    const withPlayer=y<=2011?3:extra?3:graded?({A:2,B:1,C:1.5})[p.group]:2;
    assert(Math.abs(charge(p,t)-cash*p.prev)<.00001);
    assert(Math.abs(charge(p,t,true)-withPlayer*p.prev)<.00001);
    if(extra)assert.equal(protectCount(p,t),0)
   }
  }
 }
 assert.equal(real+estimated,356);assert.equal(real,350);assert.equal(approvals,356);
 start(2022,'LG',3);
 const kim=byId('76290');
 assert.equal(kim.prev,10);assert.equal(charge(kim,'HH'),20);assert.equal(charge(kim,'HH',true),10);
 assert.equal(charge(byId('77243'),'LT'),1.125);
 const startCash=finances().cash;
 const x=contract(kim,'HH',10,4,'cash');
 assert.equal(x.fee,20);assert.equal(S.fees.LG,-20);
 assert(Math.abs(finances().cash-startCash-20)<.00001);
 assert(collectComp87(x,'cash'));
 assert(!collectComp87(x,'cash'));
 start(2022,'LG',3);
 const other=contract(byId('76290'),'HH',10,4,'cash');
 const target=protectable('HH')[25];
 assert(target);assert(collectComp87(other,target.id));
 assert.equal(S.fees.LG,-10);assert.equal(S.fees.HH,10);
 assert.equal(other.p.deal.fee,10);assert.equal(other.p.deal.compId,target.id);
 start(2026,'HH',3);
 const q=foreigners().find(p=>p.asia&&!p.retention);
 assert(q);
 const a=projected84(q,'HH',15);assert.equal(a.imports.cost,1.95);
 contract(q,'HH',15,1);assert.equal(q.salary,1.95);assert.equal(importLedger85('HH').cost,1.95);
 assert.equal(wageDisplay89(-1.4e-13),'0.0');
 start(2005,'SS',3);
 for(const [id,max,fee] of [['94204',60,27],['96307',39,12.6]]){
  const p=byId(id),o=publishedOffer89(p);
  assert.equal(o.years*o.price+o.bonus+o.option,max);
  assert.equal(check8(p,o),'');assert.equal(charge(p,'SS'),fee);
  executeFA87(p,'SS',o,'cash');assert(finances().cash>draftReserve84())
 }
 start(2005,'HH');let old=S.free.find(p=>p.group);
 delete S.data89;assert.equal(protectCount(old),20);assert.equal(charge(old,old.oldTeam==='LT'?'HH':'LT'),one(old.prev*3));
 console.log(JSON.stringify({real,estimated,approvals,legacy:true,comp:true,FX:true}))
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
