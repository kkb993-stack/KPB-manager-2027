'use strict';
// node tests/simulation/running90.cjs [seeds] [offset] [years] [--old-path]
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
  const target=[pa,r,er,r-er,sac,sf,r-rbi,a.avg,a.era,a.obp,a.slg,a.hr*pa,a.bb*pa,a.k*pa,...baserunTotals90[y-2001]];
  const rows=[];
  for(let i=1;i<=count;i++){
   seed=offset+i+y*5000;yr=y;sel=['SS','LG','SK','HH','BE','LT','HT'][i%7];eraChoice=3;initial();if(useOld)S.basePathOld90=true;doAuto();assert(playYear());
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
   const values=[b('pa'),b('r'),g('er'),b('r')-g('er'),b('sac'),b('sf'),b('r')-b('rbi'),b('h')/b('ab'),27*g('er')/g('outs'),(b('h')+b('bb')+b('hbp'))/(b('pa')-b('sac')),b('tb')/b('ab'),b('hr'),b('bb'),b('k'),b('gdp'),b('sb'),b('cs'),b('oob90'),b('pko90')];
   assert(values.every(Number.isFinite));rows.push(values)
  }
  const mean=target.map((_,j)=>+(sum(rows,q=>q[j])/count).toFixed(5));
  res.push({y,target,mean})
 }
 console.log(JSON.stringify({count,offset,res}))
}
const [times='10',offset='0',years]=process.argv.slice(2);
new Function('document','assert','count','offset','seasons','baserunTotals90','useOld',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+times,+offset,years?years.split(',').map(Number):Array.from({length:26},(_,i)=>2001+i),[[855,856,431,null,null],[777,777,406,null,null],[765,714,425,null,null],[828,678,389,null,null],[755,782,344,null,null],[781,745,348,null,null],[831,764,366,null,null],[827,987,443,null,null],[938,1056,399,null,null],[831,1113,470,null,null],[830,933,448,null,null],[784,1022,460,null,null],[912,1167,502,null,null],[900,1024,436,463,70],[1147,1202,526,583,111],[1172,1058,547,583,87],[1178,778,407,496,77],[1138,928,410,512,75],[1122,993,423,502,74],[1174,892,377,479,76],[1078,941,394,462,82],[1076,890,367,489,62],[1015,1040,397,491,91],[1013,1152,397,448,64],[1003,1078,362,468,73],[1045,904,309,377,60]],process.argv.includes('--old-path'));
