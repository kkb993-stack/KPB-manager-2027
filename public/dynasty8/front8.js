'use strict';
let slot=0,eraChoice=false,faChoice='fixed',slotList=[],writes=Promise.resolve();
const metaKey='rtd8-index';
const revisions8=new WeakMap();
const saveErrors83=new WeakMap();
function saveStatus83(career){
 if(typeof main==='undefined'||!main?.insertAdjacentHTML||career!==S)return;
 document.getElementById('saveStatus83')?.remove();
 const error=saveErrors83.get(career);
 if(error)main.insertAdjacentHTML('afterbegin','<section id="saveStatus83" class="brief" role="alert"><strong>'+esc(error)+'</strong><p>이 창의 변경사항은 저장되지 않았습니다.</p><div class="row wrap">'+btn('새 슬롯으로 저장','copy83','','primary')+btn('파일 내보내기','export')+'</div></section>')
}
function parseSlots8(raw){
 let list=raw===undefined?[]:JSON.parse(raw);
 if(!Array.isArray(list)||list.some(x=>!Number.isSafeInteger(x?.id)||x.id<1||!Number.isSafeInteger(x.rev??0)))throw Error('보관함 색인 오류');
 return list
}
// 새 커리어에 대한 연속 저장은 첫 트랜잭션이 확정한 번호를 공유한다.
function nextSlot(){return {id:0}}
function save(loadedRaw){
 if(!slot||!S)return Promise.resolve(false);
 const career=S,target=slot,raw=JSON.stringify(S),summary={team:S.team,y:S.y,name:S.name,phase:S.phase,titles:S.titles};
 const resumeOnly=raw===loadedRaw;
 writes=writes.then(async()=>{
  let db=await storeDB();
   let id=typeof target==='number'?target:target.id,index,conflict=false;
   return new Promise((ok,no)=>{
    const tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves');
    tx.onabort=()=>no(new Error(conflict?'conflict':'write'));
    tx.oncomplete=()=>{
     if(typeof target==='object')target.id=id;
     if(slot===target)slot=id;
     slotList=index;revisions8.set(career,summary.rev);
     if(saveErrors83.delete(career))saveStatus83(career);
     ok(true)
    };
    const meta=store.get(metaKey),keys=id?null:store.getAllKeys();
    (keys||meta).onsuccess=()=>{
     try{
      const list=parseSlots8(meta.result);
      if(!id){
       // 색인에서 빠진 본문과 결산도 보존한다.
       const used=new Set(keys.result);
       id=list.reduce((n,x)=>Math.max(n,x.id),0)+1;
       while(Number.isSafeInteger(id)&&(used.has('eight-'+id)||used.has('review-'+id)))id++;
      }
      const rev=list.find(x=>x.id===id)?.rev??0;
      if(!Number.isSafeInteger(id)||!Number.isSafeInteger(rev+1))throw Error();
      if(rev!==(revisions8.get(career)??0)){conflict=true;tx.abort();return}
      summary.id=id;summary.rev=resumeOnly?rev:rev+1;
      index=[summary,...list.filter(x=>x.id!==id)];
      if(!resumeOnly){
       store.put(raw,'eight-'+id);
       if(summary.phase==='result')store.put(raw,'review-'+id)
      }
      store.put(JSON.stringify(index),metaKey)
     }catch{tx.abort()}
    }
   })
 }).catch(e=>{
  saveErrors83.set(career,e?.message==='conflict'?'다른 창에서 변경한 커리어입니다.':'자동 저장 실패');
  saveStatus83(career);
  notify(e?.message==='conflict'?'다른 창에서 변경된 커리어입니다. 현재 진행은 파일로 내보내세요.':'저장 실패 · 설정에서 파일로 내보내세요.');
  return false
 });
 return writes
}
async function read8(key,includeIndex=false){
 await writes;let db=await storeDB();
 return new Promise((ok,no)=>{
  const tx=db.transaction('saves'),store=tx.objectStore('saves'),r=store.get(key),meta=includeIndex&&store.get(metaKey);
  tx.oncomplete=()=>ok(meta?[r.result,meta.result]:r.result);tx.onabort=no
 })
}
async function load8(id){
 try{
  const existing=id.startsWith('eight-'),num=existing?+id.slice(6):0;
  let [raw,index]=existing?await read8(id,true):[id==='old'?localStorage.getItem(SAVE)||localStorage.getItem(LEGACY):await read8(id)];
  const rev=existing?parseSlots8(index).find(x=>x.id===num)?.rev??0:0;
  if(raw==='large')raw=await read8('career');
  if(!raw||raw==='null')return notify('이 브라우저에 이전 저장이 없습니다.');
  let data=JSON.parse(raw);
  restore(data);slot=existing?num:nextSlot();revisions8.set(data,rev);
  // 변경 없이 이어갈 때는 최근 목록만 갱신해 다른 창의 편집과 충돌하지 않게 한다.
  await save(existing?raw:undefined);
  if(S!==data)return;
  close();window.scrollTo(0,0);if(S.pending){navigate(S.free.some(x=>x.id===S.pending.id)?'fa':'foreign');resumeOffer()}else if(S.receiving)receive8()
 }catch(e){close();notify('저장을 불러오지 못했습니다. 원본은 유지됩니다.')}
}
async function saves8(){
 try{slotList=parseSlots8(await read8(metaKey))}catch{notify('보관함 목록을 확인하지 못했습니다.')}
 dlg('커리어 보관함','<div class="stack">'+btn('새 커리어 · 구단 선택','lobby','','primary')+slotList.map(x=>'<div class="line">'+btn(emblem(x.team,false,x.y)+' '+x.y+' '+short(x.team,x.y)+' · '+esc(x.name),'resume','eight-'+x.id,'plain')+btn('결산 복사','backup',x.id,'smallBtn')+'</div>').join('')+muted('결산 복사는 마지막 결산을 새 슬롯으로 엽니다.')+btn('7.0 저장 복사','resume','old')+btn('JSON 파일로 새 슬롯 만들기','import')+'</div>')
}
function showLobby(){close();slot=0;sel='';S=null;page='home';catalog=[];comparison=[];render();window.scrollTo(0,0)}
async function boot(){
 try{sound=localStorage.getItem('dynasty-sound')==='true';root.classList.toggle('dark',localStorage.getItem('road-kbo-theme')==='dark')}catch{}
 try{slotList=parseSlots8(await read8(metaKey))}catch{notify('브라우저 저장소를 확인하세요.')}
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
 let list=people.flatMap(p=>{
  let years=[...new Map(p[4].filter(z=>z[0]<yr).sort((a,b)=>a[3]-b[3]).map(z=>[z[0],z])).values()].sort((a,b)=>a[0]-b[0]);
  let r=years.at(-1);if(!r||r[0]!==yr-1||r[1]!== (sel==='WO'&&yr===2008?'HD':sel))return [];
  return [{name:p[1],s:[...r.slice(0,3),p[3]?r[3]:prior82(years,r[3])]}]
 }).sort((x,y)=>y.s[3]-x.s[3]);
 dlg(clubName(sel,yr),muted('최근 최대 3년 1군 기록 기준 · 계약 및 FA 처리 전')+(list.length?table(['선수','위치','평가'],list.map(x=>tr([esc(x.name),x.s[2],x.s[3]]))):empty('창단 전력 구성 예정')))
}
function home(){
 if(S.phase==='result')return report();
 let f=own().filter(p=>p.foreign),d=draft(),m=finances(),r=S.career[0],n=S.free.filter(p=>p.group&&p.oldTeam===S.team).length;
 let ace=own().slice().sort(byOV)[0];
 const available=d.done?0:candidates().length,priority=own().filter(q=>q.plan?.level==='pick').length;
 const lead=d.done?games(S.y)+'경기 시즌 진행':(turn()?.[1]?turn()[1]+'라운드':'1차')+' · 전체 '+(d.pick+1)+'순위';
 return '<div class="stack officeV"><section class="hero stadium"><div><div class="label">'+S.y+'　STOVE LEAGUE</div><h1>'+nm(S.team)+'</h1><p>'+esc(S.name)+' · '+(S.career.length+1)+'년 차　우승 '+S.titles+'회</p><div class="fund">가용 예산 <b>'+fmt(m.cash)+'</b> 억</div></div><div class="kit">'+jerseyHTML(S.team,ace?.jersey,S.y,ace?.name)+'</div></section>'+
 '<div class="grid"><div class="stack">'+
 '<section class="decision"><div class="spread"><span class="kicker">'+(d.done?'개막 준비':'신인 드래프트')+'</span>'+btn(d.done?'재정 상세':'남은 지명 AI 위임',d.done?'finance':'priority','','plain link small')+'</div><h2>'+lead+'</h2><p>'+(d.done?'미계약 내부 FA '+n+'명 · 외국인 선수 '+f.length+'명':'후보 '+available+'명　·　남은 지명권 '+d.queue.slice(d.pick).filter(q=>q[0]===S.team).length+'장')+'</p>'+btn((d.done?'시즌 시작':'지명 후보 보기')+ico('arrow'),d.done?'simulate':'go',d.done?'':'draft','primary full')+'</section>'+
 summary82()+panel(title('선수단 구성',btn('AI 일괄 위임','assistant','','plain link small'))+
 step('fa','fa','FA 협상','내부 '+n+'명 미계약','외부 '+(S.signed[S.team]||0)+' / '+S.quota,false)+
 step('foreign','globe','외국인 선수','재계약 '+S.foreignFree.filter(renewal82).length+'명 · '+f.filter(p=>!p.asia).length+' / '+forLimit(S.team),S.y>=2026?'아시아 '+f.filter(p=>p.asia).length+'/1':'영입',false)+
 step('team','team','단장 픽 · 육성','선수단 '+own().length+'명',priority+' / 3',false))+'</div><div class="stack">'+
  panel(title('구단 소식',btn('저장 관리','saves','','plain link small'))+S.log.slice(0,4).map(x=>'<div class="log">'+muted(x.y)+esc(x.t)+'</div>').join(''))+
 '</div></div></div>'
}
function plan8(p){
 let level=p.plan?.level||'coach',r=p.plan?.role||(P(p)?p.pos:field82.find(k=>natural82(p,k)));
 dlg('기용 방침',player(p,'현재 '+p.ov+' · '+p.age+'세')+'<div class="stack gap">'+
 selectBox('level8','방침',[['coach','현장 위임'],['suggest','단장 추천 · 기회 우선'],['pick','단장 픽 · 주전 우선']],level)+
 selectBox('role8','육성 포지션',(P(p)?pitch82:field82).map(k=>[k,posLabels[k]+' · '+(cost82(p,k)?'−'+cost82(p,k):'비용 없음')]),r)+
 selectBox('duration8','기간',[[1,'이번 시즌'],[2,'2시즌 유지']],1)+
 '<div class="brief" id="adapt82"></div>'+
 muted('단장 픽 3명 · 추천 5명까지. 부상과 휴식에 따라 출장량은 달라집니다. 성장과 성적은 보장되지 않습니다.')+'<p class="bad" id="planErr"></p>'+btn('기용 방침 적용','savePlan',p.id,'primary')+'</div>')
 $('role8').onchange=$('level8').onchange=()=>planPreview82(p);planPreview82(p)
}
function planSave(p){
 let level=$('level8').value,r=$('role8').value,peers=own().filter(q=>q!==p&&q.plan?.level===level);
 if(level!=='coach'&&peers.length>=(level==='pick'?3:5))return $('planErr').textContent='지정 가능 인원을 초과했습니다.';
 if(level==='pick'&&peers.filter(q=>q.plan.role===r).length>=(targets[r]||1))return $('planErr').textContent='해당 포지션에 단장 픽이 이미 있습니다.';
 if(level==='coach')delete p.plan;
 else p.plan={level,role:r,until:S.y+Number($('duration8').value)-1};
 log(p.name+' · '+({coach:'현장 위임',suggest:'단장 추천',pick:'단장 픽'})[level]);save();close();render()
}
function review8(r){
 let picks=r.picks||[],rows=r.added||[];
 return panel(title('단장 성적표',badge('FRONT OFFICE','blue'))+
 (picks.length?picks.map(x=>'<div class="line">'+player(x,x.role+(x.cost?' (−'+x.cost+')':'')+' · '+x.volume,false)+'<b>WAR '+fmt(x.war)+'</b></div>').join(''):muted('현장 전권 위임'))+
 (rows.length?'<details class="gap"><summary>영입·잔류·신인 '+rows.length+'명　WAR '+fmt(sum(rows,x=>x.war))+'</summary>'+rows.map(x=>'<div class="line">'+player(x,x.kind,false)+'<b>'+fmt(x.war)+'</b></div>').join('')+'</details>':''))
}
function offer(id){
 let p=catalog.find(p=>p.id===id);if(!p||S.phase!=='off')return;
 if(S.pending)return resumeOffer();
 offerState={p};let f=p.foreign,market=!!p.group&&!f,m=terms8(p),a=S.talks[id],why=legal(p,S.team,f?Math.min(asking(p),maxUSD(p,S.team),Math.floor(finances().cash/.13)):asking(p)),fee=charge(p,S.team);
 let showBid=(S.competitors[p.id]||[]).map((x,i)=>'<div class="spread"><span>'+short(x.t)+'　'+(i===0?'제안':'관심')+'</span><strong>'+x.years+'년 '+(i?Math.round(x.price*x.years)+'억 안팎':fmt(x.price*x.years)+'억')+'</strong></div>').join('');
 let x=a?.first||{price:m.ask,years:f?1:m.years,bonus:0,option:0};
 const input=(key,label,v,min=0)=>'<label class="field">'+label+'<input id="'+key+'" type="number" min="'+min+'" max="500" step="'+(f?1:.1)+'" value="'+v+'"></label>';
 dlg(market?'FA 협상실':f?renewal82(p)?'재계약 협상':'해외 영입':'자유계약',
 '<div class="dealhead">'+pos(p)+'<h2>'+esc(p.name)+'</h2>'+badge(p.group||p.origin||'FA')+'<b class="end">'+fmt(finances().cash)+'억 가용</b></div>'+
 (market?'<div class="brief gap"><div class="spread"><strong>'+short(m.fav)+' 선호</strong>'+badge('우리 팀 · '+m.pref,'blue')+'</div><p>'+m.lean+' · 희망 '+m.years+'년 '+fmt(m.ask*m.years)+'억</p>'+muted('게임 내 성향 · '+(p.last?'직전 WAR '+fmt(p.last.war):p.age+'세 · 현재 '+p.ov))+'</div><div class="bids">'+(showBid||muted('공개된 경쟁 제안 없음'))+'</div>':'')+
 (renewal82(p)?renewalText82(p):f?'<p class="subline">희망 '+asking(p)+'만 달러 · 최저 '+Math.ceil(asking(p)*.85)+'만 달러 · 1년 계약</p>':'')+
 (fee?muted('현금 보상 '+fmt(fee)+'억'+(protectCount(p)?' 또는 '+fmt(charge(p,S.team,true))+'억 + '+protectCount(p)+'인 외 1명':'')):'')+
 (why?'<p class="bad gap">'+why+'</p>':
 (a?.counter?'<div class="counter gap"><b>선수 측 역제안</b><p>'+a.counter.years+'년 · 연봉 '+fmt(a.counter.price)+'억 · 총 보장 '+fmt(a.counter.price*a.counter.years)+'억</p>'+btn('그대로 수락하고 계약','agree','','primary full gap')+'</div>':'')+
 '<div class="spread gap"><b>'+(a?'최종 조건 조정':'계약 조건')+'</b>'+(market?btn('적정가 적용','fair','','smallBtn faint'):'')+'</div><div class="two gap">'+input('price',f?'연봉 (만 $)':'연봉 (억)',x.price,f?1:.3)+'<label class="field">계약 기간'+selectBox('years','계약 기간',(f?[1]:[1,2,3,4,5,6]).map(k=>[k,k+'년']),x.years)+'</label>'+
 (market?input('bonus8','계약금 (억)',x.bonus)+input('option8','첫해 WAR 2 이상 (억)',x.option):'')+'</div><div class="spread gap"><strong id="total"></strong><small id="odds"></small></div><p id="error" class="bad"></p>'+btn(market?a?'2차 최종 제안':'1차 제안':renewal82(p)?'최종 재계약 제안':'계약 확정','propose','','full gap '+(a?'':'primary'))+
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
 if(renewal82(p)&&x.price<p.retention.need)return fail82(p,'재계약 결렬');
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
 let events=[{tag:'SIGNED　 /　 '+S.y,title:p.name,subtitle:p.foreign&&p.renewals?'재계약 성사':'계약 성사',line:nm(S.team)+' · '+x.years+'년 '+(p.foreign?x.price+'만 달러':fmt(x.price*x.years+x.bonus+x.option)+'억'),p,t:S.team}];
 if(fee)events.push({tag:'COMPENSATION',title:comp?.name||'현금 보상',subtitle:short(from)+' 보상 확정',line:fmt(fee)+'억'+(comp?' + '+comp.name:'') ,p:comp,t:from});celebrate(events)
}
function assistant8(){
 let check=(key,name,checked)=>'<label class="line"><input type="checkbox" id="'+key+'" '+(checked?'checked':'')+'>'+name+'</label>';
 dlg('AI 일괄 위임','<div class="spread wrap"><b>가용 예산 '+fmt(finances().cash)+'억</b>'+selectBox('autoStyle','신인 지명과 보호선수 선정 기준',priorities,'balanced')+'</div>'+
 muted('선택한 기준으로 신인을 지명하고 외부 FA 계약 시 보호선수를 정합니다.')+
 (draft().done?'':check('autoD','남은 신인 지명',true))+check('autoI','내부 FA 잔류',false)+check('autoE','외부 FA 보강 · 보상 자동 처리',false)+
 muted('국내 FA 계약은 연봉·보상금·추가 세금을 뺀 뒤 12억 이상 남을 때만 진행합니다.')+
 check('autoF','외국인 재계약 판단 및 보강',true)+muted('선택한 업무만 즉시 실행합니다. 시즌은 직접 개막합니다.')+btn('선택한 업무 실행','doAuto','','primary full gap'))
}
function doAuto(){
 if(S.phase!=='off'||S.pending||S.receiving)return;
 const value=$('autoStyle')?.value,[style,label]=priorities.find(([k])=>k===value)||priorities[0];
 const before=finances().cash,notes=[];
 if($('autoD')?.checked)notes.push('신인 '+delegateDraft(style).length+'명 · '+label);
 if($('autoI').checked||$('autoE').checked){
  const cash=finances().cash;
  for(let p of S.free.slice().filter(p=>p.group&&!S.talks[p.id]).sort(byOV)){
   if(!$(p.oldTeam===S.team?'autoI':'autoE').checked||legal(p,S.team))continue;
   let m=terms8(p),x={price:one(m.goal*1.03+.1),years:m.years,bonus:0,option:0};
   if(check8(p,x)||finances().cash-x.price-charge(p,S.team)-addedTax8(p,x.price)<12-.001)continue;
   let a=contract(p,S.team,x.price,x.years,protectionPlan(protectCount(p),style)||[]);
   notes.push(p.name+' '+x.years+'년 · 연봉 '+fmt(x.price)+'억'+(a.fee?' · 보상 '+fmt(a.fee)+'억':'')+(a.comp?' + '+a.comp.name:''))
  }
  notes.push('국내 FA 전후 가용 예산 '+fmt(cash)+'억 → '+fmt(finances().cash)+'억')
 }
 if($('autoF').checked){let n=own().length;settleForeign82(true);notes.push('외국인 재계약 '+(own().length-n)+'명')}
 if($('autoF').checked)for(let p of foreigners())if(!legal(p,S.team)){contract(p,S.team,asking(p),1);notes.push(p.name+' 영입')}
 assignNumbers();save();render();dlg('업무 보고','<p class="brief">전체 가용 예산 '+fmt(before)+'억 → '+fmt(finances().cash)+'억</p>'+(notes.map(s=>'<p class="line">'+esc(s)+'</p>').join('')||muted('현재 조건에서 추가로 진행할 업무가 없습니다.')))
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

function group82(r){return r==='CL'?'RP':r}
function scouting82(p){
 let bio=bio82[p.id],range=p.scout!=null&&(!p.draftYear||S.y-p.draftYear<3);
 return (bio?'<p class="note82">'+bio[0]+'년생 · '+bio[1]+' · 실제 '+bio[2]+'</p>':p.replay?'<p class="note82">역대 선수 재등장 · '+(p.classYear||'과거')+'년 명단</p>':'')+
 '<section class="skills82"><div class="spread"><b>'+(P(p)?'투구':'타격·수비')+' 능력</b>'+muted('현재 ('+(range?'잠재 추정':'잠재')+')')+'</div>'+
 tools82(p).map(([name,k])=>{let [now,pot]=skill82(p,k);return '<div class="bar82"><span>'+name+'</span><i><i style="width:'+pot+'%"></i><i style="width:'+now+'%"></i></i><b>'+now+' <em>('+pot+')</em></b></div>'}).join('')+
 (range?muted('스카우트 종합 잠재 '+estimate(p).join('–')+' · '+(p.uncertainty>8?'신뢰도 낮음':'신뢰도 보통')):'')+'</section>'+
 (p.last?.form?'<p class="note82">'+p.last.y+'년 '+formLabel82(p.last)+' · 시즌 뒤 일시 효과 소멸</p>':'')
}
function planPreview82(p){
 let r=$('role8').value,lv=$('level8').value,penalty=cost82(p,r);
 $('role8').disabled=$('duration8').disabled=lv==='coach';$('planErr').textContent='';
 let current=[...lineup82(S.team).roles].filter(([q,x])=>q!==p&&x===r);
 $('adapt82').innerHTML=lv==='coach'?'감독이 선수단 전력에 맞춰 기용합니다.':
 '<div class="spread"><b>'+p.pos+' → '+r+'</b><strong>현재 '+p.ov+' → 적용 '+(p.ov-penalty)+'</strong></div><p>'+(penalty?'전환 비용 −'+penalty+' · '+(P(p)?'20 / 50이닝':'90 / 280타석')+'을 채우면 다음 해 비용이 1 / 2씩 줄어듭니다.':'적응 비용 없음')+'</p>'+muted('현재 경쟁자　'+(current.map(([q,x])=>q.name+' '+(q.ov-cost82(q,x))).join(' · ')||'없음'))
}
function analysis82(t=S.team){
 let positions=[...field82,'SP','RP','CL'];
 let clubs=ids().map(id=>{
  let {roles}=lineup82(id),team=S.teams[id];
  return positions.map(r=>{
   let n=r==='SP'?5:r==='RP'?7:1;
   let players=[...roles].filter(([q,k])=>k===r).map(x=>x[0]);
   let rating=q=>q.ov-cost82(q,r);
   let backup=team.filter(q=>!roles.has(q)&&P(q)===pitch82.includes(r)&&cost82(q,r)<=2).sort((a,b)=>rating(b)-rating(a))[0];
   let value=one((sum(players,rating)+(n-players.length)*40)/n);
   let age=players.some(q=>q.age>=34),missing=players.length<n||players.some(q=>cost82(q,r)>=3);
   let next=team.filter(q=>q.age<=24&&!players.includes(q)&&natural82(q,group82(r))&&!roles.has(q)).sort((a,b)=>ceiling82(b)-ceiling82(a))[0];
   return {id,r,players,backup,value,age,missing,next}
  })
 });
 return clubs[ids().indexOf(t)].map((x,i)=>{
  let vals=clubs.map(c=>c[i].value),gap=one(avg(vals)-x.value);
  return {...x,gap,rank:1+vals.filter(v=>v>x.value).length,score:gap+(!x.backup?2:0)+(x.missing?4:0)+(x.age&&!x.next?2:0)}
 }).sort((a,b)=>b.score-a.score)
}
function label82(a){return posLabels[a.r]+' '+a.rank+'위'}
function summary82(short=false){
 let data=analysis82().slice(0,3);
 if(short)return btn('전력 보고서　'+data.slice(0,2).map(label82).join(' · ')+'　›','read82','','report82');
 return panel(title('보강 우선순위',btn('전력 보고서 ›','read82','','plain link'))+
 data.map((a,i)=>'<div class="weak82"><b>'+ (i+1)+'　'+label82(a)+'</b><span>'+(a.missing?'전문 선수 부족':a.gap>0?'평균 대비 −'+a.gap:!a.backup?'백업 부족':a.age?'세대교체':'전력 유지')+'</span>'+btn('후보 ›','filter82',(draft().done?'fa':'draft')+'|'+a.r,'faint smallBtn')+'</div>').join(''))
}
function read82(){
 let data=analysis82();
 dlg(S.y+' 전력 보고서',muted('계약 완료 선수 기준 · 예상 선발 5명, 불펜 7명, 마무리 1명과 야수 9명. 전환 비용 반영. 빈자리는 40점으로 계산합니다.')+
 data.map((a,i)=>{
  let {r,players,backup,next}=a,avgVal=one(a.value+a.gap),internal=S.free.filter(p=>p.group&&p.oldTeam===S.team&&natural82(p,group82(r))&&r!=='DH');
  return '<section class="need82"><div class="spread"><b>'+label82(a)+'</b>'+badge('우리 '+a.value+' / 평균 '+avgVal,a.gap>0?'yellow':'blue')+'</div><p>'+esc(players.map(p=>p.name+' '+(p.ov-cost82(p,r))).join(' · ')||'공석')+'</p>'+
  muted('백업 '+(backup?backup.name+' '+(backup.ov-cost82(backup,r)):'부족')+'　·　24세 이하 후보 '+(next?next.name+' ('+ceiling82(next)+')':'없음'))+
  (internal.length?'<p class="insight">잔류 검토　'+esc(internal.map(p=>p.name).join(', '))+'</p>':'')+
  '<div class="row gap">'+[['draft','신인'],['fa','FA·자유계약'],['foreign','외국인']].filter(([k])=>k!=='draft'||!draft().done).map(([k,s])=>btn(s,'filter82',k+'|'+r,'smallBtn faint')).join('')+'</div></section>'
 }).join(''))
}
function renewPanel82(){
 let rows=S.foreignFree.filter(renewal82);
 return rows.length?panel(title('원소속 선수 협상',badge(rows.length+'명','blue'))+rows.map(p=>{
  let a=p.retention;
  return '<div class="keep82"><div class="spread">'+player(p,(p.last?'WAR '+fmt(p.last.war)+' · ':'')+'희망 '+a.target+'만 $')+btn('재계약','offer',p.id,'smallBtn faint')+'</div><div class="spread">'+muted(a.league?a.league+' 제안 '+a.price+'만 $':'해외 제안 없음')+btn('포기','pass82',p.id,'plain small bad')+'</div></div>'
 }).join('')+muted('개막까지 미계약 시 해외 이적 또는 자유계약으로 전환됩니다.')):''
}
function renewalText82(p){
 let a=p.retention;
 return '<div class="brief gap"><b>'+ (p.stint+1)+'년 차 재계약</b><p>직전 '+a.was+'만 $'+(p.last?' · WAR '+fmt(p.last.war):'')+'</p><p>'+(a.league?a.league+' 제안 '+a.price+'만 $':'해외 경쟁 제안 없음')+'</p>'+muted('희망 '+a.target+'만 $ · 한 번만 제안 가능. 거절 시 '+(a.league?a.league+'로 이적합니다.':'자유계약으로 전환됩니다.'))+'</div>'
}
function fail82(p,why){
 let dest=p.retention.league;end82(p,why);save();render();
 dlg(why,'<p>'+esc(p.name)+(dest?' · '+dest+' 이적 확정':' · 자유계약 전환')+'</p>'+btn('시장으로','close','','primary full gap'))
}
function formLabel82(h){return h.form==='플루크'?(h.war>=2?'깜짝 활약':'일시 상승'):h.form}
function formReview82(rows){
 let q=rows.filter(({h})=>h.form&&(h.pa>=180||h.ip>=35)).sort((a,b)=>Math.abs(b.h.swing)-Math.abs(a.h.swing)).slice(0,6);
 return q.length?panel(title('시즌 변수',badge('일시 효과','blue'))+q.map(({p,h})=>'<div class="line">'+player(p,'기본 '+h.ov+' · '+formLabel82(h)+' '+(h.swing>0?'+':'')+h.swing)+'<b>WAR '+fmt(h.war)+'</b></div>').join('')+muted('한 시즌의 컨디션 효과입니다. 다음 시즌 기본 능력과는 별도로 다시 결정됩니다.')):''
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b||b.disabled)return;
 let k=b.dataset.key;
 switch(b.dataset.do){
 case 'read82':read82();break;
 case 'filter82':{
  let [v,r]=k.split('|');close();navigate(v);board.pos=r==='DH'?'':group82(r);if(r==='DH'&&v!=='foreign')selection='bat';render();break
 }
 case 'pass82':{
  let p=lookup(k);if(!p||!renewal82(p))break;
  dlg('재계약 포기',esc(p.name)+' · '+(p.retention.league?p.retention.league+' 이적':'자유계약 전환')+btn('재계약 포기 확정','end82',k,'primary full gap'));break
 }
 case 'end82':{let p=lookup(k);if(p&&renewal82(p))fail82(p,'재계약 포기');break}
 }
})
