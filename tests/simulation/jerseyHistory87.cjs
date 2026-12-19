'use strict';
// No network, user saves or IndexedDB. Load the real game dependency order.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.resolve(__dirname,'../../public/dynasty8',name),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
assert.deepEqual(scripts.filter(f=>/^(jerseyHistory87|numbers87)\.js$/.test(f)),['jerseyHistory87.js','numbers87.js']);
const ctx=vm.createContext({assert,console,document:{getElementById:()=>({value:''}),addEventListener(){}}});
for(const f of scripts)vm.runInContext(read(f),ctx,{filename:f});
vm.runInContext('('+test.toString()+')()',ctx);
function test(){
 const yearCounts={},clubCounts={},players=new Set(),numbers=new Set(),links=new Set();
 const facts=[];
 function verify(id,t,y,n){
  assert.match(id,/^\d{5}$/);
  assert(Number.isInteger(n)&&n>=0&&n<100);
  assert(league(y).includes(t));
  const key=id+'/'+t+'/'+y;
  assert(master.get(id)?.[4].some(r=>r[0]===y&&r[1]===t),key);
  assert(baseline[y]['p'+id]||baseline[y]['b'+id],key);
  assert(!numbers.has(t+'/'+y+'/'+n),'duplicate shirt '+key);
  assert(!links.has(id+'/'+y),'duplicate player '+key);
  numbers.add(t+'/'+y+'/'+n);links.add(id+'/'+y);
  assert.equal(archivalNumber87(id,t,y),n,key);
  assert.equal(historicalNumber87({id},t,y),n,key);
  assert.equal(historicalNumber87({id:'d'+y+'_x',sourceId:id},t,y),n,key);
  assert.equal(historicalNumber87({id,replay:true},t,y),undefined);
  assert.equal(historicalNumber87({id,editor85:{}},t,y),undefined);
  for(const team of league(y))if(team!==t)assert.equal(archivalNumber87(id,team,y),undefined,key);
  yearCounts[y]=(yearCounts[y]||0)+1;clubCounts[t]=(clubCounts[t]||0)+1;
  players.add(id);facts.push([id,t,y,n])
 }
 for(const [id,ranges] of Object.entries(jerseySpans87)){
  for(const [team,a,b,n] of ranges){
   assert(Number.isInteger(a)&&Number.isInteger(b)&&a>=2001&&a<=b&&b<=2025);
   for(let y=a;y<=b;y++)verify(id,team,y,n)
  }
 }
 for(const [team,rows] of Object.entries(jersey2019_87))for(const [id,n] of Object.entries(rows)){
  verify(id,team,2019,n);
  const name=master.get(id)[1];
  assert.equal(people.filter(p=>p[1]===name&&p[4].some(r=>r[0]===2019&&r[1]===team)).length,1)
 }
 assert.equal(Object.keys(yearCounts).length,25);
 assert.equal(Object.keys(clubCounts).length,11);
 for(const row of [
  ['71564','LT',2001,49],['71564','LT',2005,10],['71564','LT',2012],
  ['95436','SS',2003,36],['95436','SS',2004],['95436','SS',2012,36],
  ['92704','HH',2004,55],['92704','HH',2005,23],['87760','HH',2005,35],
  ['89770','HH',2009,21],['71752','HH',2010],['71752','HH',2020,52],
  ['93715','HH',2006,15],['51817','SK',2024,17],['76715','HH',2024,99],
  ['76232','BE',2007,32],['76232','BE',2019],['76232','NC',2019,25],
  ['71837','SK',2023,0],['71837','HH',2024,9],['71837','SK',2025],
  ['97109','LG',2014,9],['76100','LG',2014,7],
  ['70820','SK',2010,20],['99137','SK',2010,37],
  ['79402','SS',2009,2],['76430','SS',2009],
  ['70756','HT',2019,25],['64646','HT',2019],['64300','WO',2015],
  ['75125','SS',2024,59],['75125','SS',2025,52],['75125','SS',2026],
  ['62931','NC',2019],['99999','WO',2019],[71564,'LT',2001],['71564','LT','2001']
 ]){
  const [id,t,y,n]=row;
  assert.equal(archivalNumber87(id,t,y),n,row.join('/'))
 }
 // Every recorded player displaces a synthetic incumbent in a different shirt.
 for(const [id,team,y,n] of facts){
  S={data87:true,phase:'off',y,career:[]};
  const other=(n+1)%100,roster=[{id,jersey:other},{id:'x',jersey:n}];
  markNumbers87(team,roster,new Set([n]));
  assert.equal(roster[0].jersey,other);
  markNumbers87(team,roster,new Set());
  markNumbers87(team,roster,new Set());
  assert.equal(roster[0].jersey,n);assert.equal(roster[1].jersey,other)
 }
 S={phase:'off',y:2001};
 const existing=[{id:'71564',jersey:3}];
 markNumbers87('LT',existing,new Set());assert.equal(existing[0].jersey,3);
 // Recreate all opening winters. Only same-club players can claim a number.
 save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
 let onRoster=0;
 for(let y=2001;y<=2025;y++){
  let seed=18700+y;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  yr=y;sel='SS';eraChoice=2;initial(true);delegateDraft();assignNumbers();
  assert(S.data87&&S.historyFirst86);
  for(const [team,roster] of Object.entries(S.teams)){
   const seen=new Set();
   for(const p of roster){
    const n=historicalNumber87(p,team,y);
    if(n!==undefined){onRoster++;assert.equal(p.jersey,n,y+' '+team+' '+p.id)}
    assert(Number.isInteger(p.jersey)&&!seen.has(p.jersey));seen.add(p.jersey)
   }
  }
 }
 assert(onRoster>1000);
 console.log(JSON.stringify({facts:facts.length,players:players.size,onRoster,yearCounts,clubCounts}))
}
