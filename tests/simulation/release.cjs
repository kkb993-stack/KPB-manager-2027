'use strict';
// Run from repository root: node tests/simulation/release.cjs [seasons per cohort]
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/';
const files=[...fs.readFileSync(dir+'index.html','utf8').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]).filter(f=>f!=='app.js');
const engine=files.map(f=>fs.readFileSync(dir+f,'utf8')).join('\n');
const n=Number(process.argv[2]||500);
assert(Number.isInteger(n)&&n>0&&n<=2000);
function run(){
 save=()=>{};
 function setSeed(seed){
  Math.random=()=>{
   seed=(seed+0x6D2B79F5)|0;
   let a=Math.imul(seed^(seed>>>15),seed|1);
   a^=a+Math.imul(a^(a>>>7),a|61);
   return ((a^(a>>>14))>>>0)/4294967296
  }
 }
 function check(){
  for(let t of ids()){
   let {field}=lineup82(t);
   if(field.some(p=>p.pos==='C'))assert.equal(field[0].pos,'C');
   const entrants=yearPlayers86(t);
   assert.equal(sum(entrants.filter(P),p=>p.last.gs),games(S.y));
   assert.equal(sum(entrants.filter(p=>!P(p)),p=>S.data90?p.last.starts90||0:p.last.g),9*games(S.y));
   for(const p of entrants)if(p.last.squad86===2&&p.last.g)assert(p.last.callups86?.length&&p.squad86!=='farm');
   for(let p of S.teams[t]){
    assert.equal(sum(Object.values(p.last.roleGames||{}),x=>x),p.last.g);
    assert(Number.isFinite(p.last.war))
   }
  }
  const identities=all().map(p=>p.sourceId||p.id);
  assert.equal(identities.length,new Set(identities).size,'duplicate '+S.y)
 }
 for(const [y,t,id] of [[2001,'SS','95436'],[2022,'SK','51817']]){
  let a=[];
  for(let j=1;j<=n;j++){
   setSeed(j);yr=y;sel=t;initial();delegateDraft();playYear();check();
   const team=Object.values(S.teams).flat(),b=team.filter(p=>!P(p)).map(p=>p.last);
   const total=k=>sum(b,h=>h[k]),q=all().find(p=>p.id===id).last;
   a.push({g:q.g,hr:q.hr,bb:q.bb,avg:q.avg,obp:q.obp,ops:q.ops,pa:q.pa,war:q.war,
    expectedRole:+(q.role===(y===2001?'1B':'DH')),qualified:b.filter(h=>h.pa>=paCut(y)).length,
    hr30:b.filter(h=>h.hr>=30).length,lgHR:total('hr')/total('pa'),lgBB:total('bb')/total('pa'),
    lgAVG:total('h')/total('ab'),lgOPS:(total('h')+total('bb')+total('hbp'))/total('pa')+total('tb')/total('ab'),
    lgERA:27*sum(team,p=>p.last.er||0)/sum(team,p=>p.last.outs||0)})
  }
  const stats=r=>Object.fromEntries(Object.keys(r[0]).map(k=>[k,+(sum(r,v=>v[k])/r.length).toFixed(4)]));
  const quant=k=>[.1,.5,.9].map(f=>a.map(v=>v[k]).sort((x,y)=>x-y)[Math.floor((n-1)*f)]);
  console.log(JSON.stringify({y,n,first100:stats(a.slice(0,100)),mean:stats(a),hr:quant('hr'),bb:quant('bb'),avg:quant('avg'),le20:a.filter(s=>s.hr<=20).length,lowAVG:a.filter(s=>s.avg<.230).length}));
 }
 for(let j=1;j<=3;j++){
  setSeed(j);yr=2001;sel='SS';initial();let years=[];
  for(let i=0;i<27;i++){
   if(i)rollover();
   doAuto();assert(draft().done);assert(playYear());check();
   const players=Object.values(S.teams).flat();
   years.push([S.y,players.filter(p=>p.foreign).length,players.filter(p=>p.deal?.group&&p.signedYear===S.y).length])
  }
  console.log(JSON.stringify({seed:j,years}))
 }
}
new Function('document','assert','n',engine+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},assert,n);
