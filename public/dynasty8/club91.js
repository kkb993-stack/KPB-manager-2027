'use strict';
// Announcements follow played seasons. A change of sponsor does not create a
// new franchise. The roster handover itself stays in the existing winter logic.
const transitions91={
 2001:['owner','HT','HT','구단 인수','해태에서 KIA로, 광주 야구의 새 출발','기아자동차가 해태 타이거즈를 인수했습니다. 광주 연고와 선수단을 이어갑니다. 실제 인수는 시즌 중에 이뤄졌으며 게임은 2001년부터 KIA로 시작합니다.'],
 2008:['found','HD','WO','구단 해체 · 창단','현대 해체, 우리 히어로즈 창단','현대 유니콘스가 해체됐습니다. 선수단을 인계받은 히어로즈가 서울 목동을 홈으로 삼습니다. 이전 시즌 기록에는 현대의 이름이 남습니다.'],
 2009:['brand','WO','WO','스폰서 변경','‘우리’를 뗀 히어로즈','지난 시즌 도중 우리담배의 이름을 내렸습니다. 서울 히어로즈는 이번 시즌 ‘히어로즈’라는 이름으로 목동에서 뜁니다.'],
 2010:['brand','WO','WO','메인 스폰서 계약','넥센 히어로즈 출범','서울 히어로즈가 넥센타이어와 메인 스폰서 계약을 맺었습니다. 구단과 선수 계약은 이어지고 유니폼에 넥센의 이름이 들어갑니다.'],
 2013:['expand',null,'NC','신생 구단 · 1군 진입','아홉 번째 구단, NC 다이노스','창원을 연고로 한 NC가 퓨처스리그를 거쳐 1군에 합류합니다. 9개 구단이 팀당 128경기를 치릅니다.'],
 2015:['expand',null,'KT','신생 구단 · 1군 진입','수원 kt wiz 합류, 10구단 시대','수원에서 kt wiz가 1군 첫 시즌을 시작합니다. 10개 구단이 팀당 144경기를 치릅니다.'],
 2019:['brand','WO','WO','메인 스폰서 계약','키움 히어로즈, 고척에서 새 출발','키움증권이 넥센타이어에 이어 서울 히어로즈의 메인 스폰서가 됐습니다. 선수단과 구단의 기록은 이어집니다.'],
 2021:['owner','SK','SK','구단 인수','신세계그룹, SK 와이번스 인수','신세계그룹 이마트가 SK 와이번스를 인수했습니다. 새 구단명은 SSG 랜더스입니다. 인천 연고와 기존 선수단, 구단 기록을 이어갑니다.']
};
function change91(year){
 const row=transitions91[year];if(!row)return;
 const [kind,from,to,tag,headline,article]=row;
 return {year,kind,from,to,tag,headline,article}
}
const strategies91={
 race:{name:'우승 경쟁',fund:6,target:'정규시즌 3위 이내',reward:3},
 grow:{name:'세대교체',fund:2,target:'25세 이하 두 명이 각 200타석 또는 45이닝',reward:6}
};
function clubWinter91(opening=false){
 const e=change91(S.y);
 if(!e||S.clubBook91?.[S.y]||opening&&S.team!==e.to)return;
 const mine=S.team===e.to;
 const item={team:S.team,mine,opening,seen:false};
 S.clubBook91??={};S.clubBook91[S.y]=item;
 log(e.headline);
 if(mine&&!opening&&e.kind!=='brand')log(nm(S.team)+' · 단장 유임');
 const departed=S.expansion91?.[S.y]?.selected?.find(x=>x.from===S.team);
 if(departed)log('특별지명 · '+departed.name+' → '+short(e.to)+' · 보상금 10억 원');
}
function clubFunds91(t,y=S.y){
 const plan=S.clubBook91?.[y],prior=S.clubBook91?.[y-1];
 const capital=plan?.team===t&&plan.mine?strategies91[plan.strategy]?.fund||0:0;
 const reward=prior?.team===t&&prior.success?strategies91[prior.strategy]?.reward||0:0;
 const fee=S.expansion91?.[y]?.selected?.some(q=>q.from===t)?10:0;
 return {capital,fee,reward,amount:capital+fee+reward}
}
function clubResult91(rec){
 const entry=S.clubBook91?.[rec.y],plan=strategies91[entry?.strategy];
 if(!entry?.mine||!plan||entry.success!=null)return;
 const youth=own().filter(p=>p.age<=25&&p.last?.y===rec.y&&(P(p)?p.last.outs>=135:p.last.pa>=200));
 entry.success=entry.strategy==='race'?rec.rank<=3:youth.length>=2;
 entry.outcome=entry.strategy==='race'?'정규시즌 '+rec.rank+'위':'육성 기준 충족 '+youth.length+'명';
 rec.clubReport91=plan.name+' · '+entry.outcome+(entry.success?' · 다음 시즌 '+plan.reward+'억 원 지원':' · 목표 미달');
 log('구단주 평가 · '+rec.clubReport91)
}
function clubMoney91(){
 const a=clubFunds91(S.team);
 return a.amount?'<p class="subline">운영 예산에 '+[a.fee?'특별지명 보상 '+a.fee+'억':'',a.capital?'구단주 투자 '+a.capital+'억':'',a.reward?'전년도 목표 달성 '+a.reward+'억':''].filter(Boolean).join(' · ')+' 원이 포함됐습니다.</p>':''
}
function growFund91(){return S?.clubBook91?.[S.y]?.strategy==='grow'}
function officeNews91(){
 const item=S.clubBook91?.[S.y],past=S.career[0]?.clubReport91;
 return (item?btn('<span>'+esc(change91(S.y).headline)+'</span>'+ico('arrow'),'clubRead91',S.y,'newsLink91 full')+
  (item.strategy?'<p class="target91">'+strategies91[item.strategy].name+' · '+strategies91[item.strategy].target+'</p>':''):'')+
  (past?'<p class="target91">'+esc(past)+'</p>':'')
}
function officeArchive91(){
 const years=Object.keys(S.clubBook91||{}).filter(y=>change91(+y)).reverse();
 return years.length?'<section class="panel clubArchive91">'+title('구단 변천 기록')+years.map(y=>btn('<b>'+y+'</b><span>'+esc(change91(+y).headline)+'</span>'+ico('arrow'),'clubRead91',y,'newsLink91 full')).join('')+'</section>':''
}
function expansionReport91(y){
 const r=S.expansion91?.[y];if(!r)return '';
 const q=r.selected.find(x=>x.from===S.team);
 const notice=q?'우리 구단에서 '+esc(q.name)+' 지명 · 보상금 10억 원':'우리 구단 지명 선수 없음';
 return '<div class="handover91"><b>'+notice+'</b><details><summary>특별지명 결과 '+r.selected.length+'명 · '+(r.manual?'직접 보호':'부단장 위임')+'</summary>'+
  r.selected.map(x=>'<div class="spread"><span>'+esc(clubName(x.from,y))+'</span><strong>'+esc(x.name)+' · '+esc(posLabels[x.pos]||x.pos)+'</strong></div>').join('')+'</details></div>'
}
function clubHero91(e){
 return typeof revealHero91==='function'?revealHero91(e):crest84(e.to,e.year,true)
}
function showClub91(year,review=false){
 const e=change91(year),item=S.clubBook91?.[year];if(!e||!item)return;
 const offer=!review&&item.mine&&!item.strategy&&S.phase==='off'&&year===S.y;
 const boss=offer?(item.opening?'신임 단장 취임':e.kind==='brand'?'단장 임기 유지':'단장 유임 확정'):'';
 const plan=strategies91[item.strategy];
 const choice=plan?'<p class="target91">'+(item.delegated?'부단장 위임 · ':'')+plan.name+' · '+plan.fund+'억 원 투자<br>'+esc(item.outcome||plan.target)+(item.success?' · 목표 달성':'')+'</p>':'';
 const footer=review?btn('닫기','close','','primary full'):offer?
   btn('구단주 면담 '+ico('arrow'),'owner91',year,'primary full')+
   btn('운영 방향은 부단장에게 맡기기','clubPlan91','auto','plain full'):
   btn('확인 '+ico('arrow'),'clubDone91',year,'primary full');
 show('<article class="story91"><header><b>'+year+'　'+esc(e.tag)+'</b><span>'+(item.mine?'우리 구단':'리그 소식')+'</span></header>'+
  clubHero91(e)+'<div class="body91"><h2>'+esc(e.headline)+'</h2><p>'+esc(e.article)+'</p>'+
  expansionReport91(year)+choice+(offer?'<div class="ownerNote91">'+esc(boss)+' · '+esc(S.name)+(S.name==='단장'?'님':' 단장님')+'의 시즌 운영안을 기다립니다.</div>':'')+
  '</div><footer>'+footer+'</footer></article>','paper91')
}
function ownerRoom91(y){
 const e=change91(y),item=S.clubBook91?.[y];
 if(!e||y!==S.y||!item?.mine||item.seen||item.strategy||S.phase!=='off')return;
 const a=finances();
 show('<article class="story91"><header><b>'+y+'　구단주 면담</b><span>'+esc(short(S.team))+'</span></header><div class="body91">'+
  '<h2>이번 시즌 어디에 투자할까요?</h2><p>국내 선수 운영 예산은 '+wageDisplay89(a.max)+'억 원입니다. 운영안을 확정하면 올해 지원금을 바로 집행하고, 목표를 달성하면 다음 시즌에 추가 지원합니다.</p>'+
  Object.entries(strategies91).map(([key,s])=>btn('<b>'+s.name+'<strong>+'+s.fund+'억 원</strong></b><span>'+s.target+'</span><small>'+(key==='grow'?'겨울 특별훈련비 50% 지원 · ':'')+'달성 시 다음 시즌 +'+s.reward+'억 원</small>','clubPlan91',key,'path91 full')).join('')+
  '<p class="subline">면담과 투자 금액은 게임 설정입니다. 확정한 운영안은 올 시즌 유지됩니다.</p></div><footer>'+btn('부단장에게 맡기기','clubPlan91','auto','primary full')+'</footer></article>','paper91')
}
function confirmClub91(key){
 const item=S.clubBook91?.[S.y];if(!item?.mine||item.seen||item.strategy||S.phase!=='off')return;
 if(key==='auto'){item.delegated=true;key=(S.career[0]?.rank||99)<=4?'race':'grow'}
 if(!Object.hasOwn(strategies91,key))return;
 item.strategy=key;
 const plan=strategies91[key];log('구단주 면담 · '+plan.name+' · 국내 예산 '+plan.fund+'억 원 추가');
 doneClub91(S.y)
}
function doneClub91(y){
 const item=S.clubBook91?.[y];if(y!==S.y||!item||item.seen||item.mine&&!item.strategy)return;
 item.seen=true;save();close();render();
 if(!item.opening)showRetirement86(S.hall.filter(p=>p.last===y-1))
}
function resumeClub91(){
 const item=S?.clubBook91?.[S.y];
 if(!item||item.seen||S.phase!=='off'||S.pending||S.mid86||S.receiving||S.winterWrap86)return false;
 showClub91(S.y);return true
}

function draftPanel91(){
 if(!S||!S.data87||S.y>2027)return '';
 if(S.open91)return muted(draft().open91?'전면 드래프트 적용 중':'다음 드래프트부터 전면 지명 적용');
 return btn('전면 드래프트로 변경','changeDraft91','','faint')
}
function explainDraft91(){
 if(!S||S.open91||!S.data87)return;
 const now=canOpenDraft91();
 dlg('전면 드래프트로 변경','<div class="stack"><h3>'+(now?'이번 드래프트부터':'다음 드래프트부터')+'</h3>'+
  '<p>모든 구단이 첫 순번부터 연고 제한 없이 남은 선수를 지명합니다. 구단 간 지명 순서는 바뀔 수 있습니다.</p>'+
  (now?'<p>지명 전이라 현재 후보와 지명권을 유지한 채 순서를 다시 편성합니다.</p>':'<p>이미 시작한 지명과 이번 시즌의 지명 순서는 유지됩니다.</p>')+
  muted('완료된 지명·계약·경기는 바뀌지 않습니다. 라운드에 따라 예상 신인 계약금이 달라질 수 있습니다. 이 커리어에 계속 적용합니다.')+
  btn('전면 드래프트 적용','acceptDraft91','','primary full')+btn('취소','settings','','full')+'</div>')
}
function activateDraft91(){
 if(!S||S.open91||!S.data87)return;
 const result=setOpenDraft91(true);close();save();navigate(page==='draft'?'draft':'home');
 notify(result==='now'?'이번 드래프트부터 전면 지명으로 변경했습니다.':'다음 드래프트부터 전면 지명으로 진행합니다.')
}
