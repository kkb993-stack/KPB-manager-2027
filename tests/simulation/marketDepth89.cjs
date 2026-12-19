'use strict';
// From repository root: node tests/simulation/marketDepth89.cjs [careers] [start-year] [offset]
// Supply --before to measure the same build with only the additional market disabled.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
assert(files.includes('marketDepth89.js'));
const args=process.argv.slice(2).filter(x=>!x.startsWith('--')).map(Number);
const options={n:args[0]||4,start:args[1]||2026,offset:args[2]||0,before:process.argv.includes('--before'),cases:process.argv.includes('--cases')};
assert(Number.isInteger(options.n)&&options.n>0&&[2001,2026].includes(options.start));
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const {n,start,offset,before}=options;
 const snapshot=pool=>pool.map(p=>[p.id,importId87(p),p.name,p.age,p.ov,p.pos,p.usd,p.asia]);
 const shape=pool=>[pool.filter(p=>!p.asia&&P(p)).length,pool.filter(p=>!p.asia&&!P(p)).length,pool.filter(p=>p.asia).length];
 const totals={};
 const gaps=[];
 let seasons=0;
 if(options.cases){
  // Synthetic conflicts and save round trips, separate from the season distributions.
  yr=2026;sel='HH';eraChoice=3;seed=1;initial(true);doAuto();assert(playYear());rollover(); const snapshot=JSON.stringify(S);
   const ref=foreigners().filter(p=>p.marketDepth89);
   assert(ref.length>=20);
   let edge=0;for(const status of ['abroad','retired','signed','reserved','released']){
    for(const p of ref.slice(0,20)){
     S=JSON.parse(snapshot);
     const sample={...p,status,oldTeam:'SS'};
     if(status==='signed')S.teams.SS.push(sample);
     if(status==='released'||status==='reserved'){
      sample.status='free';S.foreignFree.push(sample);if(status==='reserved')reserve82(sample,'SS')
     }
     if(status==='abroad'||status==='retired')S.retired.push(sample);
     const listed=foreigners().filter(q=>importId87(q)===importId87(sample));
     assert.equal(listed.length,status==='released'?1:0,status+' '+p.name);edge++
    }
   }
   S=JSON.parse(snapshot);let sign=0;
   for(const p of ref){
    S=JSON.parse(snapshot);
    assert(!legal(p,S.team,asking(p)));
    contract(p,S.team,asking(p),1);S=JSON.parse(JSON.stringify(S));migrate82();
    assert.equal(own().filter(v=>v.id===p.id).length,1);
    assert.equal(foreigners().filter(v=>importId87(v)===importId87(p)).length,0);
    sign++
   }
   console.log(JSON.stringify({edge,sign}));return
 }
 if(before)depthMarket89=()=>{};
 for(let i=offset;i<offset+n;i++){
  yr=start;sel=['SS','HH','BE','LG','SK','HT','LT'][i%7];eraChoice=i%2?3:2;seed=91+i;initial(true);
  for(let y=start;y<=2050;y++){
   if(y===2028)S.replay=true;
   if(y>start)rollover();
   assert.equal(S.y,y);
   const key=y<=2025?'to25':y===2026?'26':y===2027?'27':'replay';
   const group=totals[key]??={seasons:0,clubs:0,regularGap:0,asiaGap:0,regularSlots:0,asiaSlots:0,minOpen:[999,999,999],maxOpen:[0,0,0],minClub:[999,999,999],maxClub:[0,0,0],names:0};
   group.seasons++;
   if(y>=2026){
    const held=new Set(all().map(importId87)),owned=new Set(all().map(p=>p.id));
    const locked=S.foreignFree.filter(p=>p.retention&&p.retention.team!==S.team);
    const pool=foreigners(),free=pool.filter(p=>!p.retention);
    assert.deepEqual(snapshot(pool),snapshot(foreigners()),'opening market changed after refresh');
    assert(!pool.some(p=>locked.includes(p)),'other club rights');
    for(const p of pool.filter(p=>p.marketDepth89&&!S.foreignFree.includes(p))){
     assert(!held.has(importId87(p))&&!owned.has(p.id),'identity collision '+p.name);
     assert.equal(pool.filter(q=>q.name===p.name).length,1,p.name);
     assert(p.status==='free'&&!p.retention&&p.age>=18&&p.age<=42);
     assert(!p.replay||S.replay);
     group.names++;
    }
    const counts=shape(free);
    counts.forEach((v,j)=>{group.minOpen[j]=Math.min(v,group.minOpen[j]);group.maxOpen[j]=Math.max(v,group.maxOpen[j])});
    if(!before&&y===2027){
     for(const [key,name,birth,pos,,total,asia=false] of incomingImports89){
      const p=free.find(p=>p.id==='intl27_'+key);
      assert(p&&p.name===name&&p.age===2027-birth&&p.pos===pos);
      assert.equal(p.usd,Math.round(total));assert.equal(!!p.asia,asia);
      assert(!legal(p,S.team,asking(p,S.team)));
     }
     assert(!pool.some(p=>p.id==='56464'&&!owned.has(p.id)&&!p.asia));
     const incoming=key=>traits(free.find(p=>p.id==='intl27_'+key));
     assert(incoming('hinds').slug>=7&&incoming('hinds').speed>=5);
     assert(incoming('julien').eye>=6);
     assert(incoming('richardson').stuff>incoming('beck').stuff);
     assert(incoming('watson').control>incoming('thorpe').control);
     const saved=S.team;
     for(const t of ids()){
      S.team=t;
      const ready=foreigners().filter(p=>!p.retention&&!legal(p,t,asking(p,t)));
      const [arms,bats,asian]=shape(ready);
      assert(arms>=2&&bats>=2&&asian>=1,'opening replacements '+t)
     }
     S.team=saved;
     S.data89=false;const old=[];depthMarket89(old,new Set());assert.equal(old.length,0);S.data89=true
    }
    if(!before&&y===2028){
     S.replay=false;
     const limited=[];depthMarket89(limited,new Set());
     assert.equal(limited.length,0);assert(!foreigners().some(p=>!S.foreignFree.includes(p)&&p.marketDepth89));
     S.replay=true
    }
   }
   doAuto();assert(draft().done);assert(playYear());seasons++;
   const signed=Object.values(S.teams).flat().filter(p=>p.foreign);
   const counts=shape(signed);
   counts.forEach((v,j)=>{group.minClub[j]=Math.min(v,group.minClub[j]);group.maxClub[j]=Math.max(v,group.maxClub[j])});
   if(y>=2026){
    const unique=new Set(signed.map(importId87));
    assert.equal(unique.size,signed.length,'duplicate regular or Asian import '+y);
   }
   for(const t of ids()){
    const fund=importLedger85(t);
    assert(fund.left>=0&&fund.asiaSpent<=fund.asiaLimit,'payroll limit '+y+' '+t);
    const regular=forLimit(t)-fund.used,asia=Number(y>=2026)-fund.asiaUsed;
    assert(regular>=0&&asia>=0);
    group.clubs++;group.regularSlots+=fund.slots;group.asiaSlots+=Number(y>=2026);
    group.regularGap+=regular;group.asiaGap+=asia;
    if(regular||asia)gaps.push([i,y,t,regular,asia]);
   }
  }
 }
 if(totals.to25){delete totals.to25.minOpen;delete totals.to25.maxOpen}
 console.log(JSON.stringify({options,seasons,totals,gaps:gaps.length,first:gaps.slice(0,6)}));
 if(!before)for(const g of [totals['26'],totals['27'],totals.replay]){
  assert.equal(g.regularGap,0);assert.equal(g.asiaGap,0)
 }
}
new Function('document','assert','options',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,options);
