'use strict';
// node tests/simulation/scoring87.cjs [seeds] [offset] [years] [mode]
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const res=[];
 for(const y of seasons){
  const [pa,r,er,sac,sf,rbi]=scores87[y-2001];
  const a=y===2026?form26Data87.lg:leagueRates87[y],n=games(y)*league(y).length;
  const target=[pa,r,er,r-er,sac,sf,r-rbi,a.avg,a.era,a.obp,a.slg,a.hr*pa,a.bb*pa,a.k*pa];
  const rows=[];
  for(let i=1;i<=count;i++){
   seed=offset+i+y*5000;yr=y;sel=['SS','LG','SK','HH','BE','LT','HT'][i%7];eraChoice=2;initial();doAuto();assert(playYear());
   const p=Object.values(S.teams).flat(),arms=p.filter(P),bat=p.filter(x=>!P(x));
   const b=k=>sum(bat,q=>q.last[k]||0),g=k=>sum(arms,q=>q.last[k]||0);
   for(const x of arms){
    const h=x.last;assert(h.ra>=h.er&&h.er>=0);
    assert.equal(h.era,27*h.er/(h.outs||1))
   }
   for(const x of bat){
    const h=x.last;assert.equal(h.pa,h.ab+h.bb+h.hbp+(h.sf||0)+h.sac);
    assert.equal(h.obp,(h.h+h.bb+h.hbp)/(h.pa-h.sac||1))
   }
   assert.equal(g('ra'),b('r'));assert.equal(g('ra'),sum(S.standings,x=>x.ra));
   assert.equal(g('bf'),b('pa'));assert.equal(g('gs'),n);
   for(const key of ['bb','h','k','hbp','hr'])assert.equal(g(key),b(key));
   const values=[b('pa'),b('r'),g('er'),b('r')-g('er'),b('sac'),b('sf'),b('r')-b('rbi'),b('h')/b('ab'),27*g('er')/g('outs'),(b('h')+b('bb')+b('hbp'))/(b('pa')-b('sac')),b('tb')/b('ab'),b('hr'),b('bb'),b('k')];
   assert(values.every(Number.isFinite));rows.push(values)
  }
  const mean=target.map((_,j)=>+(sum(rows,q=>q[j])/count).toFixed(5));
  res.push({y,target,mean})
 }
 console.log(JSON.stringify({count,offset,res}))
}
const [times='10',offset='0',years]=process.argv.slice(2);
new Function('document','assert','count','offset','seasons',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+times,+offset,years?years.split(',').map(Number):Array.from({length:26},(_,i)=>2001+i));
