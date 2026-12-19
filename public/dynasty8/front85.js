'use strict';
function rightsPanel85(){
 const rights=internalList85(),pending=rights.filter(x=>x.p),soon=nextFA85();
 const heading=rights.length?'내부 FA '+rights.length+'명':'내부 FA 신청 없음';
 const lines=rights.map(x=>{
  const price=x.p?' · 희망 '+fmt(asking(x.p))+'억':'';
  const button=x.p&&x.status!=='결렬'?btn(x.status==='역제안'?'역제안 보기':'잔류 협상','offer',x.id,'smallBtn faint'):'';
  return '<div class="line right85">'+player(x,x.group+' · '+x.status+price)+button+'</div>'
 }).join('');
 const preview=soon.length?'<details class="next85"><summary>다음 겨울 FA 자격 예상 '+soon.length+'명</summary>'+muted('계약 만료와 이번 시즌 등록을 가정한 예상 명단입니다. 신청 여부는 달라질 수 있습니다.')+soon.map(p=>'<div class="line">'+player(p,nextService85(p)?'인정 1시즌 필요':'자격 충족 예상')+'</div>').join('')+'</details>':'';
 return '<section class="panel rights85">'+title(heading,badge('미계약 '+pending.length+'명',pending.length?'blue':''))+
  (lines||muted('올해 잔류 협상 대상이 없습니다. 방출 선수는 자유계약 탭에서 확인하세요.'))+preview+'</section>'
}
function marketUI85(){
 if(S.phase!=='off')return panel(empty('시즌이 종료됐습니다. 다음 오프시즌부터 계약할 수 있습니다.')+go('report','시즌 결산','primary full'));
 const foreign=mode==='foreign',fa=mode==='fa',m=finances(),f=m.imports;
 catalog=foreign?foreigners():S.free.filter(p=>!!p.group===fa).sort(byOV);
 const cash=foreign?'잔액 '+f.left+'만 달러':'국내 가용 '+fmt(m.cash-draftReserve84())+'억';
 const side=foreign?'일반 '+f.used+' / '+f.slots+'명 · '+f.spent+' / '+f.limit+'만 달러'+(f.asiaLimit?' · 아시아 '+f.asiaUsed+' / 1명':''):
  fa?'FA '+catalog.length+'명 · 외부 영입 '+(S.signed[S.team]||0)+' / '+S.quota+'명':'방출·미계약 '+catalog.length+'명 · 보상 및 FA 한도 제외';
 const help=foreign?'<div class="import85">'+muted('국내 가용액과 별도입니다.'+(f.asiaLimit?' 아시아 잔액 '+(f.asiaLimit-f.asiaSpent)+'만 달러.':'')+' KBO 복귀와 MLB 영입은 가상 시나리오입니다.')+
  (missingImport85()?btn('재계약 판단·빈자리 보강 위임','askFill85','','faint full gap'):'')+'</div>':'';
 return '<div class="stack"><div class="spread wrap"><h1>선수 영입</h1>'+go('home','홈으로 '+ico('arrow'),'smallBtn')+'</div>'+
 '<section class="panel market85"><div class="spread wrap">'+seg([['fa','FA 시장'],['free','자유계약'],['foreign','외국인']],'go',mode)+btn(cash,'finance','','plain small link')+'</div>'+
 '<div class="spread wrap">'+muted(side)+btn('계약 규정','rules','','plain small link')+'</div>'+help+'</section>'+
 (fa?rightsPanel85():foreign?renewPanel82():'')+summary82(true)+
 '<section class="panel flush">'+filters(mode)+'<div id="rows">'+marketRows()+'</div></section></div>'
}
function missingImport85(){
 const f=importLedger85();
 return f.used<f.slots||f.asiaLimit>0&&!f.asiaUsed
}
function askFill85(){
 dlg('외국인 영입 위임','<p>'+importSummary85()+'</p><p class="subline">남은 원소속 선수의 재계약과 포기를 AI가 결정하고 빈자리를 채웁니다. 국내 FA와 지명은 그대로 두며 개막은 직접 진행합니다.</p>'+btn('외국인 영입 실행','fillForeign85','','primary full gap'))
}
function fillForeign85(){
 if(S.phase!=='off'||S.pending||S.receiving)return;
 const notes=[],before=own().length;settleForeign82(true);
 notes.push('재계약 '+(own().length-before)+'명');
 fillImports85(S.team,foreigners(),notes);assignNumbers();save();render();
 dlg('외국인 영입 보고','<div class="brief">'+importSummary85()+'</div>'+notes.map(s=>'<div class="line">'+esc(s)+'</div>').join('')+(missingImport85()?muted('현재 조건에서 계약 가능한 추가 후보가 없습니다.'):'')+btn('확인','close','','primary full gap'))
}
function financeUI85(){
 const x=finances(),f=x.imports,reserve=draftReserve84();
 const cells=items=>'<div class="two gap finance85">'+items.map(([k,v])=>metric(k,fmt(v)+'억')).join('')+'</div>';
 dlg('재정 상세','<h3>국내 선수 예산</h3>'+cells([['운영 예산',x.max],['지명 후 가용',x.cash-reserve],['국내 연봉',x.pay-x.owed],['방출 잔여 연봉',x.owed],['지명 계약금',S.draftCost],['남은 지명 예상액',reserve],['FA 보상·계약금·옵션',x.fees],['성과 옵션 유보',x.hold],['경쟁균형세',x.tax],['총지출 예정',x.committed+reserve]])+
 (x.aid?'<p class="subline">운영 예산에 구단의 신인 지명 지원 '+fmt(x.aid)+'억이 포함됩니다.</p>':'')+
 '<p class="subline">'+(x.cap?'상위 40명 '+fmt(x.counted)+'억 / '+fmt(x.cap)+'억'+(x.exception?' · '+esc(x.exception.name)+' 50% 차감':''):'경쟁균형세 도입 전')+'</p>'+
 '<h3 class="gap">외국인 전용 예산</h3><div class="two gap">'+metric('일반 '+f.used+' / '+f.slots+'명',f.spent+' / '+f.limit+'만 $')+metric('일반 잔액',f.left+'만 $')+
 (f.asiaLimit?metric('아시아 '+f.asiaUsed+' / 1명',f.asiaSpent+' / '+f.asiaLimit+'만 $')+metric('아시아 잔액',f.asiaLimit-f.asiaSpent+'만 $'):'')+'</div>'+
 '<p class="subline">외국인 연봉 환산 '+fmt(f.cost)+'억 · 국내외 연봉 합계 '+fmt(x.totalPay)+'억. 두 예산은 서로 전용할 수 없습니다.</p>'+btn('규정 보기','rules','','full gap'))
}
