'use strict';
// Team assignments expire each winter. Coaching appointments carry over until replaced.
const staffTypes86={
 manager:['감독',['균형 운영','신인 중용','베테랑 중심'],['전 선수 경기 평가 +0.3','25세 이하 +1.6, 30세 이상 −0.5','30세 이상 +1.6, 25세 이하 −0.5']],
 bat:['타격코치',['타격 기본기','즉시 전력','육성형'],['타자 경기 평가 +0.5','27세 이상 타자 +1.4','26세 이하 타자 +1 · 성장 지도']],
 arm:['투수코치',['투구 기본기','선발 중심','불펜 중심'],['투수 경기 평가 +0.5','선발 +1.5','구원 +1.5']],
 farm:['2군 감독',['기본기','타자 집중','투수 집중'],['2군 유망주 고른 성장','2군 타자 추가 지도','2군 투수 추가 지도']]
};
const courses86={
 aus:['호주 윈터리그','실전 경험',.4,1.5,.58],
 abroad:['해외 전지훈련','기초 체력',.7,2,.72],
 data:['세이버 분석실','투구·타석 분석',.2,1,.62],
 motion:['개인 메커닉 교정','동작 재설계',.5,3,.39]
};
function staff86(key,t=S.team){
 return (t===S.team&&S.staff86?.[key])||{since:S.startYear||S.y,style:0,lead:'retain'}
}
function staffBonus86(p,t){
 if(t!==S.team)return .8;
 const m=staff86('manager').style,b=staff86(P(p)?'arm':'bat').style;
 let coach=!m?.3:(m===1?p.age<=25:p.age>=30)?1.6:(m===1?p.age>=30:p.age<=25)?-.5:0;
 let focus=!b?.5:P(p)?((b===1)===((p.last?.role||p.pos)==='SP')?1.5:0):b===1?(p.age>=27?1.4:0):p.age<=26?1:0;
 return coach+focus
}
function appoint86(k,choice){
 if(!staffTypes86[k]||S.phase!=='off'||S.marketMoves)return;
 const current=staff86(k);
 if(current.year===S.y)return;
 let mode=choice==='delegate'?choice:choice==='retain'?'retain':'hire';
 let style=mode==='retain'?current.style:Number(choice);
 if(mode==='delegate'){
  let pool=own().filter(q=>k==='arm'?P(q):k==='bat'?!P(q):true);
  let young=pool.filter(q=>q.age<=25);
  style=k==='arm'?(pool.filter(q=>q.pos==='SP'&&q.ov>=70).length<5?1:2):
   k==='farm'?(young.filter(P).length*2>=young.length?2:1):young.length*2>=pool.length?(k==='bat'?2:1):k==='manager'?2:1
 }
 if(![0,1,2].includes(style))return;
 let move=style!==current.style,cost=move?staffPrice86(k):0;
 if(cost>0&&finances().cash-draftReserve84()+.0001<cost)return notify('국내 가용 예산이 부족합니다.');
 S.staff86??={};S.staff86[k]={year:S.y,style,lead:mode,since:move?S.y:current.since};
 if(cost)S.fees[S.team]=feeRound89((S.fees[S.team]||0)+cost);
 log(staffTypes86[k][0]+' '+(move?'교체':'유임')+' · '+staffTypes86[k][1][style]+(mode==='delegate'?' (위임)':''));
 save();render();staffRoom86()
}
function staffPrice86(k){return one((k==='manager'?1.5:.5)*scale8())}
function tuition86(k){
 const fee=Math.max(.1,one(courses86[k][2]*scale8()));
 return typeof growFund91==='function'&&growFund91()?fee/2:fee
}
function courseCount86(){
 return (S.campRoster86?.y===S.y?S.campRoster86.ids:[]).length
}
function enroll86(p,k){
 if(courseCount86()>=3||!courses86[k]||!p||p.age>28||p.plan?.level!=='pick'||S.phase!=='off'||S.marketMoves||p.course86?.y===S.y||!own().includes(p))return false;
 let fee=tuition86(k);
 if(finances().cash-draftReserve84()+.0001<fee)return false;
 S.fees[S.team]=feeRound89((S.fees[S.team]||0)+fee);
 p.course86={y:S.y,k,fee,team:S.team};
 if(S.campRoster86?.y!==S.y)S.campRoster86={y:S.y,ids:[]};
 S.campRoster86.ids.push(p.id);
 log(p.name+' · '+courses86[k][0]+' 참가 ('+fmt(fee)+'억)');return true
}
// Futures workloads are estimated in a separate ledger. No 1st-team service or WAR.
function simulateFarm86(t,active){
 for(let p of S.teams[t]){
  let h=p.last;
  if(active.has(p)){h.squad86=1;continue}
  h.squad86=2;
  const roll=k=>stable(p,'futures/'+S.salt+'/'+S.y+k)%1000/1000;
  if(S.data87){h.farm86=farmLine87(p,roll,t);continue}
  const workload=.46+roll('load')*.54;
  let quality=p.ov-60+(roll('form')-.5)*16;
  if(P(p)){
   let ip=Math.round((p.pos==='SP'?122:69)*workload);
   let g=Math.round(ip/(p.pos==='SP'?5.1:1.2));
   h.farm86={g,ip,k:Math.round(ip*clamp(.86+quality*.014,.34,1.52)),era:one(clamp(4.9-quality*.14,.83,10))}
  }else{
   let g=Math.round(100*workload),pa=Math.round(g*(3.4+roll('order')));
   let ab=Math.round(pa*.87),hits=Math.round(ab*clamp(.265+quality*.004,.14,.409));
   h.farm86={g,pa,ab,h:hits,avg:hits/ab,hr:Math.round(pa*clamp(.017+quality*.0016+roll('slug')*.008,.002,.097))}
  }
 }
}
// A long injury opens a temporary slot. Keep the opening roster intact so the
// recovering player gets his place back and the half-season checkpoint is small.
function substitutes86(t){
 const active=t.b.concat(t.p);
 if(t.cover86)for(const e of t.cover86)if(e.rest)e.rest--;
 if(!active.some(q=>q.rest>0||q.substitute86))return t;
 const pool=S.teams[t.st.id].filter(p=>p.last?.squad86===2&&!p.foreign&&p.squad86!=='farm');
 const used=new Set();
 const day=t.st.w+t.st.l+t.st.d+1;
 const list=t.cover86??=[];
 for(const q of active){
  if(!q.rest){delete q.substitute86;continue}
  if(q.substitute86)used.add(q.substitute86)
 }
 function swap(q){
  if(!q.rest)return q;
  const role=q.h.role;
  let fill=list.find(e=>e.x.id===q.substitute86);
  if(!fill&&q.rest>=9){
   let best,rank=-Infinity;
   for(const p of pool){
    if(used.has(p.id)||P(p)!==P(q.x)||list.some(e=>e.x===p&&e.rest>0))continue;
    if(role==='C'&&p.pos!=='C'||role==='SP'&&p.pos!=='SP'&&!pathStarter86(p))continue;
    const fit=cost82(p,role);
    if(fit>=5)continue;
    const score=p.ov-5*fit+(p.plan?.level==='suggest'?5:0)+(p.age<=25?1.5:0);
    if(score>rank){best=p;rank=score}
   }
   if(!best)return q;
   best.last.role=role;best.last.penalty=cost82(best,role);
   fill=list.find(e=>e.x===best);
   if(!fill){fill=entry86(best,t.st.id);if(S.data90)replacementRates90(fill,t);list.push(fill)}
   q.substitute86=best.id;used.add(best.id);
   const slot={day,role,forId:q.x.id,name:q.x.name,days:0};
   (fill.h.callups86??=[]).push(slot)
  }
  if(!fill)return q;
  fill.h.callups86.at(-1).days++;
  return fill
 }
 return {...t,b:t.b.map(swap),p:t.p.map(swap)}
}
function settleFarm86(h){
 if(!h.callups86?.length||!h.farm86)return;
 const days=sum(h.callups86,c=>c.days);
 const factor=clamp(1-days/games(h.y),0,1);
 const f=h.farm86;
 for(const k of ['g','pa','ab','ip','k','hr','h'])if(Number.isFinite(f[k]))f[k]=Math.round(f[k]*factor);
 if(f.er!=null){f.er=Math.round(f.er*factor);f.era=f.ip?+(9*f.er/f.ip).toFixed(2):0}
 if(f.ab)f.avg=f.h/f.ab;
 else if(f.ab===0)f.avg=0
}
function growth86(p,h){
 let boost=0;
 if(p.age<=29&&p.ov<p.pot){
  let room=clamp((p.pot-p.ov)/10,.15,1);
  if(h.farm86){
   const style=staff86('farm',h.team).style;
   const attention=style?((style===2)===P(p)?.9:0):.38;
   if(S.data87){
    const usage=(h.farm86.ip??h.farm86.pa/3) || 0;
    boost+=room*(attention+Math.min(1,usage/52)*.84+.65*farmDevelopment87(p,h))
   }else boost+=room*(attention+Math.min(1,(h.farm86.ip??h.farm86.pa/3)/100)*.84)
  }
  if(!P(p)&&p.age<=27&&staff86('bat',h.team).style===2)boost+=room*.5;
 }
 const course=p.course86;
 if(course&&course.y===h.y&&course.team===h.team&&courses86[course.k]){
  const [title,,,v,chance]=courses86[course.k];
  const success=stable(p,S.salt+'program/'+h.y+course.k)%1000<chance*1000;
  const outcome=success?'훈련 성과 우수':'적응에 시간 필요';
  if(p.age<=29&&p.ov<p.pot)boost+=success?v:course.k==='motion'?-.5:.15;
  p.campReview86??={};p.campReview86[h.y]={title,outcome,team:h.team};
  if(h.team===S.team)log(p.name+' · '+title+' '+outcome)
 }
 return boost
}
function assignChances86(t,hitters,bench,blocked){
 if(t.st.id!==S.team)return;
 let game=t.st.w+t.st.l+t.st.d+1;
 for(let [i,b] of hitters.entries()){
  const target=b.x.plan?.targetPA;
  if(b.x.plan?.level!=='pick'||b.subRole85||blocked.has(b))continue;
  // Keep a high-workload catcher in the batting order as DH on a scheduled rest day.
  if(b.h.role==='C'&&(!target||target>=450)&&game%6===0&&!b.rest){
   const dh=hitters.findIndex(q=>q.h.role==='DH'&&!q.subRole85&&q.x.plan?.level!=='pick');
   const reserve=bench.findIndex(q=>q.x.pos==='C');
   if(dh!==-1&&reserve!==-1){
    hitters[dh]={...b,subRole85:'DH'};
    hitters[i]={...bench.splice(reserve,1)[0],subRole85:'C'};continue
   }
  }
  if(!target)continue;
  if(b.h.pa<target*game/games(S.y))continue;
  const r=b.h.role;
  let q=bench.filter(q=>!blocked.has(q)).sort((a,z)=>cost82(a.x,r)-cost82(z.x,r)||z.val-a.val)[0];
  if(!q)continue;
  bench.splice(bench.indexOf(q),1);
  hitters[i]={...q,subRole85:r}
 }
}
