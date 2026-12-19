'use strict';
// Combine appearances only at a strict, immutable career boundary.
// Career WAR remains entirely simulated. No missing historical WAR is imputed.
function resumeTotals88(p){
 const start=S.startYear??S.y;
 const old=p.draftYear||p.replay||p.classYear?[]:
  statsHistory86(p,true,true).concat(earlierYears88(p)).map(x=>x.h).filter(h=>h.g>0&&h.y<start);
 const live=(p.history||[]).filter(h=>h.g>0&&h.y>=start);
 const total=items=>{
  const b=items.filter(h=>h.pa!=null&&h.pa>0),a=items.filter(h=>h.outs!=null||h.ip!=null||h.unknownPitchRole);
  const add=(rows,k)=>sum(rows,h=>Number.isFinite(h[k])?h[k]:0);
  return {h:add(b,'h'),hr:add(b,'hr'),rbi:add(b,'rbi'),pa:add(b,'pa'),w:add(a,'w'),sv:add(a,'sv'),k:add(a,'k'),
   hold:add(a,'hold'),ip:sum(a,h=>h.outs??Math.round((h.ip||0)*3)),years:new Set(items.map(h=>h.y)).size}
 };
 const rows=old.concat(live);
 const clubs=new Set(rows.map(h=>h.team));
 const first=rows.length?Math.min(...rows.map(h=>h.y)):null;
 const last=rows.length?Math.max(...rows.map(h=>h.y)):null;
 return {first,last,clubs,past:total(old),game:total(live),overall:total(rows)}
}
const marks88={h:[500,1000,1500,2000,2500,3000],hr:[100,200,300,350,400,450,500,550,600],rbi:[500,1000,1500,2000],
 w:[50,100,150,180,200,250,300],k:[500,1000,1500,2000,2500,3000],sv:[50,100,150,200,250,300,350,400,450,500],hold:[50,100,150,200,250,300]};
const markLabels88={h:'안타',hr:'홈런',rbi:'타점',w:'승',k:'탈삼진',sv:'세이브',hold:'홀드',ip:'이닝'};
function recordMilestones88(p){
 const last=p.history?.find(h=>h.y===S.y);
 if(!last?.g)return [];
 const record=resumeTotals88(p),now=record.overall;
 const keys=last.pa!=null?['h','hr','rbi']:['w','sv','hold','k'];
 return keys.flatMap(k=>marks88[k].filter(m=>now[k]>=m&&now[k]-(last[k]||0)<m)
  .map(m=>({k,m,key:p.id,team:last.team,p,year:last.y,before:record.past[k],game:record.game[k]})))
}
function lifetimeTable88(p){
 if(!p||p.replay&&!p.history?.length)return '';
 const {first,last,past,game,overall}=resumeTotals88(p);
 if(!overall.years)return '';
 const entries=[];
 if(overall.pa>0)entries.push('h','hr','rbi');
 if(overall.ip||overall.k||overall.w)entries.push('ip','w','k',...(overall.sv?['sv']:[]),...(overall.hold?['hold']:[]));
 if(!entries.length)return '';
 const number=(k,v)=>k==='ip'?ipText(v):v.toLocaleString('ko-KR');
 const target=entries.filter(k=>marks88[k]).map(k=>{
  const threshold=marks88[k].find(m=>m>overall[k]);
  if(!threshold||overall[k]<threshold*.8)return;
  return {k,threshold,left:threshold-overall[k]}
 }).filter(Boolean).sort((a,b)=>a.left/a.threshold-b.left/b.threshold)[0];
 const brief=target&&p.status!=='retired'?'<p class="next88">통산 '+number(target.k,target.threshold)+markLabels88[target.k]+'까지 <b>'+target.left+markLabels88[target.k]+'</b></p>':'';
 const body=entries.map(k=>'<tr><th scope="row">'+markLabels88[k]+'</th><td>'+(past.years?number(k,past[k]):'—')+'</td><td>'+(game.years?number(k,game[k]):'—')+'</td><td>'+number(k,overall[k])+'</td></tr>').join('');
 return '<details class="lifetime88 gap"><summary>통산 기록 <span>'+first+(last!==first?'–'+last:'')+' · '+overall.years+'시즌</span></summary>'+
  '<table><thead><tr><th>정규시즌</th><th>취임 전</th><th>게임</th><th>통산</th></tr></thead><tbody>'+body+'</tbody></table>'+
  brief+'<p>취임 전은 실제 KBO 기록, 게임은 '+(S.startYear||S.y)+'년부터 직접 진행한 기록입니다. 해외·2군·포스트시즌은 제외합니다.</p></details>'
}
function honor88(p,hist,team,war){
 if(!S.data88||p.replay||p.foreign||p.past88||!hist.length||!team||p.moved)return;
 const {first,last,past,overall,clubs}=resumeTotals88(p);
 if(!past.years||clubs.size!==1||!clubs.has(team)||overall.years<10)return;
 for(const [key,min] of [['h',2000],['hr',350],['w',180],['k',2000],['sv',250]]){
  if(overall[key]<min)continue;
  return {id:p.id,name:p.name,pos:p.pos,team,war,seasons:overall.years,first,last,jersey:p.jersey,awards:p.awards||[],retired:S.y,
   actualSeasons88:past.years,mark88:overall[key].toLocaleString('ko-KR')+markLabels88[key]}
 }
}
function milestonesBook88(rows,t){
 if(!S.startYear||S.phase!=='result'||!rows.length||rows[0].h?.y!==S.y)return '';
 const distinct=[...new Set(rows.filter(x=>x.h.g&&(!t||x.h.team===t)).map(x=>x.p))];
 const achievements=distinct.flatMap(recordMilestones88).sort((a,b)=>b.m-a.m);
 if(!achievements.length)return '';
 const items=achievements.map(({p,k,m,before,game,team})=>'<li>'+btn(esc(p.name),'profile',p.id,'plain')+
  '<span>'+esc(short(team))+' · '+m.toLocaleString('ko-KR')+markLabels88[k]+'</span><small>'+before.toLocaleString('ko-KR')+' + '+game.toLocaleString('ko-KR')+'</small></li>').join('');
 return '<details class="winter88 milestones88 gap"><summary>통산 기록 달성 <span>'+achievements.length+'건</span></summary><p>취임 전 기록과 게임 누적 기록을 더했습니다.</p><ol>'+items+'</ol></details>'
}
