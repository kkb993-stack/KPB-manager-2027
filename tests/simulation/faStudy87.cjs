#!/usr/bin/env node
'use strict';
// New-career first market only. Read the shipped historical ledger and HTML order.
// Usage: node tests/simulation/faStudy87.cjs [--seeds=1] [--mode=all|default|both]
// [--club=SS] [--start=2001] [--end=2026] [--quota=official] [--details] [--cases]
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const opts=Object.fromEntries(process.argv.slice(2).map(x=>x.slice(2).split('=')));
const root=path.resolve(__dirname,'../../public/dynasty8');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const files=[...read('index.html').matchAll(/<script\s+src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.at(-1),'app.js');
const source=files.map(read).join('\n').replace(/boot\(\)\s*$/,'');
const count=Number(opts.seeds||1),start=Number(opts.start||2001),end=Number(opts.end||2026);
const modes=opts.mode==='both'?['default','all']:[opts.mode||'all'];
const quota=opts.quota||'fixed';
assert(Number.isInteger(count)&&count>0&&Number.isInteger(start)&&Number.isInteger(end)&&start>=2001&&end<=2026&&end>=start);
assert(modes.every(m=>['default','all'].includes(m))&&['fixed','official'].includes(quota));
const document={addEventListener(){},documentElement:{classList:{contains(){return false}}},
 getElementById(id){return {value:'',checked:['autoD','autoF'].includes(id)||document.full&&['autoI','autoE'].includes(id),addEventListener(){}}}};
const ctx=vm.createContext({document,window:{addEventListener(){},scrollTo(){}},console,setTimeout,clearTimeout});
const run=code=>vm.runInContext(code,ctx);
run(source);
const {master,league,actualContracts86,openings85,modernFA85,historicFA}=run('({master,league,actualContracts86,openings85,modernFA85,historicFA})');
// Year and KBO ID. [signing bonus, sum of fixed salaries, maximum incentive].
// Fixed-term deals only. Each disclosure is linked in docs/team/faStudy87.md.
const terms={
 '2025/65320':[24,34,12],'2025/62234':[3,17,6],'2025/61404':[2,2,2],
 '2025/65056':[34,32.5,11.5],'2025/64006':[24,18,8],
 '2026/62415':[35,25,5],'2026/66606':[22,20,6],'2026/68050':[50,30,20],
 '2026/60146':[2,3,1]
};
// FA signings abroad are separate from seasons without a domestic signing.
// The latter category includes retirements and players who signed in another winter.
const exceptions=new Map([
 ...'2004/95436 2007/97109 2009/98259 2010/70756 2010/71752 2012/71564 2014/75620 2016/76290 2017/76313 2021/77637'.split(' ').map(k=>[k,'abroad']),
 ...'2007/96570 2007/93728 2011/97336 2011/93225 2017/74223 2018/71565 2019/73211 2020/75321 2023/79358 2025/60336 2026/76313'.split(' ').map(k=>[k,'unsignedOrRetired'])
]);
// Actual original and first signing clubs are metadata on each annotated ledger row.
const routes=new Map();
let season;
for(const line of read('contracts86.js').split(/\r?\n/)){
 const year=line.match(/^\s*(20\d\d):\{/);
 if(year)season=Number(year[1]);
 const m=line.match(/^\s*'(\d+)':.*?\/\/\s*([A-Z]{2})(?:\s*→\s*([A-Z]{2}))?(.*)$/);
 if(!m)continue;
 const [,id,from,to,note]=m;
 assert(!note.includes('→')&&!routes.has(season+'/'+id),line);
 routes.set(season+'/'+id,{from,to:to||from,extension:/\d+\+\d+년/.test(note)&&!note.includes('첫해')});
}
const ledger=[];
let approved=0;
for(let y=2001;y<=2026;y++){
 const entrants=openings85[y]||historicFA[y].split(' ').map((s,i)=>[s.slice(0,2),modernFA85[y][i],s.slice(2,-5)]);
 approved+=entrants.length;
 for(const [from,id,name] of entrants){
  const key=y+'/'+id,ref=actualContracts86[y][id],route=routes.get(key),birth=master.get(id)?.[2];
  assert.equal(Boolean(ref),Boolean(route),key);
  assert.equal(!ref,exceptions.has(key),key);
  if(ref){
   assert.equal(route.from,from,key);assert.equal(ref[0],name,key);
   assert(Number.isInteger(birth)&&y-birth>=18&&y-birth<50,key);
   assert(league(y).includes(route.to)||y===2008&&route.to==='HD',key);
  }
  let split=terms[key];
  if(split)assert.equal(split.reduce((s,x)=>s+x,0),ref[2],key);
  ledger.push({key,y,id,name,from,age:birth?y-birth:null,exception:exceptions.get(key),to:route?.to,term:ref?.[1],amount:ref?.[2],
    aav:ref?ref[2]/ref[1]:null,extension:route?.extension,split,guarantee:split?split[0]+split[1]:null});
 }
}
assert.equal(approved,356);assert.equal(routes.size,335);assert.equal(ledger.filter(r=>r.to).length,335);
assert.equal(ledger.filter(r=>r.split).length,Object.keys(terms).length);
const simulate=run(`(()=>{
 save=render=dlg=()=>{};
 return (y,t,seed,mode,choice)=>{
  let state=seed;
  Math.random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  yr=y;sel=t;eraChoice=0;faChoice=choice;document.full=mode==='all';initial(true);
  const approvals=S.free.filter(p=>p.group).map(p=>({id:p.id,age:p.age,from:p.oldTeam}));
  doAuto();
  for(const p of undecided86())S.holds86[p.id]=true;
  S.marketMoves=rivals(false);
  const deals=[];
  for(const club of ids())for(const p of S.teams[club]){
   const d=p.deal;
   if(!d||d.y!==y||!d.group||d.foreign)continue;
   const guaranteed=d.price*(d.years-(d.plus87||0))+(d.bonus||0),gross=d.price*d.years+(d.bonus||0)+(d.option||0);
   deals.push({id:p.id,to:club,from:d.from,term:d.years,amount:gross,aav:gross/d.years,guaranteed,bonus:d.bonus||0,option:d.option||0});
  }
  return {approvals,deals}
 }
})()`);
const mean=(xs,f)=>xs.length?xs.reduce((s,x)=>s+f(x),0)/xs.length:null;
const median=(xs,f)=>{const a=xs.map(f).sort((x,y)=>x-y);return a.length?(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2:null};
const bucket=(rows,f)=>Object.entries(Object.groupBy(rows,f));
const pct=(xs,f)=>xs.length?100*mean(xs,x=>Number(f(x))):null;
const out=x=>console.log(JSON.stringify(x,(_,v)=>typeof v==='number'?Number(v.toFixed(4)):v));
const base=ledger.filter(r=>r.y>=start&&r.y<=end),sample=base.filter(r=>r.to);
out({files:files.length,hash:crypto.createHash('sha256').update(source).digest('hex').slice(0,12),start,end,count,modes,quota,club:opts.club||'each',approved:base.length,signed:sample.length});
if('cases' in opts){
 for(const r of base.filter(r=>r.exception||r.split))out(r);
 process.exitCode=0;
}
for(const mode of ('cases' in opts?[]:modes)){
 let markets=0,extra=0,signed=0,option=0,bonus=0,opportunities=0,extraAmount=0;
 const trials=new Map(base.map(r=>[r.key,[]]));
 for(let y=start;y<=end;y++){
  const clubs=opts.club?[opts.club]:league(y);
  const ref=base.filter(r=>r.y===y);
  for(const club of clubs)for(let seed=1;seed<=count;seed++){
   assert(league(y).includes(club),y+' '+club);
   const {approvals,deals}=simulate(y,club,seed,mode,quota);
   const entrants=new Map(approvals.map(p=>[p.id,p])),contracts=new Map(deals.map(p=>[p.id,p]));
   assert.equal(entrants.size,ref.length);assert.equal(entrants.size,approvals.length);assert.equal(contracts.size,deals.length);
   markets++;signed+=deals.length;
   for(const d of deals){assert(entrants.has(d.id));bonus+=Number(d.bonus>0);option+=Number(d.option>0)}
   for(const r of ref){
    const p=entrants.get(r.id),d=contracts.get(r.id);
    assert.equal(p?.from,r.y===2008&&r.from==='HD'?'WO':r.from,r.key);
    if(!r.to)opportunities++;
    if(d){assert.equal(d.from,p.from);if(!r.to){extra++;extraAmount+=d.amount/(clubs.length*count)}}
    trials.get(r.key).push({club,seed,age:p.age,d})
   }
  }
 }
 out({mode,markets,signed,opportunities,extra,extraAmount,bonus,option});
 for(const [exception,group] of bucket(base.filter(r=>r.exception),r=>r.exception)){
  const cases=group.flatMap(r=>trials.get(r.key));
  out({mode,exception,events:group.length,trials:cases.length,domestic:cases.filter(x=>x.d).length,
       amount:group.reduce((a,r)=>a+mean(trials.get(r.key),x=>x.d?.amount||0),0)});
 }
 // Each historical event has unit weight, including years with fewer teams.
 function summarize(label,rows){
  if(!rows.length)return;
  const total=(f,predicate=()=>true)=>rows.reduce((s,r)=>s+mean(trials.get(r.key),x=>predicate(x,r)?f(x,r):0),0);
  const n=rows.length,w=total(x=>+!!x.d);
  const sim=f=>w?total((x,r)=>f(x.d,r),x=>!!x.d)/w:null;
  const stay=r=>r.from===r.to;
  const report={mode,label,n,domesticPct:w/n*100,
    age:mean(rows,r=>r.age),gameAge:total(x=>x.age)/n,ageMatchPct:100*total((x,r)=>+(x.age===r.age))/n,
    years:mean(rows,r=>r.term),simYears:sim(d=>d.term),termMatchPct:sim((d,r)=>100*(d.term===r.term)),
    amount:rows.reduce((s,r)=>s+r.amount,0),simAmount:total(x=>x.d.amount,x=>!!x.d),
    aav:mean(rows,r=>r.aav),medianAAV:median(rows,r=>r.aav),simAAV:sim(d=>d.aav),
    aavWithin10Pct:sim((d,r)=>100*(Math.abs(d.aav/r.aav-1)<=.100000001)),
    stayPct:pct(rows,stay),simStayPct:sim(d=>100*stay(d)),sameClubPct:sim((d,r)=>100*(d.to===r.to)),
    simFixedAAV:sim(d=>d.guaranteed/d.term)};
  if(rows.every(r=>r.split))Object.assign(report,{guaranteed:rows.reduce((s,r)=>s+r.guarantee,0),
    simGuaranteed:total(x=>x.d.guaranteed,x=>!!x.d),fixedAAV:mean(rows,r=>r.guarantee/r.term)});
  out(report)
 }
 summarize('all',sample);
 for(const r of sample.filter(r=>r.split))summarize('known/'+r.key,[r]);
 for(const [key,f] of Object.entries({year:r=>r.y,period:r=>r.y<2011?'01-10':r.y<2015?'11-14':r.y<2021?'15-20':'21-26',
   age:r=>r.age<30?'under30':r.age<33?'30-32':r.age<36?'33-35':r.age<39?'36-38':'39+',from:r=>r.from,term:r=>r.term})){
  for(const [k,g] of bucket(sample,f))summarize(key+'/'+k,g)
 }
 summarize('2021+',sample.filter(r=>r.y>=2021));summarize('disclosed',sample.filter(r=>r.split));
 summarize('extension',sample.filter(r=>r.extension));
 for(const [k,g] of bucket(sample.filter(r=>r.y>=2021),r=>r.from))summarize('recent/'+k,g);
 if('details' in opts)for(const r of base)out({mode,reference:r,observations:trials.get(r.key)});
}
