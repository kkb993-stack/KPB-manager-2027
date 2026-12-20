'use strict';
let slot=0,eraChoice=4,faChoice='official',slotList=[],writes=Promise.resolve();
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
 const career=S,target=slot,raw=JSON.stringify(S),summary={team:S.team,y:S.y,name:S.name,phase:S.phase,copied90:S.copied90,titles:S.titles,pickName:S.draft?.history?.filter(x=>x.team===S.team).at(-1)?.name};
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
  // Close the old dialog synchronously. A slow index write must never close a new action.
  const updated=save(existing?raw:undefined);
  close();window.scrollTo(0,0);
  if(S.pending){navigate(S.free.some(x=>x.id===S.pending.id)?S.free.find(x=>x.id===S.pending.id).group?'fa':'free':'foreign');resumeOffer()}else if(S.receiving)receive8();else if(S.mid86)showBreak86();else if(S.winterWrap86)showMarket86();else if(typeof resumeClub91==='function')resumeClub91();
  await updated
 }catch(e){close();notify('저장을 불러오지 못했습니다. 원본은 유지됩니다.')}
}
async function saves8(){
 try{slotList=parseSlots8(await read8(metaKey))}catch{notify('보관함 목록을 확인하지 못했습니다.')}
 dlg('커리어 보관함','<div class="stack">'+btn('새 커리어 · 구단 선택','lobby','','primary')+slotList.map(x=>{
  const current=S&&(slot?.id||slot)===x.id;
  const detail=x.phase==='result'?'시즌 결산':x.pickName?'최근 지명 '+x.pickName:'스토브리그';
  return '<div class="line shelf84">'+btn(emblem(x.team,false,x.y)+'<span><small>슬롯 '+x.id+(current?' · 현재':'')+(x.copied90?' · 9.0 사본':'')+' · '+esc(detail)+'</small><b>'+x.y+' '+short(x.team,x.y)+' · '+esc(x.name)+'</b></span>','resume','eight-'+x.id,'plain')+btn('결산 복사','backup',x.id,'smallBtn')+'</div>'
 }).join('')+muted('결산 복사는 마지막 결산을 새 슬롯으로 엽니다.')+btn('7.0 저장 복사','resume','old')+btn('JSON 파일로 새 슬롯 만들기','import')+'</div>')
}
function showLobby(){close();slot=0;sel='';S=null;page='home';catalog=[];comparison=[];render();window.scrollTo(0,0)}
async function boot(){
 try{sound=localStorage.getItem('dynasty-sound')==='true';root.classList.toggle('dark',localStorage.getItem('road-kbo-theme')!=='light')}catch{}
 try{slotList=parseSlots8(await read8(metaKey))}catch{notify('브라우저 저장소를 확인하세요.')}
 sel='';render()
}
const strip=(key,body)=>'<section class="metal"><div class="flag">'+key+'</div>'+body+'</section>';
const last8=()=>slotList[0];
// A quick estimate uses only prior seasons. Confirmed winter moves are shared
// with the historical opening path, without advancing the simulation RNG.
function openingList88(t,year,historic){
 const moved=new Map(),removed=new Set(retiredBy88.filter(x=>x[0]<=year).map(x=>x[1]));
 if(historic){
  for(const [y,id,,from,to] of arrivalBook88)if(y===year)moved.set(id,to);
  for(const [y,id,,,,back] of leavingBook88)if(y<=year&&(back?year<back:y===year))removed.add(id);
  if(year===2013)for(const id of ['97571','79621','79453'])removed.add(id);
  if(year===2015)for(const id of ['76469','63450'])removed.add(id);
  if(year===2003)moved.set('73732','HH');
  if(year===2011)moved.set('90687','LT')
 }
 const result=[];
 for(const [id,name,,foreign,rows] of people){
  if(foreign||removed.has(id))continue;
  const previous=rows.filter(r=>r[0]===year-1).sort((a,b)=>b[3]-a[3])[0];
  if(!previous&&!moved.has(id))continue;
  const original=previous?.[1]==='HD'&&year===2008?'WO':previous?.[1];
  if((moved.get(id)||original)!==t)continue;
  const years=[...new Map(rows.filter(z=>z[0]<year).sort((a,b)=>a[3]-b[3]).map(z=>[z[0],z])).values()].sort((a,b)=>a[0]-b[0]);
  const line=previous||years.at(-1);
  if(!line)continue;
  const pos=rosterRole86({id,pos:line[2]},line[0],line[1],rows);
  result.push({id,name,s:[line[0],t,pos,prior82(years,line[3])]})
 }
 return result.sort((a,b)=>b.s[3]-a.s[3])
}
function leaderNames88(t){
 const rows=openingList88(t,yr,eraChoice>=2).slice(0,3);
 return rows.length?rows.map(q=>q.name).join(' · '):'전력 구성 중'
}
function start(){
 const last=last8(),t=sel,teams=league(yr);
 const leaders=t?leaderNames88(t):'';
 const yearBox=selectBox('startYear','시작 시즌',Array.from({length:26},(_,i)=>[2001+i,2001+i+' 시즌']),yr);
 const resumes=last&&CLUBS[last.team]?btn(crest84(last.team,last.y)+'<span><small>이어하기</small><b>'+last.y+' '+short(last.team,last.y)+' · '+esc(last.name)+'</b></span>'+ico('arrow'),'resume','eight-'+last.id,'return84'):'';
 const tiles=teams.map(x=>{
  const c=club84(x,yr),name=clubName(x,yr),selected=t===x;
  return '<button type="button" data-do="choose" data-key="'+x+'" class="club84" style="--paint:'+c.color+';--edge:'+c.hi+'" aria-pressed="'+selected+'">'+
   crest84(x,yr)+'<span><small>'+c.city+'</small><b>'+name+'</b></span>'+(selected?ico('check'):'')+'</button>'
 }).join('');
 const art=t?'<div class="clubPreview84">'+crest84(t,yr,true)+'<div class="eyebrow84">'+club84(t,yr).city+'<i></i>'+yr+' SEASON</div><h1>'+clubName(t,yr)+'</h1>'+
  '<span class="lineup84">'+esc(leaders)+'</span>'+
  '<div class="sum84">국내 예산 <strong>'+fmt(annualBudget89(t,yr))+'</strong>억</div>'+
  btn('취임 전 명단 '+ico('arrow'),'scoutStart','','plain scout84')+'</div>'+
  '<div class="kit84">'+jerseyHTML(t,yr%100,yr)+zoomKit88()+'</div>':
  '<div class="openingTitle84"><div class="eyebrow84">ROAD TO DYNASTY</div><h1>로드 투<br><em>왕조</em></h1><div class="league84"><b>'+yr+'</b>시즌<i></i>'+teams.length+'개 구단<i></i>'+games(yr)+'경기</div></div>';
 return '<div class="lobby84">'+
  '<section class="cover84'+(t?' selected':'')+'">'+art+'</section>'+
  '<section class="pickClub84"><div class="launchTop84"><span class="eyebrow84">NEW CAREER</span>'+btn('저장 관리','saves','','plain small link')+'</div>'+resumes+
  '<div class="selectTeam84"><h2>구단 선택</h2>'+yearBox+'</div><div class="teams84">'+tiles+'</div>'+
  '<details class="setup84"><summary>단장 설정 <span>'+(eraChoice===4?'전면 드래프트':eraChoice===3?'매년 실제 지명':eraChoice===2?'첫해 실제 지명':eraChoice?'시대별 지명':'자유 지명')+' · '+(faChoice==='fixed'?'외부 FA 2명':'연도별 FA')+'</span></summary>'+
  '<div class="stack"><input id="mgr" aria-label="단장 이름" maxlength="14" placeholder="단장 이름 (선택)">'+
  selectBox('eraChoice','지명 방식',[[4,'전면 드래프트'],[0,'자유 드래프트'],[1,'시대별 연고지명 (근사)'],[2,'첫해 실제 지명 우선'],[3,'매년 실제 지명 우선']],+eraChoice)+
  selectBox('faChoice','FA 영입 한도',[['fixed','외부 FA 2명'],['official','연도별 FA 한도']],faChoice)+'</div><p class="subline" id="fullNote91" '+(eraChoice===4?'':'hidden')+'>첫 라운드부터 연고 제한 없이 남아 있는 선수를 지명합니다. 구단별 지명권과 창단 우선권을 유지합니다. 타 구단과 부단장은 당시 지명을 참고하며 2023년부터 대학 선수 지명 의무가 있습니다.</p><p class="subline" id="guideNote86" '+(eraChoice===2?'':'hidden')+'>첫해 타 구단과 부단장은 실제 지명 선수를 우선합니다. 확인된 개막 전 이적과 해외 진출을 반영하며 FA 계약은 직접 결정합니다. 2026년까지 외국인 영입을 위임하면 그해 소속 선수를 예산 내에서 우선합니다. 직접 다른 선수를 뽑을 수 있습니다. 당시 명단과 순서가 다른 경우는 스카우트 판단을 따르고 다음 해부터는 시대별 지명을 적용합니다.</p><p class="subline" id="timelineNote89" '+(eraChoice===3?'':'hidden')+'>첫해 개막 전 이동과 실제 지명을 반영합니다. 다음 해부터 2026년까지 타 구단과 부단장은 게임 내 순번에서 같은 구단·라운드의 당시 지명 선수를 우선합니다. 단장이 먼저 지명할 수 있고, 2027년부터 시대별 지명으로 전환합니다.</p><p class="subline" id="openNote88" '+(eraChoice>=2?'hidden':'')+'>자유·시대별 지명은 이전 시즌 전력에서 출발합니다. 실제 개막 전 이적과 창단 명단을 우선하려면 첫해 또는 매년 실제 지명 우선을 선택하세요.</p></details>'+
  btn((t?short(t,yr)+' 단장 취임':'구단을 선택하세요')+(t?ico('arrow'):''),'start','','primary full hire84',!t)+
  '<div class="file84">'+btn('저장 파일 불러오기','import','','plain')+btn('7.0 커리어 가져오기','resume','old','plain')+'</div></section></div>'
}
function previewStart(){
 const list=openingList88(sel,yr,eraChoice>=2);
 dlg(clubName(sel,yr),muted('이전 1군 기록이 있는 국내 선수 기준 · '+(eraChoice>=2?'확인된 개막 전 이동 반영 · ':'')+'FA 협상 전 예상 전력')+(list.length?table(['선수','위치','평가'],list.map(x=>tr([esc(x.name),x.s[2],x.s[3]]))):empty('창단 전력 구성 예정')))
}
function diamond84(data){
 const coordinates={CF:[50,11],LF:[16,25],RF:[84,25],SS:[35,39],'2B':[65,39],'3B':[16,60],'1B':[84,60],SP:[50,60],C:[50,85],DH:[84,85]};
 const layout='<svg class="fieldArt84" aria-hidden="true" viewBox="0 0 400 310" preserveAspectRatio="none"><defs>'+
 '<pattern id="grass84" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="32" height="32" fill="#18554c"/><rect width="16" height="32" fill="#114d47"/></pattern>'+
 '<radialGradient id="lights84"><stop stop-color="#5eb58a" stop-opacity=".2"/><stop offset="1" stop-color="#06252a" stop-opacity=".45"/></radialGradient></defs>'+
 '<path d="M200 273L-12 101Q58 9 200 9Q342 9 412 101Z" fill="#a26940" stroke="#f1bc69" stroke-width="2"/>'+
 '<path d="M200 273L-4 107Q60 19 200 19Q340 19 404 107Z" fill="url(#grass84)"/>'+
 '<path d="M200 273L63 163Q89 99 200 99Q311 99 337 163Z" fill="#9b6749"/>'+
 '<path d="M200 264L104 190L200 119L296 190Z" fill="url(#grass84)"/>'+
 '<path d="M95 190L200 110L305 190L200 273Z" fill="none" stroke="#ffe8c7" stroke-opacity=".72"/>'+
 '<circle cx="200" cy="273" r="19" fill="#aa7651"/><ellipse cx="200" cy="191" rx="25" ry="19" fill="#b37a51"/>'+
 '<path d="M0 111L200 273L400 111" stroke="#eddcb9" fill="none" stroke-width="1.8"/>'+
 '<path d="M94 190l6-5 6 5-6 5zM200 110l6-5 6 5-6 5zM294 190l6-5 6 5-6 5zM200 273l6-5 6 5-6 5z" fill="#fff"/>'+
 '<path d="M0 0H400V310H0Z" fill="url(#lights84)"/></svg>';
 const pins=Object.entries(coordinates).map(([role,[left,top]])=>{
  const row=data.find(a=>a.r===role),p=row?.players[0];
  const val=p?p.ov-cost82(p,role):0,weak=!p||cost82(p,role)>=3;
  const label=posLabels[role]+' '+(p?p.name+' · 기용 평가 '+val:'공석')+(weak?' · 보강 검토':'');
  return '<button type="button" class="pin84'+(weak?' weak':'')+'" data-do="'+(p?'profile':'read82')+'" data-key="'+esc(p?.id||'')+'" style="left:'+left+'%;top:'+top+'%" aria-label="'+esc(label)+'"><span>'+role+' <strong>'+ (p?val:'–')+'</strong></span><b>'+esc(p?.name||'공석')+'</b></button>'
 }).join('');
 return '<section class="board84 lineupBoard84">'+title('예상 선발',go('team','선수단 '+ico('arrow'),'plain link'))+
  '<div class="diamond84">'+layout+pins+'</div><div class="depth84">'+
  pitch82.map(role=>{const r=data.find(x=>x.r===role);return '<span>'+posLabels[role]+' <b>'+r.value+'</b><small>'+r.rank+'위</small></span>'}).join('')+'</div></section>'
}
function home(){
 if(S.phase==='result')return report();
 const t=S.team,club=nm(t),foreign=own().filter(p=>p.foreign),d=draft(),m=finances(),data=analysis82();
 const retained=S.foreignFree.filter(renewal82),internal=S.free.filter(p=>p.group&&p.oldTeam===t),regular=foreign.filter(p=>!p.asia),asian=foreign.length-regular.length;
 const ace=own().slice().sort(byOV)[0],priority=own().filter(p=>p.plan?.level==='pick').length;
 const remain=d.queue.slice(d.pick).filter(q=>q[0]===t).length,round=turn()?.[1];
 const lead=d.done?'개막 준비':rivalTurn85()?short(turn()[0])+' 지명 · '+displayPick87(d.pick):turnLabel87(d.pick);
 const action=d.done?btn('시즌 시작 '+ico('arrow'),'simulate','','primary'):go('draft',(rivalTurn85()?'지명 중계 보기 ':'지명 후보 보기 ')+ico('arrow'),'primary');
 const today='<section class="today84"><div class="todayText84"><div class="eyebrow84">'+(d.done?'OPENING DAY':'DRAFT  /  '+S.y)+'</div><h2>'+lead+'</h2>'+
 '<p>'+(d.done?'정규 '+games(S.y)+'경기 · 내부 FA '+internal.length+'명 미계약':'후보 '+candidates().length+'명 · 남은 지명권 '+remain+'장')+'</p></div>'+
 '<div class="actions84">'+action+btn('부단장에게 맡기기','assistant','','auto84')+'</div></section>';
 const ops='<section class="board84 ops84">'+title('선수단 구성',d.done||rivalTurn85()?btn('재정 상세','finance','','plain link'):btn('남은 지명 맡기기','priority','','plain link'))+
 step('fa','fa','내부 FA '+internalList85().length+'명',internal.length?internal.slice(0,2).map(p=>esc(p.name)).join(' · ')+(internal.length>2?' 외 '+(internal.length-2)+'명':''):internalList85().length?'잔류 '+internalList85().filter(x=>x.status==='잔류').length+'명 · 협상 종료':'올해 신청 없음','외부 '+(S.signed[t]||0)+' / '+S.quota,false)+
 step('foreign','globe','외국인 선수','재계약 '+retained.length+'명'+(S.y>=2026?' · 아시아 '+asian+'/1':''),'일반 '+regular.length+' / '+forLimit(t),false)+
 '<div class="clubShort86">'+btn('1·2군 / 단장 픽 '+priority+'/3','squad86','','faint smallBtn')+btn('감독 · 코치','staff86','','smallBtn')+'</div>'+'</section>';
 const needs='<section class="board84 needs84">'+title('보강 우선순위',btn('전력 보고서 '+ico('arrow'),'read82','','plain link'))+
 data.slice(0,3).map((a,i)=>{
  const diff=one(-a.gap);
  return '<button type="button" class="track84" data-do="filter82" data-key="'+(d.done?'fa':'draft')+'|'+a.r+'">'+
  '<span class="rank84">'+(i+1)+'</span><b>'+posLabels[a.r]+'</b><div class="range84"><i style="width:'+clamp((a.value-35)/.65,0,100)+'%"></i><u style="left:'+clamp((a.value+a.gap-35)/.65,0,100)+'%"></u></div><strong>'+a.rank+'위</strong>'+
  '<small>'+(a.missing?'전문 선수 부족':'평균 '+(diff>0?'+':'')+diff)+'</small>'+ico('arrow')+'</button>'
 }).join('')+'</section>';
 const news='<section class="board84 news84">'+title('구단 소식',btn('저장 관리','saves','','plain link'))+
 (typeof officeNews91==='function'?officeNews91():'')+
 S.log.slice(0,4).map(x=>'<div class="log"><time>'+x.y+'</time><span>'+esc(x.t)+'</span></div>').join('')+'</section>';
 const strip='<div class="ledger84">'+btn('<small>국내 가용</small><b>'+fmt(m.cash-draftReserve84())+'</b> 억','finance')+
 btn('<small>외인 잔액</small><b>'+cashUSD86(m.imports.left).replace(' · ','</b><span class="won86">')+'</span>','finance')+
 btn('<small>선수단</small><b>'+own().length+'</b> 명','go','team')+btn('<small>우승</small><b>'+S.titles+'</b> 회','go','hall')+'</div>';
 return '<div class="office84"><section class="banner84"><div class="gm84"><div class="eyebrow84">'+S.y+' <i></i> STOVE LEAGUE</div>'+
 '<h1>'+crest84(t,S.y)+club+'</h1><span>'+esc(S.name)+(S.name==='단장'?'':' 단장')+' · '+(S.career.length+1)+'년 차</span></div>'+
 '<div class="kit84">'+jerseyHTML(t,ace?.jersey,S.y,ace?.name)+zoomKit88()+'</div>'+strip+'</section>'+
 frontOffice86()+'<div class="work84">'+today+winterRecord88()+arrivalsNote88()+ops+needs+diamond84(data)+news+'</div></div>'
}
function plan8(p){
 let level=p.plan?.level||'coach',r=p.plan?.role||(P(p)?p.pos==='RP'?'MR':'SP':field82.find(k=>natural82(p,k)));
 dlg('기용 방침',player(p,'현재 '+p.ov+' · '+p.age+'세')+'<div class="stack gap">'+
 selectBox('level8','방침',[['coach','감독에게 맡기기'],['suggest','단장 추천 · 기회 우선'],...(p.age<=28?[['pick','단장 픽 · 출전 보장']]:[])],level)+
 selectBox('role8','육성 포지션',(P(p)?pitch82:field82).map(k=>[k,posLabels[k]+' · '+(cost82(p,k)?'−'+cost82(p,k):'비용 없음')]),r)+
 selectBox('duration8','기간',[[1,'이번 시즌'],[2,'2시즌 유지']],p.plan?.until>S.y?2:1)+
 (!P(p)&&p.age<=28?selectBox('targetPA86','출전 목표',[[0,'풀타임 주전'],...[100,150,200,250,300,350,400,450,500].map(n=>[n,n+'타석 안팎'])],p.plan?.targetPA||0):'')+
 paceControl90(p)+'<div class="brief" id="adapt82"></div>'+ 
 muted('단장 픽은 28세까지 3명, 추천은 전 연령 5명까지. 29세가 되면 픽이 만료됩니다. 부상과 휴식에 따라 출장량은 달라집니다. 성장과 성적은 보장되지 않습니다.')+'<p class="bad" id="planErr"></p>'+btn('기용 방침 적용','savePlan',p.id,'primary')+'</div>')
 $('role8').onchange=$('level8').onchange=()=>planPreview82(p);planPreview82(p)
}
function planSave(p){
 let level=$('level8').value,r=$('role8').value,peers=own().filter(q=>q!==p&&q.plan?.level===level);
 if(level==='pick'&&p.age>28)return $('planErr').textContent='28세 이하만 단장 픽으로 지정할 수 있습니다.';
 if(level!=='coach'&&peers.length>=(level==='pick'?3:5))return $('planErr').textContent='지정 가능 인원을 초과했습니다.';
 if(level==='pick'&&peers.filter(q=>q.plan.role===r).length>=(targets[r]||1))return $('planErr').textContent='해당 포지션에 단장 픽이 이미 있습니다.';
 if(level==='coach')delete p.plan;
 else {
  if(level==='pick'&&own().filter(q=>q!==p&&P(q)===P(p)&&(q.squad86==='first'||q.plan?.level==='pick')).length>=14)return $('planErr').textContent='1군 확정 선수를 먼저 줄여주세요.';
  delete p.squad86;
  p.plan={level,role:r,until:S.y+Number($('duration8').value)-1,targetPA:level==='pick'&&!P(p)?Number($('targetPA86')?.value||0):0}
 }
 if(S.data90&&P(p)&&$('pitchCap90')){
  const n=Number($('pitchCap90').value);
  if([70,85,100,110].includes(n))p.limit90={y:S.y,n};
  else delete p.limit90
 }
 log(p.name+' · '+({coach:'현장 위임',suggest:'단장 추천',pick:'단장 픽'})[level]);save();close();render();if(level==='pick')notify('단장 픽으로 지정했습니다. 선수 정보에서 겨울 특별훈련을 선택하세요.')
}
function review8(r){return frontReport84(r)}
// Keep the list action and negotiation dialog in agreement for affordable lower bids.
function offerLimit84(p){
 const usual=p.foreign?Math.min(asking(p),maxUSD(p,S.team)):asking(p);
 const why=legal(p,S.team,usual);
 if(!why||!(why==='예산 부족'||why.startsWith('남은 지명 예산')))return why;
 const floor=p.foreign?Math.ceil(asking(p)*.85):p.group ? .3 : one(asking(p)*.9);
 return legal(p,S.team,floor)?why:''
}
function offer(id){
 let p=catalog.find(p=>p.id===id);if(!p||S.phase!=='off')return;
 if(S.pending)return resumeOffer();
 if(p.group&&p.oldTeam!==S.team&&undecided86().length)return notify('먼저 내부 FA 잔류 협상이나 유보·포기를 결정하세요.');
 offerState={p};let f=p.foreign,market=!!p.group&&!f,m=terms8(p),a=S.talks[id],why=offerLimit84(p),fee=charge(p,S.team);
 let showBid=(S.competitors[p.id]||[]).map((x,i)=>'<div class="spread"><span>'+short(x.t)+'　'+(i===0?'제안':'관심')+'</span><strong>'+x.years+'년 '+(i?Math.round(x.price*x.years)+'억 안팎':fmt(x.price*x.years)+'억')+'</strong></div>').join('');
 let x=a?.first||{price:m.ask,years:f?1:m.years,bonus:0,option:0};
 const input=(key,label,v,min=0)=>'<label class="field">'+label+'<input id="'+key+'" type="number" min="'+min+'" max="500" step="'+(f?1:S.data89?.001:.1)+'" value="'+v+'"></label>';
 dlg(market?'FA 협상실':f?renewal82(p)?'재계약 협상':'해외 영입':'자유계약',
 '<div class="dealhead">'+pos(p)+'<h2>'+esc(p.name)+'</h2>'+badge(f?p.origin||'외국인':p.group||'자유계약')+'<b class="end">'+(f?'한도 '+cashUSD86(maxUSD(p,S.team)):'국내 '+fmt(finances().cash-draftReserve84())+'억 가용')+'</b></div>'+
 (market?'<div class="advice86">'+marketAdvice86(p,why)+'<div class="bids">'+(showBid||muted('공개된 경쟁 제안 없음'))+'</div><details class="past86" '+(matchMedia('(min-width:750px)').matches?' open':'')+'><summary>최근 3년 기록'+miniHistory86(p)+'</summary>'+compactHistory86(p)+'</details></div>':'')+
 (renewal82(p)?renewalText82(p):f?'<p class="subline">희망 '+cashUSD86(asking(p))+'<br>최저 '+cashUSD86(Math.ceil(asking(p)*.85))+' · 1년 계약</p>':'')+
 (market&&baseNote89(p)?muted(esc(baseNote89(p))):'')+
  (fee?muted('현금 보상 '+feeText89(fee)+'억'+(protectCount(p)?' 또는 '+feeText89(charge(p,S.team,true))+'억 + '+protectCount(p)+'인 외 1명':'')):'')+
 (why?'<p class="bad gap">'+why+'</p>':
 (market?'<div class="dealPackages86">'+btn('연평균 우대','package86','annual','smallBtn')+btn('계약금 우대','package86','guarantee','smallBtn')+btn('장기 보장','package86','length','smallBtn')+(publishedOffer89(p)?btn('실제 계약액 불러오기','package86','published','smallBtn faint'):'')+'</div>'+
  (publishedOffer89(p)?muted('당시 계약금·평균 연봉·최대 옵션을 입력합니다. 옵션 지급은 게임의 첫해 WAR 기준을 따릅니다. 불러온 뒤 수정할 수 있습니다.'):''):'')+
 '<div class="spread gap"><b>'+(a?'조건 조정':'계약 조건')+'</b>'+(market?btn('희망 조건 적용','fair','','smallBtn faint'):'')+'</div><div class="two gap">'+input('price',f?'연봉 (만 $)':'연봉 (억)',x.price,f?1:.3)+'<label class="field">계약 기간'+selectBox('years','계약 기간',(f?[1]:Array.from({length:Math.max(6,m.years)},(_,j)=>j+1)).map(k=>[k,k+'년']),x.years)+'</label>'+
 (market?input('bonus8','계약금 (억)',x.bonus)+input('option8','첫해 WAR 2 이상 (억)',x.option):'')+'</div>'+(market?extensionControl87(x):'')+'<div class="spread gap"><strong id="total"></strong><small id="odds"></small></div><p id="agentRead86" class="subline"></p><p id="error" class="bad"></p>'+btn(market?a?a.round===2?'3차 최종 제안':'2차 제안':'1차 제안':renewal82(p)?'최종 재계약 제안':'계약 확정','propose','','full gap '+(a?'':'primary'))+
 (a?btn('협상 철회','quitOffer','','full plain bad gap'):market?muted('세 차례까지 제안할 수 있으며, 지나치게 낮은 금액은 즉시 결렬될 수 있습니다. 확정 뒤 보상을 처리합니다.'):'') ));
 if(!why)updateOffer()
}
function addedTax8(p,price){
 return Math.max(0,projected84(p,S.team,price).tax-finances().tax)
}
function check8(p,x){
 let why=legal(p,S.team,x.price);
 if(why)return why;
 if(!p.group&&!p.foreign&&x.price<one(asking(p)*.9))return '희망 연봉의 90% 미만';
 if(x.plus87&&(!S.data87||p.foreign||!p.group||!Number.isInteger(x.plus87)||x.plus87<1||x.plus87>3||x.plus87>=x.years))return '계약 보장 기간을 확인하세요.';
 if(!Number.isInteger(x.years)||x.years<1||x.years>Math.max(6,contractYears86(p))||p.foreign&&x.years!==1||[x.price,x.option,x.bonus].some(v=>!Number.isFinite(v)||v<0))return '계약 조건을 확인하세요.';
 if(!p.foreign&&x.price+x.option+x.bonus+charge(p,S.team)+addedTax8(p,x.price)+draftReserve84()>finances().cash+.001)return '보상·옵션·남은 지명 포함 예산 초과';
 return ''
}
function updateOffer(){
 let {p}=offerState,x={price:+$('price').value,years:+$('years').value,bonus:+($('bonus8')?.value||0),option:+($('option8')?.value||0)};
 if(S.data87&&p.group&&!p.foreign)extensionInputs87(x);
 let err=check8(p,x)||([...modal.querySelectorAll('input')].some(e=>!e.validity.valid||!e.value)?'입력 단위를 확인하세요.':'');
 let base=x.price*x.years+x.bonus;
 $('total').textContent=p.foreign?cashUSD86(x.price):'최대 '+fmt(base+x.option)+'억';
 $('odds').textContent=p.foreign?'한도 '+cashUSD86(maxUSD(p,S.team)):'보장 '+fmt(guaranteed86(x))+'억';
 const forecast=projected84(p,S.team,x.price),cash=forecast.cash-charge(p,S.team)-x.bonus-x.option;
 $('error').className=err?'bad':'forecast84';
 const reserve=draftReserve84();
 $('error').textContent=err||(p.foreign?(p.asia?'계약 후 아시아쿼터 잔액 '+cashUSD86(forecast.imports.asiaLimit-forecast.imports.asiaSpent):'계약 후 일반 외인 잔액 '+cashUSD86(forecast.imports.left)):'입력 조건 적용 후 가용 '+(Math.abs(cash-reserve)<.00001?0:cash-reserve).toFixed(2)+'억 · 세금 '+fmt(forecast.tax)+'억'+(reserve?' · 지명 '+reserve.toFixed(2)+'억 유보':'')+(charge(p,S.team)&&protectCount(p)?' · 전액 현금 보상 기준, 보상선수 선정 시 변동':''));
 if($('agentRead86'))$('agentRead86').textContent=offerReview86(p,x);
 if(!p.foreign&&err&&reserve>cash&&/예산/.test(err))$('error').textContent+=' · '+(reserve-cash).toFixed(2)+'억 원 부족';
 modal.querySelector('[data-do=propose]').disabled=!!err;offerState.x=x
}
function propose(agree=false){
 let {p,x}=offerState;if(agree)x=S.talks[p.id]?.counter;
 if(!x||S.pending||S.phase!=='off')return;
 let why=check8(p,x);if(why){if(!$('error'))return notify(why);$('error').className='bad';$('error').textContent=why;return}
 if(renewal82(p)&&x.price<p.retention.need)return fail82(p,'재계약 결렬');
 let result=agree||!p.group||p.foreign?'yes':negotiate(p,x);
 if(result==='no'){save();render();return dlg('협상 결렬','<p>'+esc(p.name)+' 선수가 보장 금액과 계약 기간에 합의하지 않았습니다. 이번 시장에는 다시 제안할 수 없습니다.</p>'+btn('시장으로','close','','primary full gap'))}
 if(result==='counter'){save();render();return offer(p.id)}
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
 let {comp,fee,from}=executeFA87(p,S.team,x,ids);
 delete S.pending;assignNumbers();save();render();
 let events=[{tag:'SIGNED　 /　 '+S.y,title:p.name,subtitle:p.foreign&&p.renewals?'재계약 성사':'계약 성사',line:nm(S.team)+' · '+span87(x)+' '+(p.foreign?cashUSD86(x.price):fmt(x.price*x.years+x.bonus+x.option)+'억'),p,t:S.team}];
 if(fee)events.push({tag:'COMPENSATION',title:comp?.name||'현금 보상',subtitle:short(from)+' 보상 확정',line:feeText89(fee)+'억'+(comp?' + '+comp.name:'') ,p:comp,t:from});celebrate(events)
}
function assistant8(){
 let check=(key,name,checked)=>'<label class="line"><input type="checkbox" id="'+key+'" '+(checked?'checked':'')+'>'+name+'</label>';
 dlg('부단장에게 맡기기','<div class="spread wrap"><b>국내 가용 '+fmt(finances().cash-draftReserve84())+'억</b>'+selectBox('autoStyle','신인 지명과 보호선수 선정 기준',priorities,'balanced')+'</div>'+
 muted('선택한 기준으로 신인을 지명하고 외부 FA 계약 시 보호선수를 정합니다.')+
 (draft().done?'':check('autoD','남은 신인 지명',true))+check('autoI','내부 FA 잔류',false)+check('autoE','외부 FA 보강 · 보상 자동 처리',false)+
 muted('내부 FA를 먼저 협상합니다. 외부만 맡기면 미결 내부 FA는 유보합니다. 외부 영입은 지명 비용 외에 4억을 남기고, 외국인 계약은 전용 예산으로 처리합니다.')+
 check('autoF','외국인 재계약 판단 및 보강',true)+muted('선택한 업무만 즉시 실행합니다. 시즌은 직접 개막합니다.')+btn('선택한 업무 실행','doAuto','','primary full gap'))
}
function doAuto(){
 if(S.phase!=='off'||S.pending||S.receiving)return;
 const value=$('autoStyle')?.value,[style,label]=priorities.find(([k])=>k===value)||priorities[0];
 const before=finances().cash-draftReserve84(),notes=[];
 if($('autoD')?.checked)notes.push('신인 '+delegateDraft(style).length+'명 · '+(draft().guide86?'실제 지명 우선 / ':'')+label);
 if($('autoI').checked||$('autoE').checked){
  S.holds86??={};
  if($('autoE').checked&&!$('autoI').checked)for(const q of undecided86())S.holds86[q.id]=true;
  const cash=finances().cash;
  const handling=S.free.filter(q=>q.group&&S.talks[q.id]?.counter&&$(q.oldTeam===S.team?'autoI':'autoE').checked);
  if(handling.length)notes.push('직접 협상 중이라 제외 · '+handling.map(p=>p.name).join(', '));
  for(let p of S.free.slice().filter(p=>p.group&&!S.talks[p.id]).sort((a,b)=>Number(b.oldTeam===S.team)-Number(a.oldTeam===S.team)||byOV(a,b))){
   if(!$(p.oldTeam===S.team?'autoI':'autoE').checked||legal(p,S.team)||p.oldTeam!==S.team&&undecided86().length)continue;
   if(!delegatedBid87(p)){
    if(p.oldTeam===S.team){
     S.holds86[p.id]=true;
     notes.push(p.name+' 협상 유보 · '+(alternativeFA87(p)==='유보'?'거취 미정':'해외 협상 중')+' / 직접 제안 가능')
    }
    continue
   }
   const m=terms8(p),x=structureFA87(p,S.team,one(m.goal*1.03+.1),m.years);
   if(check8(p,x)||finances().cash-x.price-x.bonus-x.option-charge(p,S.team)-addedTax8(p,x.price)-draftReserve84()<(p.oldTeam===S.team?0:4)-.001)continue;
   let a=executeFA87(p,S.team,x,protectionPlan(protectCount(p),style)||[]);
   notes.push(p.name+' '+span87(x)+' · 연봉 '+fmt(x.price)+'억'+(x.bonus?' · 계약금 '+fmt(x.bonus)+'억':'')+(x.option?' · 옵션 '+fmt(x.option)+'억':'')+(a.fee?' · 보상 '+feeText89(a.fee)+'억':'')+(a.comp?' + '+a.comp.name:''))
  }
  if(undecided86().length)notes.push('잔류 판단 대기 · '+undecided86().map(p=>p.name).join(', ')+($('autoE').checked?' / 외부 FA는 보류했습니다.':''));
  notes.push('국내 FA 전후 가용 예산 '+fmt(cash-draftReserve84())+'억 → '+fmt(finances().cash-draftReserve84())+'억')
 }
 if($('autoF').checked){let n=own().length;settleForeign82(true);notes.push('외국인 재계약 '+(own().length-n)+'명')}
 if($('autoF').checked){fillImports85(S.team,foreigners(),notes);notes.push(importSummary85())}
 assignNumbers();save();render();dlg('업무 보고','<p class="brief">국내 가용 예산 '+fmt(before)+'억 → '+fmt(finances().cash-draftReserve84())+'억</p>'+(notes.map(s=>'<p class="line">'+esc(s)+'</p>').join('')||muted('현재 조건에서 추가로 진행할 업무가 없습니다.')))
}
document.addEventListener('input',e=>{if(['bonus8','option8'].includes(e.target.id))updateOffer()});
document.addEventListener('change',e=>{if(e.target.id==='eraChoice'){
  eraChoice=+e.target.value;
  const line=document.querySelector?.('.clubPreview84 .lineup84');
  if(line&&sel)line.textContent=leaderNames88(sel)
 }if(e.target.id==='faChoice')faChoice=e.target.value;
 if($('fullNote91'))$('fullNote91').hidden=eraChoice!==4;
 if($('guideNote86'))$('guideNote86').hidden=eraChoice!==2;
 if($('openNote88'))$('openNote88').hidden=eraChoice>=2;
 if($('timelineNote89'))$('timelineNote89').hidden=eraChoice!==3;
 const note=document.querySelector?.('.setup84 summary span');if(note)note.textContent=(eraChoice===4?'전면 드래프트':eraChoice===3?'매년 실제 지명':eraChoice===2?'첫해 실제 지명':eraChoice?'시대별 지명':'자유 지명')+' · '+(faChoice==='fixed'?'외부 FA 2명':'연도별 FA')
});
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
 case 'fair':{let m=terms8(offerState.p);$('price').value=m.ask;$('years').value=m.years;$('bonus8').value=0;$('option8').value=0;if($('plus87'))$('plus87').value=0;updateOffer();break}
 }
})
function receive8(){
 const x=S.marketMoves[S.receiving[0]],n=protectCount(x.p,x.t),available=protectable(x.t).slice(n);
 const price=charge(x.p,x.t,true),gap=feeRound89(x.fee-price),ranks=compensationRank86(x,available);
 const choice=ranks.find(row=>row.available>=0&&row.score>=62);
 const suggestion=choice?esc(choice.q.name)+' · '+choice.basis:'현금 보상';
 dlg('보상선수 지명','<div class="brief"><h2>'+esc(x.p.name)+' → '+short(x.t)+'</h2><p>'+x.p.group+'등급 · '+span87(x.p.deal)+' 보장 '+fmt(guaranteed86(x.p.deal))+'억 계약</p>'+muted(esc(baseNote89(x.p)))+'<p>보호 '+n+'인 외 1명과 '+feeText89(price)+'억을 받거나, 현금만 받을 수 있습니다. 선수를 지명하면 현금 '+feeText89(gap)+'억을 포기합니다.</p></div>'+
 '<p class="subline">부단장 추천 · '+suggestion+'</p><div class="two gap">'+btn('현금 '+feeText89(x.fee)+'억','receive8','cash')+btn('부단장에게 맡기기','receive8','auto','primary')+'</div><h3 class="gap mb">지명 가능 선수 · '+available.length+'명</h3>'+
 ranks.map(row=>{
  const q=row.q;
  return '<div class="line compLine86"><details class="grow"><summary><b>'+esc(q.name)+'</b> '+pos(q)+(row===choice?' '+badge('추천','blue'):'')+'<small class="block">'+q.age+'세 · 현재 '+q.ov+' / 추천 '+scoutGrade85(q)+' · 연 '+wageDisplay89(q.salary)+'억</small></summary>'+
   '<p class="subline">잔여 '+q.years+'년 · 연봉 합계 '+wageDisplay89(q.salary*q.years)+'억<br>지명 후 가용 '+fmt(row.available)+'억 · '+row.basis+'</p>'+compactHistory86(q)+'</details>'+
   btn(row.available<0?'적자 감수':'지명','receive8',q.id,'faint smallBtn')+'</div>'
 }).join(''));
 modal.querySelector('.x').remove()
}
function settle8(key){
 if(!S.receiving?.length)return;
 if(!collectComp87(S.marketMoves[S.receiving[0]],key))return;
 S.receiving.shift();
 if(S.receiving.length){save();return receive8()}
 delete S.receiving;play()
}

function group82(r){return ['CL','SU','MR','LR'].includes(r)?'RP':r}
function scouting82(p){
 let bio=bio82[p.id],range=p.scout!=null&&(!p.draftYear||S.y-p.draftYear<3);
 return (bio?'<p class="note82">'+bio[0]+'년생 · '+bio[1]+' · 실제 '+bio[2]+'</p>':p.replay?'<p class="note82">역대 선수 재등장 · '+(p.classYear||'과거')+'년 명단</p>':'')+
 '<section class="skills82"><div class="spread"><b>'+(P(p)?'투구':'타격·수비')+' 능력</b>'+muted('현재 기량')+'</div>'+
 tools82(p).map(([name,k])=>{let [now]=skill82(p,k);return '<div class="bar82"><span>'+name+'</span><i><i style="width:'+now+'%"></i></i><b>'+now+'</b></div>'}).join('')+
 '</section>'+scoutReport85(p)+
 (p.last?.form?'<p class="note82">'+p.last.y+'년 '+formLabel82(p.last)+' · 시즌 뒤 일시 효과 소멸</p>':'')
}
function planPreview82(p){
 let r=$('role8').value,lv=$('level8').value,penalty=cost82(p,r);
 if($('targetPA86'))$('targetPA86').disabled=lv!=='pick';
 $('role8').disabled=$('duration8').disabled=lv==='coach';$('planErr').textContent='';
 let current=[...lineup82(S.team).roles].filter(([q,x])=>q!==p&&x===r);
 $('adapt82').innerHTML=lv==='coach'?'감독이 선수단 전력에 맞춰 기용합니다.':
 '<div class="spread"><b>'+p.pos+' → '+r+'</b><strong>현재 '+p.ov+' → 적용 '+(p.ov-penalty)+'</strong></div><p>'+(penalty?'전환 비용 −'+penalty+' · '+(P(p)?'20 / 50이닝':'90 / 280타석')+'을 채우면 다음 해 비용이 1 / 2씩 줄어듭니다.':'적응 비용 없음')+'</p>'+muted('현재 경쟁자　'+(current.map(([q,x])=>q.name+' '+(q.ov-cost82(q,x))).join(' · ')||'없음'))
}
function analysis82(t=S.team){
 let positions=[...field82,...pitch82];
 let clubs=ids().map(id=>{
  let {roles}=lineup82(id),team=S.teams[id];
  return positions.map(r=>{
   let n=pitch82.includes(r)?targets[r]:1;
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
 dlg(S.y+' 전력 보고서',muted('계약 완료 선수 기준 · 예상 선발 5명, 불펜 7명, 마무리 1명과 야수 9명. 전환 비용 반영. 빈자리는 40점으로 계산합니다.')+groundReport89(S.team,S.y)+
 data.map((a,i)=>{
  let {r,players,backup,next}=a,avgVal=one(a.value+a.gap),internal=S.free.filter(p=>p.group&&p.oldTeam===S.team&&natural82(p,group82(r))&&r!=='DH');
  return '<section class="need82"><div class="spread"><b>'+label82(a)+'</b>'+badge('우리 '+a.value+' / 평균 '+avgVal,a.gap>0?'yellow':'blue')+'</div><p>'+esc(players.map(p=>p.name+' '+(p.ov-cost82(p,r))).join(' · ')||'공석')+'</p>'+
  muted('백업 '+(backup?backup.name+' '+(backup.ov-cost82(backup,r)):'부족')+'　·　24세 이하 후보 '+(next?next.name+' · 추천 '+scoutGrade85(next):'없음'))+
  (internal.length?'<p class="insight">잔류 검토　'+esc(internal.map(p=>p.name).join(', '))+'</p>':'')+
  '<div class="row gap">'+[['draft','신인'],['fa','FA·자유계약'],['foreign','외국인']].filter(([k])=>k!=='draft'||!draft().done).map(([k,s])=>btn(s,'filter82',k+'|'+r,'smallBtn faint')).join('')+'</div></section>'
 }).join(''))
}
function renewPanel82(){
 let rows=S.foreignFree.filter(renewal82);
 return rows.length?panel('<details class="renewPanel82" open><summary class="title"><h2>원소속 선수 협상</h2>'+badge(rows.length+'명','blue')+'</summary>'+rows.map(p=>{
  let a=p.retention;
  return '<div class="keep82"><div class="spread">'+player(p,(p.last?'WAR '+fmt(p.last.war)+' · ':'')+'희망 '+cashUSD86(a.target))+btn('재계약','offer',p.id,'smallBtn faint')+'</div><div class="spread">'+muted(a.league?a.league+' 제안 '+cashUSD86(a.price):'해외 제안 없음')+btn('포기','pass82',p.id,'plain small bad')+'</div></div>'
 }).join('')+muted('개막까지 미계약 시 해외 이적 또는 자유계약으로 전환됩니다.')+'</details>'):''
}
function renewalText82(p){
 let a=p.retention;
 return '<div class="brief gap"><b>'+ (p.stint+1)+'년 차 재계약</b><p>직전 '+cashUSD86(a.was)+(p.last?' · WAR '+fmt(p.last.war):'')+'</p><p>'+(a.league?a.league+' 제안 '+cashUSD86(a.price):'해외 경쟁 제안 없음')+'</p>'+muted('희망 '+cashUSD86(a.target)+' · 한 번만 제안 가능. 거절 시 '+(a.league?a.league+'로 이적합니다.':'자유계약으로 전환됩니다.'))+'</div>'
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
