'use strict';
let slot=0,eraChoice=false,faChoice='fixed',slotList=[],writes=Promise.resolve();
const metaKey='rtd8-index';
function save(){
 if(!slot||!S)return;
 let raw=JSON.stringify(S),id=slot,summary={team:S.team,y:S.y,name:S.name,phase:S.phase,titles:S.titles,id};
 slotList=[summary,...slotList.filter(x=>x.id!==id)];
 let index=JSON.stringify(slotList),backup=S.phase==='result';
 writes=(async()=>{
  let db=await storeDB();
  await new Promise((ok,no)=>{
   let tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves');
   store.put(raw,'eight-'+id);if(backup)store.put(raw,'review-'+id);
   store.put(index,metaKey);tx.oncomplete=ok;tx.onabort=tx.onerror=no
  })
 })().catch(()=>notify('저장 실패 · 설정에서 파일로 내보내세요.'));
 return writes
}
async function read8(key){
 await writes;let db=await storeDB();
 return new Promise((ok,no)=>{let r=db.transaction('saves').objectStore('saves').get(key);r.onsuccess=()=>ok(r.result);r.onerror=no})
}
function nextSlot(){return Math.max(0,...slotList.map(x=>x.id))+1}
async function load8(id){
 try{
  let raw=id==='old'?localStorage.getItem(SAVE)||localStorage.getItem(LEGACY):await read8(id);
  if(raw==='large')raw=await read8('career');
  if(!raw||raw==='null')return notify('이 브라우저에 이전 저장이 없습니다.');
  let data=JSON.parse(raw);
  restore(data);slot=id.startsWith('eight-')?+id.slice(6):nextSlot();save();close();window.scrollTo(0,0);if(S.pending){navigate(S.free.some(x=>x.id===S.pending.id)?'fa':'foreign');resumeOffer()}else if(S.receiving)receive8()
 }catch(e){close();notify('저장을 불러오지 못했습니다. 원본은 유지됩니다.')}
}
function saves8(){
 dlg('커리어 보관함','<div class="stack">'+btn('새 커리어 · 구단 선택','lobby','','primary')+slotList.map(x=>'<div class="line">'+btn(emblem(x.team,false,x.y)+' '+x.y+' '+short(x.team,x.y)+' · '+esc(x.name),'resume','eight-'+x.id,'plain')+btn('결산 복사','backup',x.id,'smallBtn')+'</div>').join('')+muted('결산 복사는 마지막 결산을 새 슬롯으로 엽니다.')+btn('7.0 저장 복사','resume','old')+btn('JSON 파일로 새 슬롯 만들기','import')+'</div>')
}
function showLobby(){close();slot=0;sel='';S=null;page='home';catalog=[];comparison=[];render();window.scrollTo(0,0)}
async function boot(){
 try{sound=localStorage.getItem('dynasty-sound')==='true';root.classList.toggle('dark',localStorage.getItem('road-kbo-theme')!=='light');slotList=JSON.parse(await read8(metaKey)||'[]')}catch{notify('브라우저 저장소를 확인하세요.')}
 sel='';render()
}
const strip=(key,body)=>'<section class="metal"><div class="flag">'+key+'</div>'+body+'</section>';
const last8=()=>slotList[0];
function start(){
 const last=last8(),t=sel,a=people.filter(p=>!p[3]).map(p=>({name:p[1],s:p[4].find(z=>z[0]===yr-1&&z[1]===(t==='WO'&&yr===2008?'HD':t))})).filter(p=>p.s).sort((x,y)=>y.s[3]-x.s[3]);
 let form=selectBox('startYear','시작 시즌',Array.from({length:26},(_,i)=>[2026-i,2026-i+' 시즌']),yr);
 return '<div class="launch stack"><div class="spread"><span class="flag">NEW CAREER　/　08</span>'+btn('저장 관리','saves','','smallBtn')+'</div>'+
 (last?btn('이어하기　'+last.y+' '+short(last.team,last.y)+' · '+esc(last.name)+ico('arrow'),'resume','eight-'+last.id,'resume'):'')+
 '<div class="stadium hero"><div><div class="label">ROAD TO DYNASTY　·　'+yr+'</div><h1>'+(t?clubName(t,yr):'어느 구단을<br>맡으시겠어요?')+'</h1><p>'+(t?(a.length?a.slice(0,3).map(p=>esc(p.name)).join(' · '):'신생 구단 · 첫 시즌') :league(yr).length+'개 구단　/　'+games(yr)+'경기')+'</p></div>'+(t?'<div class="kit">'+jerseyHTML(t,yr%100,yr)+'</div>':'<div class="ball8"></div>')+'</div>'+
 '<section class="panel"><div class="spread mb"><h2>구단 선택</h2>'+form+'</div><div class="teamtiles">'+league(yr).map(x=>btn(emblem(x)+'<span>'+clubName(x,yr)+'</span>'+(t===x?ico('check'):''),'choose',x,'tile '+(t===x?'active':''))).join('')+'</div>'+
 (t?'<div class="spread gap">'+muted('운영 예산 '+fmt(budget8(t))+'억 · '+games(yr)+'경기')+btn('취임 전 명단','scoutStart','','plain link')+'</div>':'')+
 '<details class="gap"><summary>단장 설정 · '+(eraChoice?'시대별':'자유')+' 드래프트</summary><div class="stack gap"><input id="mgr" maxlength="14" placeholder="단장 이름 (선택)">'+selectBox('eraChoice','지명 방식',[[0,'자유 드래프트'],[1,'시대별 연고지명 (근사)']],+eraChoice)+selectBox('faChoice','FA 영입 한도',[['fixed','외부 FA 2명'],['official','연도별 FA 한도']],faChoice)+'</div></details>'+
 btn((t?short(t,yr)+' 단장 취임':'구단을 선택하세요')+' '+ico('arrow'),'start','','primary full gap',!t)+'</section>'+
 '<div class="center">'+btn('7.0 커리어 가져오기','resume','old','plain link')+'</div></div>'
}
function previewStart(){
 let list=people.map(p=>({name:p[1],s:p[4].find(z=>z[0]===yr-1&&z[1]===(sel==='WO'&&yr===2008?'HD':sel))})).filter(p=>p.s).sort((x,y)=>y.s[3]-x.s[3]);
 dlg(clubName(sel,yr),muted('전년 1군 기록 기준 · 계약 및 FA 처리 전')+(list.length?table(['선수','위치','평가'],list.map(x=>tr([esc(x.name),x.s[2],x.s[3]]))):empty('창단 전력 구성 예정')))
}
function home(){
 if(S.phase==='result')return report();
 let f=own().filter(p=>p.foreign),d=draft(),m=finances(),r=S.career[0],n=S.free.filter(p=>p.group&&p.oldTeam===S.team).length;
 let rank=(fn,count)=>{let vals=ids().map(t=>avg(S.teams[t].filter(fn).sort(byOV).slice(0,count).map(x=>x.ov)));return vals.filter(x=>x>vals[ids().indexOf(S.team)]).length+1};
 let groups=[['타선',rank(p=>!P(p),9)],['선발',rank(p=>p.pos==='SP',5)],['불펜',rank(p=>p.pos==='RP',7)],['유망주',rank(p=>p.age<=23,5)]];
 let weak=groups.slice().sort((a,b)=>b[1]-a[1])[0];
 return '<div class="stack"><section class="stadium hero"><div><div class="label">'+S.y+'　/　OFFSEASON</div><h1>'+nm(S.team)+'</h1><p>'+esc(S.name)+' · '+(S.career.length+1)+'년 차　우승 '+S.titles+'회</p></div><div class="kit">'+jerseyHTML(S.team,own().slice().sort(byOV)[0]?.jersey)+'</div></section>'+
 '<div class="ticker">'+[['가용 예산',fmt(m.cash)+'억'],['선수단',own().length+'명'],['지난 시즌',r?r.rank+'위':'첫해'],['단장 픽',own().filter(p=>p.plan?.level==='pick').length+' / 3']].map(x=>metric(...x)).join('')+'</div>'+
 '<div class="grid"><div class="stack">'+panel(title('스토브리그',btn('AI 일괄 위임','assistant','','smallBtn faint'))+
 step('draft','draft','드래프트',myPicks().length+'명 지명',d.done?'완료':'필수',d.done)+
 step('fa','fa','FA 협상','내부 '+n+'명 미계약','외부 '+(S.signed[S.team]||0)+' / '+S.quota,false)+
 step('foreign','globe','외국인','일반 '+f.filter(p=>!p.asia).length+' / '+forLimit(S.team),S.y>=2026?'아시아 '+f.filter(p=>p.asia).length+'/1':'영입',false)+
 step('team','team','단장 픽 · 육성','선수 이름을 눌러 지정','선수단',false)+
 (d.done?btn(games(S.y)+'경기 시즌 진행 '+ico('arrow'),'simulate','','primary full gap'):'<div class="two gap">'+go('draft','직접 지명','primary')+btn('남은 지명 AI 위임','priority','','faint')+'</div>'))+'</div><div class="stack">'+
 panel(title('전력 순위',btn('재정 상세','finance','','plain link'))+'<div class="ticker">'+groups.map(([k,v])=>metric(k,v+'위')).join('')+'</div><p class="brief gap">'+weak[0]+' '+weak[1]+'위 · '+(weak[1]>5?'우선 보강을 검토하세요.':'상위권 전력을 유지하세요.')+'</p>'+muted('주요 선수의 현재 능력 평균 기준'))+
 panel(title('구단 소식',btn('저장 관리','saves','','plain link'))+S.log.slice(0,5).map(x=>'<div class="log">'+muted(x.y)+esc(x.t)+'</div>').join(''))+'</div></div></div>'
}
function plan8(p){
 let level=p.plan?.level||'coach',r=p.plan?.role||p.pos;
 dlg('기용 방침',player(p,'현재 '+p.ov+' · '+p.age+'세')+'<div class="stack gap">'+
 selectBox('level8','방침',[['coach','현장 위임'],['suggest','단장 추천 · 기회 우선'],['pick','단장 픽 · 주전 우선']],level)+
 selectBox('role8','육성 포지션',P(p)?[['SP','선발'],['RP','불펜']]:[...new Set([p.pos,'DH'])].map(k=>[k,posLabels[k]]),r)+
 selectBox('duration8','기간',[[1,'이번 시즌'],[2,'2시즌 유지']],1)+
 '<div class="brief">'+muted('같은 포지션 경쟁 선수')+(chart(S.team)[role(p)]||[]).filter(q=>q!==p).slice(0,3).map(q=>'<div class="spread">'+esc(q.name)+'<b>'+q.ov+'</b></div>').join('')+'</div>'+
 muted('단장 픽 3명 · 추천 5명까지. 부상과 휴식에 따라 출장량은 달라집니다. 성장과 성적은 보장되지 않습니다.')+'<p class="bad" id="planErr"></p>'+btn('기용 방침 적용','savePlan',p.id,'primary')+'</div>')
}
function planSave(p){
 let level=$('level8').value,r=$('role8').value,peers=own().filter(q=>q!==p&&q.plan?.level===level);
 if(level!=='coach'&&peers.length>=(level==='pick'?3:5))return $('planErr').textContent='지정 가능 인원을 초과했습니다.';
 if(level==='pick'&&peers.filter(q=>role({pos:q.plan.role})===role({pos:r})).length>=(targets[role({pos:r})]||1))return $('planErr').textContent='해당 포지션에 단장 픽이 이미 있습니다.';
 if(level==='coach')delete p.plan;
 else p.plan={level,role:r,until:S.y+Number($('duration8').value)-1};
 log(p.name+' · '+({coach:'현장 위임',suggest:'단장 추천',pick:'단장 픽'})[level]);save();close();render()
}
function review8(r){
 let picks=r.picks||[],rows=r.added||[];
 return panel(title('단장 성적표',badge('FRONT OFFICE','blue'))+
 (picks.length?picks.map(x=>'<div class="line">'+player(x,x.role+' · '+x.volume,false)+'<b>WAR '+fmt(x.war)+'</b></div>').join(''):muted('현장 전권 위임'))+
 (rows.length?'<details class="gap"><summary>영입·잔류·신인 '+rows.length+'명　WAR '+fmt(sum(rows,x=>x.war))+'</summary>'+rows.map(x=>'<div class="line">'+player(x,x.kind,false)+'<b>'+fmt(x.war)+'</b></div>').join('')+'</details>':''))
}
function offer(id){
 let p=catalog.find(p=>p.id===id);if(!p||S.phase!=='off')return;
 if(S.pending)return resumeOffer();
 offerState={p};let f=p.foreign,market=!!p.group&&!f,m=terms8(p),a=S.talks[id],why=legal(p,S.team),fee=charge(p,S.team);
 let showBid=(S.competitors[p.id]||[]).map((x,i)=>'<div class="spread"><span>'+short(x.t)+'　'+(i===0?'제안':'관심')+'</span><strong>'+x.years+'년 '+(i?Math.round(x.price*x.years)+'억 안팎':fmt(x.price*x.years)+'억')+'</strong></div>').join('');
 let x=a?.first||{price:m.ask,years:f?1:m.years,bonus:0,option:0};
 const input=(key,label,v,min=0)=>'<label class="field">'+label+'<input id="'+key+'" type="number" min="'+min+'" max="500" step="'+(f?1:.1)+'" value="'+v+'"></label>';
 dlg(market?'FA 협상실':f?'해외 영입':'자유계약',
 '<div class="dealhead">'+pos(p)+'<h2>'+esc(p.name)+'</h2>'+badge(p.group||p.origin||'FA')+'<b class="end">'+fmt(finances().cash)+'억 가용</b></div>'+
 (market?'<div class="brief gap"><div class="spread"><strong>'+short(m.fav)+' 선호</strong>'+badge('우리 팀 · '+m.pref,'blue')+'</div><p>'+m.lean+' · 희망 '+m.years+'년 '+fmt(m.ask*m.years)+'억</p>'+muted('게임 내 성향 · '+(p.last?'직전 WAR '+fmt(p.last.war):p.age+'세 · 현재 '+p.ov))+'</div><div class="bids">'+(showBid||muted('공개된 경쟁 제안 없음'))+'</div>':'')+
 (f?'<p class="subline">희망 '+asking(p)+'만 달러 · 최저 '+Math.ceil(asking(p)*.85)+'만 달러 · 1년 계약</p>':'')+
 (fee?muted('현금 보상 '+fmt(fee)+'억'+(protectCount(p)?' 또는 '+fmt(charge(p,S.team,true))+'억 + '+protectCount(p)+'인 외 1명':'')):'')+
 (why?'<p class="bad gap">'+why+'</p>':
 (a?.counter?'<div class="counter gap"><b>선수 측 역제안</b><p>'+a.counter.years+'년 · 연봉 '+fmt(a.counter.price)+'억 · 총 보장 '+fmt(a.counter.price*a.counter.years)+'억</p>'+btn('그대로 수락하고 계약','agree','','primary full gap')+'</div>':'')+
 '<div class="spread gap"><b>'+(a?'최종 조건 조정':'계약 조건')+'</b>'+(market?btn('적정가 적용','fair','','smallBtn faint'):'')+'</div><div class="two gap">'+input('price',f?'연봉 (만 $)':'연봉 (억)',x.price,f?1:.3)+'<label class="field">계약 기간'+selectBox('years','계약 기간',(f?[1]:[1,2,3,4,5,6]).map(k=>[k,k+'년']),x.years)+'</label>'+
 (market?input('bonus8','계약금 (억)',x.bonus)+input('option8','첫해 WAR 2 이상 (억)',x.option):'')+'</div><div class="spread gap"><strong id="total"></strong><small id="odds"></small></div><p id="error" class="bad"></p>'+btn(market?a?'2차 최종 제안':'1차 제안':'계약 확정','propose','','full gap '+(a?'':'primary'))+
 (a?btn('협상 철회','quitOffer','','full plain bad gap'):market?muted('낮은 제안은 즉시 결렬될 수 있습니다. 확정 뒤 보상을 처리합니다.'):'') ));
 if(!why)updateOffer()
}
function addedTax8(p,price){
 const a=own(),before=finances().tax;
 a.push({...p,salary:price});
 try{return Math.max(0,finances().tax-before)}finally{a.pop()}
}
function check8(p,x){
 let why=legal(p,S.team,x.price);
 if(why)return why;
 if(!p.group&&!p.foreign&&x.price<one(asking(p)*.9))return '희망 연봉의 90% 미만';
 if(!Number.isInteger(x.years)||x.years<1||x.years>6||[x.price,x.option,x.bonus].some(v=>!Number.isFinite(v)||v<0))return '계약 조건을 확인하세요.';
 if(!p.foreign&&x.price+x.option+x.bonus+charge(p,S.team)+addedTax8(p,x.price)>finances().cash+.001)return '보상·옵션 포함 예산 초과';
 return ''
}
function updateOffer(){
 let {p}=offerState,x={price:+$('price').value,years:+$('years').value,bonus:+($('bonus8')?.value||0),option:+($('option8')?.value||0)};
 let err=check8(p,x)||([...modal.querySelectorAll('input')].some(e=>!e.validity.valid||!e.value)?'입력 단위를 확인하세요.':'');
 let base=x.price*x.years+x.bonus;
 $('total').textContent=p.foreign?x.price+'만 달러':'총 '+fmt(base+x.option)+'억';
 $('odds').textContent=p.foreign?'한도 '+maxUSD(p,S.team)+'만 $':'보장 '+fmt(base)+'억';
 $('error').textContent=err;modal.querySelector('[data-do=propose]').disabled=!!err;offerState.x=x
}
function propose(agree=false){
 let {p,x}=offerState;if(agree)x=S.talks[p.id]?.counter;
 if(!x||S.pending||S.phase!=='off')return;
 let why=check8(p,x);if(why){$('error').textContent=why;return}
 let result=agree||!p.group||p.foreign?'yes':negotiate(p,x);
 if(result==='no'){save();render();return dlg('협상 결렬','<p>'+esc(p.name)+' 선수가 보장 금액과 계약 기간에 합의하지 않았습니다. 이번 시장에는 다시 제안할 수 없습니다.</p>'+btn('시장으로','close','','primary full gap'))}
 if(result==='counter'){save();return offer(p.id)}
 S.pending={id:p.id,x};save();resumeOffer()
}
function resumeOffer(){
 let p=S.free.find(q=>q.id===S.pending.id)||foreigners().find(q=>q.id===S.pending.id);
 if(!p)throw Error('계약 대상 없음');
 offerState={p};
 if(charge(p,S.team)&&protectCount(p)&&protectable(S.team).length>protectCount(p)){
  openProtection();modal.querySelector('.head h2').textContent='계약 합의 · 보호 명단';modal.querySelector('.x').remove()
 }else sign()
}
function sign(){
 if(!S.pending)return;
 let {p}=offerState,{x}=S.pending,ids=boxes().filter(e=>e.checked).map(e=>e.value);
 if($('count')&&ids.length!==protectCount(p))return;
 let {comp,fee,from}=contract(p,S.team,x.price,x.years,ids);
 S.fees[S.team]=one((S.fees[S.team]||0)+x.bonus);
 Object.assign(p.deal,{bonus:x.bonus,option:x.option});
 delete S.pending;assignNumbers();save();render();
 let events=[{tag:'SIGNED　 /　 '+S.y,title:p.name,subtitle:'계약 성사',line:nm(S.team)+' · '+x.years+'년 '+(p.foreign?x.price+'만 달러':fmt(x.price*x.years+x.bonus+x.option)+'억'),p,t:S.team}];
 if(fee)events.push({tag:'COMPENSATION',title:comp?.name||'현금 보상',subtitle:short(from)+' 보상 확정',line:fmt(fee)+'억'+(comp?' + '+comp.name:'') ,p:comp,t:from});celebrate(events)
}
function assistant8(){
 let check=(key,name,checked)=>'<label class="line"><input type="checkbox" id="'+key+'" '+(checked?'checked':'')+'>'+name+'</label>';
 dlg('AI 일괄 위임',(draft().done?'':check('autoD','남은 신인 지명',true))+check('autoI','내부 FA 잔류',false)+check('autoF','외국인 빈자리 채우기',true)+check('autoE','외부 FA 보강 · 보상 자동 처리',false)+muted('선택한 업무만 즉시 실행합니다. 선수단 보강 후 시즌은 직접 개막합니다.')+btn('선택한 업무 실행','doAuto','','primary full gap'))
}
function doAuto(){
 let notes=[];
 if($('autoD')?.checked)notes.push('신인 '+delegateDraft().length+'명');
 if($('autoI').checked||$('autoE').checked){
  for(let p of S.free.slice().filter(p=>p.group&&!S.talks[p.id]).sort(byOV)){
   if(!$(p.oldTeam===S.team?'autoI':'autoE').checked||legal(p,S.team))continue;
   let m=terms8(p),x={price:one(m.goal*1.03+.1),years:m.years,bonus:0,option:0};
   if(check8(p,x)||finances().cash-x.price-charge(p,S.team)<12)continue;
   let a=contract(p,S.team,x.price,x.years,protectionPlan(protectCount(p))||[]);
   notes.push(p.name+' '+x.years+'년'+(a.comp?' · 보상 '+a.comp.name:''))
  }
 }
 if($('autoF').checked)for(let p of foreigners())if(!legal(p,S.team)){contract(p,S.team,asking(p),1);notes.push(p.name+' 영입')}
 assignNumbers();save();render();dlg('업무 보고',notes.map(s=>'<p class="line">'+esc(s)+'</p>').join('')||muted('현재 조건에서 추가로 진행할 업무가 없습니다.'))
}
document.addEventListener('input',e=>{if(['bonus8','option8'].includes(e.target.id))updateOffer()});
document.addEventListener('change',e=>{if(e.target.id==='eraChoice')eraChoice=!!+e.target.value;if(e.target.id==='faChoice')faChoice=e.target.value});
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b||b.disabled)return;let k=b.dataset.key;
 switch(b.dataset.do){
 case 'receive8':settle8(k);break;
 case 'resume':close();load8(k);break;
 case 'backup':close();load8('review-'+k);break;
 case 'scoutStart':previewStart();break;
 case 'saves':saves8();break;
 case 'lobby':showLobby();break;
 case 'plan8':plan8(lookup(k));break;
 case 'savePlan':planSave(lookup(k));break;
 case 'assistant':assistant8();break;
 case 'doAuto':doAuto();break;
 case 'agree':propose(true);break;
 case 'quitOffer':S.talks[offerState.p.id]={closed:true};save();close();render();break;
 case 'fair':{let m=terms8(offerState.p);$('price').value=m.ask;$('years').value=m.years;$('bonus8').value=0;$('option8').value=0;updateOffer();break}
 }
})
function receive8(){
 const x=S.marketMoves[S.receiving[0]],n=protectCount(x.p),available=protectable(x.t).slice(n);
 const price=charge(x.p,x.t,true);
 dlg('보상선수 지명', '<div class="brief"><h2>'+esc(x.p.name)+' → '+short(x.t)+'</h2><p>'+x.p.group+'등급 · '+n+'인 외 1명과 '+fmt(price)+'억 또는 현금만 받습니다.</p></div>'+
 '<div class="two gap">'+btn('현금 '+fmt(x.fee)+'억','receive8','cash')+btn('AI 위임','receive8','auto','primary')+'</div><h3 class="gap mb">지명 가능 선수 · '+available.length+'명</h3>'+
 available.map(q=>'<div class="line">'+pos(q)+'<span class="grow"><b>'+esc(q.name)+'</b><small class="block">'+q.age+'세 · 현재 '+q.ov+' / 잠재 '+q.pot+' · '+fmt(q.salary)+'억</small></span>'+btn('지명','receive8',q.id,'faint')+'</div>').join(''));
 modal.querySelector('.x').remove()
}
function settle8(key){
 if(!S.receiving?.length)return;
 let x=S.marketMoves[S.receiving[0]],pool=protectable(x.t).slice(protectCount(x.p));
 let q=key==='auto'?pool.find(v=>v.ov>=60||v.pot>=78):pool.find(v=>v.id===key);
 if(q){
  let price=charge(x.p,x.t,true),diff=x.fee-price;
  transfer(q,x.t,S.team);q.compYear=S.y;
  S.fees[x.t]=one(S.fees[x.t]-diff);S.fees[S.team]=one(S.fees[S.team]+diff);
  x.comp=q;x.fee=price;
  Object.assign(S.teams[x.t].find(a=>a.id===x.p.id).deal,{comp:q.name,fee:price});
  assignNumbers()
 }
 log(short(x.t)+' → '+short(S.team)+' 보상 '+fmt(x.fee)+'억'+(q?' + '+q.name:''));
 S.receiving.shift();
 if(S.receiving.length){save();return receive8()}
 delete S.receiving;play()
}
