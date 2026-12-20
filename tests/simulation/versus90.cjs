'use strict';
// node tests/simulation/versus90.cjs [trials per year] [seed] [--neutral|--no-mix]
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let pa=0,types=0,real=0,unknown=0,arms=0,bats=0,samples=0,checked=0;
 const results={};
 const blank=()=>Array(11).fill(0);
 const add=(a,r)=>{if(r)for(let i=0;i<a.length;i++)a[i]+=r[i]};
 const agg=r=>Object.values(r).reduce((a,v)=>{add(a,v);return a},blank());
 const classes=[0,1,2];
 for(let [y,book] of Object.entries(relayYears90)){
  const scores=results[y]={};
  const countPA=agg(book.b);
  assert.deepEqual(countPA,agg(book.p));
  real+=countPA[0];unknown+=book.p[2][0];assert.equal(book.b[2][0],0);
  types+=sum(book.mix,v=>v[1]);
  for(let k of ['b','p']){
   const rows=book[k+'Data'],q=scores[k]={a:classes.map(blank),pairs:[]};
   if(k==='p')arms+=Object.keys(rows).length;else bats+=Object.keys(rows).length;
   const suite=classes.map(blank);
   let pitches=0;
   for(const [id,item] of Object.entries(rows)){
    assert(handedness87.has(id),id);pitches+=sum(item[0],r=>r[1]);
    for(const i of classes)add(suite[i],item[i+1])
   }
   assert.deepEqual(suite,book[k]);assert.equal(pitches,sum(book.mix,a=>a[1]))
  }
  function outcome(r,arm){
   const [p,a,h,d,t,hr,bb,so,hbp,sf,sh]=agg(r.vs90||{});
   assert.equal(p,arm?r.bf||0:r.pa||0);
   assert.equal(p,a+bb+hbp+sf+sh);
   if(!arm){
    assert.equal(a,r.ab);assert.equal(h+d+2*t+3*hr,r.tb);
    assert.equal(sh,r.sac||0);assert.equal(sf,r.sf||0)
   }
   assert.deepEqual([h,hr,bb,so,hbp],[r.h,r.hr,r.bb,r.k,r.hbp||0]);
   checked++
  }
  const paired={p:{},b:{}};
  for(let i=0;i<count;i++){
   yr=+y;sel='HH';eraChoice=3;seed=i+first;initial(true);
   if(neutral)S.sideOff90=true;if(noMix)S.mixOff90=true;
   doAuto();assert(playYear());samples++;
   const line={b:blank(),p:blank()};
   for(const {p,h} of seasonRows(+y)){
    const arm=pitStat(h),k=arm?'p':'b';
    outcome(h,arm);
    const id=importId87(p),g=paired[k][id]??=classes.map(blank);
    for(const i of classes){
     const r=h.vs90?.[i];
     add(scores[k].a[i],r);add(g[i],r);add(line[k],r)
    }
   }
   assert.deepEqual(line.b,line.p);pa+=line.b[0]
  }
  const diff=(l,r)=>[l[2]/l[1]-r[2]/r[1],l[6]/l[0]-r[6]/r[0],l[5]/l[0]-r[5]/r[0],l[7]/l[0]-r[7]/r[0]];
  for(const k of ['b','p']){
   const pairs=[];
   for(const [id,[l,r]] of Object.entries(paired[k])){
    const a=book[k+'Data'][id];if(!a||Math.min(l[1]/count,r[1]/count,a[1][1],a[2][1])<50)continue;
    pairs.push([diff(a[1],a[2]),diff(l,r)])
   }
   scores[k].pairs=[0,1,2,3].map(i=>{
    const x=avg(pairs.map(r=>r[0][i])),z=avg(pairs.map(r=>r[1][i]));
    const xx=r=>r[0][i]-x,zz=r=>r[1][i]-z;
    const cross=sum(pairs,r=>xx(r)*zz(r)),dx=sum(pairs,r=>xx(r)**2),dz=sum(pairs,r=>zz(r)**2);
    return [pairs.length,+(cross/Math.sqrt(dx*dz)).toFixed(4),+(sum(pairs,r=>Math.abs(r[0][i]-r[1][i]))/pairs.length).toFixed(4)]
   })
  }
 }
 assert.deepEqual([types,real,unknown,arms,bats],[882439,226224,55,1153,1181]);
 yr=2006;sel='HH';eraChoice=2;initial(true);delete S.data90;
 doAuto();assert(playYear());assert(!seasonRows(2006).some(x=>x.h.vs90));
 console.log(JSON.stringify({count,first,neutral,noMix,types,real,unknown,arms,bats,pa,samples,checked,results}))
}
new Function('document','assert','count','first','neutral','noMix',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||25,+process.argv[3]||801,process.argv.includes('--neutral'),process.argv.includes('--no-mix'));
