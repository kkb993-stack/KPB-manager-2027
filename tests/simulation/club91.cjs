'use strict';
// Run in a clean process, without the browser's saved careers.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 showRetirement86=()=>{};
 const fresh=(y,t,n)=>{yr=y;sel=t;eraChoice=4;seed=n;initial(true)};
 let num=0,plans=0,won=0;
 for(const [start,t,end,at] of [[2007,'HD',2020,[2008,2009,2010,2013,2015,2019]],[2020,'SK',2023,[2021]],[2012,'SS',2016,[2013,2015]]]){
  fresh(start,t,411);
  for(let y=start;y<=end;y++){
   if(y>start)rollover();
   assert.equal(S.y,y);assert(draft().open91);
   const e=S.clubBook91?.[y];assert.equal(!!e,at.includes(y));
   if(e){
    const before=budget8(S.team),g=change91(y).kind;
    assert.equal(e.seen,false);
    if(g==='expand'){
     const a=S.expansion91[y];assert.equal(a.selected.length,y===2013?8:9);
     assert.equal(clubFunds91(S.team).fee,10);
     assert.equal(clubFunds91(a.team).fee,0)
    }
    if(e.mine){
     assert.equal(S.team,t==='HD'?'WO':'SK');
     const k=y===2009||y===2021?'grow':y===2008?'auto':'race';
     const fee=tuition86(Object.keys(courses86)[0]);
     confirmClub91(k);const selected=e.strategy;
     if(k==='auto')assert(e.delegated);else assert.equal(selected,k);
     const delta=strategies91[selected].fund;
     assert.ok(Math.abs(budget8(S.team)-before-delta)<.0001);
     assert.equal(tuition86(Object.keys(courses86)[0]),fee*(selected==='grow'?.5:1));
     confirmClub91(selected==='race'?'grow':'race');assert.equal(e.strategy,selected);
     assert.equal(clubFunds91(S.team).capital,delta);plans++
    }else doneClub91(y);
    assert(e.seen);
    const clone=JSON.parse(JSON.stringify(S));S=clone;
    clubWinter91();assert.deepEqual(S.clubBook91[y],e);
    assert.equal(resumeClub91(),false)
   }
   const prior=S.clubBook91?.[y-1];
   assert.equal(clubFunds91(S.team).reward,prior?.success?strategies91[prior.strategy].reward:0);
   if(prior?.success)won++;
   doAuto();assert(playYear());num++;
   if(e?.mine){
    const decision=S.clubBook91[y],rec=S.career[0];assert(rec.clubReport91);
    assert.equal(typeof decision.success,'boolean');
    const first=JSON.stringify(decision);clubResult91(rec);
    assert.equal(JSON.stringify(decision),first);
   }
   assert.equal(S.career.at(-1).team,t)
  }
 }
 // Exercise each target on both sides of its threshold, independently of outcomes above.
 for(const strategy of ['race','grow'])for(const pass of [true,false]){
  fresh(2021,'SK',121);clubWinter91(true);confirmClub91(strategy);
  assert.equal(S.clubBook91[2021].strategy,strategy);
  const rec={y:2021,rank:pass?3:4};
  for(const p of own().filter(p=>!P(p)).slice(0,2)){p.age=25;p.last={y:2021,pa:pass?200:199}}
  clubResult91(rec);assert.equal(S.clubBook91[2021].success,pass);
  assert.equal(clubFunds91('SK',2022).reward,pass?strategies91[strategy].reward:0);
  assert.equal(clubFunds91('SK',2023).amount,0)
 }
 console.log({seasons:num,plans,rewarded:won,limits:4})
}
new Function('document','assert',files.map(read).join('\n')+'\nvar close=()=>{},render=()=>{},dlg=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
