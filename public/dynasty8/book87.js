'use strict';
// The season archive stops at the beginning of the user's career. It is not an
// alternate roster, and a later real-life outcome cannot replace a simulated one.
const pastFields87={
 bat:['avg','obp','slg','ops','h','hr','pa','g','rbi','ab','tb'],
 sp:['era','w','l','ip','k','whip','g','fip','k9','b9'],
 rp:['era','ip','k','hold','sv','whip','g','w','l','fip'],
 pitch:['era','w','l','ip','k','whip','g','fip','k9','b9'],
 extraBat:['opsPlus','iso','babip','kr','br','ab','tb','sb600','pa','sb','cs','gdp','oob90','pko90'],
 extraArm:['fip','k9','b9','hr9','kb','kbb','h9','oppAvg','strikePct']
};
function pastCareer87(p){
 if(p.replay||p.draftYear||p.classYear&&!p.history?.length)return '';
 const rows=statsHistory86(p,true,true).concat(earlierYears88(p));
 if(!rows.length)return '';
 const list=rows.filter(x=>x.real),first=list.at(-1)?.h.y,end=list[0]?.h.y;
 if(!list.length)return '';
 const groups=['bat','sp','rp','pitch'].map(kind=>({kind,rows:list.filter(({h})=>type86(p,h)===kind)})).filter(x=>x.rows.length);
 const types={...roleNames86,pitch:'투수 · 보직 미확인'};
 const body=advanced=>groups.map(({kind,rows})=>'<h4>'+types[kind]+' · '+rows.length+'시즌</h4>'+sheet86(rows,kind,advanced,true)).join('');
 const summary=groups.map(({kind,rows})=>{
  const total=key=>sum(rows,x=>x.h[key]??0),pitch=kind!=='bat';
  if(pitch){
   const complete=rows.every(x=>x.h.outs!=null);
   return [types[kind],total('g')+'경기',complete&&ipText(total('outs'))+'이닝',total('k')+'탈삼진',kind==='rp'?total('sv')+'세이브':total('w')+'승'].filter(Boolean).join(' · ')
  }
  return ['타자',total('pa')+'타석',total('h')+'안타',total('hr')+'홈런'].join(' · ')
 }).join('<br>');
 return '<details class="pastBook87 gap"><summary>실제 KBO 시즌 기록 <span>'+first+(first===end?'':'–'+end)+'</span></summary>'+
  '<div class="s86 s87archive"><div class="s86bar"><small>'+summary+'</small>'+statToggle86()+'</div>'+
  '<div class="s86basic">'+body(false)+'</div><div class="s86advanced" hidden>'+glossary86(groups.length===1?groups[0].kind:'all')+body(true)+'</div>'+
  '<p class="s86note">커리어 시작 전까지의 1군 정규시즌입니다. 2000년 이전은 확인된 소속과 기록만 표시합니다. 투타 겸업 시즌은 타석과 등판이 모두 있을 때 각 표에 표시합니다. 구단 이동이 있는 시즌은 대표 소속과 시즌 합계로 표시합니다.</p></div></details>'
}
function compareLine87(name,sim,actual,n,unit=''){
 if(!Number.isFinite(actual)||!Number.isFinite(sim))return '';
 const value=x=>(n===3?x.toFixed(n).replace(/^0\./,'.'):x.toFixed(n))+unit;
 const diff=+(+sim.toFixed(n)-Number(actual.toFixed(n))).toFixed(n),sign=diff===0?'':diff<0?'−':'+';
 return '<div><span>'+name+'</span><b>'+value(sim)+'</b><span>'+value(actual)+'</span><small>'+sign+value(Math.abs(diff))+(unit?'p':'')+'</small></div>'
}
function compareClub87(rows,y,t){
 const ref=clubFigures87[y]?.[t],record=S.career.find(x=>x.y===y)?.standings?.find(x=>x.id===t);
 if(!ref||!record||!rows.length)return '';
 const [w,l,d,avg,hr,era,diff,r]=ref;
 const bat=rows.filter(x=>!pitStat(x.h)),pitch=rows.filter(x=>pitStat(x.h));
 const total=(a,k)=>sum(a,x=>x.h[k]||0);
 const ab=total(bat,'ab'),outs=total(pitch,'outs');
 if(!ab||!outs)return '';
 const metrics=compareLine87('승',record.w,w,0)+compareLine87('패',record.l,l,0)+compareLine87('무',record.d,d,0)+
  compareLine87('타율',total(bat,'h')/ab,avg/1000,3)+compareLine87('홈런',total(bat,'hr'),hr,0)+
  compareLine87('득점',record.rf,r,0)+compareLine87('실점',record.ra,r-diff,0)+compareLine87('득실차',record.rf-record.ra,diff,0)+
  compareLine87('ERA',27*total(pitch,'er')/outs,era/100,2);
 return '<details class="pastBook87 panel clubReview87"><summary>실제 구단 성적과 비교 <span>'+y+'년 '+esc(short(t,y))+'</span></summary>'+
 '<div class="compare87"><div><b>정규시즌</b><b>게임</b><b>KBO</b><b>차이</b></div>'+metrics+'</div>'+
 '<p class="subline">정규시즌 기준입니다. 실제 구단은 시즌 도중 이적한 선수의 소속별 기록을 포함합니다.</p></details>'
}
function compareRunning90(bats,arms,y,pa,total,line){
 if(!bats.some(x=>x.h.seen90)||!runBook90[y]||!pitchPace90[y])return '';
 const [gdp,sb,cs,oob,pko]=runBook90[y].total;
 const steals=total(bats,'sb'),attempts=steals+total(bats,'cs');
 const pitches=total(arms,'np90'),starts=total(arms,'gs');
 const trend=[87.24653,85.62778,86.08681,86.27361][y-2023];
 return line('타석당 투구',pitches/pa,pitchPace90[y].pace,2)+
  line('선발 평균 구수',total(arms,'startNP90')/starts,trend,1)+
  line('병살타',total(bats,'gdp'),gdp,0)+
  line('도루 시도',attempts,sb+cs,0)+line('도루',steals,sb,0)+
  line('성공률',100*steals/attempts,100*sb/(sb+cs),1,'%')+
  line('주루사',total(bats,'oob90'),oob,0)+line('견제사',total(bats,'pko90'),pko,0)
}
function compareLeague87(rows,y){
 const ref=y===2026&&typeof form26Data87!=='undefined'?form26Data87.lg:leagueRates87[y];
 if(!ref||!rows.length||!S.career?.some(x=>x.y===y))return '';
 const bats=rows.filter(x=>!pitStat(x.h)),arms=rows.filter(x=>pitStat(x.h));
 const total=(a,k)=>sum(a,x=>x.h[k]||0);
 const ab=total(bats,'ab'),pa=total(bats,'pa'),outs=total(arms,'outs');
 if(!ab||!pa||!outs)return '';
 const h=total(bats,'h'),bb=total(bats,'bb'),tb=total(bats,'tb');
 const line=compareLine87;
 const both=(k,n)=>line(k==='bb'?'볼넷률':k==='k'?'삼진율':'홈런율',100*total(bats,k)/pa,100*ref[k],n,'%');
 const metrics=line('타율',h/ab,ref.avg,3)+line('출루율',(h+bb+total(bats,'hbp'))/Math.max(1,pa-total(bats,'sac')),ref.obp,3)+line('장타율',tb/ab,ref.slg,3)+
  line('OPS',(h+bb+total(bats,'hbp'))/Math.max(1,pa-total(bats,'sac'))+tb/ab,ref.obp+ref.slg,3)+both('hr',2)+both('bb',1)+both('k',1)+
  line('ERA',27*total(arms,'er')/outs,ref.era,2)+line('WHIP',3*(total(arms,'h')+total(arms,'bb'))/outs,ref.whip,2)+
  compareRunning90(bats,arms,y,pa,total,line);
 return '<details class="pastBook87 panel"><summary>리그 평균 비교 <span>'+y+'년 KBO</span></summary>'+
  '<div class="compare87"><div><b>정규시즌</b><b>게임</b><b>실제</b><b>차이</b></div>'+metrics+'</div>'+
  '<p class="subline">주루·병살은 리그 합계입니다. 선발 투구 수는 2023~2026년 중계 자료에서 계산했습니다. 개인 기록 합산과 구단 집계는 차이가 있을 수 있습니다. 비율 차이는 %p입니다.</p></details>'
}
