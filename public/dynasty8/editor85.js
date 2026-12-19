'use strict';

// The editor works on the exact objects in this save, never on the master roster
// or on temporary candidates that foreigners() creates for the market screen.
function editorIndex85(){
 const rows=[],teams=new Set(),years=new Set([S.y]);
 function add(pool,group,team){
  for(const p of pool){
   const kind=group==='free'&&p.group?'fa':group;
   const club=team||p.oldTeam||p.last?.team;
   const key=identityKey84(p),kbo=!p.replay&&/^\d{5}$/.test(key)?String(key):'';
   if(club&&Object.hasOwn(CLUBS,club))teams.add(club);
   for(const h of p.history||[]){
    if(Number.isInteger(h.y)&&h.y<S.y)years.add(h.y);
    if(h.team&&Object.hasOwn(CLUBS,h.team))teams.add(h.team)
   }
   const recommendation=publicRating85(p);
   rows.push({i:rows.length,p,pool,kind,club,kbo,recommendation,
    search:[p.name,p.school,p.id,kbo,p.pos,p.draftYear,boardGrade85(recommendation)].join(' ').toLowerCase()})
  }
 }
 add(draft().players,draft().done?'unsigned':'draft');
 for(const t of ids())add(S.teams[t],'active',t);
 add(S.free,'free');add(S.foreignFree,'foreign');add(S.retired,'retired');
 return {rows,teams:[...teams],years:[...years].sort((a,b)=>b-a)}
}

function databaseTalent85(p){
 if(!historicalTalent85(p))return null;
 const q={id:p.id,name:p.name,sourceId:p.sourceId,ov:p.ov,pot:p.pot,school:p.school,classYear:p.classYear||p.draftYear,pos:p.pos,age:p.age};
 return seedTalent85(q,q.classYear?'draft':'roster').talent85||null
}
function editorProposal85(p,mode,value,attempt){
 if(mode==='database'){
  const template=databaseTalent85(p);
  return template?{pot:template.roll,talent85:template}:null
 }
 if(mode==='restore'){
  const original=p.editor85?.original;
  if(!Number.isInteger(original?.pot)||original.pot>99||original.pot<1)return null;
  const pot=Math.max(p.ov,original.pot),talent=original.talent85?{...original.talent85}:null;
  if(talent&&pot!==original.pot){
   talent.low=Math.max(p.ov,talent.low);talent.high=Math.max(p.ov,talent.high);talent.roll=pot
  }
  return {pot,talent85:talent,restored:true,adjusted:pot!==original.pot}
 }
 if(mode==='fixed'){
  if(!Number.isInteger(value)||value<p.ov||value>99)return null;
  return {pot:value,talent85:{tier:value,low:value,high:value,roll:value}}
 }
 if(!Object.hasOwn(talentRanges85,mode))return null;
 const [min,max]=talentRanges85[mode],low=Math.max(p.ov,min),high=Math.max(p.ov,max);
 // Keep editor previews independent of the season's random stream.
 const seed=[S.salt,S.y,p.editor85?.count||0,mode,attempt].join('/');
 const roll=low+stable(p,'editor85/'+seed)%(high-low+1);
 return {pot:roll,talent85:{tier:Number(mode),low,high,roll}}
}

(()=>{
 const groups={draft:'지명 후보',active:'현역',fa:'국내 FA',free:'자유계약',foreign:'외국인 시장',retired:'은퇴·해외',unsigned:'미지명'};
 const pageSize=20,blank={query:'',group:'',team:'',year:'',tier:'',sort:'',page:0};
 const number=v=>Number.isFinite(v)?String(v):'—';
 const club=(id,y)=>Object.hasOwn(CLUBS,id)?clubName(id,y):'';
 const tierOf=p=>p.talent85?.tier>0?'fixed':String(p.talent85?.tier??'none');
 const tierLabel=t=>t?.tier>0?'고정':Object.hasOwn(talentRanges85,t?.tier)?String(t.tier):'미지정';
 const tiers=Object.entries(talentRanges85).map(([key,[a,b]])=>[key,key+'  ('+a+'~'+b+')']);
 const eligible=()=>S?.phase==='off'&&!S.pending&&!S.receiving;
 let session;
 function warn(){
  if(!eligible())return;
  session={season:S,year:S.y,draft:draft(),stage:'warning'};
  dlg('선수 에디터','<div class="edWarn85"><h3>숨은 포텐을 확인할까요?</h3>'+
   '<p>스카우트가 모르는 실제 성장 상한과 추첨 결과가 보입니다. 직접 선수를 발굴하는 재미가 줄어들 수 있어요.</p>'+
   '<p>열람과 추첨 미리보기는 저장되지 않습니다. 변경을 승인하면 이 커리어에 적용되고 편집 이력이 남습니다.</p>'+
   btn('숨은 수치 보기','edOpen85','','primary full')+btn('설정으로 돌아가기','settings','','plain full')+'</div>')
 }
 function status(row){
  if(row.kind==='retired')return row.p.status==='abroad'?'해외 이적':'은퇴';
  return groups[row.kind]
 }
 function location(row){
  const y=+session.filters.year;
  if(y&&y!==S.y)return row.p.history?.find(h=>h.y===y)?.team;
  return row.club
 }
 function list(){
  const f=session.filters;
  session.stage='list';session.preview=null;
  const options=Object.entries(groups).filter(([k])=>session.rows.some(row=>row.kind===k));
  const teams=session.teams.map(k=>[k,club(k,S.y)]),years=session.years.map(y=>[String(y),y+(y===S.y?' 현재':' 시즌')]);
  dlg('선수 에디터','<div class="ed85"><div class="edTools85">'+
   '<input id="edQuery85" type="search" autocomplete="off" maxlength="80" aria-label="이름, 학교, 구단 또는 KBO ID 검색" placeholder="이름 · 학교 · 구단 · KBO ID" value="'+esc(f.query)+'">'+
   selectBox('edGroup85','선수 구분',[['','전체 선수'],...options,['edited','편집 이력']],f.group)+
   selectBox('edTeam85','소속 또는 직전 구단',[['','모든 구단'],...teams],f.team)+
   selectBox('edYear85','시즌별 소속 기록',[['','전체 시즌'],...years],f.year)+
   selectBox('edTier85','포텐 설정',[['','모든 설정'],['fixed','고정'],...tiers,['none','미지정']],f.tier)+
   '</div><div class="edSort85"><span id="edCount85" role="status"></span>'+
   selectBox('edSort85','정렬',[['','기본순'],['name','이름순'],['pot','포텐 높은순'],['rating','추천 높은순'],['gap','평가 차이순']],f.sort)+
   btn('초기화','edClear85','','plain')+'</div><div id="edResults85"></div></div>');
  results()
 }
 function rowHtml(row){
  const {p,kind,recommendation}=row,f=session.filters,y=+f.year||S.y;
  const t=location(row),name=club(t,y);
  const suffix=y!==S.y?name||'해당 시즌 기록 없음':kind==='active'?name:status(row)+(name?' · 전 '+name.split(' ')[0]:'');
  const edited=p.editor85?(p.editor85.restored?'복원':'편집'):'';
  return btn('<span><b>'+esc(p.name)+'</b> <small>'+esc(p.pos)+'</small>'+(edited?'<em>'+edited+'</em>':'')+
   '<small class="edSub85">'+esc([suffix,p.school].filter(Boolean).join(' · '))+'</small></span>'+
   grade(boardGrade85(recommendation))+'<span>'+number(p.scout)+'</span><span>'+tierLabel(p.talent85)+'</span><strong>'+number(p.pot)+'</strong>',
   'edInspect85',row.i,'edGrid85 edPlayer85')
 }
 function results(){
  const f=session.filters,y=+f.year||S.y,tokens=f.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let rows=session.rows.filter(row=>{
   if(f.group&&(f.group==='edited'?!row.p.editor85:f.group!==row.kind))return false;
   if(f.tier&&f.tier!==tierOf(row.p))return false;
   const t=location(row);
   if((y!==S.y&&!t)||(f.year&&y===S.y&&['retired','unsigned'].includes(row.kind))||(f.team&&t!==f.team))return false;
   const keys=row.search+' '+club(t,y).toLowerCase();
   return tokens.every(token=>keys.includes(token))
  });
  if(f.sort==='name')rows.sort((a,b)=>a.p.name.localeCompare(b.p.name,'ko'));
  if(f.sort==='pot')rows.sort((a,b)=>b.p.pot-a.p.pot);
  if(f.sort==='rating')rows.sort((a,b)=>b.recommendation-a.recommendation);
  if(f.sort==='gap')rows.sort((a,b)=>Math.abs(b.p.pot-b.recommendation)-Math.abs(a.p.pot-a.recommendation));
  const pages=Math.max(1,Math.ceil(rows.length/pageSize));
  f.page=clamp(f.page,0,pages-1);const start=f.page*pageSize;
  $('edCount85').textContent=rows.length+'명';
  const pin=session.pin;
  $('edResults85').innerHTML=(y!==S.y?'<p>'+y+'년 소속 기준 · 수치는 현재 기준입니다.</p>':'')+
   (f.sort==='gap'?'<p>공개 추천 점수와 실제 포텐의 차이가 큰 순서입니다.</p>':'')+
   '<div class="edGrid85 edLabels85"><span>선수 · 소속</span><span>추천</span><span>관찰</span><span>설정</span><span>포텐</span></div>'+
   (pin?'<div class="edPinned85"><div class="spread"><b>비교 기준</b>'+btn('고정 해제','edUnpin85','','plain')+'</div>'+rowHtml(pin)+'</div>':'')+
   (rows.length?rows.slice(start,start+pageSize).map(rowHtml).join(''):empty('조건에 맞는 선수가 없습니다.'))+
   (pages>1?'<div class="edPages85">'+btn('이전','edPage85',-1,'',f.page===0)+'<span>'+(f.page+1)+' / '+pages+'</span>'+btn('다음','edPage85',1,'',f.page===pages-1)+'</div>':'')+
   '<p>관찰은 저장된 스카우트 원점수입니다. 기록이 없으면 ‘—’로 표시합니다.</p>'
 }
 function canEdit(row){
  return row.pool.includes(row.p)&&!['retired','unsigned'].includes(row.kind)&&
   (row.kind!=='draft'||!draft().done)&&Number.isInteger(row.p.ov)&&Number.isInteger(row.p.pot)
 }
 function bandText(t){
  if(!t)return '등급 미지정';
  return (t.tier>0?'고정 '+number(t.tier):tierLabel(t))+' · 적용 범위 '+number(t.low)+'~'+number(t.high)+
   (t.tier>0?' · 확정 ':' · 추첨 ')+number(t.roll)+(t.adaptation!=null?' · 불펜 정체 위험 '+['낮음','중간','높음'][t.adaptation]:'')
 }
 function detail(row,message=''){
  const {p,recommendation,kbo}=row,edit=p.editor85;
  session.stage='detail';session.row=row;session.preview=null;session.attempt=0;
  const linked=club(row.club,S.y);
  const info=[status(row),linked&&(row.kind==='active'?linked:'직전 '+linked),p.school,
   p.draftYear&&p.draftYear+'년 '+(p.undrafted?'육성':'지명')].filter(Boolean).join(' · ');
  const mode=tierOf(p)==='none'?'fixed':tierOf(p);
  const controls=canEdit(row)?
   '<div class="edSetup85"><h3>성장 상한 변경</h3><div class="edInputs85">'+
   selectBox('edMode85','포텐 설정 방식',[['fixed','고정값'],...tiers],mode)+
   '<input id="edValue85" type="number" inputmode="numeric" aria-label="고정 포텐" step="1" min="'+p.ov+'" max="99" value="'+p.pot+'">'+
   btn('미리보기','edPreview85','','faint')+'</div><p id="edHint85"></p>'+
   '<div id="edPreview85" aria-live="polite"></div>'+
   (databaseTalent85(p)?btn('8.5 선수 DB 기준 미리보기','edDatabase85','','faint full gap'):'')+
   (edit?.original?btn('편집 전 설정 복원','edRestore85','','plain'):'')+'</div>':'<p>이 선수의 기록은 열람만 가능합니다.</p>';
  dlg('선수 에디터','<div class="ed85"><div class="edNav85">'+btn('‹ 선수 목록','edBack85','','plain')+
   btn(session.pin===row?'비교 고정 해제':'비교 기준으로 고정','edPin85','','plain')+'</div>'+
   (message?'<p role="status" class="edMessage85">'+esc(message)+'</p>':'')+
   '<div class="edCard85"><h3>'+esc(p.name)+' <small>'+esc(p.pos)+'</small></h3><p>'+esc(info)+'</p>'+
   '<p>KBO ID '+esc(kbo||'미연결')+' · 게임 ID '+esc(p.id)+'</p></div>'+
   '<div class="edMetrics85">'+[['현재 능력',p.ov],['추천 점수',recommendation],['관찰 원점수',p.scout],['실제 포텐',p.pot]]
    .map(([label,n])=>'<span><small>'+label+'</small><b>'+number(n)+'</b></span>').join('')+'</div>'+
   '<div class="edBand85">'+bandText(p.talent85)+(edit?' · '+number(edit.year)+'년 '+(edit.restored?'복원':'편집'):'')+'</div>'+
   (p.path86?'<p>성장 경로 · '+esc(({breakout:'잠재력 개화형',limited:'조기 완성형',proven:'검증된 상위권'})[p.path86.kind]||'일반')+' / 적응 속도 '+number(p.path86.pace)+(edit&&!edit.restored?' · 수동 편집 중 경로 보정 정지':'')+'</p>':'')+
   scoutReport85(p)+controls+'</div>');
  if(canEdit(row))updateMode()
 }
 function updateMode(){
  session.preview=null;
  const fixed=$('edMode85').value==='fixed';
  $('edValue85').hidden=!fixed;
  $('edPreview85').replaceChildren();
  modal.querySelector('[data-do=edPreview85]').textContent=fixed?'미리보기':'추첨하기';
  $('edHint85').textContent=fixed?'현재 능력 '+session.row.p.ov+' 이상, 99 이하의 정수를 입력하세요.':'현재 능력보다 낮은 범위는 현재 능력까지 올립니다. 추첨은 저장 전까지 다시 할 수 있습니다.'
 }
 function preview(restore,db=false){
  modal.querySelector('.edMessage85')?.remove();
  const p=session.row.p,mode=db?'database':restore?'restore':$('edMode85').value;
  const next=editorProposal85(p,mode,$('edValue85').valueAsNumber,++session.attempt);
  session.preview=next;
  const box=$('edPreview85');
  if(!next){box.textContent='설정 범위와 입력값을 확인하세요.';return}
  if(!db&&!restore&&mode!=='fixed')modal.querySelector('[data-do=edPreview85]').textContent='다시 추첨';
  box.innerHTML='<div class="edConfirm85"><strong>실제 포텐 '+number(p.pot)+' → '+next.pot+'</strong>'+
   '<p>'+bandText(next.talent85)+'</p>'+(next.adjusted?'<p>편집 후 성장한 현재 능력을 유지합니다.</p>':'')+
   '<p>스카우트 평가와 기존 기록은 유지합니다. 승인하면 현재 슬롯에 저장합니다.</p>'+
   '<div>'+btn('취소','edCancel85')+btn(restore?'복원 승인 · 저장':'변경 승인 · 저장','edApply85','','primary')+'</div></div>';
  box.scrollIntoView({block:'nearest'})
 }
 async function apply(){
  const s=session,{p}=s.row,next=s.preview;
  if(!next||!canEdit(s.row))return;
  s.busy=true;
  modal.querySelector('[data-do=edApply85]').textContent='저장 중…';
  for(const b of modal.querySelectorAll('button,select,input'))b.disabled=true;
  const before={pot:p.pot,talent85:p.talent85,editor85:p.editor85},edited=S.edited85;
  const original=before.editor85?.original||{pot:p.pot,talent85:p.talent85};
  const set=(obj,k,v)=>{if(v==null)delete obj[k];else obj[k]=v};
  p.pot=next.pot;set(p,'talent85',next.talent85);
  p.editor85={year:S.y,count:(before.editor85?.count||0)+1,restored:!!next.restored};
  if(!next.restored)p.editor85.original=original;
  S.edited85=true;
  let ok=false;
  try{ok=await save()}catch{}
  if(!ok){
   for(const [k,v] of Object.entries(before))set(p,k,v);
   set(s.season,'edited85',edited)
  }
  s.busy=false;
  if(s!==session||S!==s.season)return;
  detail(s.row,ok?(next.restored?'편집 전 설정으로 복원했습니다.':'변경 사항을 저장했습니다.'):'저장에 실패해 변경을 취소했습니다.')
 }
 function back(){
  list();
  const row=$('edResults85').querySelector('[data-key="'+session.row.i+'"][data-do=edInspect85]');
  if(row)row.focus({preventScroll:true});
  modal.scrollTop=session.top
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');if(!b||b.disabled||session?.busy)return;
  const action=b.dataset.do;
  if(action==='editor85')return warn();
  if(!session)return;
  if(!eligible()||S!==session.season||S.y!==session.year||draft()!==session.draft||!action.startsWith('ed')){
   session=null;return
  }
  if(session.stage==='warning'){
   if(action!=='edOpen85'||!modal.querySelector('.edWarn85'))return;
   Object.assign(session,editorIndex85(),{filters:{...blank}});return list()
  }
  if(session.stage==='list'){
   if(action==='edPage85'){session.filters.page+=Number(b.dataset.key);results();modal.scrollTop=0}
   if(action==='edClear85'){session.filters={...blank};session.pin=null;list()}
   if(action==='edUnpin85'){session.pin=null;results()}
   if(action==='edInspect85'){session.top=modal.scrollTop;detail(session.rows[Number(b.dataset.key)])}
   return
  }
  if(action==='edBack85')return back();
  if(action==='edPin85'){session.pin=session.pin===session.row?null:session.row;return back()}
  if(!canEdit(session.row))return;
  if(action==='edDatabase85')return preview(false,true);
  if(action==='edPreview85'||action==='edRestore85')preview(action==='edRestore85');
  if(action==='edCancel85')updateMode();
  if(action==='edApply85')apply()
 });
 document.addEventListener('input',e=>{
  if(session?.busy)return;
  if(session?.stage==='list'&&e.target.id==='edQuery85'){
   session.filters.query=e.target.value;session.filters.page=0;results()
  }
  if(session?.stage==='detail'&&e.target.id==='edValue85')updateMode()
 });
 document.addEventListener('change',e=>{
  if(session?.busy)return;
  if(session?.stage==='detail'&&e.target.id==='edMode85')updateMode();
  const field={edTier85:'tier',edGroup85:'group',edTeam85:'team',edYear85:'year',edSort85:'sort'}[e.target.id];
  if(session?.stage==='list'&&field){session.filters[field]=e.target.value;session.filters.page=0;results()}
 });
 document.addEventListener('cancel',e=>{
  if(e.target.id!=='modal')return;
  if(session?.busy){e.preventDefault();e.stopPropagation()}else session=null
 },true)
})();
