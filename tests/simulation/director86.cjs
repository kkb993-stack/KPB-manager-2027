'use strict';
// Run in a disposable world. No browser storage or requests.
const assert=require('node:assert/strict'),fs=require('node:fs');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
assert.equal(files.pop(),'app.js');
const count=Number(process.argv[2]||100);
function run(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const start=(n,y=2006,t='LT')=>{seed=n;yr=y;sel=t;initial()};
 const aggregate=(rows,key)=>rows.reduce((s,p)=>s+(p.last[key]||0),0);
 function verify(){
  const allP=all();
  const names=allP.map(identityKey84);
  assert.equal(new Set(names).size,names.length,'duplicate identity');
  let regular=allP.filter(p=>p.last?.y===S.y);
  const bats=regular.filter(p=>!P(p)),arms=regular.filter(P);
  assert.equal(aggregate(bats,'pa'),aggregate(arms,'bf'),'batters faced');
  for(let k of ['k','bb','h','hr','hbp'])assert.equal(aggregate(bats,k),aggregate(arms,k),k);
  assert(regular.every(p=>p.history.filter(h=>h.y===S.y).length===1));
  assert(regular.every(p=>Number.isFinite(p.last.war)&&p.last.g<=games(S.y)));
  for(let p of regular.filter(p=>p.last.farm86)){
   if(!p.last.callups86){
    assert(!p.last.g&&!p.last.credit&&p.last.war===0);
    continue
   }
   const days=sum(p.last.callups86,x=>x.days);
   assert(days>=p.last.g&&p.squad86!=='farm'&&!p.foreign);
   assert(p.last.farm86.g<=Math.round(100*(1-days/games(S.y))))
  }
  for(let st of S.standings){
   assert.equal(st.w+st.l+st.d,games(S.y));
   const field=bats.filter(p=>p.last.team===st.id);
   assert.equal(aggregate(field,S.data90?'starts90':'g'),games(S.y)*9);
   if(S.data90)assert.equal(aggregate(field,'g'),games(S.y)*9+aggregate(field,'ph90')+aggregate(field,'def90'));
   assert.equal(aggregate(arms.filter(p=>p.last.team===st.id),'gs'),games(S.y));
   assert.equal(aggregate(bats.filter(p=>p.last.team===st.id),'r'),st.rf);
   assert.equal(aggregate(arms.filter(p=>p.last.team===st.id),'ra'),st.ra)
  }
 }
 const runs=[];
 let pauses=0,switches=0,farms=0;
 for(let i=1;i<=count;i++){
  start(i);
  let p=candidates().find(x=>x.name==='양의지');
  assert(p);take(p.id);delegateDraft();settleForeign82(true);fillImports85(S.team,foreigners());
  let target=[100,200,350,500,0][i%5];
  p.plan={level:'pick',role:'C',targetPA:target,until:2007};
  let young=own().find(q=>P(q)&&q.age<=28&&!q.foreign);
  assert(registration86(young,'farm'));
  const before=finances().cash;
  assert(enroll86(p,'motion'));assert(!enroll86(p,'data'));
  assert(Math.abs(finances().cash-before+tuition86('motion'))<.0001);
  let r=playYear(true);
  if(r==='break'){
   pauses++;
   const copy=JSON.parse(JSON.stringify(S));linkSeason86();
   const s=seed;
   S.mid86.choice='';playYear();verify();
   const first=JSON.stringify(S.standings);
   S=JSON.parse(JSON.stringify(copy));seed=s;linkSeason86();playYear();
   assert.equal(first,JSON.stringify(S.standings),'reload changed the schedule');
   S=copy;seed=s;linkSeason86();
   const m=S.mid86,old=own().find(q=>q.id===m.id),price=m.offers[0].price,spent=importLedger85().spent;
   const next=m.offers[0].q.id,prior=dollars(old);
   S.mid86.choice=next;playYear();switches++;
   assert(own().some(q=>q.id===next));assert(S.foreignFree.includes(old));
   assert.equal(importLedger85().spent,spent-prior+m.old+price);assert(importLedger85().left>=0)
  }
  verify();
  const player=own().find(q=>q.id===p.id),minor=own().find(q=>q.id===young.id);
  if(minor){assert(minor.last.farm86);assert(!minor.last.g&&!minor.last.callups86);farms++}
  runs.push({target,pa:player.last.pa});
  assert(player.last.g>0);assert.equal(player.last.squad86,1);
  assert(!S.mid86);assert.equal(S.phase,'result')
 }
 const byPA=Object.groupBy(runs,r=>r.target);
 const means=Object.fromEntries(Object.entries(byPA).map(([target,group])=>[target,one(avg(group.map(x=>x.pa)))]));
 if(count>=50){
  assert(switches>0);assert(farms>count*.82);
  for(let target of [100,200,350,500])assert(Math.abs(target-means[target])<target*.19,JSON.stringify(means));
  assert(means[0]>means[350]);
 }
 console.log('PASS 1/2군 · 타석 · 전반기 재개',JSON.stringify({count,pauses,switches,farms,means}));
 start(3,2026,'SS');
 assert(undecided86().length>0);
 for(let p of S.free.filter(q=>q.group&&actualContracts86[2026][q.id])){
  const m=terms8(p),b=benchmark86(p);
  assert.equal(m.years,b.years);
  assert(Math.abs(m.ask-b.annual)<=Math.max(.09,b.annual*.12));
 }
 let fa=undecided86()[0],m=terms8(fa);
 const proposal=factor=>({price:one(m.goal*factor),years:m.years,bonus:0,option:0});
 assert.equal(negotiate(fa,proposal(.78)),'counter');
 assert.equal(negotiate(fa,proposal(.85)),'counter');
 assert.equal(negotiate(fa,proposal(1.35)),'yes');
 S.career.push({y:2025});assert.equal(benchmark86(fa),null);
 console.log('PASS pricing · three offers · no future FA reference');
 // Exercise the gate and both paths with a qualifying fixture rather than guarantee a departure.
 start(21,2025,'LG');
 const p=own().find(x=>!P(x)&&x.age<=30&&x.age>=24&&!x.foreign);
 p.last={team:S.team,y:2024,pa:565,hr:42,ops:1.021,war:8.1};
 p.history.push(p.last);p.faCount=0;p.college83=false;p.service=6;assert(!exportBid86(p,S.team));p.service=7;
 let post;for(S.salt=1;S.salt<500&&!post;S.salt++)post=exportBid86(p,S.team);
 assert(post&&post.method==='포스팅');
 p.foreign=true;assert(!exportBid86(p,S.team));p.foreign=false;
 S.salt--;p.last.war=2;assert(!exportBid86(p,S.team));p.last.war=8.1;
 assert(dispatch86(post));assert(!dispatch86(post));assert(S.reinvest86[S.team]>0);assert(S.retired.includes(p));
 const until=p.expat86.back;
 while(S.y<until){S.y++;international86()}
 assert(own().includes(p));assert.equal(all().filter(q=>q.id===p.id).length,1);
 assert.equal(p.service,0);assert.equal(faNeeds(p),4);
 console.log('PASS overseas · gate · one transfer · return · 4-year service');
}
new Function('document','assert','count',files.map(read).join('\n')+'\n;('+run.toString()+')()')(
 {addEventListener(){},getElementById:()=>({value:''})},assert,count);
