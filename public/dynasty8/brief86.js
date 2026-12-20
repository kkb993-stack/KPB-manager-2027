'use strict';
function draftAdvice86(){
 const needs=analysis82().filter(x=>x.r!=='DH');
 const rank=p=>.76*entryOpinion85(p,S.team)+.24*p.ov;
 const list=candidates().slice().sort((a,b)=>rank(b)-rank(a)||b.ov-a.ov);
 const fit=(p,r)=>natural82(p,group82(r))||p.paths83?.some(k=>natural82({pos:k},group82(r)));
 const need=needs.find(n=>list.some(p=>fit(p,n.r)));
 const specialist=need?list.find(p=>fit(p,need.r)):null;
 return {needs,need,specialist,star:list[0]}
}
function briefing86(waiting=false){
 const {needs,need,specialist,star}=waiting?{needs:analysis82().filter(x=>x.r!=='DH')}:draftAdvice86();
 const needLine=n=>{
  const text=n.missing?'전문 자원이 부족합니다.':n.gap>0?'리그 평균보다 '+fmt(n.gap)+'점 낮습니다.':n.age?'세대교체에 대비할 때입니다.':'선수층을 보강할 만합니다.';
  return '<b>'+posLabels[n.r]+' '+n.rank+'위</b> · '+text
 };
 const primary=waiting?needs[0]:need||needs[0];
 let message='<p>단장님, '+needLine(primary)+'</p>';
 if(!waiting&&draft().guide86){
  const q=recordedPick86(candidates());
  message+=q?'<div class="spread">'+muted(S.timeline89?'당시 지명 후보':'첫해 실제 지명 우선')+btn(esc(q.name)+' 기록 보기 ›','profile',q.id,'plain link smallBtn')+'</div>':muted('실제 지명 후보가 없어 스카우트 의견으로 대체합니다.')
 }
 if(S.timeline89&&S.y===2027)message+=muted(draft().open91?'실제 지명 우선은 2026년까지입니다. 올해부터 스카우트 판단을 따릅니다.':'실제 지명 우선은 2026년까지입니다. 올해부터 시대별 지명과 스카우트 판단을 따릅니다.');
 const candidate=(p,key,detail)=>'<div><small>'+key+'</small>'+player(p,detail)+'<b>'+scoutGrade85(p)+'</b></div>';
 let picks=star?'<div class="best86">'+(specialist&&specialist!==star?candidate(specialist,'보강 추천',posLabels[primary.r]+' 후보'):'')+
   candidate(star,star===specialist?'보강 추천 · 종합 1순위':'잔여 종합 1순위',shortRole85(star))+'</div>':'';
 return '<section class="briefing86"><div class="spread"><strong>전력분석팀장 보고</strong>'+btn('구단 전력 ›','read82','','plain link smallBtn')+'</div>'+
  message+(waiting?muted('다음 보강 후보　'+needs.slice(1,3).map(label82).join(' · ')):picks)+'</section>'
}
