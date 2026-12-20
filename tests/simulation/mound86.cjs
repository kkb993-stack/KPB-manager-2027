// node tests/simulation/mound86.cjs <game dir> [n] [first LCG seed] [new|legacy|legacyauto|legacycareer|legacyshort|pick|auto|swap|swapBE|SU|MR|CL|LR] [8.4 dir]
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [dir='public/dynasty8',n='100',first='1',mode='new',oldDir]=process.argv.slice(2);
assert(Number.isInteger(+n)&&+n>0&&Number.isSafeInteger(+first));
function program(folder){
 const load=f=>fs.readFileSync(path.join(folder,f),'utf8');
 const files=[...load('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 // Optional controlled A/B run while integration is in progress. The default
 // follows the game's own script list and never inserts a missing script.
 const overlay=folder===dir&&process.env.MOUND_AB;
 return files.map(file=>overlay&&file==='season.js'
  ?['mound86.js',file].map(f=>fs.readFileSync(path.join(overlay,f),'utf8')).join('\n')
  :load(file)).join('\n')+'\nvar render=()=>{},dlg=()=>{}; save=()=>{};\n'
}
const document={getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}};
const old=mode.startsWith('legacy')?new Function('document',program(oldDir)+`
return ()=>{yr=2006;sel='LT';initial();take('76715','SP');doAuto();
 return JSON.parse(JSON.stringify(S))}`)(document):null;
const js=program(dir);
console.log(JSON.stringify({dir,n,first,mode,version:require('node:crypto').createHash('sha256').update(js).digest('hex')}));
function audit(){
 const rows=[],env=[],bullpen=[],swaps=[],careers=[];
 const assigned=['CL','SU','MR','LR'].includes(mode);
 if(mode==='legacyshort'){
  // Controlled counterfactual: end the bridging rule immediately after the draft season.
  const weight=legacyWeight86;
  legacyWeight86=p=>S.y===2006?weight(p):0
 }
 const aggregate=a=>Object.fromEntries(Object.keys(a[0]||{}).filter(k=>typeof a[0][k]==='number'&&k!=='seed').map(k=>[k,+(sum(a,p=>p[k]||0)/a.length).toFixed(3)]));
 const describe=group=>Object.fromEntries(Object.entries(group).map(([k,g])=>[k,{n:g.length,...aggregate(g)}]));
 for(let seed=first;seed<first+n;seed++){
  let u=seed;
  Math.random=()=>(u=(Math.imul(u,1664525)+1013904223)>>>0)/4294967296;
  yr=2006;sel=mode==='swapBE'?'BE':'LT';
  if(old){
   S=old();before8();restoreIdentity83();restoreScouts85();
  }else{
   initial();
   if(mode!=='auto'&&mode!=='swapBE')assert(take('76715','SP'));
   doAuto()
  }
  let target=all().find(p=>p.id==='76715');
  assert.equal(target.name,'류현진');
  if(seed===first&&typeof moundReady86==='function'){
   const rookie={...target,ov:48,marketScout85:null};
   assert(moundReady86(rookie)>=74);
   for(const patch of [{sourceId:'0'},{name:'다른 선수'},{school:'다른 학교'},{editor85:true},
     {marketScout85:91},{replay:true},{draftYear:2005}]){
    assert.equal(moundReady86({...rookie,...patch}),48)
   }
   assert.equal(penRole86(9,3),'CL');assert.equal(penRole86(8,1),'SU');
   assert.equal(penRole86(6,-2),'MR');assert.equal(penRole86(4,-2),'LR');
   const poor={ip:150,g:25,gs:25,k:40,hr:34,bb:96,er:155,hold:0,sv:0};
   assert(pitchingWar86(poor,{era:4,perIP:1})<-4);
   assert(Number.isFinite(pitchingWar86({...poor,ip:0},{era:4,perIP:1})))
  }
  if(mode==='pick'||mode==='legacy')target.plan={role:'SP',level:'pick',until:S.y};
  if(assigned)target.plan={role:mode,level:'pick',until:S.y};
  const raw=[target.ov,target.pot,target.marketScout85];
  if(mode.startsWith('swap')){
   if(playYear(true)==='break'){
    S=JSON.parse(JSON.stringify(S));
    const id=S.mid86.id,choice=S.mid86.offers[0].q.id;
    S.mid86.choice=choice;assert(playYear());
    assert(own().some(p=>p.id===choice));
    const h=S.foreignFree.find(p=>p.id===id)?.last;
    assert(h?.y===S.y);
    if(h.g){
     assert(Number.isFinite(h.war));
     if(h.outs){
      assert.equal(h.outs/3,h.ip);
      assert.equal(h.war,pitchingWar86(h,pitchingContext86()))
     }
     else if(h.pa)assert(Number.isFinite(h.ops));
    }
    swaps.push({seed,g:h.g,ip:h.ip||0,pa:h.pa||0});
    target=all().find(p=>p.id==='76715')
   }
  }else assert(playYear());
  assert.equal(S.phase,'result');
  assert.deepEqual([target.ov,target.pot,target.marketScout85],raw);
  let pool=all().filter(p=>p.last?.y===S.y),arms=pool.filter(P),bats=pool.filter(p=>!P(p));
  const h=target.last,lg=k=>sum(arms,p=>p.last[k]),bat=k=>sum(bats,p=>p.last[k]);
  assert.equal(lg('gs'),ids().length*games(S.y));
  assert.equal(S.data90?sum(bats,p=>p.last.starts90||0):bat('g'),ids().length*9*games(S.y));
  for(let k of ['hr','h','bb','k'])assert.equal(lg(k),bat(k),k);
  assert.equal(lg('ra'),bat('r'));assert(lg('er')<=lg('ra'));assert.equal(lg('w'),lg('l'));
  for(let p of arms){
   let a=p.last;
   assert(a.g<=games(S.y));
   assert.equal(sum(Object.values(a.roleGames||{}),x=>x),a.g);
   assert.equal(a.gs,a.roleGames?.SP||0);
   assert(Number.isFinite(a.war));
   if(a.g)bullpen.push({role:a.role,g:a.g,ip:a.ip,gs:a.gs,sv:a.sv,hold:a.hold,war:a.war})
  }
  env.push({era:lg('er')*27/lg('outs'),lgAVG:bat('h')/bat('ab'),lgHR:bat('hr')/bat('pa')*100,
   totalsK:bat('k'),totalsBB:bat('bb'),totalsH:bat('h'),totalsHR:bat('hr'),
   lgBB:bat('bb')/bat('pa')*100,negativeWAR:arms.filter(p=>p.last.war<0).length,
   below4:arms.filter(p=>p.last.war<=-4).length,war:lg('war')/ids().length,sv:lg('sv')/ids().length,
   hold:lg('hold')/ids().length,topIP:Math.max(...arms.map(p=>p.last.ip))});
  if(assigned){
   assert.equal(h.gs,0);
   assert(h.roleGames[mode]>0)
  }
  rows.push({seed,role:h.role,form:h.form||'normal',swing:h.swing,ov:h.ov,g:h.g,gs:h.gs,ip:h.ip,
   sv:h.sv,hold:h.hold,assigned:assigned?h.roleGames[mode]/h.g:0,
   w:h.w,l:h.l,k:h.k,bb:h.bb,hr:h.hr,era:h.era,whip:h.whip,war:h.war,injury:h.injury||0})
  if(mode==='legacycareer'||mode==='legacyshort'){
   for(let y=2006;y<=2010;y++){
    if(y>2006){rollover();doAuto();assert(playYear())}
    const current=all().find(p=>p.id==='76715');
    const h=current?.last?.y===y?current.last:null;
    const ready=typeof moundReady86==='function'?moundReady86(current):current.ov;
    if(y>=2010)assert.equal(ready,current.ov);
    careers.push({y,ov:current.ov,ready,g:h?.g||0,ip:h?.ip||0,war:h?.war||0,zero:+!h?.g})
   }
  }
 }
 if(assigned&&n>=100)assert(aggregate(rows).assigned>.5);
 const sort=(k)=>rows.slice().sort((x,y)=>x[k]-y[k]);
 console.log(JSON.stringify({avg:aggregate(rows),low:sort('war').slice(0,4),negative:rows.filter(r=>r.war<0).length,
   zeroGames:rows.filter(r=>!r.g).length,exact4:rows.find(r=>r.war===-4),
   below4:rows.filter(r=>r.war<=-4).length,quant:Object.fromEntries(['gs','ip','era','k','bb','war'].map(k=>[k,[.1,.5,.9].map(q=>+sort(k)[Math.floor(q*(n-1))][k].toFixed(2))])),
   forms:describe(Object.groupBy(rows,r=>r.form)),league:aggregate(env),roles:describe(Object.groupBy(bullpen,r=>r.role)),
   swaps:{n:swaps.length,games:swaps.filter(h=>h.g).length,innings:swaps.filter(h=>h.ip).length,...aggregate(swaps)},
   careers:describe(Object.groupBy(careers,h=>h.y))}))
}
new Function('document','assert','n','first','mode','old',js+';('+audit.toString()+')()')(document,assert,+n,+first,mode,old);
