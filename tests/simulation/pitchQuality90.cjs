'use strict';
// node tests/simulation/pitchQuality90.cjs [trials] [first seed] [comma-separated years] [--plain]
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const allP=[],examples=[],missing=[];
 const get=(a,f)=>sum(a,f)/(a.length||1),r=x=>+x.toFixed(3);
 for(let y of years){
  const rows={};
  for(let i=0;i<count;i++){
   yr=y;sel='HH';eraChoice=3;seed=i+seedBase90;initial(true);
   if(plain)S.plainPitch90=true;
   doAuto();assert(playYear());
   for(let {p,h} of seasonRows(y)){
    if(!pitStat(h)||!h.ip)continue;
    const id=importId87(p);
    const prior=observed87(id,true,y),lg=y===2026?form26Data87.lg:leagueRates87[y];
    if(!prior||prior.size<35||prior.strike==null)continue;
    const a=rows[id]??={id,name:p.name,y,gs:prior.start,gsim:[],p:prior.close+prior.setup,
      actual:[lg.era+prior.er,prior.size,lg.k+prior.strike,lg.bb+prior.eye,lg.hr*9*(3+lg.whip)+prior.hitPower,lg.avg+prior.contact,prior.g],
      values:[]};
    const ab=h.bf-h.bb-h.hbp-sum(Object.values(h.vs90||{}),v=>v[9]+v[10]);
    a.values.push([h.era,h.ip,h.k/h.bf,h.bb/h.bf,h.hr*9/h.ip,h.h/(ab||1),h.g,h.war,h.k,h.gs]);
    a.gsim.push(h.gs)
   }
  }
  for(let a of Object.values(rows)){
   if(a.values.length<count*.5||get(a.values,v=>v[1])<30)continue;
   const sim=a.values[0].map((_,i)=>get(a.values,v=>v[i]));
   const z={y,id:a.id,name:a.name,actual:a.actual,sim,gs:a.gs,leverage:a.p};
   allP.push(z);
   if(['76715','53913','55730','75657','77829','79215'].includes(a.id)&&[2006,2010,2023,2025,2026].includes(y))examples.push([y,a.name,a.actual.map(r),sim.map(r)]);
   if(a.actual[1]>=140&&sim[1]<90)missing.push([y,a.name,r(a.actual[1]),r(sim[1])])
  }
 }
 function rep(q){
  const a=allP.filter(q);
  return [a.length,...Array.from({length:7},(_,i)=>[get(a,x=>x.actual[i]),get(a,x=>x.sim[i]),get(a,x=>Math.abs(x.sim[i]-x.actual[i]))].map(r))]
 }
 const results={ace:rep(x=>x.actual[1]>=150&&x.actual[0]<3.2),starter:rep(x=>x.actual[1]>=120),power:rep(x=>x.actual[1]>=140&&x.actual[2]>.22),relief:rep(x=>x.leverage>.28&&x.actual[1]<100),other:rep(x=>x.leverage<=.28&&x.actual[1]<85)};
 console.log(JSON.stringify({count,start:seedBase90,plain,results,examples,missing:missing.slice(0,18)}))
}
new Function('document','assert','count','seedBase90','years','plain',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||6,+process.argv[3]||110,process.argv[4]?process.argv[4].split(',').map(Number):Array.from({length:26},(_,i)=>2001+i),process.argv.includes('--plain'));
