'use strict';
// node tests/simulation/workload87.cjs <game directory> [seeds/year] [offset] [2001-2025] [auto|manual|career]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [dir='public/dynasty8',count='4',offset='0',range='2001-2025',mode='auto']=process.argv.slice(2);
const read=(f,d=dir)=>fs.readFileSync(path.join(d,f),'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
assert.equal(files.pop(),'app.js');
const js=files.map(f=>read(f)).join('\n');
const source=['baseline','archive86','ledgerPitch87','ledger87','armRates87','batRates87','leagueRates87','rates87'];
// Separate reference realm so the 8.6 comparison cannot access 8.7's statistics.
const reference=new Function(source.map(f=>read(f+'.js','public/dynasty8')).join('\n')+'\nreturn (id,y)=>extraRecord87(id,y,true)')();
const hash=require('node:crypto').createHash('sha256').update(js).digest('hex');
assert(+count>0&&Number.isInteger(+count));
function run(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const [start,end]=range.split('-').map(Number);
 const rows=new Map(),allUsage=[],registry=new WeakMap(),manual=[],teamCounts=[];
 const check={seasons:0,games:0,appearances:0,shortStart:0,thirdStraight:0,fourthStraight:0,afterLong:0,injured:0,cover:0};
 const avg=a=>sum(a,x=>x)/(a.length||1),round=x=>+x.toFixed(3);
 const mean=(rows,k)=>round(avg(rows.map(r=>r[k])));
 const quant=(rows,k)=>[.1,.5,.9].map(f=>round(rows.map(r=>r[k]).sort((a,b)=>a-b)[Math.floor(f*(rows.length-1))]||0));
 const original=match;
 match=(a,b,max,keep=true)=>{
  const score=original(a,b,max,keep);
  if(!keep)return score;
  check.games++;
  for(const t of [a,b]){
   const day=t.st.w+t.st.l+t.st.d;
   for(const p of S.teams[t.st.id]){
    const h=p.last;
    if(!h.g||!P(p))continue;
    const prev=registry.get(h)||{g:0,gs:0,outs:0,day:-99,streak:0};
    if(h.g===prev.g)continue;
    assert.equal(h.g,prev.g+1);
    const sp=h.gs!==prev.gs,gap=day-prev.day,streak=gap===1?prev.streak+1:1;
    if(sp&&gap<4&&prev.sp)check.shortStart++;
    if(gap===1&&prev.load>3)check.afterLong++;
    if(streak>=3)check.thirdStraight++;
    if(streak>=4)check.fourthStraight++;
    check.appearances++;
    registry.set(h,{g:h.g,gs:h.gs,outs:h.outs,day,streak,sp,load:h.outs-prev.outs})
   }
  }
  return score
 };
 for(let n=1;n<=count;n++)for(let y=start;y<=end;y++){
  if(mode==='career'&&y>start)rollover();
  else{seed=n+offset+y*5000;yr=y;sel='HH';eraChoice=2;initial()}
  doAuto();
  let requested,demoted,registered;
  if(mode==='manual'){
   const arms=own().filter(P).sort(byOV);
   const choices=['SP','CL','SU','MR','LR'];
   const r=choices[(y-start+n-1)%5];
   requested=arms.find(p=>p.age<=28&&p.pos===(r==='SP'?'RP':'SP'))||arms.find(p=>p.age<=28);
   requested.plan={level:'pick',role:r,until:y};
   demoted=arms.find(p=>p!==requested&&!p.foreign);
   registered=arms.slice().reverse().find(p=>p!==requested&&p!==demoted&&!p.foreign);
   demoted.squad86='farm';registered.squad86='first';
   const lineup=lineup82(S.team);
   assert(!lineup.arms.includes(demoted));assert(lineup.arms.includes(registered));
   assert.equal(lineup.roles.get(requested),r)
  }
  assert(playYear());assert.equal(S.phase,'result');
  check.seasons++;
  if(requested){
   assert.equal(demoted.last.g,0);assert.equal(registered.last.squad86,1);
   const h=requested.last,role=requested.plan.role;
   manual.push({role,g:h.g,ip:h.ip,fraction:(h.roleGames?.[role]||0)/(h.g||1)})
  }
  for(const t of ids()){
   const arms=S.teams[t].filter(P);
   const total=k=>sum(arms,p=>p.last[k]);
   assert.equal(total('gs'),games(y));
   assert(total('er')<=total('ra'));assert.equal(total('ra'),S.standings.find(q=>q.id===t).ra);
   assert(total('sv')<=total('w'));
   teamCounts.push({sv:total('sv'),hold:total('hold'),ip:total('outs')/3,k:total('k')});
   for(const p of arms){
    const h=p.last;
    assert.equal(sum(Object.values(h.roleGames||{}),g=>g),h.g);
    assert.equal(h.gs,h.roleGames?.SP||0);
    assert(Number.isFinite(h.war)&&h.ip===h.outs/3);
    assert(h.g<=games(y));
    if(h.injury)check.injured++;
    if(h.callups86)check.cover+=h.g;
    const id=identityKey84(p),real=baseline[y]?.['p'+id];
    if(h.g)allUsage.push({g:h.g,gs:h.gs,ip:h.ip,role:h.role});
    if(!real||p.replay)continue;
    const [g,w,l,era,k,sv,hold]=real;
    const kind=sv+hold>=19?'R':k>=90?'P':null;
    if(!kind)continue;
    const key=y+'_'+id;
    if(!rows.has(key)){
     const ex=reference(id,y);
     rows.set(key,{name:p.name,id,y,kind,actual:{g,ip:ex.ip,k,sv,hold,gs:Math.round(ex.startShare*g),qs:ex.qsShare},samples:[]})
    }
    rows.get(key).samples.push({g:h.g,ip:h.ip,k:h.k,sv:h.sv,hold:h.hold,gs:h.gs,qs:(h.qs||0)/(h.gs||1),
     role:h.role,sp:h.gs>h.g/2?1:0,cl:h.role==='CL'?1:0,su:h.role==='SU'?1:0})
   }
  }
 }
 assert.equal(check.seasons,(end-start+1)*count);
 const report={dir,count,offset,range,mode,hash,check};
 const summary=(a,keys)=>Object.fromEntries(keys.map(k=>[k,mean(a,k)]));
 for(const [kind,predicate] of Object.entries({P:r=>r.kind==='P',R:r=>r.kind==='R',closers:r=>r.actual.sv>=19,
   setup:r=>r.actual.hold>=19,rookie:r=>r.id==='76715'&&r.y===2006})){
  const cohort=[...rows.values()].filter(predicate);
  const matched=cohort.map(r=>({...r,use:r.samples.filter(h=>h.ip>=34)})).filter(r=>r.use.length>=count/2);
  const data={coverage:cohort.length,matched:matched.length,missing:cohort.filter(r=>!r.samples.some(h=>h.g)).length};
  for(const k of ['g','gs','ip','qs','k','sv','hold']){
   const valid=matched.filter(r=>Number.isFinite(r.actual[k])&&(k!=='qs'||r.actual.gs>=10));
   const pairs=valid.map(r=>[r.actual[k],avg(r.use.map(h=>h[k]))]);
   data[k]=[avg(pairs.map(p=>p[0])),avg(pairs.map(p=>p[1])),avg(pairs.map(([a,b])=>Math.abs(a-b)))].map(round)
  }
  data.roles=summary(matched.flatMap(r=>r.use),['sp','cl','su']);
  data.ipRange=quant(matched.flatMap(r=>r.use),'ip');
  report[kind]=data
 }
 const bullpen=allUsage.filter(h=>!h.gs),rotation=allUsage.filter(h=>h.gs>=15);
 report.load={teams:teamCounts.length,totals:summary(teamCounts,['sv','hold','ip','k']),
  relievers:bullpen.length,over80:bullpen.filter(h=>h.g>80).length,peakG:Math.max(...bullpen.map(h=>h.g)),
  over100:bullpen.filter(h=>h.ip>100).length,over220:rotation.filter(h=>h.ip>220).length,
  peakIP:round(Math.max(...rotation.map(h=>h.ip))),ipRange:quant(rotation,'ip'),gamesRange:quant(bullpen,'g')};
 if(manual.length)report.manual=Object.fromEntries(Object.entries(Object.groupBy(manual,q=>q.role)).map(([k,r])=>[k,summary(r,['g','ip','fraction'])]));
 console.log(JSON.stringify(report))
}
new Function('document','assert','count','offset','range','mode','reference','dir','hash',js+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+count,+offset,range,mode,reference,dir,hash);
