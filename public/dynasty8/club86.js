'use strict';
function staffRoom86(){
 dlg('코칭스태프 인사','<p class="subline">시즌마다 한 자리당 한 번만 결정합니다. 지시가 없으면 현 체제를 유지합니다. 교체 비용은 국내 예산에서 차감합니다.</p><div class="staff86">'+
 Object.entries(staffTypes86).map(([k,[title,styles,benefit]])=>{
  const x=staff86(k),done=x.year===S.y,fee=staffPrice86(k);
  return '<section><div class="spread"><b>'+title+'</b>'+badge((S.y-x.since+1)+'년 차 · '+styles[x.style],'blue')+'</div>'+
   '<p>'+benefit[x.style]+'</p>'+
   (done?muted('인사 확정 · '+(x.lead==='delegate'?'위임 결정':x.lead==='hire'?'교체':'유임')):
    '<div class="two">'+btn('유임','staffChoice86',k+'|retain')+btn(k==='manager'?'부단장에게 맡기기':'감독에게 맡기기','staffChoice86',k+'|delegate','faint')+'</div>'+
    '<details class="gap"><summary>교체 후보 · '+fmt(fee)+'억 원</summary>'+styles.map((s,i)=>i===x.style?'':('<div class="line"><span class="grow"><b>'+s+'</b><small class="block">'+benefit[i]+'</small></span>'+btn('선임','staffChoice86',k+'|'+i,'smallBtn faint')+'</div>')).join('')+'</details>')+'</section>'
 }).join('')+'</div>'+muted('가상 코칭스태프 · 위임 시 선수 구성에 따라 유임 또는 교체합니다.'))
}
function farmLine86(p,h=p.last){
 const f=h?.farm86;if(!f)return '';
 return h.y+'년 2군 · '+f.g+'경기 · '+(f.ip!=null?f.ip+'이닝 · ERA '+f.era.toFixed(2)+' · '+f.k+'K':f.pa+'타석 · 타율 '+f.avg.toFixed(3)+' · '+f.hr+'홈런')+(h.callups86?' / 1군 '+h.callups86.length+'회 콜업 · '+h.g+'경기':'')
}
function injuryList86(team,y){
 const list=[];
 for(const p of all()){
  const h=p.history?.find(x=>x.y===y&&x.team===team);
  if(!h?.callups86?.length)continue;
  const action=h.callups86.map(x=>x.day+'번째 경기부터 '+x.days+'경기 · '+x.name+' 대체').join(' / ');
  const result=h.g?(pitStat(h)?ipText(h.outs)+'이닝':h.pa+'타석')+' · WAR '+fmt(h.war):'출장 없음';
  list.push({day:h.callups86[0].day,row:'<div class="line"><div>'+player(p,action)+'<small class="block">'+result+'</small></div></div>'})
 }
 return list.length?'<details class="panel"><summary>부상 대체 콜업 · '+list.length+'명</summary>'+list.sort((a,b)=>a.day-b.day).map(x=>x.row).join('')+'</details>':''
}
function playerAssignment86(p){
 const choice=p.plan?.level==='pick',course=p.course86?.y===S.y?courses86[p.course86.k]:null;
 return '<div class="assignment86">'+
  (P(p)&&S.data90&&pitchLimit90(p)?'<b>선발 관리 · '+pitchLimit90(p)+'구</b>':'')+
  (choice?'<b>단장 픽 · '+posLabels[p.plan.role]+(!P(p)?p.plan.targetPA?' / '+p.plan.targetPA+'타석 목표':' / 풀타임 주전':'')+'</b>':'')+
  btn(S.data90&&P(p)?(p.age<=28?'단장 픽 · 보직 · 선발 투구 수':'기용 방침 · 선발 투구 수'):p.plan?'기용 방침 변경':p.age<=28?'단장 픽 · 기용 방침':'추천 · 감독에게 맡기기','plan8',p.id,'full faint')+
  (choice&&!course?btn('겨울 특별훈련 선택','training86',p.id,'full'):'')+(course?badge(course[0]+' 참가 확정','blue'):'')+'</div>'
}
function trainingRoom86(p){
 if(!p||p.plan?.level!=='pick'||p.age>28||S.phase!=='off')return;
 const available=finances().cash-draftReserve84();
 dlg('겨울 특별훈련',player(p,'단장 픽 · '+p.age+'세')+
 '<p class="brief">겨울 훈련 '+courseCount86()+'/3명 · 국내 가용 '+fmt(available)+'억 원</p>'+
 (courseCount86()>=3?'<p class="bad">이번 겨울 훈련 정원을 모두 사용했습니다.</p>':'')+
 '<p class="subline">훈련 효과는 다음 오프시즌에 반영됩니다. 잠재력 한도 내에서 성장하며, 등록 후에는 환불할 수 없습니다.</p>'+
 Object.entries(courses86).map(([k,[label,goal,,gain,chance]])=>'<div class="line"><div class="grow"><b>'+label+'</b><small class="block">'+goal+' · '+(gain===3?'성공 시 큰 성장, 실패 시 역효과':chance>.7?'안정적인 성장':'적응 필요')+'</small></div>'+btn(money89(tuition86(k))+'억 · 신청','enroll86',p.id+'|'+k,'faint smallBtn',courseCount86()>=3||available+.0001<tuition86(k))+'</div>').join(''))
}
function registration86(p,choice){
 if(!p||!own().includes(p)||S.phase!=='off'||S.marketMoves||p.plan?.level==='pick'||!['auto','farm','first'].includes(choice))return false;
 const peers=own().filter(q=>q!==p&&P(q)===P(p));
 if(choice==='first'&&peers.filter(q=>q.squad86==='first'||q.plan?.level==='pick').length>=14)return false;
 if(choice==='farm'&&peers.filter(q=>q.squad86!=='farm').length<14)return false;
 if(choice==='auto')delete p.squad86;else p.squad86=choice;
 return true
}
function squadRoom86(t){
 const result=S.phase==='result',edit=!result&&t===S.team;
 let {roles,arms,field,farm}=lineup82(t);
 if(result&&S.teams[t].some(q=>q.last?.squad86)){
  const first=S.teams[t].filter(p=>p.last?.squad86===1);
  field=first.filter(q=>!P(q));arms=first.filter(P);farm=S.teams[t].filter(q=>q.last?.squad86===2)
 }
 const view=board.squad86||'one',picks=S.teams[t].filter(p=>p.plan?.level==='pick');
 let top='<section class="roombanner86"><div><span class="label">'+S.y+'　/　'+(result?'SEASON REVIEW':'ROSTER PLAN')+'</span><h2>'+short(t)+' '+(result?'시즌 엔트리':'개막 엔트리')+'</h2><p>1군 타자 '+field.length+'명 · 투수 '+arms.length+'명　/　2군 '+farm.length+'명</p></div>'+
 (edit?btn('코칭스태프 인사','staff86','','smallBtn'):'')+'</section>'+
 '<div class="roomNav86">'+seg([['one','1군'],['two','2군'],...(t===S.team?[['pick','단장 픽 '+picks.length+'/3']]:[])],'squadTab86',view)+'</div>';
 const line=p=>{
  let role=result?p.last?.role:roles.get(p),pick=p.plan?.level==='pick',inFarm=farm.includes(p);
  let info=(pick?'◆ ':'')+(inFarm?posLabels[p.pos]:role?posLabels[role]:'백업')+' · 현재 '+p.ov+' · '+p.age+'세';
  if(pick&&!P(p))info+=p.plan.targetPA?' · '+p.plan.targetPA+'타석':' · 풀타임';
  let rating=result&&p.last?.g?P(p)?ipText(p.last.outs)+'이닝 · ERA '+p.last.era.toFixed(2):p.last.pa+'타석 · OPS '+p.last.ops.toFixed(3):farmLine86(p);
  if(result&&inFarm&&p.last?.callups86&&p.last.g)rating='1군 콜업 · '+rating+' / 2군 '+p.last.farm86.g+'경기';
  return '<div class="squadLine86"><div>'+player(p,info)+(rating?muted(rating):'')+'</div>'+
  (edit?'<div class="squadActions86">'+(pick?btn(p.course86?.y===S.y?'훈련 확정':'겨울 훈련','training86',p.id,'smallBtn',p.course86?.y===S.y):
    '<select data-reg86="'+esc(p.id)+'" aria-label="'+esc(p.name)+' 등록">'+[['auto','감독 위임'],['first','1군 확정'],['farm','2군 육성']].map(([k,s])=>'<option value="'+k+'" '+((p.squad86||'auto')===k?'selected':'')+'>'+s+'</option>').join('')+'</select>')+
    btn('기용','plan8',p.id,'smallBtn faint')+'</div>':badge(inFarm?'2군':'1군'))+'</div>'
 };
 let note=edit?muted('1군은 타자·투수 각 14명까지 등록합니다. 장기 부상 때 감독이 위임 선수 중 대체 선수를 부릅니다. 2군 육성을 지정하면 한 시즌 동안 2군에 남습니다. 만 28세까지 단장 픽과 겨울 훈련을 지정할 수 있습니다.'):result?injuryList86(t,S.y):'';
 const reviews=edit?all().filter(p=>p.campReview86?.[S.y-1]?.team===t):[];
 if(view==='pick'&&t===S.team)return top+panel(title('단장 픽')+note+(picks.length?picks.map(line).join(''):empty('현재 지정한 선수가 없습니다.')))+
  (reviews.length?panel(title('지난 겨울 훈련 보고')+reviews.map(p=>{const a=p.campReview86[S.y-1];return '<div class="line">'+player(p,a.title+' · '+a.change)+badge(a.outcome)+'</div>'}).join('')):'')+
  (edit?panel(title('육성 후보 · 28세 이하')+own().filter(p=>!picks.includes(p)&&p.age<=28).sort((a,b)=>publicRating85(b)-publicRating85(a)).map(line).join('')):'');
 const group=(title_,list)=>panel(title(title_,badge(list.length+'명'))+(list.length?list.map(line).join(''):empty('해당 선수가 없습니다.')));
 return top+note+(view==='two'?muted('2군은 별도 시즌 성적을 추정하며 1군 WAR와 FA 등록일에 합산하지 않습니다.'):'')+
 '<div class="squadCols86">'+group('타자',view==='two'?farm.filter(p=>!P(p)):field)+group('투수',view==='two'?farm.filter(P):arms)+'</div>'
}
document.addEventListener('change',e=>{
 const el=e.target;if(!el.dataset?.reg86||!S)return;
 if(!registration86(own().find(p=>p.id===el.dataset.reg86),el.value))notify('투타별 1군 정원과 최소 인원을 확인하세요.');
 else save();
 render()
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b||!S||b.disabled)return;
 const [key,option]=(b.dataset.key||'').split('|');
 switch(b.dataset.do){
 case 'staff86':if(S.phase==='off')staffRoom86();break;
 case 'staffChoice86':if(option==='retain'||confirm('이번 시즌 인사를 확정할까요? 교체하면 '+fmt(staffPrice86(key))+'억 원을 지출합니다.'))appoint86(key,option);break;
 case 'squad86':if(modal.open)close();navigate('team');board.room86=true;render();break;
 case 'squadTab86':board.squad86=key;render();break;
 case 'training86':trainingRoom86(own().find(p=>p.id===key));break;
 case 'enroll86':{
  if(!confirm(courses86[option][0]+' 참가비 '+money89(tuition86(option))+'억 원을 지출할까요?'))break;
  let q=own().find(p=>p.id===key);
  if(!enroll86(q,option))return notify('등록 조건 또는 예산을 확인하세요.');
  save();close();render();notify(q.name+' 훈련 등록 완료');break
 }
 case 'continue86':continueSeason86(key);break
 }
});
