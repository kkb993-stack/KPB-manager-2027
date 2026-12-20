'use strict';
// From repository root: node tests/simulation/expand91.cjs [runs per entry year] [first seed]
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=Array.from(read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g),m=>m[1]);
assert.equal(files.pop(),'app.js');
assert.equal(files.filter(x=>x==='expand91.js').length,1);
function verify(n,first){
 let seed;
 save=()=>{};Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const summary={seasons:0,entries:0,picks:0,manual:0,founders:0,contracts:0,overrides:0};
 function fresh(y,t,i,choice){
  yr=y;sel=t;eraChoice=choice;seed=i;initial(true)
 }
 // A player on a multi-year FA deal can be selected, but an impending
 // free agent or foreign player must not enter the special selection.
 for(const [year,target] of [[2013,'NC'],[2015,'KT']]){
  fresh(year,target,first,3);
  assert(!S.expansion91?.[year]);
  for(let i=0;i<n;i++){
   const team=league(year-1)[i%league(year-1).length],manual=i%2===0;
   fresh(year-1,team,first+i,[4,3,2,0,1][i%5]);
   doAuto();assert(playYear());summary.seasons++;
   const entryIds=(draft().founders87||[]).map(identityKey84);
   const roster=eligibleExpansion91(team,year);
   const recommended=protectExpansion91(roster,team);
   assert.equal(recommended.length,Math.min(20,roster.length));
   const user=manual&&roster.length>20;
   let explicit;
   if(user){
    // Expose an obvious starter and protect a player the default plan exposed.
    const replace=roster.find(p=>!recommended.includes(p.id));
    explicit=replace.id;
    S.shield91={year,owner:team,ids:recommended.slice(1).concat(replace.id),manual:true,ready:true};
    summary.manual++
   }
   const prior=JSON.parse(JSON.stringify(S));
   const ref=applyExpansion91;
   let guardCalled=0,seen=new Set();
   applyExpansion91=function(t){
    const candidates=new Map();
    for(const x of ids().filter(a=>a!==t))for(const p of S.teams[x]){
     if(!p.foreign&&p.status==='signed'&&(p.locked===S.y||p.years>1||p.service<faNeeds(p)))
      candidates.set(p.id,[x,p.salary,p.years,p.service,JSON.stringify(p.history)]);
    }
    assert(ref(t));guardCalled++;
    const actual=S.expansion91[year];
    assert.equal(actual.team,t);assert.equal(actual.manual,user);
    assert.equal(new Set(actual.protected).size,actual.protected.length);
    assert.equal(actual.protected.length,Math.min(20,[...candidates.values()].filter(a=>a[0]===team).length));
    if(user&&candidates.has(explicit)){
     assert(actual.protected.includes(explicit));summary.overrides++
    }
    for(const r of actual.selected){
     const p=S.teams[t].find(x=>x.id===r.id);assert(p&&!p.foreign);
     assert.deepEqual(candidates.get(r.id),[r.from,p.salary,p.years,p.service,JSON.stringify(p.history)]);
     assert(!S.teams[r.from].some(x=>x.id===r.id));assert(!seen.has(r.from));seen.add(r.from);
     assert.equal(r.fee,10);
     if(r.from===team)assert(!actual.protected.includes(r.id));
     if(p.locked===S.y||p.years>1)summary.contracts++;
     summary.picks++
    }
    const size=S.teams[t].length;assert(ref(t));assert.equal(S.teams[t].length,size);
    return true
   };
   try{S=prior;rollover()}finally{applyExpansion91=ref}
   assert.equal(guardCalled,1);assert.equal(S.y,year);assert(!S.shield91);
   assert.equal(seen.size,league(year-1).length);
   const keys=all().map(identityKey84);
   assert.equal(keys.length,new Set(keys).size);
   for(const key of entryIds){
    assert(S.teams[target].some(p=>identityKey84(p)===key));summary.founders++
   }
   for(const r of S.expansion91[year].selected){
    assert(S.teams[target].some(p=>p.id===r.id));
    assert.equal(clubFunds91(r.from).fee,10);
    assert.equal(clubFunds91(r.from,year+1).fee,0)
   }
   assert.equal(clubFunds91(target).fee,0);
   assert.equal(new Set(S.expansion91[year].selected.map(r=>r.id)).size,seen.size);
   doAuto();assert(playYear());summary.seasons++;summary.entries++;
  }
 }
 console.log(JSON.stringify(summary))
}
new Function('document','assert','n','first',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+verify.toString()+')(n,first)')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},
 assert,+process.argv[2]||25,+process.argv[3]||91);
