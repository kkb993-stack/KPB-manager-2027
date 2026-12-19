'use strict';
// node tests/simulation/season26.cjs [seasons] [seed offset]
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const f=form26Data87;
 assert.equal(Object.keys(f.team).length,591);assert.equal(Object.keys(f.hitters).length,364);
 assert.equal(Object.keys(f.pitchers).length,296);assert.equal(Object.keys(f.jerseys).length,553);
 const stars=['52605','76715','76232','54400','56034','56719','55348','56318','56626','56143','55502'];
 const stats={},observations=[];
 const aggregate=(a,k)=>sum(a,h=>h[k]||0);
 for(let j=1;j<=count;j++){
  seed=j+offset;yr=2026;sel=['HH','SS','LG','LT','BE','KT','NC','WO','SK','HT'][(j-1)%10];eraChoice=2;
  initial(true);
  const pool=[...all(),...S.draft.players,...foreigners().filter(p=>!S.foreignFree.includes(p))];
  const index=new Map(pool.map(p=>[importId87(p),p]));
  assert.equal(index.size,pool.length);
  for(const [id,t] of Object.entries(f.team)){
   const p=index.get(id);assert(p,id);assert(!p.replay);assert(S.teams[t]);
   if(f.hitters[id]?.[0]>=30)assert(!P(p),id);
   if(f.pitchers[id]?.[0]>=10)assert(P(p),id);
   assert(!statsHistory86(p,true).some(x=>x.h.y>=2026));
  }
  assert.equal(index.get('55502').name,'김동현');assert.notEqual(index.get('55502'),index.get('56143'));
  doAuto();assert(playYear());
  let matched=0,jersey=0,real=0,foreign=0;
  const players=new Map(),bat=[],arm=[];
  for(const t of ids()){
   const a=S.teams[t],numbers=new Set();
   for(const p of a){
    const id=importId87(p),h=p.last;
    assert(!players.has(id),id);players.set(id,p);
    assert(Number.isInteger(p.jersey)&&!numbers.has(p.jersey),id);numbers.add(p.jersey);
    if(p.foreign)foreign++;
    if(f.team[id])real++;
    if(f.team[id]===t){
     matched++;
     if(f.jerseys[id]!=null){assert.equal(p.jersey,f.jerseys[id],p.name);jersey++}
    }
    if(!h)continue;
    assert(Number.isFinite(h.war));(P(p)?arm:bat).push(h)
   }
   const fund=importLedger85(t);assert(fund.left>=0&&fund.asiaSpent<=fund.asiaLimit);
  }
  assert.equal(aggregate(bat,'h'),aggregate(arm,'h'));assert.equal(aggregate(bat,'hr'),aggregate(arm,'hr'));
  const ab=aggregate(bat,'ab'),pa=aggregate(bat,'pa'),outs=aggregate(arm,'outs');
  observations.push({real,matched,jersey,foreign,avg:aggregate(bat,'h')/ab,r:aggregate(bat,'r'),obp:(aggregate(bat,'h')+aggregate(bat,'bb')+aggregate(bat,'hbp'))/(pa-aggregate(bat,'sac')),slg:aggregate(bat,'tb')/ab,hr:aggregate(bat,'hr'),era:27*aggregate(arm,'er')/outs,whip:3*(aggregate(arm,'h')+aggregate(arm,'bb'))/outs,k:aggregate(arm,'k')});
  for(const id of stars){
   const p=players.get(id);if(!p?.last?.g)continue;
   const h=p.last;
   (stats[id]??=[]).push(P(p)?{ip:h.ip,k:h.k,era:h.era,war:h.war}:{pa:h.pa,avg:h.avg,hr:h.hr,ops:h.ops,war:h.war})
  }
 }
 const means=rows=>Object.fromEntries(Object.keys(rows[0]).map(k=>[k,+(aggregate(rows,k)/rows.length).toFixed(4)]));
 console.log(JSON.stringify({count,offset,means:means(observations),stars:Object.fromEntries(Object.entries(stats).map(([id,r])=>[id,{n:r.length,...means(r)}]))}));
 for(const [id,t,y,num] of [['95436','SS',2001,36],['76715','HH',2006,99],['93715','HH',2006,15],['71752','HH',2006,52],['89770','HH',2006,21],['87760','HH',2001,35],['92704','HH',2004,55],['92704','HH',2006,23],['71564','LT',2001,49],['71564','LT',2008,10],['51817','SK',2022,17],['76232','BE',2010,25]]){
  seed=48;yr=y;sel=t;initial(true);doAuto();assignNumbers();
  const p=own().find(x=>identityKey84(x)===id);assert(p,id);assert.equal(p.jersey,num);
  const v=p.jersey;assignNumbers();assert.equal(p.jersey,v)
 }
}
new Function('document','assert','count','offset',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+(process.argv[2]||100),+(process.argv[3]||0));
