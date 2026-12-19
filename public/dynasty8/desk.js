'use strict';
const priorities=[['balanced','균형'],['now','즉시 전력'],['future','성장 기대']];
function askDelegate(style='balanced'){
 if(S.phase!=='off'||draft().done||turn()?.[0]!==S.team)return;
 const n=draft().queue.slice(draft().pick).filter(q=>q[0]===S.team).length;
 const {p,recorded}=draftDecision89(candidates(),S.team,style);
 if(!p)return;
 dlg('부단장에게 남은 지명 맡기기',
 '<div class="stack"><div class="two">'+metric('지명 완료',myPicks().length+'명')+metric('남은 지명권',n+'장')+'</div>'+
 seg(priorities,'priority',style)+
 '<div class="brief">'+muted(recorded?'이번 순번 지명 예정 · 실제 지명 우선':S.timeline89?'이번 순번 지명 예정 · 스카우트 선택':'이번 순번 지명 예정')+'<div class="spread gap"><strong>'+pos(p)+' '+esc(p.name)+'</strong>'+grade(p.grade)+'</div><p>'+esc(p.school||'')+' · 현재 '+p.ov+' · '+scoutRole85(p)+'</p></div>'+
 (S.timeline89&&draft().guide86?'<p>구단과 라운드가 같은 실제 지명 선수를 우선합니다. 선점이나 자격 제한으로 불가능하면 스카우트가 선택합니다. 놓친 상위 후보는 다음 라운드에서 다시 평가합니다.</p>':draft().guide86?'<p>첫해에는 당시 지명 선수를 우선합니다. 해당 선수가 이미 지명됐거나 기록이 없을 때만 선택한 방침을 적용합니다.</p>':'<p>관심 선수와 부족한 포지션을 우선 검토합니다. 이미 지명한 선수는 유지하고 올해 남은 순번만 자동 지명합니다.</p>')+
 btn('남은 지명 확정 · '+n+'장','delegate',style,'primary full')+btn('직접 지명 계속','close','','plain')+'</div>')
}
function openProtection(){
 const {p}=offerState,n=protectCount(p);
 offerState.guard={style:S.pending?.guard?.style||'balanced',manual:new Map(S.pending?.guard?.manual||[])};
 dlg('보호선수 명단',
 '<div class="spread mb"><strong>'+esc(p.name)+' · '+p.group+'등급</strong>'+badge('보호 '+n+'인','blue')+'</div>'+
 seg(priorities,'planStyle',offerState.guard.style)+
 '<div class="spread gap">'+btn('부단장에게 맡기기','plan','','faint')+btn('직접 선택 초기화','unpin','','plain small link')+'</div>'+
 '<p id="planInfo" role="status" class="subline"></p>'+
 '<div class="guardTools"><input type="search" id="nameGuard" placeholder="이름 검색" aria-label="보호선수 검색"><select aria-label="보호 상태" id="showGuard"><option value="all">전체 명단</option><option value="yes">보호</option><option value="no">미보호</option><option value="pin">직접 선택</option></select></div>'+
 '<div class="protect">'+protectable(S.team).map(q=>'<label><input type="checkbox" value="'+esc(q.id)+'">'+pos(q)+'<b>'+esc(q.name)+'</b><small></small><small class="end">'+q.ov+' / '+scoutGrade85(q)+'</small></label>').join('')+'</div>'+
 '<div class="guardEnd"><p id="preview" aria-live="polite"></p><div class="spread"><strong id="count"></strong>'+btn('보상 확정','sign','','primary')+'</div></div>');
 if(S.pending?.guard?.checked){for(let el of boxes())el.checked=S.pending.guard.checked.includes(el.value);updateGuard()}else fillPlan()
}
const boxes=()=>[...modal.querySelectorAll('.protect input')];
function fillPlan(){
 const {p,guard:g}=offerState;
 const manual=on=>[...g.manual].filter(a=>a[1]===on).map(a=>a[0]);
 let ids=protectionPlan(protectCount(p),g.style,manual(true),manual(false));
 if(!ids){$('planInfo').textContent='고정된 선택을 일부 바꾸거나 초기화해 주세요.';return}
 for(let el of boxes())el.checked=ids.includes(el.value);
 updateGuard()
}
function updateGuard(){
 let {p,guard:g}=offerState,ids=boxes().filter(el=>el.checked).map(el=>el.value),n=protectCount(p),diff=n-ids.length;
 let q=protectable(S.team).find(q=>!ids.includes(q.id)),move=q&&(q.ov>=60||publicRating85(q,p.oldTeam)>=78);
 $('planInfo').textContent='단장 픽·겨울 훈련생 우선 보호 · 직접 선택 '+g.manual.size+'명 고정';
 $('count').textContent=ids.length+' / '+n+'명';
 modal.querySelector('[data-do=sign]').disabled=!!diff;
 $('preview').textContent=diff?Math.abs(diff)+'명 '+(diff>0?'추가 선택 또는 부단장에게 맡기기':'보호 해제 필요'):short(p.oldTeam)+' 예상 보상　'+(move?q.name+' + ':'')+fmt(charge(p,S.team,!!move))+'억';
 $('preview').classList.toggle('risk',!!(!diff&&move&&(q.ov>=75||watched(q))));
 if(S.pending){
  const snapshot={manual:[...g.manual],style:g.style,checked:ids};
  if(JSON.stringify(S.pending.guard)!==JSON.stringify(snapshot)){S.pending.guard=snapshot;save()}
 }
 let view=$('showGuard').value;
 for(let el of boxes()){
  let row=el.parentElement,pin=g.manual.has(el.value);
  row.querySelector('small').textContent=pin?'고정':'';
  row.hidden=!row.querySelector('b').textContent.includes($('nameGuard').value.trim())||(view==='pin'&&!pin)||(view==='yes'&&!el.checked)||(view==='no'&&el.checked)
 }
}
document.addEventListener('input',e=>{
 let el=e.target;if(el.matches('.protect input')){offerState.guard.manual.set(el.value,el.checked);updateGuard()}
 if(el.id==='nameGuard')updateGuard()
});
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 let k=b.dataset.key;
 switch(b.dataset.do){
  case 'priority':askDelegate(k||'balanced');break;
  case 'delegate':{
   let picks=delegateDraft(k);close();navigate('draft');
   if(picks.length)notify('위임 지명 완료 · '+picks.length+'명');break
  }
  case 'planStyle':offerState.guard.style=k;modal.querySelectorAll('[data-do=planStyle]').forEach(a=>a.classList.toggle('on',a===b));fillPlan();break;
  case 'plan':fillPlan();break;
  case 'unpin':offerState.guard.manual.clear();$('nameGuard').value='';$('showGuard').value='all';fillPlan();break;
  case 'quota':{
   const old=S.faMode;S.faMode=k;setQuota();
   if((S.signed[S.team]||0)>S.quota){
    S.faMode=old;setQuota();settings();
    $('modal').querySelector('.brief')?.insertAdjacentHTML('beforeend','<p class="bad gap" role="alert">올해 영입 인원이 선택한 한도를 넘었습니다. 다음 시즌에 변경할 수 있습니다.</p>');
    break
   }
   save();render();settings();break
  }
 }
});
let board={},comparison=[],statsDir=-1;
function resetBoard(){board={order:'',dir:-1,pos:'',club:'',stars:false,depth:false};statsDir=-1}
function selectBox(id,name,arr,value){
 return '<select id="'+id+'" aria-label="'+name+'">'+arr.map(([k,v])=>'<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'
}
function columns(kind){
 return [['name','선수'],['pos','포지션'],['ov','현재'],...(kind==='draft'?[['scout','추천'],['school','출신교']]:kind==='team'?[['pot','추천'],['club','구단'],['salary','연봉'],['years','잔여'],['war','WAR']]:[['price',kind==='foreign'?'만 $':'연봉'],['club',kind==='foreign'?'출신':'원소속'],...(kind==='fa'?[['group','등급']]:[]),['pot','추천'],['war','WAR']]),['age','나이']]
}
function filters(type=''){
 let kind=page==='market'?mode:page;
 let items=type==='foreign'?[['all','전체'],['KBO','KBO'],['MLB','MLB 유망주'],...(S.y>=2026?[['asia','아시아']]:[])]:[['all','전체'],['pitch','투수'],['bat','타자'],...(page==='draft'?[['college','대학']]:type==='fa'?[['noPlayer','선수 보상 없음']]:type==='free'?[['released','올해 방출']]:[])];
 board.order||=kind==='draft'?'scout':'ov';
 return '<div class="finder"><div class="spread">'+seg(items,'filter',selection)+btn(board.stars?'★ 관심':'☆ 관심','stars','',board.stars?'faint smallBtn':'smallBtn')+'</div>'+
 '<div class="controls"><input type="search" placeholder="선수 검색" aria-label="선수 검색" id="search" value="'+esc(search)+'">'+selectBox('posFilter','포지션',[['','전 포지션'],...Object.keys(posLabels).filter(k=>!['CL','SU','MR','LR'].includes(k)).map(k=>[k,k])],board.pos)+
 (kind==='fa'?selectBox('clubFilter','원소속 구단',[['','전 구단'],...ids().filter(t=>t!==S.team).map(t=>[t,short(t)])],board.club):'')+
 '<div class="order">'+selectBox('orderBy','정렬 기준',columns(kind),board.order)+btn(board.dir===1?'↑':'↓','direction','','plain')+'</div></div><div id="tray">'+tray()+'</div></div>'
}
function matches(p){
 return (!board.stars||S.watch.includes(p.id))&&(!board.pos||board.pos!=='DH'&&natural82(p,board.pos)||board.pos===p.pos||board.pos==='OF'&&role(p)==='OF')&&(!board.club||p.oldTeam===board.club)&&
 [p.name,p.school,biographic87(p).school,biographic87(p).hand].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase())&&(selection==='all'||selection==='pitch'&&P(p)||selection==='bat'&&!P(p)||selection==='college'&&college(p)||selection==='noPlayer'&&!protectCount(p)||selection==='released'&&p.released===S.y||selection==='asia'&&p.asia||selection==='KBO'&&p.marketDepth89&&!p.asia||selection===p.origin)
}
const watched=p=>S.watch.includes(p.id);
function clubOf(p){return ids().find(t=>S.teams[t].includes(p))||p.oldTeam}
function comparisonSort(a,b,dir){
 if(a==null||b==null)return a==null?b==null?0:1:-1;
 return dir*(typeof a==='number'?a-b:String(a).localeCompare(String(b),'ko'))
}
function deskRows(kind){
 let d=kind==='draft',f=kind==='foreign',r=kind==='team',clubs=new Map();
 if(r)for(let t of ids())for(let p of S.teams[t])clubs.set(p,short(t));
 let rows=(d?candidates():r?team==='*'?[...clubs.keys()]:S.teams[team]:catalog).filter(p=>!f||!renewal82(p)).filter(p=>kind!=='fa'||p.oldTeam!==S.team).filter(matches);
 if(!rows.length&&kind==='fa'&&!search&&!board.stars&&!board.pos)return empty('현재 협상 가능한 외부 FA가 없습니다.');
 if(!rows.length)return empty(board.stars?'조건에 맞는 관심 선수가 없습니다. 이름을 눌러 ★를 추가하세요.':'해당 조건에 맞는 선수가 없습니다.');
 const value=(p,k)=>k==='pot'?ceiling82(p):k==='war'?p.last?.war:k==='club'?r?clubs.get(p):f?p.origin:p.oldTeam?short(p.oldTeam):'':k==='price'?f?dollars(p):asking(p):p[k];
 let key=board.order;
 rows.sort((a,b)=>comparisonSort(value(a,key),value(b,key),board.dir)||byOV(a,b));
 let fields=d?['name','ov','scout']:r?['name','ov','pot','age','salary','years','war']:['name','ov','price'];
 let labels=Object.fromEntries(columns(kind));
 const header=fields.map(k=>btn(labels[k]+(key===k?(board.dir>0?' ↑':' ↓'):''),'order',k,'plain '+(key===k?'link':'')));
 if(!r)header.push('');
 return table(header,rows.map(p=>{
  let reason=r||d?'':offerLimit84(p),detail=d?(p.school||'미상')+' · '+p.age+'세'+(p.ageEstimated?' 추정':''):r?clubs.get(p)+' · #'+(p.jersey??'–'):f?(p.return85?'KBO 복귀':p.origin)+(p.replay?' · 역대 '+p.classYear:''):p.group?value(p,'club')+' · '+p.group:(p.oldTeam?short(p.oldTeam)+' · ':'')+(p.released===S.y?'방출':p.undrafted?'육성':'미계약');
  if(!(d&&key==='age')&&!fields.includes(key)&&!['club','school','group','pos'].includes(key))detail+=' · '+labels[key]+' '+(key==='pot'?scoutGrade85(p):value(p,key)??'–');
  let cells=[player({...p,name:(watched(p)?'★ ':'')+p.name},(p.plan?'◆ '+(p.plan.level==='pick'?'단장 픽':'추천')+' · ':'')+detail),'<b>'+p.ov+'</b>'];
  if(kind==='fa'||kind==='free'&&p.history?.length)cells[0]+=miniHistory86(p);
  if(r)cells.push(grade(scoutGrade85(p)),p.age,wageDisplay89(p.salary)+'억',p.years+'년',p.last?fmt(p.last.war):'–');
  else if(d)cells.push('<div class="range">'+grade(scoutGrade85(p))+'<small>'+shortRole85(p)+'</small></div>',btn(p.paths83?'투타 선택':'지명','take',p.id,'faint smallBtn'));
  else cells.push(f?'<span class="dealUSD86">'+asking(p)+'만 $<small>'+Number((asking(p)*.13).toFixed(2))+'억 원</small></span>':fmt(asking(p))+'억',btn(reason?(S.talks[p.id]?.closed?'결렬':'제한'):S.talks[p.id]?.counter?'역제안':'협상','offer',p.id,'smallBtn '+(reason?'':'faint')));
  return tr(cells,comparison.some(q=>q.id===p.id))
 }),'listTable')
}
function draftRows(){return deskRows('draft')}
function marketRows(){return deskRows(mode)}
function rosterRows(){return deskRows('team')}
function roster(){
 team=team||S.team;
 let head='<div class="spread"><h1>선수단</h1>'+selectBox('team','구단',[['*','리그 전체'],...ids().map(t=>[t,nm(t)])],team)+'</div>';
 if(team==='*')board.depth=false;
 return '<div class="stack">'+head+(team==='*'?'':seg([['list','선수 목록'],['room','1·2군 / 육성'],['depth','포지션 뎁스']],'rosterView',board.room86?'room':board.depth?'depth':'list'))+
 (board.room86&&team!=='*'?squadRoom86(team):board.depth?depthBoard():'<section class="panel flush">'+filters()+'<div id="rows">'+rosterRows()+'</div></section>')+'</div>'
}
function depthBoard(){
 const data=analysis82(team),roles=lineup82(team).roles;
 return '<div class="cards">'+[...pitch82,...field82].map(r=>{
  let {players,rank,gap,missing}=data.find(x=>x.r===r);
  let bench=S.teams[team].filter(p=>!roles.has(p)&&P(p)===pitch82.includes(r)&&cost82(p,r)<=2).sort((a,b)=>b.ov-cost82(b,r)-a.ov+cost82(a,r));
  const row=(p,sub)=>'<div class="line">'+player(p,(sub?'후보':p.plan?'◆ 단장 지정':'주전')+(cost82(p,r)?' · 전환 −'+cost82(p,r):''))+'<b>'+(p.ov-cost82(p,r))+'</b></div>';
  return panel(title(posLabels[r]+' · '+rank+'위',badge(missing?'전환 기용':gap>2?'보강 검토':'적정',missing||gap>2?'yellow':'blue'))+
  (players.map(p=>row(p,false)).join('')||muted('공석'))+(bench.length?'<details class="gap"><summary>백업 후보 '+bench.length+'명</summary>'+bench.map(p=>row(p,true)).join('')+'</details>':muted('백업 부족')))
 }).join('')+'</div>'
}
function recent(p){return compactHistory86(p)}
function tray(){
 return comparison.length?'<div class="spread comparebar"><span>'+comparison.map(p=>btn(esc(p.name)+' ×','drop',p.id,'plain small')).join('　')+'</span>'+btn('비교 '+comparison.length+'/2','compare','','smallBtn faint',comparison.length!==2)+'</div>':''
}
function actions(p){
 let selected=comparison.some(q=>q.id===p.id);
 return '<div class="two gap">'+btn(watched(p)?'★ 관심 해제':'☆ 관심 등록','watch',p.id,watched(p)?'faint':'')+btn(selected?'비교에서 빼기':comparison.length===1?'두 선수 비교':'비교에 추가','pair',p.id)+'</div>'
}
function comparePlayers(){
 let [a,b]=comparison;
 const rows=[['구단',p=>clubOf(p)?short(clubOf(p)):p.school||p.origin||'–'],['포지션',p=>p.pos],['나이',p=>p.age],['현재',p=>p.ov],['추천',p=>scoutGrade85(p)+' · '+scoutRole85(p)],['최근 WAR',p=>p.last?fmt(p.last.war):'–'],['게임 누적 WAR',p=>p.history?.length?fmt(sum(p.history,h=>h.war||0)):'–'],['연봉 / 희망액',p=>p.foreign?cashUSD86(dollars(p)):fmt(p.status==='free'?asking(p):p.salary)+'억']];
 if(P(a)===P(b))for(let [n,k] of tools82(a))rows.push([n,p=>skill82(p,k)[0]]);
 dlg('선수 비교',table(['항목',esc(a.name),esc(b.name)],rows.map(([l,fn])=>tr([l,...comparison.map(p=>esc(fn(p)))])))+comparison.map(p=>'<div class="gap">'+player(p)+recent(p)+'</div>').join('')+btn('비교 비우기','clearCompare','','full gap'))
}
function reorder(k){
 board.dir=k===board.order?-board.dir:['name','pos','school','group','club','age'].includes(k)?1:-1;
 board.order=k;render()
}
function refreshList(){
 if($('tray'))$('tray').innerHTML=tray();
 if($('rows')){
  let old=$('rows').firstElementChild;
  let x=old.scrollLeft,y=old.scrollTop;
  $('rows').innerHTML=deskRows(page==='market'?mode:page);
  $('rows').firstElementChild.scrollTo(x,y)
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 let k=b.dataset.key;
 switch(b.dataset.do){
  case 'order':reorder(k);break;
  case 'direction':reorder(board.order);break;
  case 'stars':board.stars=!board.stars;render();break;
  case 'rosterView':board.room86=k==='room';board.depth=k==='depth';render();break;
  case 'watch':S.watch=S.watch.includes(k)?S.watch.filter(x=>x!==k):[...S.watch,k];save();refreshList();profile(k);break;
  case 'pair':{
   let p=lookup(k);if(!p)break;
   if(comparison.some(q=>q.id===k))comparison=comparison.filter(q=>q.id!==k);
   else comparison=[...comparison.slice(-1),p];
   close();refreshList();if(comparison.length===2)comparePlayers();else if(comparison.length)notify('비교할 두 번째 선수를 선택하세요.');break
  }
  case 'drop':comparison=comparison.filter(p=>p.id!==k);refreshList();break;
  case 'compare':comparePlayers();break;
  case 'clearCompare':comparison=[];close();refreshList();break
 }
});
document.addEventListener('change',e=>{
 let {id,value}=e.target;
 if(id==='showGuard')updateGuard();
 if(id==='posFilter'){board.pos=value;render()}
 if(id==='clubFilter'){board.club=value;render()}
 if(id==='orderBy')reorder(value);
 if(id==='reportTeam'){reviewTeam=value;render()}
});
let reviewTeam='';
function moments(r){
 return r.highlights?.length?panel(title('기억할 순간',badge('MILESTONES','yellow'))+r.highlights.map(x=>'<div class="line"><div><strong class="block">'+esc(x.title)+'</strong>'+muted(x.detail)+'</div>'+badge(esc(x.name),'blue')+'</div>').join('')):''
}
function quotaUI(){
 return '<div class="brief"><h3>외부 FA 영입 한도</h3><div class="gap">'+seg([['fixed','2명 고정'],['official','연도별 한도']],'quota',S.faMode)+'</div><p class="subline">'+S.y+'년 외부 영입 '+(S.signed[S.team]||0)+' / '+S.quota+'명</p>'+muted('2016~2027년은 해당 연도 승인 인원 기준, 그 외 시즌은 게임 내 신청 인원 기준입니다. 기존 계약은 유지됩니다.')+'</div>'
}
function competition(p){
 let bid=teamBid(p);
 return bid?'<div class="brief gap">'+muted('경쟁 구단 제안')+'<strong>'+short(bid.t)+' · '+bid.years+'년 '+fmt(bid.years*bid.price)+'억</strong></div>':''
}
