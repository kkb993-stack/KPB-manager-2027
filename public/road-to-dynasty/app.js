'use strict';
let page='home',mode='all',search='',year=0,tab='club',pit=0,team='',catalog=[],sorter='war',category='war',popups=[],offerState=null,sound=false,ac,selection='all',draftLog=false;
const root=document.documentElement,modal=$('modal'),main=$('main'),muted=s=>'<small>'+esc(s)+'</small>';
const btn=(text,action,arg='',cls='',off=false)=>'<button class="'+cls+'" data-do="'+action+'" data-key="'+esc(arg)+'" '+(off?'disabled':'')+'>'+text+'</button>';
const go=(key,text,cls='')=>btn(text,'go',key,cls),panel=s=>'<section class="panel">'+s+'</section>',empty=s=>'<div class="empty">'+s+'</div>';
const title=(s,x='')=>'<div class="title"><h2>'+s+'</h2>'+x+'</div>',metric=(k,v)=>'<div class="metric"><small>'+k+'</small><b>'+v+'</b></div>',badge=(k,cl='')=>'<span class="chip '+cl+'">'+k+'</span>';
const seg=(a,k,v)=>'<div class="seg">'+a.map(([id,label])=>btn(label,k,id,v==id?'on':'')).join('')+'</div>';
const table=(head,rows,cls='')=>'<div class="table '+cls+'"><table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
const tr=(cells,mine=false)=>'<tr class="'+(mine?'mine':'')+'">'+cells.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
const emblem=(t,big=false,y=S?.y||yr)=>'<span class="emblem '+(big?'big':'')+'" style="--club:'+TEAMCOL[t]+'">'+teamWord(t,y)[0]+'</span>';
const pos=p=>'<span class="pos '+(P(p)?'pitch':'')+'">'+esc(p.pos)+'</span>';
const player=(p,detail='',show=true)=>btn((show?pos(p):'')+'<span><b>'+esc(p.name)+'</b>'+(detail?muted(detail):'')+'</span>','profile',p.id,'item');
const grade=g=>'<span class="grade '+esc(g)+'">'+esc(g)+'</span>',roundName=n=>n?n+'R':'1차';
const trophy='<svg class="trophy" viewBox="0 0 140 150" aria-hidden="true"><defs><linearGradient id="metal"><stop stop-color="#af6912"/><stop offset=".22" stop-color="#ffe988"/><stop offset=".38" stop-color="#fff9da"/><stop offset=".51" stop-color="#f9ce65"/><stop offset=".84" stop-color="#bc7411"/><stop offset="1" stop-color="#ffea99"/></linearGradient></defs><path d="M38 28H10Q10 76 49 76M102 28H130Q130 76 91 76" fill="none" stroke="url(#metal)" stroke-width="8"/><path d="M28 13H112Q112 75 79 87L77 105L96 116H44L63 105L61 87Q28 75 28 13" fill="url(#metal)"/><path d="M26 16H114 M39 119H101 M32 139H108" stroke="url(#metal)" stroke-width="7"/><path d="M39 123H101V136H39Z" fill="#121f36"/><path d="M70 30L75 42L89 43L78 52L81 66L70 58L59 66L62 52L51 43L65 42Z" fill="#814604" opacity=".79"/></svg>';
const logo='<div class="brand"><svg viewBox="0 0 40 44" fill="none"><path d="M3 4H37V29L20 41L3 29Z" fill="#2874ed"/><path d="M9 12H24C34 12 32 23 24 23L29 30H22L16 19H23C26 19 26 16 23 16H15L12 30H6Z" fill="white"/><path d="M5 6H34" stroke="#a4d0ff" stroke-width="2"/></svg>로드 투 왕조</div>';
const navItems=[['home','home','홈'],['draft','draft','드래프트'],['market','fa','영입'],['team','team','선수단'],['report','stats','결산'],['hall','cup','명예의 전당']];
ICONS.gear='<circle cx="12" cy="12" r="3"/><path d="M9 3l1-2h4l1 2 2 1 3 0 2 4-2 2v4l2 2-2 4-3 0-2 1-1 2h-4l-1-2-2-1H4l-2-4 2-2v-4L2 8l2-4h3Z"/>';
function theme(t){
 root.style.setProperty('--team',TEAMCOL[t]);root.style.setProperty('--stadium','url("../stadiums/'+STAD[t]+'/existing.jpg")');
}
function render(){
 theme(S?.team||sel);let nav=S?navItems.map(([k,i,s])=>go(k,ico(i)+s,page===k?'on':'')).join(''):'';
 $('bar').innerHTML=logo+'<nav>'+nav+'</nav><div class="tools">'+(S?'<span class="name">'+S.y+' · '+short(S.team)+'</span>':'')+btn(ico(root.classList.contains('dark')?'sun':'moon'),'theme')+btn(ico('gear'),'settings')+'</div>';
 $('bar').querySelector('[data-do=theme]').ariaLabel='테마 변경';$('bar').querySelector('[data-do=settings]').ariaLabel='설정';
 $('nav').innerHTML=nav;
 main.innerHTML=S?({home,draft:draftUI,market,team:roster,report,hall})[page]():start();
 mount()
}
function mount(){document.querySelectorAll('.jersey-canvas:not([data-ready])').forEach(initJersey)}
function navigate(v){
 if(!S)return;page=['fa','foreign'].includes(v)?'market':v;mode=v==='foreign'?'foreign':v==='fa'||v==='market'?'fa':'all';selection='all';search='';year=S.career[0]?.y||0;team=S.team;tab='club';pit=0;category='war';sorter='war';draftLog=false;
 render();window.scrollTo(0,0)
}
function start(){
 return '<div class="landing stack"><section class="stadium"><div><div class="label">ROAD TO DYNASTY</div><h1>당신의 구단을<br>선택하세요</h1><p>'+yr+'시즌 · '+league(yr).length+'개 구단 · 팀당 '+games(yr)+'경기</p></div><div class="kit">'+jerseyHTML(sel,yr%100,yr)+'</div></section>'+
 panel('<div class="two"><label>시작 시즌<select id="startYear">'+Array.from({length:26},(_,i)=>'<option '+(yr===2026-i?'selected':'')+' value="'+(2026-i)+'">'+(2026-i)+'년</option>').join('')+'</select></label><label>단장 이름<input maxlength="14" id="mgr" placeholder="이름 입력 (선택)"></label></div><div class="clubGrid">'+league(yr).map(t=>btn(emblem(t)+'<span>'+clubName(t,yr)+'</span>'+(sel===t?ico('check'):''),'choose',t,'choice '+(sel===t?'selected':''))).join('')+'</div>'+btn(clubName(sel,yr)+' 단장 취임 '+ico('arrow'),'start','','primary full')+'<div class="center gap">'+btn('기존 저장 불러오기','import','','plain link')+'</div>')+'</div>'
}
function step(v,i,name,sub,status,done){
 return go(v,'<span class="stamp '+(done?'ok':'')+'">'+ico(done?'check':i)+'</span><span class="grow"><h3>'+name+'</h3>'+muted(sub)+'</span>'+badge(status,done?'':'blue')+ico('arrow'),'step')
}
function home(){
 if(S.phase==='result')return report();
 let f=own().filter(p=>p.foreign),d=draft(),money=finances(),a=own().slice().sort(byOV),r=S.career[0];
 let banner='<section class="stadium"><div class="row">'+emblem(S.team,true)+'<div><div class="label">'+S.y+' &nbsp; OFFSEASON</div><h1>'+nm(S.team)+'</h1><p>'+esc(S.name)+' · '+(S.career.length+1)+'년 차 &nbsp; / &nbsp; 우승 '+S.titles+'회</p></div></div><div class="desk">'+(r?'<h2>지난 시즌 '+r.rank+'위</h2><p>'+record(r)+'</p>':'')+'</div></section>';
 let checklist=title('스토브리그',muted('개막 준비'))+
 step('draft','draft','신인 드래프트',d.empty?'실명 지명 자료 종료':myPicks().length+'명 지명'+(!d.done?' · 다음 '+roundName(turn()[1]):''),d.empty?'자료 없음':d.done?'완료':'필수',d.done)+
 step('fa','fa','FA 시장','외부 FA '+(S.signed[S.team]||0)+' / '+S.quota+'명','협상',false)+
 step('foreign','globe','외국인 선수','일반 '+f.filter(p=>!p.asia).length+' / '+forLimit(S.team)+(S.y>=2026?' · 아시아 '+f.filter(p=>p.asia).length+' / 1':''),'스카우트',false)+
 (!d.done?go('draft','지명하러 가기 '+ico('arrow'),'primary full gap'):btn(games(S.y)+'경기 시즌 진행 '+ico('arrow'),'simulate','','primary full gap'));
 let overview=title('구단 현황',btn('재정 상세','finance','','plain link small'))+'<div class="two">'+metric('가용 예산',fmt(money.cash)+'억')+metric('선수단',a.length+'명')+'</div>';
 if(money.cap)overview+='<div class="spread gap">'+muted('경쟁균형세 산정액')+'<b class="small '+(money.over?'bad':'')+'">'+fmt(money.counted)+' / '+fmt(money.cap)+'억</b></div><progress value="'+money.counted+'" max="'+money.cap+'"></progress>';
 return '<div class="stack">'+banner+'<div class="grid"><div class="stack">'+panel(checklist)+panel(title('구단 소식')+S.log.slice(0,3).map(x=>'<div class="log">'+muted(x.y)+esc(x.t)+'</div>').join(''))+'</div><div class="stack">'+panel(overview)+panel(title('주요 선수',go('team','선수단 전체','plain link small'))+a.slice(0,4).map(p=>'<div class="line">'+player(p)+'<b>'+p.ov+'</b></div>').join(''))+'</div></div></div>'
}
function filters(type=''){
 let items=type==='foreign'?[['all','전체'],['KBO','KBO'],['MLB','MLB 유망주'],...(S.y>=2026?[['asia','아시아']]:[])]:[['all','전체'],['pitch','투수'],['bat','타자'],...(page==='draft'?[['college','대학']]:type==='fa'?[['mine','내부 FA']]:[])];
 return '<div class="spread compact pad">'+seg(items,'filter',selection)+'<input type="search" placeholder="선수 검색" aria-label="선수 검색" id="search" value="'+esc(search)+'"></div>'
}
function matches(p){
 return (p.name+(p.school||'')).toLowerCase().includes(search.toLowerCase())&&(selection==='all'||selection==='pitch'&&P(p)||selection==='bat'&&!P(p)||selection==='college'&&college(p)||selection==='mine'&&p.oldTeam===S.team||selection==='asia'&&p.asia||selection===p.origin)
}
function draftUI(){
 let d=draft(),picks=myPicks(),done=d.done,need=!done&&S.y>=2023&&!picks.some(p=>p.college);
 let step=done?'지명 완료':(turn()[1]?turn()[1]+'라운드':'연고 1차 지명')+' · 전체 '+(d.pick+1)+'순위';
 let top='<div class="drafthead spread"><div><small>'+S.y+(S.replay?' 역대 신인 드래프트':' 신인 드래프트')+'</small><h1>'+(d.empty?'실명 명단 종료':step)+'</h1>'+muted(d.empty?'2027년까지의 실제 지명 명단을 사용합니다.':nm(S.team)+' · '+picks.length+'명 지명')+'</div>'+(need?badge('대학 선수 1명 필수'):done?go('home','홈으로','smallBtn'):badge('대학 지명 충족'))+'</div>';
 let roster=(draftLog?d.history:picks).slice().reverse().map(x=>'<div class="line">'+player(x,short(x.team)+' · '+roundName(x.round))+'<b>'+x.no+'순위</b></div>').join('');
 return '<div class="stack">'+top+'<div class="grid"><section class="panel flush">'+(done?'<div class="pad">'+title('우리 구단 지명 결과')+(picks.map(x=>'<div class="line">'+player(x,roundName(x.round)+' · '+x.no+'순위')+grade(x.grade)+'</div>').join('')||empty('지명할 선수가 없습니다.'))+(S.phase==='off'?go('fa','FA 시장으로 '+ico('arrow'),'primary gap full'):go('report','결산으로','primary gap full'))+'</div>':filters()+'<div id="rows">'+draftRows()+'</div>')+'</section>'+panel(title('지명 현황',btn(draftLog?'우리 팀만':'전체 보기','draftLog','','plain small link'))+'<div class="table">'+(roster||empty('첫 지명을 기다리고 있어요.'))+'</div>')+'</div></div>'
}
function draftRows(){
 let list=candidates().filter(matches);
 return !list.length?empty('조건에 맞는 지명 후보가 없습니다.'):table(['선수 · 출신교','현재','잠재',''],list.map(p=>tr([player(p,(p.school||'미상')+' · '+posLabels[p.pos]),p.ov,grade(p.grade),btn('지명','take',p.id,'faint smallBtn')])))
}
function market(){
 let foreign=mode==='foreign',f=own().filter(p=>p.foreign),regular=f.filter(p=>!p.asia),cash=finances().cash;
 if(S.phase!=='off')return panel(empty('시즌이 종료됐습니다. 다음 오프시즌부터 계약할 수 있습니다.')+go('report','시즌 결산','primary full'));
 catalog=foreign?foreigners():S.free.slice().sort(byOV);
 let side=foreign?'외국인 '+regular.length+' / '+forLimit(S.team)+(S.y>=2023?' · '+sum(regular,dollars)+' / '+(400+sum(regular,p=>10*(p.renewals||0)))+'만 달러':'')+(S.y>=2026?' · 아시아 '+f.filter(p=>p.asia).length+' / 1':''):'외부 FA '+(S.signed[S.team]||0)+' / '+S.quota+'명';
 return '<div class="stack"><div class="spread wrap"><h1>선수 영입</h1>'+go('home','홈으로 '+ico('arrow'),'smallBtn')+'</div><div class="panel flush"><div class="spread wrap pad">'+seg([['fa','FA 시장'],['foreign','외국인 선수']],'go',mode)+btn('가용 '+fmt(cash)+'억','finance','','plain small link')+'</div><div style="padding:0 22px 15px" class="spread wrap">'+muted(side)+btn('계약 규정','rules','','plain small link')+'</div></div><section class="panel flush">'+filters(mode)+'<div id="rows">'+marketRows()+'</div></section></div>'
}
function marketRows(){
 let f=mode==='foreign',list=catalog.filter(matches);
 return list.length?table(['선수 · '+(f?'출신':'원소속'),'OVR',f?'만 $':'연봉',''],list.map(p=>{
  let reason=legal(p,S.team),label=f?p.origin:p.oldTeam&&p.group?short(p.oldTeam)+' · '+p.group+(p.group==='일반'?'':'등급'):'자유계약';
  return tr([player(p,label),p.ov,f?dollars(p):fmt(asking(p))+'억',btn(reason?'제한':'협상','offer',p.id,'smallBtn '+(reason?'':'faint'))])
 })):empty('해당 조건의 영입 후보가 없습니다.')
}
function roster(){
 team=team||S.team;
 return '<div class="stack"><div class="spread"><h1>선수단</h1><select id="team">'+ids().map(t=>'<option value="'+t+'" '+(t===team?'selected':'')+'>'+nm(t)+'</option>').join('')+'</select></div><section class="panel flush">'+filters()+'<div id="rows">'+rosterRows()+'</div></section></div>'
}
function rosterRows(){
 let rows=S.teams[team].filter(matches).sort(byOV);
 return rows.length?table(['선수','OVR','잠재','나이','연봉','잔여','WAR'],rows.map(p=>tr([player(p,'#'+(p.jersey??'–')+(p.foreign?' · '+p.origin:'')),p.ov,p.pot,p.age,fmt(p.salary)+'억',p.years+'년',p.last?fmt(p.last.war):'–']))):empty('선수가 없습니다.')
}
const record=r=>r.w+'승 '+r.l+'패 '+(r.d||0)+'무';
function val(h,k,d){
 if(k==='ip'&&h.outs!=null)return ipText(h.outs);
 let n=h[k];if(n==null)return '–';
 return d===3?n.toFixed(3).replace(/^0/,''):d?n.toFixed(d):n
}
function statsTable(rows,personal=false){
 let isPit=personal?pitStat(rows[0]?.h||{}):pit;
 let fields=isPit?[['war','WAR',1],['g','경기'],['era','ERA',2],['w','승'],['l','패'],['ip','이닝',1],['k','탈삼진'],['sv','세이브'],['hold','홀드'],['whip','WHIP',2],['bb','볼넷'],['hr','피홈런']]:[['war','WAR',1],['g','경기'],['avg','타율',3],['hr','홈런'],['rbi','타점'],['ops','OPS',3],['h','안타'],['sb','도루'],['r','득점'],['pa','타석'],['ab','타수'],['bb','볼넷'],['obp','출루율',3],['slg','장타율',3]];
 if(!rows.length)return empty('출전 기록이 없습니다.');
 let order=personal?rows.slice().reverse():rows.slice().sort((a,b)=>(['era','whip'].includes(sorter)?1:-1)*((a.h[sorter]||0)-(b.h[sorter]||0)));
 return table([personal?'시즌':'선수',...fields.map(([k,l])=>personal?l:btn(l+(sorter===k?' ↓':''),'sort',k,'plain'))],order.map(({p,h})=>tr([personal?h.y+' '+short(h.team,h.y):player(p),...fields.map(([k,l,d])=>k==='war'?'<b class="link">'+val(h,k,d)+'</b>':val(h,k,d))])))
}
function report(){
 let r=S.career.find(x=>x.y===year)||S.career[0];
 if(!r)return panel(title('시즌 결산')+empty('시즌을 마치면 구단 성적과 리그 TOP 5가 열립니다.')+go('home','스토브리그로','primary full'));
 year=r.y;let rows=seasonRows(year),ownRows=rows.filter(x=>x.h.team===r.team),awards=S.awards[year]||[],champ=r.champ===r.team;
 let tabs=seg([['club','구단 결산'],['league','리그 TOP 5'],['awards','시상식'],['rank','순위 · 가을야구']],'tab',tab);
 let head='<div class="spread"><h1>시즌 결산</h1><select id="year">'+S.career.map(x=>'<option '+(x.y===year?'selected':'')+' value="'+x.y+'">'+x.y+' 시즌</option>').join('')+'</select></div>';
 let action=S.phase==='result'&&S.y===year?btn(S.y===2050?'커리어 종료':(S.y+1)+' 오프시즌으로 '+ico('arrow'),'next','','primary',S.y>=2050):S.phase==='result'?btn('최신 시즌으로','latest','','primary'):go('home','홈으로','primary');
 let sw=seg([[0,'타자'],[1,'투수']],'pit',pit),content='';
 if(tab==='club'){
  let me=r.standings.find(t=>t.id===r.team),best=ownRows.sort((x,z)=>z.h.war-x.h.war)[0];
  content='<section class="stadium"><div><span class="label">'+year+' &nbsp; SEASON REVIEW</span><h1>'+(champ?'한국시리즈 우승':nmAt(r.team,year)+' '+r.rank+'위')+'</h1><p>'+record(r)+' · 승률 '+val({v:winRate(r)},'v',3)+' · 정규 '+r.rank+'위</p></div>'+(champ?trophy:emblem(r.team,true,year))+'</section>'+
  '<div class="panel"><div class="four">'+metric('득점',me.rf)+metric('실점',me.ra)+metric('팀 WAR',fmt(sum(ownRows,x=>x.h.war)))+metric('수상',awards.filter(a=>a.team===r.team).length+'회')+'</div>'+
  (best?'<div class="spread gap"><div class="row">'+badge('팀 MVP','yellow')+player(best.p)+'</div><strong>WAR '+fmt(best.h.war)+'</strong></div>':'')+'</div>'+
  '<section class="panel flush"><div class="pad spread"><h2>시즌 기록</h2>'+sw+'</div>'+statsTable(ownRows.filter(x=>pitStat(x.h)===!!pit))+'</section>'
 }else if(tab==='league'){
  content='<div class="spread wrap">'+sw+muted(pit?'ERA·WHIP 기준 '+games(year)+'이닝':'타율·출루율·장타율·OPS 기준 '+paCut(year)+'타석')+'</div><select class="category" aria-label="순위 부문" id="category">'+marks[pit].map(m=>'<option value="'+m[0]+'" '+(category===m[0]?'selected':'')+'>'+m[1]+' TOP 5</option>').join('')+'</select><div class="cards ranking">'+marks[pit].map(m=>{
   let a=leaders(rows,pit,m,year);
   return '<div class="panel leader '+(m[0]===category?'active':'')+'">'+title(m[1],badge('TOP 5'))+(a.map(({p,h},i)=>'<div class="line"><span class="rank '+(i?'':'first')+'">'+(i+1)+'</span>'+player(p,short(h.team,year),false)+'<span class="score '+(h.team===r.team?'link':'')+'">'+val(h,m[0],m[2])+'</span></div>').join('')||empty('해당 기록 없음'))+'</div>'
  }).join('')+'</div>'
 }else if(tab==='awards'){
  content=['주요 수상','골든글러브','개인 타이틀'].map((l,i)=>panel(title(l)+awards.filter(a=>i===0?['MVP','신인왕'].includes(a.type):i===1?a.type==='골든글러브':!['MVP','신인왕','골든글러브'].includes(a.type)).map(a=>'<div class="award">'+badge(esc(i===1?a.cat:a.type),'yellow')+player(a,short(a.team,year),false)+'<span class="end"><b>WAR '+fmt(a.war)+'</b></span></div>').join(''))).join('')
 }else{
  content='<section class="stadium"><div><span class="label">KOREAN SERIES</span><h1>'+nmAt(r.champ,year)+' 우승</h1><p>'+(r.second?'준우승 · '+nmAt(r.second,year):year+' 시즌')+'</p></div>'+trophy+'</section>'+
  (r.ps?panel(title('포스트시즌')+r.ps.map(s=>'<details><summary class="line"><strong>'+s.label+'</strong><span>'+short(s.a,year)+' '+s.w+' : '+s.l+' '+short(s.b,year)+(s.d?' ('+s.d+'무)':'')+'</span>'+badge(short(s.winner,year)+' 승','blue')+'</summary><div class="row wrap gap">'+s.scores.map((a,i)=>badge((i+1)+'차전 '+a.join(' - '))).join('')+'</div></details>').join('')):'')+
  '<div class="panel flush"><div class="pad"><h2>정규시즌 순위</h2></div>'+table(['구단','승','패','무','승률','득점','실점'],r.standings.map((x,i)=>tr(['<strong>'+(x.rank||i+1)+'　'+short(x.id,year)+'</strong>',x.w,x.l,x.d||0,val({v:winRate(x)},'v',3),x.rf,x.ra],x.id===r.team)))+'</div>'
 }
 return '<div class="stack">'+head+tabs+content+'<div class="spread wrap">'+(tab==='club'?btn('리그 TOP 5','tab','league'):btn('구단 결산','tab','club'))+action+'</div></div>'
}
const nmAt=(t,y)=>clubName(t,y);
function hall(){
 let list=S.hall.filter(x=>selection==='all'||x.team===S.team);
 return '<div class="stack"><div class="stadium"><div><span class="label">HALL OF FAME</span><h1>명예의 전당</h1><p>리그 영구결번 '+S.hall.length+'명</p></div>'+trophy+'</div><div class="spread">'+seg([['all','리그 전체'],['mine','우리 구단']],'filter',selection)+btn('헌액 기준','rules','','plain link')+'</div>'+
 (list.length?'<div class="cards">'+list.map(x=>panel('<div class="spread">'+emblem(x.team)+'<h1 class="gold">#'+x.jersey+'</h1></div><div class="gap">'+player(x,short(x.team,x.last)+' · '+x.first+'–'+x.last)+'</div><div class="two gap">'+metric('통산 WAR',fmt(x.war))+metric('시즌',x.seasons)+'</div>')).join('')+'</div>':panel(empty('아직 영구결번 선수가 없습니다.')+'<p class="center">한 구단에서 10시즌 이상 활약하고 은퇴하면 통산 WAR에 따라 헌액됩니다.</p>'))+'</div>'
}
function show(body,cls=''){
 modal.className=cls;modal.innerHTML=body;modal.scrollTop=0;if(!modal.open)modal.showModal();mount()
}
function dlg(name,body){
 show('<div class="dlg"><div class="spread head"><h2>'+name+'</h2>'+btn('×','close','','x')+'</div>'+body+'</div>')
}
function close(){modal.close();modal.innerHTML='';popups=[]}
function lookup(id){return all().find(x=>x.id===id)||draft().players.find(x=>x.id===id)||catalog.find(x=>x.id===id)}
function profile(id){
 let p=lookup(id);if(!p)return;
 let a=p.history||[],t=ids().find(k=>S.teams[k].includes(p))||p.oldTeam||p.last?.team||S.team,isD=draft().players.includes(p)&&!draft().done,h=p.last;
 let body='<div class="row"><div style="width:128px;flex:none">'+jerseyHTML(t,p.jersey)+'</div><div>'+pos(p)+' '+badge(posLabels[p.pos]||p.pos)+'<h2 class="gap">'+esc(p.name)+'</h2>'+muted((isD?p.school||'신인':nm(t))+' · '+p.age+'세'+(p.ageEstimated?' 추정':''))+'</div></div>'+
 '<div class="three gap">'+metric('현재',p.ov)+metric('잠재',isD?p.grade:p.pot)+metric('통산 WAR',fmt(sum(a,x=>x.war)))+'</div>';
 if(!isD)body+='<p class="subline">'+(p.status==='retired'?'은퇴':p.foreign?esc(p.origin)+' · '+dollars(p)+'만 달러':'연봉 '+fmt(p.salary)+'억 · 계약 '+p.years+'년 · FA 인정 '+(p.service||0)+'시즌')+'</p>';
 if(h)body+='<h3 class="gap mb">시즌별 기록</h3>'+statsTable(a.map(h=>({p,h})),true);
 if(p.awards?.length)body+='<h3 class="gap mb">수상 이력</h3><div class="row wrap">'+p.awards.map(x=>badge(x.year+' '+esc(x.type),'yellow')).join('')+'</div>';
 if(isD&&!draft().done)body+=btn('지명 확정','take',p.id,'primary full gap');
 else if(page==='market'&&catalog.includes(p))body+=btn('계약 제안','offer',p.id,'primary full gap');
 else if(own().includes(p)&&S.phase==='off'&&p.draftYear!==S.y&&p.signedYear!==S.y&&p.years<=1)body+=btn('방출','release',p.id,'bad gap');
 dlg('선수 정보',body)
}
function offer(id){
 let p=catalog.find(p=>p.id===id);if(!p||S.phase!=='off')return;
 let f=p.foreign,external=!f&&p.group&&p.oldTeam!==S.team,want=asking(p),n=protectCount(p),why=legal(p,S.team);
 let hint=f?(p.asia?'아시아쿼터':'일반 외국인')+' · 제안 한도 '+maxUSD(p,S.team)+'만 달러':external?p.group+' FA · '+fmt(charge(p,S.team))+'억 보상'+(n?' 또는 '+fmt(charge(p,S.team,true))+'억 + 보호 '+n+'인 외 1명':''):'별도 보상 없음';
 offerState={p};
 dlg('계약 협상','<div class="row mb">'+pos(p)+'<h2>'+esc(p.name)+'</h2>'+badge('OVR '+p.ov)+'</div><div class="two">'+metric('희망 연봉',f?dollars(p)+'만 $':fmt(want)+'억')+metric('가용 예산',fmt(finances().cash)+'억')+'</div><p class="gap">'+hint+'</p>'+(why?'<p class="bad gap">'+why+'</p>':'<div class="two gap"><label class="field">연봉 ('+(f?'만 달러':'억원')+')<input id="price" type="number" value="'+want+'" step="'+(f?1:.1)+'" min="'+(f?1:.3)+'"></label><label class="field">기간<select id="years">'+(f?[1]:[1,2,3,4,5,6]).map(y=>'<option value="'+y+'" '+(!f&&y===4?'selected':'')+'>'+y+'년</option>').join('')+'</select></label></div><div class="line gap"><span id="total"></span><strong class="link" id="odds"></strong></div>'+btn(external&&n?'보호선수 설정':'계약 제안','propose','','primary full gap'))+'<p id="error" role="alert" class="bad gap"></p>');
 if(!why)updateOffer()
}
function updateOffer(){
 let {p}=offerState,price=+$('price').value,y=+$('years').value,want=asking(p),chance=clamp(Math.round(75+125*(price/want-1)+(p.oldTeam===S.team?10:0)+(y-1)*3),0,100);
 $('total').textContent='총액 '+(p.foreign?price+'만 달러':fmt(price*y)+'억');$('odds').textContent='수락 확률 '+chance+'%';
 let why=legal(p,S.team,price)||(!$('price').validity.valid?'제시 단위를 확인하세요':'');
 $('error').textContent=why;Object.assign(offerState,{price,y,chance,why})
}
function propose(){
 let {p,why}=offerState;if(why||!catalog.includes(p))return;
 let n=protectCount(p),list=protectable(S.team);
 if(!p.foreign&&p.group&&p.oldTeam!==S.team&&n&&list.length>n){
  dlg('보호선수 지정','<p class="mb">'+short(p.oldTeam)+' 구단이 보상선수 1명을 데려갈 수 있습니다. 추천 명단을 바꿀 수 있어요.</p><div class="protect">'+list.map((q,i)=>'<label><input type="checkbox" value="'+esc(q.id)+'" '+(i<n?'checked':'')+'>'+pos(q)+esc(q.name)+'<small class="end">'+q.ov+' / '+q.pot+'</small></label>').join('')+'</div><div class="spread gap"><b id="count">'+n+' / '+n+'명</b>'+btn('계약 제안','sign','','primary')+'</div>')
 }else sign()
}
function sign(){
 let {p,price,y,chance,why}=offerState,ids=[...modal.querySelectorAll('input:checked')].map(e=>e.value);
 if(why||S.phase!=='off'||!catalog.includes(p)||legal(p,S.team,price))return;
 if($('count')&&ids.length!==protectCount(p))return;
 if(Math.random()*100>=chance){
  p.ask=one((p.ask||p.salary)*1.06);if(p.foreign)p.usd=Math.min(maxUSD(p,S.team),dollars(p)+2);
  log(p.name+' 제안 거절');save();render();dlg('협상 결렬','<p>'+esc(p.name)+' 선수가 조건을 거절했습니다.</p>'+btn('다시 제안','offer',p.id,'primary full gap'));return
 }
 let {comp,fee,from}=contract(p,S.team,price,y,ids);assignNumbers();save();render();
 let a=[{tag:'SIGNED',title:p.name,subtitle:'계약 성사',line:nm(S.team)+' · '+y+'년 '+(p.foreign?price+'만 달러':fmt(price*y)+'억'),p,t:S.team}];
 if(fee)a.push({tag:'COMPENSATION',title:comp?.name||'현금 보상',subtitle:short(from)+' 보상 확정',line:fmt(fee)+'억'+(comp?' + '+comp.name+' 이적':''),p:comp,t:from});
 celebrate(a)
}
function tone(){
 if(!sound||!window.AudioContext)return;
 try{
  ac??=new AudioContext();ac.resume();
  [392,523.25,659.25,784].forEach((hz,i)=>{let g=ac.createGain(),o=ac.createOscillator(),s=ac.currentTime+i*.085;o.frequency.value=hz;o.type='triangle';g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.11,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+.47);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.49)})
 }catch{}
}
function celebrate(a){popups=a.slice();nextCard()}
function nextCard(){
 let e=popups.shift();if(!e)return close();
 tone();let team=e.t||S.team;
 show('<section class="spot" style="--team:'+TEAMCOL[team]+'">'+Array.from({length:35},(_,i)=>'<i class="spark" style="left:'+rand(1,98)+'%;animation-delay:'+rand(0,95)/100+'s;background:'+['#ffc65c','#fff1bb','#9ccaff'][i%3]+'"></i>').join('')+'<i class="beam"></i><span class="label">'+esc(e.tag)+'</span><div class="prize">'+(e.p?jerseyHTML(team,e.p.jersey):trophy)+'</div><h2>'+esc(e.subtitle)+'</h2><h1>'+esc(e.title)+'</h1><p>'+esc(e.line)+'</p>'+btn((popups.length?'다음 '+ico('arrow'):e.last||'확인'),'card','','full')+(popups.length?btn('연출 건너뛰기','close','','ghost'):'')+'</section>')
}
function simulate(){
 if(!draft().done||S.phase!=='off')return navigate('draft');
 if(ids().some(t=>S.teams[t].filter(P).length<5||S.teams[t].filter(p=>!P(p)).length<9)){
  dlg('출전 선수 부족','<p>한 구단 이상에서 투수 5명 또는 타자 9명을 확보하지 못했습니다. 시즌을 진행하려면 선수를 보충하세요.</p>'+(S.y>2027&&!S.replay?btn('역대 신인 지명 시작','historic','','primary full gap'):btn('선수단 보충','fill','','primary full gap')));return
 }
 let f=own().filter(p=>p.foreign),internal=S.free.filter(p=>p.group&&p.oldTeam===S.team);
 dlg(S.y+' 시즌 개막','<p>정규시즌 '+games(S.y)+'경기와 포스트시즌을 한 번에 진행합니다.</p><div class="two gap">'+metric('외국인 선수',f.length+'명')+metric('미계약 내부 FA',internal.length+'명')+'</div>'+(internal.length?'<p class="subline">'+internal.map(p=>esc(p.name)).join(', ')+' 선수는 다른 구단과 계약할 수 있습니다.</p>':'')+btn('시즌 진행 '+ico('arrow'),'play','','primary full gap'))
}
function play(){
 if(S.phase!=='off'||!draft().done)return;
 show('<div class="spot"><div class="label">REGULAR SEASON</div><h1 class="gap">'+S.y+' 시즌</h1><p id="progress">개막전</p><progress id="meter" value="0" max="100"></progress></div>');
 let moves=playYear(),r=S.career[0],a=S.awards[S.y],frames=['전반기','올스타 브레이크','후반기','포스트시즌'],i=0;
 let timer=setInterval(()=>{
  if($('meter')){$('meter').value=(i+1)*25;$('progress').textContent=frames[i]}
  if(++i<4)return;clearInterval(timer);navigate('report');
  let events=[{tag:'KOREAN SERIES',title:nm(r.champ),subtitle:r.champ===S.team?'한국시리즈 제패!':'한국시리즈 우승',line:nm(S.team)+' · 정규 '+r.rank+'위 · '+record(r),t:r.champ}];
  for(let x of a.filter(x=>x.type==='MVP'||x.type==='신인왕'||x.type==='골든글러브'&&x.team===S.team))events.push({tag:x.type==='MVP'?'MOST VALUABLE PLAYER':x.type==='신인왕'?'ROOKIE OF THE YEAR':'GOLDEN GLOVE',title:x.name,subtitle:x.cat+' '+x.type,line:short(x.team)+' · WAR '+fmt(x.war)+' · '+x.stats,p:x,t:x.team});
  for(let x of moves)events.push({tag:'FREE AGENCY',title:x.p.name,subtitle:short(x.t)+' 이적',line:'보상 '+fmt(x.fee)+'억'+(x.comp?' + '+x.comp.name:''),p:x.p,t:x.t});
  events.at(-1).last='시즌 결산 보기';celebrate(events)
 },matchMedia('(prefers-reduced-motion: reduce)').matches?20:215)
}
function finance(){
 let x=finances();dlg('재정 상세','<div class="two">'+[['연간 운영 예산',x.max],['전체 연봉',x.pay],['지명 계약금',S.draftCost],['FA 보상 순지출',x.fees],['경쟁균형세',x.tax],['가용 예산',x.cash]].map(([k,v])=>metric(k,fmt(v)+'억')).join('')+'</div><p class="gap">'+(x.cap?'국내 선수 상위 40명 기준 '+fmt(x.counted)+'억 / '+x.cap+'억'+(x.exception?' · '+x.exception.name+' 50% 차감':''):'경쟁균형세 도입 전')+'</p>'+btn('규정 보기','rules','','full gap'))
}
function rules(){
 dlg('리그 규정과 게임 설정',[
 ['정규시즌','연도별 8~10개 구단과 126~144경기. 10구단은 상대당 16경기, 2025년부터 연장 11회. 무승부는 승률에서 제외합니다.'],
 ['가을야구','2015년부터 4위는 와일드카드 1승 또는 1무, 5위는 2승이 필요합니다. 현재 준PO·PO는 3선승, 한국시리즈는 4선승입니다.'],
 ['드래프트','2023년부터 전면 11라운드로 대학 선수 1명을 포함합니다. 첫 2년은 실제 기본 순서, 이후 게임 내 2년 전 최종 성적 역순입니다. 과거 연고 지명·특별 지명과 지명권 거래는 단순화했습니다. 2028년부터는 역대 신인 재등장 여부를 직접 선택합니다. 2027년 삼성 3라운드 지명권은 NC로 이전됩니다.'],
 ['FA','2023년부터 고졸 8시즌, 4년제 대졸 7시즌, 재자격 4시즌. 등록일은 출장 수로 추정합니다. 승인 인원 10명마다 외부 FA 1명씩 최대 4명. A는 20인 외 1명과 연봉 200% 또는 300%, B는 25인 외 1명과 100% 또는 200%, C는 150%입니다. 보상 방식은 원소속 구단 AI가 결정합니다.'],
 ['외국인 선수','현재 일반 3명 중 투수·타자 각각 최대 2명. 2019년부터 신규 100만 달러, 2023년부터 총액 400만 달러에 재계약 연차당 10만 달러 추가. 게임은 총액 초과를 차단합니다. 2026년부터 아시아 1명 별도, 첫해 20만 달러. 게임 환율은 1달러당 1,300원입니다.'],
 ['경쟁균형세','신인과 외국인을 제외한 연봉 상위 40명을 합산합니다. 2026년부터 구단 7시즌 이상 최고 연봉자 1명은 절반을 제외합니다. 초과분의 30%·50%·100%를 차례로 부과하며 3연속부터 1R 지명권이 9단계 내려갑니다. 2028년 이후 상한액은 고정합니다.'],
 ['명예의 전당','게임 내 한 팀에서 10시즌 이상 출전하고 은퇴한 선수 중 타자 50, 선발 45, 불펜 35 WAR부터 영구결번을 부여합니다. 실제 구단 기준과 다를 수 있습니다.'],
 ['자료와 시뮬레이션','2000~2025 KBO 1군 기록(juho127/KBO), 수비 기록(baseballChatbot7), 한국어 위키백과 연도별 지명표와 KBO 2027 지명 결과를 사용했습니다. 2025·26년 시작 FA는 KBO 승인 명단입니다. 그 외 FA, 등록·보호 명단, 일부 과거 예외, 연봉, 나이, 수상, 등번호, WAR와 협상은 게임 추정치입니다.']
 ].map(([k,v])=>'<h3 class="gap">'+k+'</h3><p class="subline">'+v+'</p>').join(''))
}
function settings(){
 dlg('설정','<div class="stack">'+btn('효과음 '+(sound?'켜짐':'꺼짐'),'sound')+btn('리그 규정과 게임 설정','rules')+(S?btn('저장 파일 내보내기','export'):'')+btn('저장 파일 불러오기','import')+(S?btn('새 커리어 시작','reset','','bad'):'')+muted('로드 투 왕조 6.1 · 이 브라우저에 자동 저장')+'</div>')
}
function restore(s){
 if(![3,6].includes(s?.v)||!s.teams?.[s.team]||!Object.hasOwn(CLUBS,s.team)||!['result','off'].includes(s.phase)||!Number.isInteger(s.y)||!s.draft||!Array.isArray(s.career))throw Error();
 let old=S;
 try{
  S=s;
  if(s.v===3){
   delete s.catalog;s.v=6;s.streak={};s.signed={};s.fees={};s.quota=clamp(Math.ceil(s.free.length/10),1,4);
   let d=s.draft;d.legacy=true;d.queue=Array.from({length:d.order.length*10},(_,i)=>[d.order[i%d.order.length],Math.floor(i/d.order.length)+1]);
   for(let p of s.free)if(p.oldTeam){p.group='일반';p.prev=p.salary}
   for(let p of all()){p.stay=0;p.payHist=[p.salary]}
   if(s.phase==='off'&&(!d.done||!d.pick&&classes[s.y])){if(!d.pick)makeDraft();autoPick()}
  }
  statePlus();if(ids().some(t=>!CLUBS[t]))throw Error();
  for(let p of all().concat(draft().players))if(!Array.isArray(p.history)||typeof p.name!=='string'||!Number.isFinite(p.ov))throw Error();
  year=s.career[0]?.y||0;team=s.team;page=s.phase==='result'?'report':'home';tab='club';pit=0;selection='all';render()
 }catch(e){S=old;throw e}
}
function importGame(){
 let file=document.createElement('input');file.type='file';file.accept='.json';
 file.onchange=async()=>{try{
  if(!file.files[0]||S&&!confirm('현재 커리어를 불러온 파일로 교체할까요?'))return;
  let raw=await file.files[0].text();
  if(/[<>]|\\u00(?:3c|3e)/i.test(raw))throw Error();
  restore(JSON.parse(raw));save();close();notify('저장 파일을 불러왔습니다.')
 }catch{notify('저장 파일을 확인해 주세요.');close();render()}};
 file.click()
}
function download(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='왕조_'+S.team+'_'+S.y+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
function redrawStart(){let name=$('mgr').value;render();$('mgr').value=name}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const k=b.dataset.key;
 switch(b.dataset.do){
 case 'choose':sel=k;redrawStart();break;
 case 'start':initial();navigate('home');break;
 case 'go':navigate(k);break;
 case 'close':close();break;
 case 'theme':root.classList.toggle('dark');try{localStorage.setItem('road-kbo-theme',root.classList.contains('dark')?'dark':'light')}catch{}if(!S)redrawStart();else render();break;
 case 'settings':settings();break;
 case 'sound':sound=!sound;try{localStorage.setItem('dynasty-sound',String(sound))}catch{}tone();settings();break;
 case 'rules':rules();break;
 case 'finance':finance();break;
 case 'filter':selection=k;render();break;
 case 'profile':profile(k);break;
 case 'take':{
  let p=take(k);if(!p)break;selection='all';search='';render();window.scrollTo(0,0);
  celebrate([{tag:S.y+' · DRAFT PICK',title:p.name,subtitle:roundName(p.draftRound)+' · 전체 '+p.draftNo+'순위',line:nm(S.team)+'  /  '+posLabels[p.pos]+'  /  잠재 '+p.grade,p,t:S.team,last:draft().done?'지명 결과 보기':'다음 지명'}]);break
 }
 case 'draftLog':draftLog=!draftLog;render();break;
 case 'offer':offer(k);break;
 case 'propose':propose();break;
 case 'sign':sign();break;
 case 'card':nextCard();break;
 case 'simulate':simulate();break;
 case 'play':play();break;
 case 'next':{
  if(S.phase!=='result')break;
  if(S.y>=2027&&S.replay==null&&k===''){
   dlg('실명 드래프트가 끝났습니다','<p>2027년까지 실제 지명 명단을 사용합니다. 이후 역대 신인을 다시 뽑아 왕조를 이어갈 수 있습니다. 같은 이름의 현역 선수는 제외합니다.</p>'+btn('역대 신인으로 계속','next','replay','primary gap full')+btn('기존 선수만으로 진행','next','limited','gap full')+'<p class="subline">기존 선수만으로 진행하면 선수가 부족해질 때 역대 신인으로 전환할 수 있습니다.</p>');break
  }
  if(k){S.replay=k==='replay';close()}
  let legends=rollover();navigate('home');
  if(legends.length)celebrate(legends.map(p=>({tag:'HALL OF FAME',subtitle:nm(p.team)+' 영구결번',title:'#'+p.jersey+' '+p.name,line:p.seasons+'시즌 · 통산 WAR '+fmt(p.war),p,t:p.team})));break
 }
 case 'historic':S.replay=true;makeDraft();autoPick();save();close();navigate('draft');break;
 case 'fill':fillDepth();save();close();navigate('team');break;
 case 'release':{
  let p=own().find(p=>p.id===k);
  if(p&&confirm(p.name+' 선수를 방출할까요?')){releasePlayer(p,S.team);save();close();render()}break
 }
 case 'tab':tab=k;category='war';sorter='war';render();window.scrollTo(0,0);break;
 case 'sort':sorter=k;render();break;
 case 'pit':pit=+k;category='war';sorter='war';render();break;
 case 'latest':navigate('report');break;
 case 'export':download();break;
 case 'import':importGame();break;
 case 'reset':if(confirm('이 브라우저의 현재 커리어를 지우고 새로 시작할까요?')){saveSerial++;localStorage.setItem(SAVE,'null');S=null;page='home';close();render()}break
 }
});
document.addEventListener('input',e=>{
 let el=e.target;
 if(el.id==='search'){search=el.value;$('rows').innerHTML=({team:rosterRows,draft:draftRows,market:marketRows})[page]()}
 if(['price','years'].includes(el.id))updateOffer();
 if(el.matches('.protect input')){
  let n=protectCount(offerState.p),count=modal.querySelectorAll('input:checked').length;
  $('count').textContent=count+' / '+n+'명';modal.querySelector('[data-do=sign]').disabled=count!==n
 }
});
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.id==='startYear'){yr=+el.value;if(!league(yr).includes(sel))sel='SS';redrawStart()}
 if(el.id==='category'){category=el.value;render()}
 if(el.id==='team'){team=el.value;render()}
 if(el.id==='year'){year=+el.value;render()}
});
modal.addEventListener('cancel',e=>{e.preventDefault();if(!$('meter'))close()});
async function boot(){
 try{
  sound=localStorage.getItem('dynasty-sound')==='true';root.classList.toggle('dark',localStorage.getItem('road-kbo-theme')==='dark');
  let raw=localStorage.getItem(SAVE)??localStorage.getItem(LEGACY);
  if(raw==='large'){
   const db=await storeDB(),r=db.transaction('saves').objectStore('saves').get('career');
   raw=await new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=reject})
  }
  if(raw&&raw!=='null')restore(JSON.parse(raw))
 }catch{notify('저장 파일을 확인해 주세요.')}
 if(!S)render()
}
boot()
