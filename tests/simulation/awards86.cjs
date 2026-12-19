'use strict';
// Lotte takes Ryu first in free mode. Hanwha uses the historical opening draft.
const assert=require('node:assert/strict'),fs=require('node:fs');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const names=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]).filter(f=>f!=='app.js');
function run(){
 save=()=>{};let seed;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let club of ['LT','HH']){
  let obs=[];
  for(let i=1;i<=n;i++){
   seed=i;yr=2006;sel=club;eraChoice=club==='HH'?2:0;initial();
   if(club==='HH'){
    assert(take('76757'));
    assert.equal(draft().history.at(-1).id,'76529')
   }
   const p=take('76715','SP');assert(p);
   doAuto();
   if(club==='HH')assert.equal(draft().history.filter(x=>x.id!==draft().guide86[x.no-1]).length,0);
   playYear();let h=p.last;const title=k=>p.awards.some(a=>a.type===k);
   assert.equal(h.role,'SP');assert(!h.sv&&!h.hold);
   const stats={gs:h.gs,w:h.w,l:h.l,ip:h.ip,era:h.era,k:h.k,war:h.war,bb:h.bb,hr:h.hr};
   obs.push({...stats,negative:+(h.war<0),mvp:+title('MVP'),roy:+title('신인왕'),both:+(title('MVP')&&title('신인왕')),
    win18:+(h.w>=18),triple:+['평균자책점왕','다승왕','탈삼진왕'].every(title),w1:+title('다승왕'),k1:+title('탈삼진왕'),era1:+title('평균자책점왕')})
  }
  const values=key=>obs.map(r=>r[key]).sort((a,b)=>a-b);
  const means=Object.fromEntries(Object.keys(obs[0]).map(k=>[k,Number(avg(values(k)).toFixed(3))]));
  const pct=key=>[0,.1,.5,.9,1].map(x=>+values(key)[Math.round(x*(n-1))].toFixed(2));
  console.log(JSON.stringify({club,n,means,w:pct('w'),ERA:pct('era'),WAR:pct('war'),K:pct('k')}));
 }
}
new Function('document','assert','n',names.map(read).join('\n')+'\n;var render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)})},assert,+(process.argv[2]||100));
