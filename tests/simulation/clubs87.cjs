'use strict';
// node tests/simulation/clubs87.cjs [seeds per season] [seed offset]
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const records=[];
 for(let y=2001;y<=2026;y++){
  const clubs=clubFigures87[y],k=Object.keys(clubs);
  assert.equal(k.length,league(y).length);assert.equal(sum(k,t=>clubs[t][6]),0);
  assert.equal(sum(k,t=>clubs[t][7]),scores87[y-2001][1]);
  const samples=Object.fromEntries(k.map(t=>[t,[]]));
  for(let i=1;i<=count;i++){
   seed=offset+i;yr=y;sel='HH';eraChoice=2;initial(true);
   assert.equal(compareClub87([],y,'HH'),'');doAuto();assert(playYear());
   const r=S.career[0],records=seasonRows(y);
   for(const q of r.standings){
    const t=q.id,rows=records.filter(z=>z.h.team===t);
    const text=compareClub87(rows,y,t);
    assert(text.includes('실제 구단 성적과 비교')&&!/NaN|undefined|Infinity/.test(text));
    const total=(arm,k)=>sum(rows,z=>!!pitStat(z.h)===arm?z.h[k]||0:0);
    const hr=total(false,'hr');
    assert.equal(q.ra,total(true,'ra'));
    assert.equal(q.rf,total(false,'r'));
    samples[t].push([q.w,q.l,q.d,1000*total(false,'h')/total(false,'ab'),hr,2700*total(true,'er')/total(true,'outs'),q.rf-q.ra,q.rf])
   }
  }
  for(const t of k){
   const actual=clubs[t],game=actual.map((_,i)=>sum(samples[t],row=>row[i])/count);
   records.push({y,t,actual,game})
  }
 }
 const mean=f=>sum(records,f)/records.length;
 const report={};
 for(const [i,field] of ['W','L','D','AVG1000','HR','ERA100','Rdiff','Runs'].entries()){
  const a=mean(r=>r.actual[i]),b=mean(r=>r.game[i]);
  const x=r=>r.actual[i]-a,z=r=>r.game[i]-b;
  const corr=mean(r=>x(r)*z(r))/Math.sqrt(mean(r=>x(r)**2)*mean(r=>z(r)**2));
  report[field]=[a,b,mean(r=>Math.abs(r.actual[i]-r.game[i])),corr].map(x=>+x.toFixed(4))
 }
 const delta=r=>r.game[0]-r.actual[0];
 const worst=records.slice().sort((a,b)=>Math.abs(delta(b))-Math.abs(delta(a))).slice(0,10).map(r=>[r.y,r.t,r.actual[0],+r.game[0].toFixed(1)]);
 console.log(JSON.stringify({count,offset,clubs:records.length,report,worst}))
}
new Function('document','assert','count','offset',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+(process.argv[2]||6),+(process.argv[3]||0));
