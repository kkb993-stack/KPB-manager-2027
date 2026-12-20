'use strict';
// Advance only the real queue. Waiting, playback and skip all share autoPick's stop conditions.
let timer85=null;
function rivalTurn85(){
 return !!(S&&S.phase==='off'&&!draft().done&&turn()&&turn()[0]!==S.team)
}
function stopRelay85(){clearTimeout(timer85);timer85=null}
function rivalRow85(x){
 return '<div class="pickRow85'+(x.team===S.team?' ours':'')+'"><div class="seq85"><small>'+(x.stage87||roundName(x.round))+'</small><b>'+(x.stage87&&!x.overall87?'·':x.overall87||x.no)+'</b></div>'+
  crest84(x.team,S.y)+'<span>'+short(x.team)+'</span>'+player(x,x.school||'')+(watched(x)?'<b class="star85">★</b>':'')+'</div>'
}
function lastRivals85(){
 const hist=draft().history,prev=hist.findLastIndex(x=>x.team===S.team);
 const rivals=hist.slice(prev+1);
 if(!rivals.length)return '';
 return '<details class="recent85"><summary>직전 타 구단 지명 '+rivals.length+'명 <span>'+esc(rivals.slice(-2).map(x=>short(x.team)+' '+x.name).join(' · '))+'</span></summary>'+
  rivals.map(rivalRow85).join('')+'</details>'
}
function draftStage85(){
 const d=draft(),[team,r]=turn(),waiting=d.queue.slice(d.pick),mine=waiting.findIndex(q=>q[0]===S.team);
 const live=timer85!=null,history=d.history.slice().reverse(),latest=history[0];
 const next=waiting.slice(1,6).map(([t,round],i)=>'<div class="'+(t===S.team?'ours':'')+'">'+crest84(t,S.y)+'<span>'+short(t)+'</span><small>'+displayPick87(d.pick+i+1).replace('전체 ','')+'</small></div>').join('');
 const watch=btn(live?'일시정지':'자동 중계','relayPlay85','','faint');
 return '<div class="relay85"><section><div class="onClock85" style="--onclock:'+club84(team,S.y).color+'">'+
  '<div><div class="eyebrow85">'+S.y+(d.open91?' 전면 드래프트　/　':' DRAFT　/　')+(pickInfo87(d.pick).stage87||(r?r+'라운드':'연고 1차'))+'</div><h1>'+nm(team)+'</h1><strong>'+(r?displayPick87(d.pick)+' ':'')+'지명 중</strong></div>'+crest84(team,S.y,true)+'</div>'+
  '<div class="pickOrder85">'+next+'</div><div class="relayPanel85">'+
  '<div class="spread"><b>'+short(S.team)+' 단장</b>'+muted(mine<0?'우리 구단 지명 완료':mine+'명 뒤 · '+displayPick87(d.pick+mine))+'</div>'+
  '<div class="relayKeys85">'+btn('한 명씩 보기','relayOne85')+watch+'</div>'+
  btn((mine<0?'마지막 순위까지':'내 차례까지')+' 건너뛰기 '+ico('arrow'),'relaySkip85','','primary full')+
  '<small>우리 구단 지명권은 자동으로 사용하지 않습니다.</small></div>'+
  (mine>=0&&!live?briefing86(true):'')+
  (latest?'<div class="justPicked85" aria-live="polite"><small>방금 지명한 선수</small>'+rivalRow85(latest)+'</div>':'')+
  '</section><section class="panel"><div class="spread"><h2>지명 결과</h2>'+muted(d.history.length+'명 · 최신순')+'</div>'+
  (history.length?history.map(rivalRow85).join(''):empty('첫 번째 지명을 기다리고 있습니다.'))+'</section></div>'
}
function stepRelay85(limit,play=false){
 stopRelay85();
 if(!rivalTurn85()||page!=='draft'||modal.open||S.pending||S.receiving)return;
 const season=S,d=draft(),before=d.pick;
 autoPick(limit);
 if(d.pick!==before||d.done)save();
 if(play&&rivalTurn85()){
  timer85=setTimeout(()=>{
   if(S!==season||S.draft!==d||document.hidden||page!=='draft'||modal.open){
    stopRelay85();if(S===season&&S.draft===d&&page==='draft')render();return
   }
   stepRelay85(1,true)
  },1450)
 }
 if(!rivalTurn85()){
  const pos=board.pos;resetBoard();if(!d.open91)board.pos=pos;mode='all';selection='all';search='';draftLog=false;window.scrollTo(0,0);
  notify(d.done?'드래프트가 끝났습니다.':short(S.team)+' 지명 차례입니다.')
 }
 render()
}
document.addEventListener('click',event=>{
 const action=event.target.closest('button[data-do]')?.dataset.do;
 if(action==='relaySkip85')stepRelay85(Infinity);
 if(action==='relayOne85')stepRelay85(1);
 if(action==='relayPlay85'){
  if(timer85!=null){stopRelay85();render()}else stepRelay85(1,true)
 }
 if(timer85!=null&&['profile','settings','saves'].includes(action)){stopRelay85();if(page==='draft')render()}
});
