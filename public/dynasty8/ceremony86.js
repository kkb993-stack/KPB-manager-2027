'use strict';
// Presentation only. The signed contract snapshot and induct() own the outcomes.
function ceremonyClub86(t,y,full=false){
 if(!Object.prototype.hasOwnProperty.call(CLUBS,t))return '소속 미기록';
 return esc(full?clubName(t,y):short(t,y))
}
function ceremonyCrest86(t,y){
 if(Object.prototype.hasOwnProperty.call(CLUBS,t))return crest84(t,y);
 return '<span class="crest84" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="15" stroke="#8997ad" stroke-width="2"/><path d="M9 6Q21 18 9 30M27 6Q15 18 27 30" stroke="#8997ad" stroke-width="3" stroke-dasharray="1.6 2"/></svg></span>'
}
function ceremonyAmount86(n){
 return Number.isFinite(n)?String(+n.toFixed(1))+'억 원':'금액 미기록'
}

// Original pen and score sheet, drawn once per announcement.
function contractArt86(){
 return `<svg class="contractArt86" viewBox="0 0 180 146" aria-hidden="true" fill="none">
 <g transform="rotate(10 100 75)">
  <path fill="#03091e" opacity=".45" d="M48 24H146V145H48Z"/>
  <path fill="#8294ac" d="M42 19H141V140H42Z"/>
  <path fill="#e4eaf3" d="M36 13H135V134H36Z"/>
  <path fill="#fff" d="M36 13H135L36 98Z"/>
  <path stroke="#283951" stroke-width="4" d="M49 31H85"/>
  <path stroke="#8d9bab" stroke-width="2" d="M49 43H122M49 50H109M49 57H116M49 72H122M49 79H97M49 86H111M49 119H114"/>
  <path stroke="#1f4780" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M48 112Q78 83 68 101T56 115L78 103L73 113L87 107L84 111L99 107"/>
 </g>
 <g transform="translate(92 112) rotate(39)">
  <path d="M-8 -115Q0 -123 8 -115L7 -24L0 0L-7 -24Z" fill="#0c1a2b" stroke="#506379"/>
  <path d="M-7 -26H7L0 0Z" fill="#f9c54e"/>
  <path d="M-5 -27H0V-4Z" fill="#ffe9a3"/>
  <path d="M-4 -111V-40" stroke="#647185" stroke-width="3"/>
  <path d="M-9 -77H9M-8 -30H8M-8 -110H8M4 -110V-85" stroke="#ffc449" stroke-width="4"/>
 </g></svg>`
}
function marketLedger86(deals,y,mine,complete=false){
 const ownDeals=[],rest=[];
 const people=typeof faPeople87==='function'&&S?.teams?faPeople87():null;
 for(const d of deals)(d.t===mine||d.from===mine?ownDeals:rest).push(d);
 function line(d){
  const stay=d.from===d.t,home=d.t===mine;
  const destination=ceremonyClub86(d.t,y),from=ceremonyClub86(d.from,y);
  const tag=stay?'잔류':home?'영입':'이적';
  const terms=[posLabels[d.pos]||d.pos,d.group==='일반'?'일반 FA':d.group?d.group+'등급':'FA'].filter(Boolean).join(' · ');
  const signing=people&&faLine87(d,false,y,people,complete);
  const comp=people&&(d.comp||d.compId)&&faLine87(d,true,y,people,complete);
  const payout=[d.fee>0?ceremonyAmount86(d.fee):'',d.comp||comp?'보상선수 '+(comp?comp.link:esc(d.comp)):''].filter(Boolean);
  const result=x=>complete&&x?'<div class="ledgerStat87">'+esc(x.club+' · '+x.line)+x.stat+'</div>':'';
  return '<li class="signing86">'+ceremonyCrest86(d.t,y)+
   '<div class="signer86"><strong>'+(signing?signing.link:esc(d.name))+'</strong><span>'+esc(terms)+'</span></div>'+
   '<div class="price86"><span>'+esc(span87(d))+'</span><strong>'+ceremonyAmount86(d.total)+'</strong></div>'+
   '<div class="route86"><b>'+tag+'</b> '+(stay?destination:from+' → <strong>'+destination+'</strong>')+'</div>'+
   (d.bonus||d.option||d.plus87?'<div class="payment86">보장 '+ceremonyAmount86(d.guarantee)+(d.bonus?' (계약금 '+ceremonyAmount86(d.bonus)+' 포함)':'')+(d.option?' · 옵션 '+ceremonyAmount86(d.option):'')+'</div>':'')+
   result(signing)+(!stay?'<div class="payment86">'+(payout.length?from+' 보상 · '+payout.join(' + '):'보상 없음')+'</div>'+result(comp):'')+'</li>'
 }
 function group(rows,label,ours){
  if(!rows.length)return '';
  return '<section class="dealGroup86'+(ours?' mySignings86':'')+'"><h3>'+label+' <b>'+rows.length+'명</b></h3><ul>'+rows.map(line).join('')+'</ul></section>'
 }
 return '<p class="ledgerNote86">계약액은 옵션 포함 최대 총액 · 보상 별도</p>'+
  group(ownDeals,'우리 구단 · '+ceremonyClub86(mine,y),true)+
  group(rest,ownDeals.length?'다른 구단':'리그 전체',false)
}
function showMarket86(){
 const deals=S.announcements86||[],stay=deals.filter(d=>d.t===d.from).length;
 const summary='이적 '+(deals.length-stay)+'명 <i></i> 잔류 '+stay+'명';
 show('<section class="ceremony86 dealsShow86" aria-labelledby="signTitle86">'+
  '<header class="signHead86">'+contractArt86()+'<div class="kicker86">'+S.y+'　STOVE LEAGUE</div>'+
  '<h2 id="signTitle86">FA 계약 발표</h2><p>'+summary+'</p></header>'+
  '<div class="ceremonyScroll86" tabindex="0" aria-label="전체 FA 계약 목록">'+
  outsideMarket87(S.y)+(deals.length?marketLedger86(deals,S.y,S.team):'<p class="ledgerNote86">이번 겨울에는 FA 계약이 없었습니다.</p>')+
  '</div><footer>'+btn('시즌 개막','start86','','primary full')+'</footer></section>')
}
function marketRecap86(r){
 if(!Array.isArray(r?.deals86)||!r.deals86.length&&!outsideMarket87(r.y))return '';
 const back=typeof faReview87==='function'&&typeof reviewTeam!=='undefined'&&reviewTeam===r.team&&r.deals86.some(d=>d.t===r.team||d.from===r.team);
 return '<details class="marketRecap86"><summary>'+esc(r.y)+' FA 계약 발표 <b>'+r.deals86.length+'명</b></summary>'+
  (back?btn('단장 성적표로 돌아가기','faReturn87','','plain faReturn87'):'')+
  outsideMarket87(r.y)+marketLedger86(r.deals86,r.y,r.team||S.team,true)+'</details>'
}

// A missing retirement year in an older career must not be inferred from the
// player's last appearance. Some free agents wait years before retiring.
function retirementBook86(legends=[]){
 const classes=new Map(),teamAt=new Map(),champAt=new Map(),honors=new Map();
 for(const r of S.career||[]){teamAt.set(r.y,r.team);champAt.set(r.y,r.champ)}
 for(const h of [...(S.hall||[]),...legends])honors.set(h.id,h);
 for(const p of S.retired||[]){
  if(p.status!=='retired')continue;
  const year=Number.isInteger(p.retireYear86)?p.retireYear86:null;
  if(!classes.has(year))classes.set(year,[]);
  classes.get(year).push(p)
 }
 const mine=(t,y)=>t!=null&&t===(teamAt.get(y)||S.team);
 return {classes,champAt,honors,mine}
}
function memory86(p,book){
 const legend=book.honors.get(p.id);
 const rows=(p.history||[]).filter(h=>h.g>0&&h.y>=(S.startYear||0));
 const first=rows[0],last=rows.at(-1),team=legend?.team||last?.team||p.last?.team||p.oldTeam;
 const year=last?.y||legend?.last||p.last?.y||p.retireYear86;
 const seasons=new Set(rows.map(h=>h.y)).size||legend?.seasons||0;
 const war=rows.length&&rows.every(h=>Number.isFinite(h.war))?one(sum(rows,h=>h.war)):legend?.war;
 const played=sum(rows,h=>h.g),mine=book.mine(team,year)||rows.some(h=>book.mine(h.team,h.y));
 const number=legend?.jersey??p.jersey;
 return {p,legend,rows,first,last,team,year,seasons,war,played,mine,number}
}
function memoryOrder86(a,b){
 return Number(!!b.legend)-Number(!!a.legend)||Number(b.mine)-Number(a.mine)||
  (b.war||0)-(a.war||0)||b.played-a.played
}
function farewellStory86(m,book){
 if(!m.last||!m.last.team)return '';
 const {rows,last}=m;
 const clubs=new Set(rows.map(h=>h.team).filter(Boolean));
 const finalClub=ceremonyClub86(last.team,last.y);
 const pitched=pitStat(last),role=pitched?'등판':'출전';
 const farewell=last.team===book.champAt.get(last.y)?
  last.y+'년, 마지막 시즌을 '+finalClub+'의 우승과 함께 마쳤습니다.':
  last.y+'년 '+finalClub+' 유니폼을 입고 마지막으로 '+role+'했습니다.';
 if(m.seasons<2)return farewell;
 if(rows.some(h=>pitStat(h)!==pitched)){
  const hitting=rows.filter(h=>!pitStat(h)),pitching=rows.filter(pitStat);
  if(hitting.every(h=>Number.isFinite(h.h))&&pitching.every(h=>Number.isFinite(h.k)))
   return '타자로 '+sum(hitting,h=>h.h).toLocaleString('ko-KR')+'안타, 투수로 '+sum(pitching,h=>h.k).toLocaleString('ko-KR')+'탈삼진을 기록했습니다. '+farewell
 }
 const key=pitched?'k':'h',career=rows.filter(h=>pitStat(h)===pitched);
 const total=career.every(h=>Number.isFinite(h[key]))?sum(career,h=>h[key]):0;
 const record=total?total.toLocaleString('ko-KR')+(pitched?'탈삼진':'안타'):'정규시즌 '+m.played.toLocaleString('ko-KR')+'경기';
 return (clubs.size>1?clubs.size+'개 구단에서 ':finalClub+'에서 ')+m.seasons+'시즌 동안 '+record+(total&&pitched?'을':'를')+' 기록했습니다. '+farewell
}
function careerMoment86(m,book){
 if(!m.rows.length)return '<p>이 커리어에 남은 1군 출장 기록이 없습니다.</p>';
 const recorded=m.rows.filter(h=>Number.isFinite(h.war));
 const peak=recorded.length?recorded.reduce((a,b)=>b.war>a.war?b:a):m.last;
 const titles=m.rows.filter(h=>h.team&&h.team===book.champAt.get(h.y)).map(h=>h.y);
 const awards=(m.p.awards||[]).filter(a=>a.year===peak.y).map(a=>a.type);
 // Read the role of each historical row, not the final position of the player.
 const stat=(n,unit)=>Number.isFinite(n)?n+unit:'';
 const stats=pitStat(peak)?[stat(peak.w,'승'),stat(peak.k,'탈삼진'),peak.sv?stat(peak.sv,'세이브'):'',peak.hold?stat(peak.hold,'홀드'):'']:
  [stat(peak.h,'안타'),stat(peak.hr,'홈런'),stat(peak.rbi,'타점')];
 const best=[peak.y+'년 '+ceremonyClub86(peak.team,peak.y),peak.g+'경기',...stats,recorded.length?'WAR '+fmt(peak.war):''].filter(Boolean).join(' · ');
 return '<p><strong>'+(recorded.length>1?'최고 WAR 시즌':'시즌 기록')+'</strong> '+best+'</p>'+
  (awards.length?'<p>'+peak.y+'년 '+esc(awards.join(' · '))+' 수상</p>':'')+
  (titles.length?'<p>우승팀에서 뛴 시즌　'+titles.join(' · ')+'</p>':'')
}
function memoryLine86(m,book,archive=false){
 const {p,team,year,legend,rows}=m;
 const tag=legend?'영구결번 #'+legend.jersey:p.past88?'취임 전 은퇴':m.seasons?m.seasons+'시즌':'출장 기록 없음';
 const position=esc(posLabels[p.pos]||p.pos||'');
 const replay=archive&&m.played&&p.id!=null?'<button type="button" class="tributeReplay86" data-memory86="'+esc(p.id)+'">은퇴 기념식 보기</button>':'';
 const stops=[];
 for(const h of rows){
  const name=ceremonyClub86(h.team,h.y);
  if(name!==stops.at(-1))stops.push(name)
 }
 return '<details class="memoryLine86"><summary>'+ceremonyCrest86(team,year)+
  '<span><strong>'+esc(p.name)+'</strong><small>'+(position?position+' · ':'')+ceremonyClub86(team,year)+'</small></span>'+
  '<span><b>'+esc(tag)+'</b>'+(m.war!=null?'<small>WAR '+fmt(m.war)+'</small>':'')+'</span></summary>'+
  '<div class="memoryDetail86">'+
  (rows.length?'<p>'+m.first.y+(m.first.y!==year?'–'+year:'')+' · '+m.played+'경기　'+stops.join(' → ')+'</p>':'')+
  (p.past88?lifetimeTable88(p):careerMoment86(m,book))+(p.status==='retired'?'<div class="memoryLinks86">'+replay+btn('선수 기록 보기','profile',p.id,'plain')+'</div>':'')+'</div></details>'
}
function farewellHero86(m,book){
 const {team,year,number,p,legend}=m;
 const known=Object.prototype.hasOwnProperty.call(CLUBS,team);
 const color=known?club84(team,year).color:'#34465e';
 const line=legend?'<div class="retiredNumber86"><b>'+esc(number)+'</b>영구결번</div>':'<div class="kicker86">은퇴 기념식</div>';
 const span=m.first?.y||legend?.first;
 return '<div class="farewellHero86" style="--uniform86:'+color+'"><div class="farewellCopy86">'+
  line+'<h2>'+esc(p.name)+'</h2>'+
  '<p>'+ceremonyClub86(team,year,true)+'</p>'+
  (span?'<p class="years86">'+span+(span!==year?' — '+year:'')+'</p>':'')+
  '</div>'+(known?'<div class="shirt86">'+jerseyHTML(team,number,year,p.name)+'</div>':'')+'</div>'+
  '<div class="careerNumbers86"><span>시즌<b>'+m.seasons+'</b></span><span>경기<b>'+(m.played||'–')+'</b></span><span>누적 WAR<b>'+(m.war==null?'–':fmt(m.war))+'</b></span><small>게임 시작 이후 정규시즌 기준</small></div>'+
  '<div class="memoryDetail86">'+
  (legend?.mark88?'<p>취임 전 '+legend.actualSeasons88+'시즌을 포함해 통산 '+esc(legend.mark88)+' 달성으로 헌액됐습니다.</p>':'')+lifetimeTable88(p)+
  (m.last?'<p>'+farewellStory86(m,book)+'</p>':'')+
  (legend?'<p>'+ceremonyClub86(team,year,true)+'의 '+number+'번이 영구결번으로 남습니다.</p>':'')+
  careerMoment86(m,book)+'</div>'
}
function showRetirement86(legends=[]){
 const year=S.y-1,book=retirementBook86(legends);
 const rows=(book.classes.get(year)||[]).map(p=>memory86(p,book));
 for(const h of legends)if(!rows.some(m=>m.p.id===h.id))rows.push(memory86(h,book));
 const featured=rows.filter(m=>m.legend||m.played).sort(memoryOrder86);
 if(!featured.length)return;
 const rest=rows.filter(m=>m!==featured[0]).sort(memoryOrder86);
 farewellScreen86(book,featured[0],year,rest)
}
function farewellScreen86(book,feature,year,rest){
 const active=rest?.filter(m=>m.played||m.legend)||[],others=rest?.filter(m=>!m.played&&!m.legend)||[];
 show('<section class="ceremony86 farewell86" aria-labelledby="farewellTitle86">'+
  '<header class="farewellTop86"><h2 id="farewellTitle86">'+(year?year+' 시즌 은퇴 선수':'은퇴 연도 미기록')+'</h2><b>'+(rest?rest.length+1+'명':'명예의 전당')+'</b></header>'+
  '<div class="ceremonyScroll86" tabindex="0" aria-label="은퇴 선수 기록">'+farewellHero86(feature,book)+
  (active.length?'<h3>함께 은퇴한 선수</h3>'+active.map(m=>memoryLine86(m,book)).join(''):'')+
  (others.length?'<details class="gap"><summary>커리어 중 1군 출장 기록 없음 · '+others.length+'명</summary>'+others.map(m=>memoryLine86(m,book)).join('')+'</details>':'')+
  (rest?'<p class="ledgerNote86">은퇴 기록은 명예의 전당에서 다시 볼 수 있습니다.</p>':'')+'</div>'+
  '<footer>'+btn('닫기','close','','primary full')+'</footer></section>')
}
function retiredClass86(players,book,offset=0){
 const end=offset+40;
 const html=players.map(p=>memory86(p,book)).sort(memoryOrder86)
  .slice(offset,end).map(m=>memoryLine86(m,book,true)).join('');
 return html+(end<players.length?'<button type="button" class="moreRetired86 full" data-offset86="'+end+'">은퇴 선수 '+Math.min(40,players.length-end)+'명 더 보기</button>':'')
}
function retiredFilter86(players,book){
 if(selection!=='mine')return players;
 return players.filter(p=>book.mine(p.last?.team||p.oldTeam,p.last?.y||p.retireYear86)||
   p.history?.some(h=>book.mine(h.team,h.y)))
}
function retirementHall86(){
 const book=retirementBook86(),classes=[];
 for(const [year,players] of book.classes){
  const filtered=retiredFilter86(players,book);
  if(filtered.length)classes.push({year,players:filtered})
 }
 classes.sort((a,b)=>(b.year||0)-(a.year||0));
 return '<section class="retirementHall86"><header><div class="kicker86">CAREER ARCHIVE</div><h2>은퇴 선수 기록</h2>'+
  '<p>'+(classes.length?'선수 이름을 누르면 대표 시즌을 볼 수 있습니다. 취임 전 은퇴자는 확인된 KBO 기록을 표시합니다.':'아직 이 목록에 은퇴한 선수가 없습니다.')+'</p></header>'+
  classes.map(({year,players},i)=>'<details class="class86" data-class86="'+(year||'')+'" '+(!i?'open':'')+'><summary>'+
   (year?year+' 시즌':'은퇴 연도 미기록')+'<span>'+players.length+'명</span></summary>'+
   '<div class="memories86">'+(!i?retiredClass86(players,book):'')+'</div></details>').join('')+'</section>'
}
// Older classes can contain thousands of entries. Defer their rows and SVG
// crests until the year is actually opened.
function moreMemories86(el,offset=0){
 const book=retirementBook86(),year=Number(el.dataset.class86)||null;
 return retiredClass86(retiredFilter86(book.classes.get(year)||[],book),book,offset)
}
if(typeof document!=='undefined'){
 document.addEventListener('toggle',event=>{
  const el=event.target;
  if(!el.open||!el.matches?.('details[data-class86]'))return;
  const body=el.querySelector('.memories86');
  if(body&&!body.childElementCount)body.innerHTML=moreMemories86(el)
 },true);
 document.addEventListener('click',event=>{
  const replay=event.target.closest?.('button[data-memory86]');
  if(replay){
   const p=S.retired.find(q=>q.status==='retired'&&String(q.id)===replay.dataset.memory86);
   if(!p)return;
   const book=retirementBook86();
   return farewellScreen86(book,memory86(p,book),p.retireYear86)
  }
  const more=event.target.closest?.('.moreRetired86');
  if(!more)return;
  more.insertAdjacentHTML('afterend',moreMemories86(more.closest('.class86'),Number(more.dataset.offset86)));
  const next=more.nextElementSibling;
  more.remove();
  next?.querySelector('summary')?.focus({preventScroll:true})
 })
}
