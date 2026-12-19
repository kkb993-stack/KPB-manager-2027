'use strict';
// No save writes, network or changes to the historical ledger.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync('public/dynasty8/'+file,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function check(){
 save=()=>{};let n=0,m=0;
 let seed=85;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const [key] of imports85)assert(master.get(key)[3],key);
 for(yr=2001;yr<=2026;yr++){
  sel='SS';initial(true);
  const expected=openings85[yr]?.map(r=>r[1])||modernFA85[yr];
  assert.deepEqual(S.free.filter(p=>p.group).map(p=>p.id).sort(),expected.slice().sort());
  assert.equal(S.approved,expected.length);n+=expected.length;
  for(let t of ids()){
   S.team=t;
   assert.deepEqual(internalList85().map(p=>p.id).sort(),S.free.filter(p=>p.group&&p.oldTeam===t).map(p=>p.id).sort());m++
  }
  if(yr===2001||yr===2004){
   const name=yr===2001?'김희걸':'오재영',p=draft().players.find(p=>p.name===name);
   assert.equal(p.talent85.tier,-8);assert.equal(historicalTalent85({...p,school:'불일치'}),null)
  }
  if(yr===2025)assert.equal(S.free.find(p=>p.id==='60336').pos,'RP');
  if(yr===2026){
   assert.equal(S.free.find(p=>p.id==='60146').pos,'RP');
   assert.equal(S.teams.SS.find(p=>p.id==='51454').pos,'SP');
   const next=ids().flatMap(t=>{S.team=t;return nextFA85().map(p=>p.id)});
   // The actual 2027 list excluded Park Jong-hun after the October 2026 release.
   // In a 2026 start the manager can still keep him through his final contract year.
   const forecast=[...eligible2027ids85];
   if(S.data89){
    const park=S.teams.SK.find(p=>p.id==='60841');
    assert.equal(park.rights89.status,'held');assert.equal(park.years,1);
    forecast.push('60841');
    if(!S.historyFirst86){
     // With no historical offseason transfers Kim Jae-hwan remains in Doosan.
     const kim=S.teams.BE.find(p=>p.id==='78224');
     assert.equal(kim.rights89.status,'wait');assert.equal(kim.years,1);
     forecast.push('78224')
    }else assert.equal(S.teams.SK.find(p=>p.id==='78224').years,2)
   }
   assert.deepEqual(next.sort(),forecast.sort());
   S.team='SS';
   const p=internalList85().find(p=>p.id==='60146').p;
   assert(!legal(p,S.team));contract(p,S.team,asking(p),2);
   assert.equal(internalList85().find(q=>q.id===p.id).status,'잔류');
   const ordinary=own().find(q=>!q.group&&!q.foreign&&q.years===1);
   releasePlayer(ordinary,S.team);
   assert.match(legal(ordinary,S.team),/방출/);
   assert(!internalList85().some(x=>x.id===ordinary.id));
   // Deliberate domestic deficit. Four import slots remain usable.
   S.fees.SS=budget8('SS')+1;const before=finances().cash;assert(before<0);
   settleForeign82(true);fillImports85('SS',foreigners());
   const f=finances();
   assert(Math.abs(f.cash-before)<.001);assert.equal(f.imports.used,3);assert.equal(f.imports.asiaUsed,1);
   assert(f.imports.left>=0&&f.imports.asiaSpent<=f.imports.asiaLimit)
  }
 }
 assert.equal(n,356);console.log('Pass',n,'FA entries,',m,'club markets, 28 listed + retained rights, separate funds and aliases')
}
new Function('document','assert',scripts.map(read).join('\n')+'\n;('+check.toString()+')()')(
 {getElementById:()=>({value:''}),addEventListener(){}},assert);
