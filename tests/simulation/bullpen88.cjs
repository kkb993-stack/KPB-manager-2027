'use strict';
// node tests/simulation/bullpen88.cjs [game root] [seeds per year] [offset] [2001-2025]
const fs=require('node:fs'),assert=require('node:assert/strict');
const [dir='public/dynasty8',count='4',offset='1700',range='2001-2025']=process.argv.slice(2);
const read=name=>fs.readFileSync(dir+'/'+name,'utf8');
const names=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(names.pop(),'app.js');
function run(){
 save=()=>{};
 if(typeof reliefCredits88==='function'){
  const arm=(lead88,n,inherited88=0)=>({lead88,inherited88,before88:60,runs88:11,h:{outs:60+n,ra:11,w:0,l:0,hold:0,sv:0}});
  const club=(...relief88)=>({arm:relief88.at(-1),relief88,outsBefore:0,starter:arm(0,18)});
  const first=arm(2,1),second=arm(3,3),closer=arm(1,3),winner=club(first,second,closer);
  const setup=arm(1,3),blown=arm(1,1),loser=club(setup,blown);
  blown.blown88=true;
  reliefCredits88(winner,loser,2,winner.starter,blown);
  assert.deepEqual([first.h.hold,second.h.hold,closer.h.sv,setup.h.hold,blown.h.l,blown.h.hold],[1,1,1,1,1,0]);
  const tie=club(arm(1,3),arm(2,3));tie.arm.blown88=true;
  reliefCredits88(tie,club(),0,tie.relief88[0],null);
  assert.equal(tie.relief88[0].h.hold,1);assert.equal(tie.arm.h.sv,0);
  const early=club(arm(1,3),arm(1,6),arm(1,3));early.starter.h.outs=12;
  reliefCredits88(early,club(),1,early.starter,arm(0,0));
  assert.equal(early.relief88[1].h.w,1);assert.equal(early.relief88[1].h.hold,0);
  assert.equal(early.arm.h.sv,1);
  for(const inheritedTies of [false,true]){
   const old=arm(inheritedTies?1:2,2),now=arm(old.lead88,1,1);
   const inherited={source88:old},a=club(old,now);
   assert.equal(runOwner88(inherited,now,old.lead88),old);
   if(!inheritedTies)assert.equal(runOwner88({},now,1),now);
   reliefCredits88(a,club(),0,null,null);
   assert.equal(old.h.hold,inheritedTies?0:1);assert.equal(now.h.hold,0)
  }
  for(const [lead,n,runners,ok] of [[1,0,0,0],[1,1,0,1],[2,1,0,1],[3,2,0,0],[3,3,0,1],[4,3,0,0],[4,1,2,1],[5,1,3,1],[6,1,3,0],[8,9,0,1]]){
   const w=club(arm(lead,n,runners));
   reliefCredits88(w,club(),1,w.starter,arm(0,1));
   assert.equal(w.arm.h.sv,ok);
   const c=club(arm(lead,n,runners),arm(2,3));
   reliefCredits88(c,club(),1,c.arm,arm(0,1));
   assert.equal(c.relief88[0].h.hold,ok);assert.equal(c.arm.h.sv,0)
  }
 }
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const [start,end]=range.split('-').map(Number);
 const years=[],byPlayer=new Map(),seen=new WeakMap();
 const avg=rows=>sum(rows,n=>n)/(rows.length||1),round=n=>+n.toFixed(3);
 const quant=a=>[.1,.5,.9].map(q=>round(a.slice().sort((a,b)=>a-b)[Math.floor((a.length-1)*q)]||0));
 const log={n:0,apps:0,sv:0,hld:0,lossHold:0,tieHold:0,partial:0,multiSave:0,zero:0,short:0,fourth:0,three:0,nextDay:0};
 const original=match;
 match=(a,b,max,keep=true)=>{
  const score=original(a,b,max,keep);if(!keep)return score;
  log.n++;
  for(let j=0;j<2;j++){
   const t=j?b:a,day=t.st.w+t.st.d+t.st.l;
   let saves=0,wins=0,losses=0;
   const delta=score[j]-score[1-j];
   for(const p of S.teams[t.st.id]){
    if(!P(p))continue;
    const h=p.last,prev=seen.get(h)||{g:0,gs:0,sv:0,hold:0,outs:0,w:0,l:0,day:-10};
    if(!h.g||h.g===prev.g)continue;
    assert.equal(h.g,prev.g+1);
    const sv=h.sv-prev.sv,hold=h.hold-prev.hold,w=h.w-prev.w,l=h.l-prev.l;
    const ip=h.outs-prev.outs,sp=h.gs>prev.gs;
    assert(w+l+sv+hold<=1,'conflicting decision '+p.name);
    assert(!(sp&&(hold||sv)),'starter credited with relief decision');
    if((sv||hold)&&ip<1)log.zero++;
    if(sv&&ip>3)log.multiSave++;
    if(hold&&ip<3)log.partial++;
    const gap=day-prev.day,streak=gap===1?prev.streak+1:1;
    if(gap===1&&prev.ip>3)log.nextDay++;
    if(sp&&prev.sp&&gap<4)log.short++;
    if(streak>=3)log.three++;
    if(streak>=4)log.fourth++;
    log.apps++;log.sv+=sv;log.hld+=hold;
    if(delta<0)log.lossHold+=hold;
    if(!delta)log.tieHold+=hold;
    saves+=sv;wins+=w;losses+=l;
    seen.set(h,{day,g:h.g,gs:h.gs,sv:h.sv,hold:h.hold,outs:h.outs,w:h.w,l:h.l,sp,ip,streak})
   }
   assert.equal(wins,+(delta>0));assert.equal(losses,+(delta<0));assert(saves<=wins)
  }
  return score
 };
 for(let y=start;y<=end;y++){
  const source=Object.entries(baseline[y]).filter(([k])=>k[0]==='p');
  const actual=source.map(([,r])=>r);
  const teams=league(y).length;
  const target=[sum(actual,r=>r[5])/teams,sum(actual,r=>r[6])/teams,sum(actual,r=>r[0])/teams-games(y)];
  const draws=[];
  for(let n=1;n<=count;n++){
   seed=n+offset+y*5000;yr=y;sel='HH';eraChoice=2;initial();doAuto();assert(playYear());
   const pitchers=Object.values(S.teams).flat().filter(P);
   const map=new Map(pitchers.map(p=>[identityKey84(p),p.last]));
   const total=k=>sum(pitchers,p=>p.last[k])/teams;
   const sim=[total('sv'),total('hold'),total('g')-games(y)];
   const top=k=>avg(ids().map(t=>Math.max(...S.teams[t].filter(P).map(p=>p.last[k]))));
   draws.push([...sim,top('sv'),top('hold'),total('gs'),total('er')*27/total('outs')]);
   for(const [key,v] of source){
    if(v[5]+v[6]<19)continue;
    const k=y+key;
    if(!byPlayer.has(k))byPlayer.set(k,{y,actual:{sv:v[5],hold:v[6],g:v[0]},data:[]});
    const h=map.get(key.slice(1));
    if(h&&h.ip>=34)byPlayer.get(k).data.push(h)
   }
  }
  years.push({y,target,sim:draws[0].map((_,i)=>avg(draws.map(row=>row[i])))})
 }
 assert.equal(log.zero+log.short+log.nextDay+log.three+log.fourth,0);
 const group=rows=>['target','sim'].map(m=>rows[0][m].map((_,i)=>round(avg(rows.map(r=>r[m][i])))));
 const eras={};for(const [from,to] of [[2001,2002],[2003,2010],[2011,2018],[2019,2025],[start,end]]){
  const era=years.filter(r=>r.y>=from&&r.y<=to);
  if(era.length)eras[from+'-'+to]=group(era)
 }
 const profiles={};
 for(const [label,filter] of Object.entries({all:r=>true,closer:r=>r.actual.sv>=19,setup:r=>r.actual.hold>=19})){
  const rows=[...byPlayer.values()].filter(r=>r.data.length>=count/2&&filter(r));
  const results={n:rows.length};
  for(const key of ['sv','hold','g']){
   const a=rows.map(r=>r.actual[key]),b=rows.map(r=>avg(r.data.map(h=>h[key])));
   results[key]=[round(avg(a)),round(avg(b)),round(avg(a.map((v,i)=>Math.abs(v-b[i])))),quant(a),quant(b)]
  }
  profiles[label]=results
 }
 console.log(JSON.stringify({dir,count,offset,range,log,eras,profiles}))
}
new Function('document','assert','count','offset','range','dir',names.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+count,+offset,range,dir);
