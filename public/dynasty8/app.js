'use strict';
let page='home',mode='all',search='',year=0,tab='club',pit=0,team='',catalog=[],sorter='war',category='war',popups=[],offerState=null,sound=false,ac,selection='all',draftLog=false;
const root=document.documentElement,modal=$('modal'),main=$('main'),muted=s=>'<small>'+esc(s)+'</small>';
const btn=(text,action,arg='',cls='',off=false)=>'<button class="'+cls+'" data-do="'+action+'" data-key="'+esc(arg)+'" '+(off?'disabled':'')+'>'+text+'</button>';
const go=(key,text,cls='')=>btn(text,'go',key,cls),panel=s=>'<section class="panel">'+s+'</section>',empty=s=>'<div class="empty">'+s+'</div>';
const title=(s,x='')=>'<div class="title"><h2>'+s+'</h2>'+x+'</div>',metric=(k,v)=>'<div class="metric"><small>'+k+'</small><b>'+v+'</b></div>',badge=(k,cl='')=>'<span class="chip '+cl+'">'+k+'</span>';
const seg=(a,k,v)=>'<div class="seg">'+a.map(([id,label])=>btn(label,k,id,v==id?'on':'')).join('')+'</div>';
const table=(head,rows,cls='')=>'<div class="table '+cls+'"><table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
const tr=(cells,mine=false)=>'<tr class="'+(mine?'mine':'')+'">'+cells.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
const emblem=(t,big=false,y=S?.y||yr)=>crest84(t,y,big);
const pos=p=>'<span class="pos '+(P(p)||['SU','CL','LR','MR'].includes(p.pos)?'pitch':'')+'">'+esc(p.pos)+'</span>';
const player=(p,detail='',show=true)=>btn((show?pos(p):'')+'<span><b>'+esc(p.name)+'</b>'+(detail?muted(detail):'')+'</span>','profile',p.id,'item');
const grade=g=>'<span class="grade '+esc(g)+'">'+esc(g)+'</span>',roundName=n=>n?n+'R':'1차';
const trophy='<img class="trophy" alt="" src="./series84.webp">';
const logo='<div class="brand">'+mark84()+'<span>로드 투 왕조</span><small>9.1</small></div>';
const navItems=[['home','home','단장실'],['draft','draft','드래프트'],['market','fa','영입'],['team','team','선수단'],['report','stats','결산'],['hall','cup','명예의 전당']];
ICONS.gear='<circle cx="12" cy="12" r="3"/><path d="M9 3l1-2h4l1 2 2 1 3 0 2 4-2 2v4l2 2-2 4-3 0-2 1-1 2h-4l-1-2-2-1H4l-2-4 2-2v-4L2 8l2-4h3Z"/>';
function theme(t){
 root.style.setProperty('--team',club84(t,S?.y||yr).color);root.style.setProperty('--stadium','url("./stadium84.webp")');
}
function render(){
 main.dataset.page=S?(page==='home'&&S.phase==='result'?'report':page):'start';
 root.dataset.screen=main.dataset.page;
 root.style.setProperty('--highlight',club84(S?.team||sel||'SS',S?.y||yr).hi);
 theme(S?.team||sel||"SS");let nav=S?navItems.map(([k,i,s])=>go(k,ico(i)+s,page===k?'on':'')).join(''):'';
 $('bar').innerHTML=logo+'<nav>'+nav+'</nav><div class="tools">'+(S?btn(ico('search'),'search86')+ '<span class="name">'+S.y+' · '+short(S.team)+'</span>':'')+btn(ico(root.classList.contains('dark')?'sun':'moon'),'theme')+btn(ico('gear'),'settings')+'</div>';
 $('bar').querySelector('[data-do=theme]').ariaLabel='테마 변경';$('bar').querySelector('[data-do=settings]').ariaLabel='설정';
 if(S)$('bar').querySelector('[data-do=search86]').ariaLabel='선수 검색';
 $('nav').innerHTML=nav;
 for(const el of document.querySelectorAll('nav button.on'))el.setAttribute('aria-current','page');
 main.innerHTML=S?({home,draft:draftUI,market,team:roster,report,hall})[page]():start();
 if(S)saveStatus83(S);
 mount()
}
function mount(){document.querySelectorAll('.jersey-canvas:not([data-ready])').forEach(initJersey)}
function navigate(v){
 stopRelay85();
 if(!S)return;$('toast').style.display='none';resetBoard();reviewTeam=S.team;page=['fa','foreign','free'].includes(v)?'market':v;mode=v==='free'?'free':v==='foreign'?'foreign':v==='fa'||v==='market'?'fa':'all';selection='all';search='';year=S.career[0]?.y||0;team=S.team;tab='club';pit=0;category='war';sorter='war';draftLog=false;
 render();window.scrollTo(0,0)
}
function step(v,i,name,sub,status,done){
 return go(v,'<span class="stamp '+(done?'ok':'')+'">'+ico(done?'check':i)+'</span><span class="grow"><h3>'+name+'</h3>'+muted(sub)+'</span>'+badge(status,done?'':'blue')+ico('arrow'),'step')
}
function draftUI(){
 if(rivalTurn85())return draftStage85();
 let d=draft(),picks=myPicks(),done=d.done,need=!done&&S.y>=2023&&!picks.some(p=>p.college);
 let step=done?'지명 완료':turnLabel87(d.pick);
 let top='<div class="drafthead spread">'+(done?'':'<div class="pick84" aria-hidden="true"><small>PICK</small><b>'+(pickInfo87(d.pick).overall87??(pickInfo87(d.pick).stage87?'<span class="priorityPick87">'+(pickInfo87(d.pick).stage87==='우선 지명'?'우선':'1차')+'</span>':d.pick+1))+'</b></div>')+'<div><small>'+S.y+(S.replay&&S.y>2027?' 역대 신인 드래프트':' 신인 드래프트')+'</small><h1>'+(d.empty?'실명 명단 종료':step)+'</h1>'+muted(d.empty?'2027년까지의 실제 지명 명단을 사용합니다.':nm(S.team)+' · '+picks.length+'명 지명')+'</div>'+(need?badge('대학 선수 1명 필수'):done?go('home','홈으로','smallBtn'):badge(d.open91?'전면 지명':S.y>=2023?'대학 지명 충족':S.era?'시대별':'자유 지명'))+'</div>';
 if(!done&&S.era&&turn()[1]===0)top+='<div class="brief">'+(pickInfo87(d.pick).stage87==='우선 지명'?'신생 구단 전용 우선 지명입니다. 해당 구단의 우선 지명 후보만 표시됩니다.':'연고 1차 지명입니다. 이 방식에서는 당시 1차 지명 명단만 표시됩니다.')+
  (S.data87&&!S.open91?btn(canOpenDraft91()?'지금 전면 드래프트로 변경':'다음 시즌부터 전면 드래프트로 변경','changeDraft91','','faint full gap'):'')+'</div>';if(!done)top+='<div class="draftAI spread"><span><span class="quick">후보 '+candidates().length+'명 · 지명권 '+d.queue.slice(d.pick).filter(q=>q[0]===S.team).length+'장</span>'+muted('우리 구단 스카우트 평가')+'</span>'+btn('남은 지명 맡기기','priority','','faint')+'</div>';
 if(!done)top+=briefing86();if(done&&picks.length&&S.phase==='off')top+='<div class="summaryStrip">직접 '+picks.filter(x=>!x.ai).length+'명 · 위임 '+picks.filter(x=>x.ai).length+'명'+go('fa','FA 시장으로 '+ico('arrow'),'plain link')+'</div>';
 if(!done)top+=lastRivals85();
 let roster=(draftLog?d.history:picks).slice().reverse().map(x=>'<div class="line">'+player(x,short(x.team)+' · '+(x.stage87||roundName(x.round))+(x.source89?pickSource89(x):''))+'<b>'+(x.stage87&&!x.overall87?'':(x.overall87||x.no)+'순위')+'</b></div>').join('');
 return '<div class="stack">'+top+'<div class="grid"><section class="panel flush">'+(done?'<div class="pad">'+title('우리 구단 지명 결과')+(picks.map(x=>'<div class="line">'+player(x,selectionLabel87(x)+pickSource89(x))+grade(x.grade)+'</div>').join('')||empty('지명할 선수가 없습니다.'))+(S.phase==='off'?go('fa','FA 시장으로 '+ico('arrow'),'primary gap full'):go('report','결산으로','primary gap full'))+'</div>':filters()+'<div id="rows">'+draftRows()+'</div>')+'</section>'+panel(title('지명 현황',btn(draftLog?'우리 팀만':'전체 보기','draftLog','','plain small link'))+'<div class="table">'+(roster||empty('첫 지명을 기다리고 있어요.'))+'</div>')+'</div></div>'
}
function market(){return marketUI85()}
const record=r=>r.w+'승 '+r.l+'패 '+(r.d||0)+'무';
function val(h,k,d){
 if(k==='ip'&&h.outs!=null)return ipText(h.outs);
 let n=h[k];if(n==null)return '–';
 return d===3?n.toFixed(3).replace(/^0/,''):d?n.toFixed(d):n
}
function statsTable(rows,personal=false){return personal?playerStats86(rows):seasonStats86(rows)}
function report(){
 let r=S.career.find(x=>x.y===year)||S.career[0];
 if(!r)return panel(title('시즌 결산')+empty('시즌을 마치면 구단 성적과 리그 TOP 5가 열립니다.')+go('home','스토브리그로','primary full'));
 year=r.y;
 if(!r.standings.some(t=>t.id===reviewTeam))reviewTeam=r.team;
 let rows=seasonRows(year),ownRows=rows.filter(x=>x.h.team===reviewTeam),awards=S.awards[year]||[],champ=r.champ===reviewTeam;
 let tabs=seg([['club','구단 결산'],['league','리그 TOP 5'],['awards','시상식'],['rank','순위 · 가을야구']],'tab',tab);
 let head='<div class="spread"><h1>시즌 결산</h1><select id="year">'+S.career.map(x=>'<option '+(x.y===year?'selected':'')+' value="'+x.y+'">'+x.y+' 시즌</option>').join('')+'</select></div>';
 let action=S.phase==='result'&&S.y===year?btn(S.y===2050?'커리어 종료':(S.y+1)+' 오프시즌으로 '+ico('arrow'),'next','','primary',S.y>=2050):S.phase==='result'?btn('최신 시즌으로','latest','','primary'):go('home','홈으로','primary');
 let sw=seg([[0,'타자'],[1,'투수']],'pit',pit),content='';
 if(tab==='club'){
  let me=r.standings.find(t=>t.id===reviewTeam),best=ownRows.sort((x,z)=>z.h.war-x.h.war)[0];
  content=selectBox('reportTeam','결산 구단',r.standings.map(t=>[t.id,nmAt(t.id,year)]),reviewTeam)+'<section class="stadium"><div><span class="label">'+year+' &nbsp; SEASON REVIEW</span><h1>'+(champ?short(reviewTeam,year)+' 한국시리즈 우승':nmAt(reviewTeam,year)+' '+(me.rank||r.standings.indexOf(me)+1)+'위')+'</h1><p>'+record(me)+' · 승률 '+val({v:winRate(me)},'v',3)+' · 정규 '+(me.rank||r.standings.indexOf(me)+1)+'위</p></div>'+(champ?trophy:emblem(reviewTeam,true,year))+'</section>'+
  '<div class="panel"><div class="four">'+metric('득점',me.rf)+metric('실점',me.ra)+metric('팀 WAR',fmt(sum(ownRows,x=>x.h.war)))+metric('수상',awards.filter(a=>a.team===reviewTeam).length+'회')+'</div>'+
  (best?'<div class="spread gap"><div class="row">'+badge('팀 MVP','yellow')+player({...best.p,pos:best.h.role||best.p.pos},best.h.role&&best.h.role!==best.p.pos?'시즌 주 보직 · 등록 '+(posLabels[best.p.pos]||best.p.pos):'')+'</div><strong>WAR '+fmt(best.h.war)+'</strong></div>':'')+'</div>'+
  (reviewTeam===r.team?moments(r)+review8(r):'')+formReview82(ownRows)+seasonStats86(ownRows)+compareClub87(ownRows,year,reviewTeam)+groundReport89(reviewTeam,year,r.standings?.find(q=>q.id===reviewTeam))+milestonesBook88(ownRows,reviewTeam)+farmBook87(year,reviewTeam)+injuryList86(reviewTeam,year)+(typeof marketRecap86==='function'?marketRecap86(r):'')
 }else if(tab==='league'){
  content='<div class="spread wrap">'+sw+muted(pit?'ERA·WHIP 기준 '+games(year)+'이닝':'타율·출루율·장타율·OPS 기준 '+paCut(year)+'타석')+'</div><select class="category" aria-label="순위 부문" id="category">'+marks[pit].map(m=>'<option value="'+m[0]+'" '+(category===m[0]?'selected':'')+'>'+m[1]+' TOP 5</option>').join('')+'</select><div class="cards ranking">'+marks[pit].map(m=>{
   let a=leaders(rows,pit,m,year);
   return '<div class="panel leader '+(m[0]===category?'active':'')+'">'+title(m[1],badge('TOP 5'))+(a.map(({p,h},i)=>'<div class="line"><span class="rank '+(i?'':'first')+'">'+(i+1)+'</span>'+player(p,short(h.team,year),false)+'<span class="score '+(h.team===r.team?'link':'')+'">'+val(h,m[0],m[2])+'</span></div>').join('')||empty('해당 기록 없음'))+'</div>'
  }).join('')+'</div>'+compareLeague87(rows,year)+seasonStats86(rows,true)+milestonesBook88(rows)+farmBook87(year)
 }else if(tab==='awards'){
  content=voteCard90(r)+['주요 수상','골든글러브','개인 타이틀'].map((l,i)=>panel(title(l)+awards.filter(a=>i===0?['MVP','신인왕'].includes(a.type):i===1?a.type==='골든글러브':!['MVP','신인왕','골든글러브'].includes(a.type)).map(a=>'<div class="award">'+badge(esc(i===1?a.cat:a.type),'yellow')+player(a,short(a.team,year),false)+'<span class="end"><b>WAR '+fmt(a.war)+'</b></span></div>').join(''))).join('')
 }else{
  content='<section class="stadium"><div><span class="label">KOREAN SERIES</span><h1>'+nmAt(r.champ,year)+' 우승</h1><p>'+(r.second?'준우승 · '+nmAt(r.second,year):year+' 시즌')+'</p></div>'+trophy+'</section>'+
  (r.ps?panel(title('포스트시즌')+r.ps.map(s=>'<details><summary class="line"><strong>'+s.label+'</strong><span>'+short(s.a,year)+' '+s.w+' : '+s.l+' '+short(s.b,year)+(s.d?' ('+s.d+'무)':'')+'</span>'+badge(short(s.winner,year)+' 승','blue')+'</summary><div class="row wrap gap">'+s.scores.map((a,i)=>badge((i+1)+'차전 '+a.join(' - '))).join('')+'</div></details>').join('')):'')+
  '<div class="panel flush"><div class="pad"><h2>정규시즌 순위</h2></div>'+table(['구단','승','패','무','승률','득점','실점'],r.standings.map((x,i)=>tr(['<strong>'+(x.rank||i+1)+'　'+short(x.id,year)+'</strong>',x.w,x.l,x.d||0,val({v:winRate(x)},'v',3),x.rf,x.ra],x.id===r.team)))+'</div>'
 }
 return '<div class="stack">'+head+(r.clubReport91?'<div class="brief">구단주 평가 · '+esc(r.clubReport91)+'</div>':'')+tabs+content+'<div class="spread wrap proceed8">'+(tab==='club'?btn('리그 TOP 5','tab','league'):btn('구단 결산','tab','club'))+action+'</div></div>'
}
const nmAt=(t,y)=>clubName(t,y);
function hall(){
 let list=S.hall.filter(x=>selection==='all'||x.team===S.team);
 return '<div class="stack"><div class="stadium"><div><span class="label">HALL OF FAME</span><h1>명예의 전당</h1><p>리그 영구결번 '+S.hall.length+'명</p></div>'+trophy+'</div><div class="spread">'+seg([['all','리그 전체'],['mine','우리 구단']],'filter',selection)+btn('헌액 기준','rules','','plain link')+'</div>'+
 (list.length?'<div class="cards">'+list.map(x=>panel('<div class="spread">'+emblem(x.team)+'<h1 class="gold">#'+x.jersey+'</h1></div><div class="gap">'+player(x,short(x.team,x.last)+' · '+x.first+'–'+x.last)+'</div><div class="two gap">'+metric(x.mark88?'통산 기록':'게임 WAR',x.mark88||fmt(x.war))+metric('시즌',x.seasons)+'</div>')).join('')+'</div>':panel(empty('아직 영구결번 선수가 없습니다.')+'<p class="center">한 구단에서 10시즌 이상 활약하고 은퇴한 선수가 대상입니다. 자세한 내용은 헌액 기준을 확인하세요.</p>'))+officeArchive91()+(typeof retirementHall86==='function'?retirementHall86():'')+'</div>'
}
function show(body,cls=''){
 modal.className=cls;modal.innerHTML=body;modal.scrollTop=0;if(!modal.open)modal.showModal();mount()
}
function dlg(name,body){
 show('<div class="dlg"><div class="spread head"><h2>'+name+'</h2>'+btn('×','close','','x')+'</div>'+body+'</div>')
}
function close(){modal.close();modal.innerHTML='';popups=[]}
function lookup(id){return all().find(x=>x.id===id)||draft().players.find(x=>x.id===id)||draft().founders87?.find(x=>x.id===id)||catalog.find(x=>x.id===id)}
function profile(id){
 let p=lookup(id);if(!p)return;
 let a=p.history||[],t=ids().find(k=>S.teams[k].includes(p))||p.oldTeam||p.last?.team||S.team,isD=draft().players.includes(p)&&!draft().done,h=p.last;
 let body='<div class="row"><div class="kitProfile88">'+jerseyHTML(t,p.jersey,S.y,p.name)+zoomKit88()+'</div><div>'+pos(p)+' '+badge(posLabels[p.pos]||p.pos)+'<h2 class="gap">'+esc(p.name)+'</h2>'+muted((isD?p.school||'신인':p.status==='abroad'?esc(p.abroad):p.status==='free'||S.free.includes(p)||S.foreignFree.includes(p)?(p.oldTeam?'전 '+nm(p.oldTeam):'무소속'):p.status==='retired'?(h?.team?'마지막 소속 '+clubName(h.team,h.y):'은퇴'):nm(t))+' · '+p.age+'세'+(p.ageEstimated?' 추정':''))+traitsLine87(p,isD)+'</div></div>'+
 '<div class="three gap">'+metric('현재',p.ov)+metric('추천',scoutGrade85(p))+metric('게임 누적 WAR',a.length?fmt(sum(a,x=>x.war||0)):'–')+'</div>';
 if(draft().founders87?.includes(p))body+='<p class="brief">신생 구단 지명 · '+(S.y+1)+'년 1군 합류 예정</p>';
 if(isD&&p.paths83)body+='<p class="brief">투타 선택 가능 · 지명할 때 '+(p.paths83[0]==='RP'?'불펜투수':'선발투수')+' 또는 '+esc(posLabels[p.paths83[1]])+' 육성을 결정합니다.</p>';
 if(!isD&&h?.squad86===2)body+='<p class="subline">'+esc(short(h.team,h.y))+' · '+farmLine86(p)+'</p>';
 else if(!isD&&h?.role)body+='<p class="subline">'+h.y+' '+(h.team?short(h.team,h.y):'')+' 시즌 기용 · '+esc(posLabels[h.role]||h.role)+' · '+h.g+'경기'+(h.gs!=null?' · 선발 '+h.gs+'회':' · '+h.pa+'타석')+'</p>';
 body+=scouting82(p)+actions(p);
 if(own().includes(p)&&S.phase==='off')body+=playerAssignment86(p);
 if(!isD)body+='<p class="subline">'+(p.status==='abroad'?p.exitYear+' '+esc(p.abroad)+' 이적':p.status==='retired'?'은퇴':p.foreign?esc(p.origin)+' · '+cashUSD86(dollars(p)):p.status==='free'?'희망 연봉 '+fmt(asking(p))+'억 · '+(p.group?esc(p.group)+' FA'+(serviceBadge89(p)?' · '+esc(serviceText89(p)):''):'자유계약'):'연봉 '+wageDisplay89(p.salary)+'억 · 잔여 '+p.years+'년 · '+esc(serviceText89(p)))+'</p>';
 if(!isD&&typeof compensationProfile87==='function')body+=compensationProfile87(p);
 if(!isD){
  const entry=routeNote88(p);
  if(entry)body+=muted(esc(entry));
  body+=relayProfile90(p)+payHistory89(p)+foreignCareer86(p)+growthCurve84(p)+recent(p)+comparePlayer87(p)+lifetimeTable88(p)+pastCareer87(p)
 }
 if(p.last?.injury)body+=muted('최근 시즌 부상 발생 · 예상 결장 '+p.last.injury+(P(p)?'회 등판':'경기'));
 if(a.some(x=>x.farm86))body+='<details class="gap"><summary>2군 시즌 기록</summary>'+a.filter(x=>x.farm86).slice().reverse().map(x=>'<p>'+esc(short(x.team,x.y))+' · '+farmLine86(p,x)+'</p>').join('')+'</details>';
 if(a.length)body+='<details class="gap"><summary>게임 내 전체 시즌 기록</summary>'+statsTable(a.map(h=>({p,h})),true)+'</details>';
 if(p.deal)body+='<p class="subline">'+p.deal.y+'년 체결 · '+span87(p.deal)+' '+ (p.deal.foreign?cashUSD86(p.deal.price):fmt(p.deal.price*p.deal.years+(p.deal.bonus||0)+(p.deal.option||0))+'억') +extensionNote87(p.deal)+(p.deal.option||p.deal.plus87?' · 보장 '+fmt(guaranteed86(p.deal))+'억 / 옵션 '+fmt(p.deal.option||0)+'억':'')+(p.deal.fee?' · 보상 '+feeText89(p.deal.fee)+'억 '+esc(p.deal.comp):'')+'</p>';
 if (p.awards?.length)body+='<h3 class="gap mb">수상 이력</h3><div class="row wrap">'+p.awards.map(x=>badge(x.year+' '+(x.team?short(x.team,x.year)+' ':'')+esc(x.type),'yellow')).join('')+'</div>';
 if(isD&&!draft().done&&!rivalTurn85())body+=candidates().includes(p)?btn('지명 확정','take',p.id,'primary full gap'):'<p class="brief">'+(turn()?.[1]===0?'이번 우선·연고 지명 대상이 아닙니다. 다음 일반 지명에서 확인하세요.':'현재 순번에서는 대학 선수 의무 지명 조건에 맞지 않습니다.')+'</p>';
 else if(page==='market'&&catalog.some(q=>q.id===p.id))body+=btn('계약 제안','offer',p.id,'primary full gap');
 else if(own().includes(p)&&S.phase==='off'&&p.draftYear!==S.y&&p.signedYear!==S.y&&p.id!==S.posting86?.id&&!p.plan)body+=btn('방출','release',p.id,'bad gap');
 dlg('선수 정보 · '+esc(p.name),body)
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
 show('<section class="spot" data-event="'+esc(e.tag)+'" data-year="'+S.y+'" style="--team:'+club84(team,S.y).color+'"><span class="label">'+esc(e.tag)+'</span><div class="prize">'+(e.p?jerseyHTML(team,e.p.jersey,S.y,e.p.name):e.tag==='KOREAN SERIES'?trophy:cinemaPrize84(e.tag))+'</div><h2>'+esc(e.subtitle)+'</h2><h1>'+esc(e.title)+'</h1><p>'+esc(e.line)+'</p>'+btn((popups.length?'다음 '+ico('arrow'):e.last||'확인'),'card','','full')+(popups.length?btn('연출 건너뛰기','close','','ghost'):'')+'</section>')
}
function simulate(){
 if(!draft().done||S.phase!=='off')return navigate('draft');
 if(ids().some(t=>S.teams[t].filter(P).length<5||S.teams[t].filter(p=>!P(p)).length<9)){
  dlg('출전 선수 부족','<p>한 구단 이상에서 투수 5명 또는 타자 9명을 확보하지 못했습니다. 시즌을 진행하려면 선수를 보충하세요.</p>'+(S.y>2027&&!S.replay?btn('역대 신인 지명 시작','historic','','primary full gap'):btn('선수단 보충','fill','','primary full gap')));return
 }
 if(S.posting86)return postingRoom86();
 if(undecided86().length){
  dlg('내부 FA 결정 대기','<p>'+undecided86().map(p=>esc(p.name)).join(', ')+' 선수의 잔류 협상을 먼저 결정하세요.</p>'+go('fa','잔류 협상하기','full primary gap')+btn('남은 선수 모두 유보하고 개막 준비','deferOpen86','','full gap'));return
 }
 let f=own().filter(p=>p.foreign),internal=S.free.filter(p=>p.group&&p.oldTeam===S.team);
 dlg(S.y+' 시즌 개막','<p>정규시즌 '+games(S.y)+'경기와 포스트시즌을 한 번에 진행합니다.</p>'+(S.foreignFree.some(renewal82)?'<p class="bad gap">재계약 미결 '+S.foreignFree.filter(renewal82).map(p=>esc(p.name)).join(', ')+' · 개막 시 협상을 포기합니다.</p>':'')+'<div class="two gap">'+metric('외국인 선수',f.length+' / '+(forLimit(S.team)+(S.y>=2026?1:0))+'명')+metric('미계약 내부 FA',internal.length+'명')+'</div>'+(internal.length?'<p class="subline">'+internal.map(p=>esc(p.name)).join(', ')+' 선수는 다른 구단과 계약할 수 있습니다.</p>'+(internal.some(p=>protectCount(p,null)>0)?'<label class="row gap"><input type="checkbox" id="manual8" checked>보상선수 직접 지명 · 해제하면 부단장에게 위임</label>':'')+'':'')+(internal.length?go('fa','내부 FA 협상하기','full gap'):'')+(missingImport85()?'<p class="subline gap">'+importSummary85()+'</p>'+btn('빈자리 보강을 부단장에게 맡기기','askFill85','','faint full gap')+go('foreign','직접 영입하기','full gap'):'')+'<label class="row gap"><input type="checkbox" id="wrap86" '+(S.skipWrap86?'':'checked')+'>개막 전 FA 계약 발표 보기</label><label class="row gap"><input type="checkbox" id="interrupt86" '+(S.pausePref86?'checked':'')+'>전반기 외국인 부진 시 교체 보고 받기</label>'+btn('시즌 진행 '+ico('arrow'),'play','','primary full gap'))
}
function play(){
 if(S.phase!=='off'||!draft().done)return;
 if(!S.marketMoves){
  if(S.posting86)return postingRoom86();
  if(undecided86().length)return simulate();
  S.pausePref86=S.interrupt86=!!$('interrupt86')?.checked;
  S.skipWrap86=$('wrap86')?!$('wrap86').checked:false;
  let manual=$('manual8')?.checked!==false;
  S.marketMoves=rivals(manual);
  if(manual){
   S.receiving=S.marketMoves.map((x,i)=>x.fee&&x.p.group&&protectCount(x.p,x.t)?i:-1).filter(i=>i>=0);
   if(S.receiving.length){save();return receive8()}
   delete S.receiving
  }
 }
 if(S.receiving?.length)return receive8();
 if(!S.mid86&&S.announced86!==S.y){
  S.announced86=S.y;S.announcements86=signedList86();
  if(typeof showMarket86==='function'&&(S.announcements86.length||outsideMarket87(S.y))&&!S.skipWrap86){S.winterWrap86=true;save();return showMarket86()}
 }
 show('<div class="spot"><div class="label">REGULAR SEASON</div><h1 class="gap">'+S.y+' 시즌</h1><p id="progress">개막전</p><progress id="meter" value="0" max="100"></progress></div>');
 let moves=playYear(!!S.interrupt86);if(moves==='break')return showBreak86();if(!moves){close();render();return}
 let r=S.career[0],a=S.awards[S.y],frames=['전반기','올스타 브레이크','후반기','포스트시즌'],i=0;
 let timer=setInterval(()=>{
  if($('meter')){$('meter').value=(i+1)*25;$('progress').textContent=frames[i]}
  if(++i<4)return;clearInterval(timer);navigate('report');
  let events=[{tag:'KOREAN SERIES',title:nm(r.champ),subtitle:r.champ===S.team?'한국시리즈 제패!':'한국시리즈 우승',line:nm(S.team)+' · 정규 '+r.rank+'위 · '+record(r),t:r.champ}];
  for(let x of a.filter(x=>x.type==='MVP'||x.type==='신인왕'||x.type==='골든글러브'&&x.team===S.team))events.push({tag:x.type==='MVP'?'MOST VALUABLE PLAYER':x.type==='신인왕'?'ROOKIE OF THE YEAR':'GOLDEN GLOVE',title:x.name,subtitle:x.cat+' '+x.type,line:short(x.team)+' · WAR '+fmt(x.war)+' · '+x.stats,p:x,t:x.team});
  for(let x of (r.highlights||[]).slice(0,3))events.push({tag:'CAREER MILESTONE',title:x.name,subtitle:x.title,line:x.detail,p:x.id?x:null,t:S.team});
  if(r.clubReport91)events.push({tag:'FRONT OFFICE',subtitle:'구단주 평가',title:S.clubBook91[S.y].success?'시즌 목표 달성':'시즌 목표 미달',line:r.clubReport91,t:S.team});
  events.at(-1).last='시즌 결산 보기';celebrate(events)
 },matchMedia('(prefers-reduced-motion: reduce)').matches?20:215)
}
function finance(){return financeUI85()}
function rules(){
 dlg('리그 규정과 게임 설정',[
 ['정규시즌','연도별 8~10개 구단과 126~144경기. 10구단은 상대당 16경기, 2025년부터 연장 11회. 무승부는 승률에서 제외합니다.'],
 ['가을야구','2015년부터 4위는 와일드카드 1승 또는 1무, 5위는 2승이 필요합니다. 현재 준PO·PO는 3선승, 한국시리즈는 4선승입니다.'],
 ['드래프트','기본 전면 드래프트에서는 연고 제한 없이 신인을 선택합니다. 신생 구단 우선권과 연도별 지명권 수를 반영합니다. 2023년부터 11라운드로 대학 선수 1명을 포함합니다. 전면 방식의 첫해는 해당 시즌 기본 순서로, 이후에는 직전 시즌 최종 순위의 역순을 기준으로 편성합니다. 과거 연고 지명·특별 지명과 지명권 거래는 단순화했습니다. 2028년부터는 역대 신인과 외국인 선수 재등장 여부를 직접 선택합니다. 게임 시작 후 실제 미래 거래는 자동 적용하지 않습니다. 자유 모드에서는 연고 제한을 해제합니다. 개장 시 예산이 의무 지명 비용보다 적으면 구단이 그 부족분만 신인 예산으로 추가 지원합니다.'],
 ['내부 FA와 협상','원소속 선수를 먼저 협상하거나 유보·포기합니다. 유보한 선수는 개막 전까지 협상을 재개할 수 있습니다. 에이전트와는 최대 세 번 협상하고, 계약금은 즉시, 연봉은 매년, 옵션은 첫해 WAR 2 이상일 때 지급합니다. 보상선수 결정은 기본적으로 단장이 맡습니다.'],
 ['FA','2001년은 10시즌, 2002년부터 9시즌, 2012년부터 4년제 대졸은 8시즌입니다. 2023년부터 고졸 8시즌, 4년제 대졸 7시즌, 재자격 4시즌. 등록일은 출장 수로 추정합니다. 새 게임 기본값은 연도별 FA 영입 한도입니다. 연도별 한도는 2016~2027년 승인 인원, 그 외 시즌은 게임 내 신청 인원 기준으로 10명마다 외부 FA 1명씩 최대 4명. '+(S?.data89?'2001~11년은 직전 연봉 300%와 선수 1명 또는 현금 450%입니다. 보호 인원은 2005~11년 18명, 나머지 20명입니다. 2012~20년은 200%와 선수 1명 또는 현금 300%입니다. NC 2013~14년과 KT 2015~16년 영입은 현금 300%만 적용합니다. 2021년부터 ':'')+'A는 20인 외 1명과 연봉 200% 또는 300%, B는 25인 외 1명과 100% 또는 200%, C는 150%입니다. 방출·미계약자는 별도 시장에서 계약합니다. 방출한 구단은 이번 겨울 해당 선수를 다시 영입할 수 없습니다. 내부 FA 이적 때 등급에 따라 선수와 현금 또는 현금을 받습니다. 나머지는 원소속 구단이 결정합니다.'],
 ['외국인 선수','국내 예산과 별도로 2022년까지 슬롯당 135만 달러를 편성합니다. 2001~02년 3명, 2003~13년 2명, 2014년부터 일반 3명 중 투수·타자 각각 최대 2명. 2019년부터 신규 100만 달러, 2023년부터 총액 400만 달러에 재계약 연차당 10만 달러 추가. 게임은 총액 초과를 차단합니다. 2026년부터 아시아 1명 별도, 첫해 20만 달러. 게임 환율은 1달러당 1,300원입니다. 해외 후보는 희망액의 85% 이상에서 계약할 수 있습니다. MLB 유망주 영입은 가상 시나리오입니다.'],
 ['재계약과 기용','외국인 원소속 구단에 1회 제안 기회를 줍니다. 해외 제안과 선수 수락 기준은 게임에서 생성합니다. 단장 픽은 전환 비용을 적용한 뒤 선발 배치를 우선합니다. 출장량을 채우면 적응하고 부상과 시즌 컨디션은 별도로 적용합니다.'],
 ['경쟁균형세','신인과 외국인을 제외한 연봉 상위 40명을 합산합니다. 2026년부터 구단 7시즌 이상 최고 연봉자 1명은 절반을 제외합니다. 초과분의 30%·50%·100%를 차례로 부과하며 3연속부터 1R 지명권이 9단계 내려갑니다. 2028년 이후 상한액은 고정합니다.'],
 ['1군과 2군','개막 시 1군은 타자와 투수 각 14명까지입니다. 이 인원은 시대별 등록 및 확대 엔트리를 단순화한 게임 기준입니다. 나머지는 2군의 별도 모의 성적과 성장 경험을 쌓습니다. 감독 위임, 1군 고정, 2군 육성은 한 시즌 유지됩니다. 양쪽 성적은 합산하지 않습니다.'],
 ['단장 픽','28세 이하 3명까지 지정합니다. 타자는 풀타임이나 100~500타석 목표를 정할 수 있고, 투수는 선발·마무리·셋업·중간계투·롱릴리프 중 선택합니다. 겨울 특별훈련은 선수당 한 번이고 다음 겨울 성장에 반영됩니다. 일반 추천은 나이 제한 없이 5명입니다.'],
 ['코칭스태프와 선수단','감독과 코치의 전문성에 따라 경기 평가와 육성 효과가 달라집니다. 유임이 기본이고, 교체 또는 위임 결정은 시즌당 한 번입니다. 매년 계약이 만료된 2군 잔여 선수는 구단이 정리합니다. 우리 팀의 관심 선수와 최근 단장 픽은 자동 방출에서 보호합니다.'],
 ['시즌 중 교체','개막할 때 전반기 보고를 선택하면 일반 외국인이 ERA 5.40 이상, OPS .680 이하이거나 18이닝·90타석 미만일 때 한 번 교체를 검토합니다. 예산 내 같은 투타 구분의 대안이 있는 경우에만 멈춥니다.'],
 ['해외 진출','직전 시즌 WAR와 출장량, OPS·ERA가 상위 기준을 넘긴 23~34세 국내 선수만 확률적으로 제안을 받습니다. 포스팅은 7시즌 이상, 팀당 연간 한 명으로 제한합니다. 해외 FA는 선수가 결정합니다. 해외 성적은 생성하지 않으며 이적료·재투자 비중과 복귀는 게임 규칙으로 정합니다.'],
 ['기록과 WAR','실제 기록은 커리어 시작 전까지만 제공합니다. 과거 실제 WAR는 출처가 없으면 비워 둡니다. 시뮬레이션 WAR는 타자의 OPS·타석·주루·포지션, 투수의 리그 대비 실점 억제·탈삼진·볼넷·피홈런·역할·이닝을 반영한 게임 추정치입니다.'],
 ['명예의 전당','게임 내 한 팀에서 10시즌 이상 출전하고 은퇴한 선수 중 타자 50, 선발 45, 불펜 35 WAR부터 영구결번을 부여합니다. 8.8부터 시작한 커리어에서는 실명 국내 선수의 취임 전 기록도 반영합니다. 한 구단에서 취임 후에도 뛰고 합산 10시즌 이상, 2,000안타·350홈런·180승·2,000탈삼진·250세이브 중 한 가지를 달성하면 헌액 대상입니다. 실제 구단 기준과 다를 수 있습니다.'],
 ['시즌 재현','개막 명단은 전년도 출장 기록과 그해 복귀·신규 출전 자료로 추정합니다. 개막일 등록, 트레이드 및 합류 시점은 다를 수 있습니다. 실명 선수는 지명 이후 해당 시즌과 전후 3년의 기록을 표본 크기에 따라 반영합니다. 커리어가 길어질수록 게임의 성장과 기용이 더 중요해집니다. 2026년은 타격·투구 지표를 반영하며 일부 보직은 이닝과 등판 수로 추정합니다.'],
 ['자료와 시뮬레이션','2000~2025년 1군 기록(juho127/KBO, vicddory), 2026년 정규시즌 지표와 등번호(PsyproLEE), 수비 기록(baseballChatbot7, vicddory), 야구공작소의 선수 명부와 2000~2021년 퓨처스 기록, 한국어 위키백과 연도별 지명표와 KBO 지명 결과를 사용했습니다. 일부 생년과 지명 정보는 KBO 선수 기록, 위키데이터, LOPES-HUFS와 PsyproLEE 공개 자료로 대조했습니다. 2군 기록은 실제 시즌별 평균과 선수의 출전 자료를 참고해 시뮬레이션합니다. 2001~26년 시작 FA의 승인 명단과 국내 계약 335건을 대조했습니다. 확인한 계약은 신규 시작 시 기간과 발표 총액을 협상 기준으로 씁니다. 이후에는 게임에서 새로 결정합니다. 스카우트 추천은 당시 순번과 관찰을 바탕으로 추정하며 성장 결과를 보장하지 않습니다. 그 외 FA, 등록·보호 명단, 일부 과거 예외, 연봉, 나이, 수상, 등번호, WAR와 협상은 게임 추정치입니다.']
 ].map(([k,v])=>'<h3 class="gap">'+k+'</h3><p class="subline">'+v+'</p>').join(''))
}
function settings(){
 dlg('설정','<div class="stack">'+(S?quotaUI():'')+versionPanel90()+draftPanel91()+(S&&S.phase==='off'&&!S.pending&&!S.receiving?btn('선수 에디터','editor85'):'')+btn('효과음 '+(sound?'켜짐':'꺼짐'),'sound')+btn('리그 규정과 게임 설정','rules')+(S?btn('저장 파일 내보내기','export'):'')+btn('저장 파일 불러오기','import')+(S?btn('커리어 관리 · 새 게임','saves'):'')+muted('로드 투 왕조 9.1 · 이 브라우저에 자동 저장')+'</div>')
}
function restore(s){
 if(![3,6,8].includes(s?.v)||!s.teams?.[s.team]||!Object.hasOwn(CLUBS,s.team)||!['result','off'].includes(s.phase)||!Number.isInteger(s.y)||!s.draft||!Array.isArray(s.career))throw Error();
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
  s.v=8;linkSeason86();s.watchDraft85??=true;statePlus();before8();restoreIdentity83();restoreScouts85();reserveRookies85();if(ids().some(t=>!CLUBS[t]))throw Error();
  for(let p of all().concat(draft().players,draft().founders87||[]))if(!Array.isArray(p.history)||typeof p.name!=='string'||!Number.isFinite(p.ov))throw Error();
  resetBoard();comparison=[];reviewTeam=s.team;catalog=[];year=s.career[0]?.y||0;team=s.team;page=s.phase==='result'?'report':'home';tab='club';pit=0;selection='all';render()
 }catch(e){S=old;throw e}
}
function importGame(){
 let file=document.createElement('input');file.type='file';file.accept='.json';
 file.onchange=async()=>{try{
  if(!file.files[0])return;
  let raw=await file.files[0].text();
  const data=JSON.parse(raw);
  // Manager names are escaped on display. Keep the markup guard for every other field.
  if(typeof data.name!=='string'||/[<>]/.test(JSON.stringify({...data,name:''})))throw Error();
  restore(data);slot=nextSlot();const ok=await save();close();
  if(S.pending){navigate(S.free.some(x=>x.id===S.pending.id)?'fa':'foreign');resumeOffer()}else if(S.receiving)receive8();else if(S.mid86)showBreak86();else if(S.winterWrap86)showMarket86();else resumeClub91();
  notify(ok?'저장 파일을 불러왔습니다.':'불러왔지만 자동 저장에 실패했습니다. 파일을 보관하세요.')
 }catch{notify('저장 파일을 확인해 주세요.');close();render()}};
 file.click()
}
function download(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='왕조_'+S.team+'_'+S.y+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
function redrawStart(){
 const name=$('mgr')?.value||'',open=$('mgr')?.closest('details')?.open;
 render();if(!$('mgr'))return;
 $('mgr').value=name;const d=$('mgr').closest('details');if(d)d.open=!!open
}
document.addEventListener('click',e=>{
 const svg=e.target.closest('.plot84 svg');if(svg)return curvePick84(svg,e.clientX);
 const curveKey=e.target.closest('[data-curve]');if(curveKey)return updateCurve84(curveKey);
 let b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const k=b.dataset.key;
 switch(b.dataset.do){
 case 'choose':sel=k;redrawStart();break;
 case 'copy83':{
  if(!S||!saveErrors83.has(S))break;
  const career=S;
  b.disabled=true;slot=nextSlot();revisions8.delete(career);
  save().then(ok=>{if(S===career&&ok)notify('새 슬롯에 저장했습니다.')});
  break
 }
 case 'start':if(!sel||S)break;slot=nextSlot();comparison=[];catalog=[];initial(true);clubWinter91(true);navigate('home');if(resumeClub91())save();break;
 case 'changeDraft91':explainDraft91();break;
 case 'acceptDraft91':activateDraft91();break;
 case 'clubRead91':showClub91(+k,true);break;
 case 'owner91':ownerRoom91(+k);break;
 case 'clubPlan91':confirmClub91(k);break;
 case 'clubDone91':doneClub91(+k);break;
 case 'go':if(modal.open)close();navigate(k);break;
 case 'askFill85':askFill85();break;
 case 'fillForeign85':fillForeign85();break;
 case 'close':close();break;
 case 'theme':root.classList.toggle('dark');try{localStorage.setItem('road-kbo-theme',root.classList.contains('dark')?'dark':'light')}catch{}if(!S)redrawStart();else render();break;
 case 'settings':settings();break;
 case 'preview90':previewCopy90();break;
 case 'copy90':copySeason90(b);break;
 case 'sound':sound=!sound;try{localStorage.setItem('dynasty-sound',String(sound))}catch{}tone();settings();break;
 case 'rules':rules();break;
 case 'finance':finance();break;
 case 'filter':selection=k;render();break;
 case 'profile':profile(k);break;
 case 'take':
 case 'path83':{
  const [id,choice]=k.split('|'),candidate=candidates().find(p=>p.id===id);
  if(!candidate){notify('현재 순번에 지명할 수 없는 선수입니다.');break}
  if(candidate.paths83&&!choice){
   const [arm,bat]=candidate.paths83;
   dlg(esc(candidate.name)+' · 육성 방향',muted('지명과 동시에 투타가 결정됩니다. 야수 전향 이후에는 투수로 다시 바꿀 수 없습니다.')+
    '<div class="stack gap">'+btn(arm==='RP'?'불펜투수로 지명':'선발투수로 지명','path83',id+'|'+arm,'full')+
    btn(posLabels[bat]+' 타자로 지명','path83',id+'|'+bat,'primary full')+
    btn('현장에 맡겨 지명','path83',id+'|auto','full')+'</div>');
   break
  }
  let p=take(id,choice);if(!p)break;search='';render();window.scrollTo(0,0);
  celebrate([{tag:S.y+' · DRAFT PICK',title:p.name,subtitle:selectionLabel87({round:p.draftRound,no:p.draftNo,stage87:p.draftStage87,overall87:p.draftOverall87}),line:nm(S.team)+'  /  '+posLabels[p.pos]+'  /  스카우트 '+p.grade,p,t:S.team,last:draft().done?'지명 결과 보기':rivalTurn85()?'다른 구단 지명 보기':'다음 지명'}]);break
 }
 case 'draftLog':draftLog=!draftLog;render();break;
 case 'offer':offer(k);break;
 case 'propose':propose();break;
 case 'sign':sign();break;
 case 'card':nextCard();break;
 case 'simulate':simulate();break;
 case 'deferOpen86':chooseRights86('all','hold');simulate();break;
 case 'play':play();break;
 case 'next':{
  if(S.phase!=='result')break;
  if(guardExpansion91())break;
  if(S.y>=2027&&S.replay==null&&k===''){
   dlg('실명 드래프트가 끝났습니다','<p>2027년까지 실제 지명 명단을 사용합니다. 이후 역대 신인과 외국인 선수를 다시 영입해 왕조를 이어갈 수 있습니다. 같은 이름의 현역 선수는 제외합니다.</p>'+btn('역대 신인으로 계속','next','replay','primary gap full')+btn('기존 선수만으로 진행','next','limited','gap full')+'<p class="subline">기존 선수만으로 진행하면 선수가 부족해질 때 역대 신인으로 전환할 수 있습니다.</p>');break
  }
  if(k){S.replay=k==='replay';close()}
  comparison=[];catalog=[];let legends=rollover();navigate('home');
  if(resumeClub91())break;
  if(typeof showRetirement86==='function')showRetirement86(legends);else if(legends.length)celebrate(legends.map(p=>({tag:'HALL OF FAME',subtitle:nm(p.team)+' 영구결번',title:'#'+p.jersey+' '+p.name,line:p.seasons+'시즌 · 통산 WAR '+fmt(p.war),p,t:p.team})));break
 }
 case 'historic':S.replay=true;makeDraft();autoPick(S.watchDraft85?0:Infinity);save();close();navigate('draft');break;
 case 'fill':fillDepth();save();close();navigate('team');break;
 case 'release':{
  let p=own().find(p=>p.id===k);
  if(p&&confirm(p.name+' 선수를 방출할까요? '+(p.years>1?'잔여 보장 연봉은 계속 부담합니다.':''))){releasePlayer(p,S.team);save();close();render()}break
 }
 case 'tab':tab=k;category='war';sorter='war';statsDir=-1;render();window.scrollTo(0,0);break;
 case 'sort':{let node=b.closest('.table'),x=node.scrollLeft;statsDir=k===sorter?-statsDir:['name','era','whip'].includes(k)?1:-1;sorter=k;render();main.querySelector('.records .table').scrollLeft=x;break}
 case 'pit':pit=+k;category='war';sorter='war';statsDir=-1;render();break;
 case 'latest':navigate('report');break;
 case 'export':download();break;
 case 'import':importGame();break;

 }
});
document.addEventListener('input',e=>{
 let el=e.target;
 if(el.id==='search'){search=el.value;$('rows').innerHTML=({team:rosterRows,draft:draftRows,market:marketRows})[page]()}
 if(['price','years','plus87'].includes(el.id))updateOffer();

});
document.addEventListener('change',e=>{
 if(e.target.matches('[data-curve-year]'))return updateCurve84(e.target);
 let el=e.target;
 if(el.id==='startYear'){yr=+el.value;if(!league(yr).includes(sel))sel='';redrawStart()}
 if(el.id==='category'){category=el.value;render()}
 if(el.id==='team'){team=el.value;render()}
 if(el.id==='year'){year=+el.value;render()}
});
modal.addEventListener('cancel',e=>{e.preventDefault();if(modal.classList.contains('paper91')&&S?.clubBook91?.[S.y]?.seen===false)return;if(!$('meter')&&!S?.pending&&!S?.receiving&&!S?.mid86&&!S?.winterWrap86)close()});
boot()
