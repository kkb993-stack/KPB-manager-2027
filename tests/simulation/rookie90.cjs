'use strict';
// node tests/simulation/rookie90.cjs [runs per season, default 50] [first seed, default 701]
// Run only the rules that arrange the lineup, then simulate selected seasons.
// No access to browser profiles, save data or a network endpoint.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
assert(scripts.includes('rookie90.js'));
function test(){
 save=()=>{};let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t='HH',s=701){yr=y;sel=t;eraChoice=3;seed=s;initial(true);assert(S.data90)}
 const find=id=>all().find(p=>importId87(p)===id);
 start(2018,'KT');
 const undrafted=draft().players.find(p=>identityKey84(p)==='68050');
 assert(undrafted);assert(!opportunityBat90(undrafted));
 doAuto();
 const p=find('68050');
 assert(p&&p.name==='강백호'&&S.teams.KT.includes(p));
 const unchanged=JSON.stringify(p);
 assert(gameBat90(p)>0);
 for(const patch of [{replay:true},{editor85:{}},{squad86:'farm'},{name:'다른 사람'},{status:'free'}]){
  assert.equal(gameBat90({...p,...patch}),0)
 }
 assert(lineup82('KT').field.slice(0,9).includes(p));
 assert.equal(JSON.stringify(p),unchanged);
 delete S.data90;
 assert.equal(gameBat90(p),0);assert(!opportunityBat90(p));
 S.data90=true;
 assert(registration86(p,'farm'));assert(lineup82('KT').farm.includes(p));
 assert(registration86(p,'first'));assert(lineup82('KT').field.includes(p));
 assert(registration86(p,'auto'));
 const choice=S.teams.KT.find(x=>x!==p&&!P(x)&&x.age<=28);
 assert(choice);choice.plan={level:'pick',role:'LF',targetPA:300};
 assert.equal(lineup82('KT').roles.get(choice),'LF');
 const totals={eligible:0,unsigned:0,farm:0,bench:0,start:0};
 for(let y=2001;y<=2025;y++){
  start(y);doAuto();S.marketMoves=rivals();
  const spots=new Map();
  for(const t of ids()){
   const {field,arms}=lineup82(t);
   assert.equal(field.length,14);assert.equal(new Set(field).size,14);
   assert.equal(arms.length,14);assert.equal(new Set(arms).size,14);
   for(const x of S.teams[t])if(!P(x))spots.set(importId87(x),field.indexOf(x))
  }
  for(const [k,r] of Object.entries(baseline[y])){
   if(k[0]!=='b'||r[5]<370)continue;
   const i=spots.get(k.slice(1));totals.eligible++;
   if(i==null)totals.unsigned++;else if(i<0)totals.farm++;else if(i<9)totals.start++;else totals.bench++
  }
 }
 assert(totals.eligible>1400&&totals.farm/totals.eligible<.025,JSON.stringify(totals));
 console.log('Opening lineup, 2001-25, HH seed 701',totals);
 for(const [y,t,idsToCheck] of [[2018,'BE',['68050','67304','62931','76232']],[2021,'SK',['51817']]]){
  const records=idsToCheck.map(()=>[]);
  for(let i=offset;i<offset+n;i++){
   start(y,t,i);doAuto();assert(playYear());
   idsToCheck.forEach((id,j)=>{
    const x=find(id);assert(x&&x.last?.y===y);
    records[j].push(x.last)
   })
  }
  records.forEach((a,j)=>{
   const id=idsToCheck[j],h=k=>sum(a,r=>r[k]||0),per=k=>+(h(k)/n).toFixed(2);
   const r={y,id,n,offset,used:a.filter(h=>h.pa).length,g:per('g'),pa:per('pa'),avg:+(h('h')/h('ab')).toFixed(3),hr:per('hr'),war:per('war')};
   console.log(r);
   if(n>=20){
    assert(r.used>=n*.75,JSON.stringify(r));
    if(id==='68050')assert(r.pa>=410&&r.hr>=16&&r.avg>=.235,JSON.stringify(r))
   }
  })
 }
}
new Function('document','assert','n','offset',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||50,+process.argv[3]||701);
