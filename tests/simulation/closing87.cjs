'use strict';
// A completed-year comparison, an extension decision and an AI overseas exit
// must never change a previous season's totals.
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function verify(){
 let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 save=()=>{};
 let count=0,plus=0,plain=0,abroad=0,wait=0;
 for(let y=2001;y<=2026;y++){
  yr=y;sel=y===2023?'BE':'HH';eraChoice=2;initial(true);
  for(const p of S.draft.players)assert.equal(comparePlayer87(p),'');
  for(const p of all())assert.equal(comparePlayer87(p),'');
  doAuto();assert(playYear());
  const records=all().filter(p=>p.last?.y===y);
  for(const p of records){
   const h=p.last,serialized=JSON.stringify(p.history),s=seed;
   const a=comparePlayer87(p);
   assert.equal(seed,s);assert.equal(JSON.stringify(p.history),serialized);
   if(!a)continue;
   count++;
   assert(a.includes('실제 시즌과 비교'));
   assert.doesNotMatch(a,/NaN|undefined|Infinity|잠재|포텐/);
   assert.equal(finishedReference87({...p,replay:true},h),undefined);
   assert.equal(finishedReference87(p,{...h,y:y+1}),undefined);
   if(y===2006&&p.id==='76715'){assert.match(a,/201⅔/);assert.match(a,/>204</);assert.doesNotMatch(a,/홀드|세이브/)}
   if(y===2026&&p.id==='52605'){assert.match(a,/>45</);assert.match(a,/>.308</)}
  }
  const deals=signedList86();
  assert.equal(deals.length,new Set(deals.map(x=>x.id)).size);
  for(const d of deals){
   const p=records.find(q=>q.id===d.id);
   assert(p?.deal,d.id);assert.equal(p.years,d.years-(d.plus87||0));
   assert.equal(d.guarantee,one(p.salary*p.years+d.bonus));
   assert.equal(d.total,one(p.salary*d.years+d.bonus+d.option));
   d.plus87?plus++:plain++
  }
  const exits=(S.exits86||[]).filter(e=>e.y===y);
  for(const e of exits){
   const p=S.retired.find(q=>q.id===e.id);assert.equal(p.status,'abroad');
   assert(!S.free.some(q=>q.id===e.id));assert(!deals.some(q=>q.id===e.id));
   assert.equal(all().filter(q=>q.id===e.id).length,1);abroad++
  }
  wait+=(S.noDeal87||[]).length;
  assert(finances().imports.left>=0);
 }
 assert(plus>30&&abroad>0&&wait>0);
 yr=2025;sel='LT';initial(true);const p=S.free.find(p=>p.id==='63543');
 assert(p);assert.equal(extensionLength87(p,4),2);
 assert(check8(p,{years:4,price:1,bonus:0,option:0,plus87:4}));
 const offer={years:4,price:2,bonus:2,option:1,plus87:2};
 assert.equal(guaranteed86(offer),6);assert.equal(span87(offer),'2+2년');
 assert(response86(p,offer).score<response86(p,{...offer,plus87:0}).score);
 const cash=finances().cash;
 executeFA87(p,S.team,offer,[]);assert.equal(p.years,2);
 assert(Math.abs(cash-finances().cash-5)<.01);
 doAuto();playYear();rollover();assert.equal(p.years,1);assert.equal(p.locked,2026);
 doAuto();playYear();const snapshot=JSON.stringify(S);
 for(const war of [1.4,1.5]){
  S=JSON.parse(snapshot);const q=own().find(x=>x.id===p.id);
  q.last.war=war;q.history.at(-1).war=war;
  const before=JSON.stringify(q.history);rollover();
  assert.equal(q.deal.extended87,war>=1.5);assert.equal(JSON.stringify(q.history),before);
  assert.equal(contractRunning87({id:q.id,...q.deal},2027),war>=1.5);
  if(war>=1.5){assert.equal(q.years,2);assert.equal(q.locked,2027);assert.equal(q.salary,2)}
  assert.equal(S.extensions87.filter(e=>e.id===q.id).length,1);
  extensionWinter87(q,S.team);assert.equal(S.extensions87.filter(e=>e.id===q.id).length,1)
 }
 console.log(JSON.stringify({count,plus,plain,abroad,wait,extensionBoundaries:true}))
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:true})},assert);
