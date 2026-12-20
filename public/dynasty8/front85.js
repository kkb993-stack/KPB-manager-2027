'use strict';
function rightsPanel85(){return roomRights86()}
function marketUI85(){
 if(S.phase!=='off')return panel(empty('시즌이 종료됐습니다. 다음 오프시즌부터 계약할 수 있습니다.')+go('report','시즌 결산','primary full'));
 const foreign=mode==='foreign',fa=mode==='fa',m=finances(),f=m.imports;
 catalog=foreign?foreigners():S.free.filter(p=>!!p.group===fa).sort(byOV);
 const cash=foreign?'잔액 '+cashUSD86(f.left):'국내 가용 '+fmt(m.cash-draftReserve84())+'억';
 const side=foreign?'일반 '+f.used+' / '+f.slots+'명 · '+cashUSD86(f.spent)+' 사용 / 한도 '+cashUSD86(f.limit)+(f.asiaLimit?' · 아시아 '+f.asiaUsed+' / 1명':''):
  fa?'외부 FA '+catalog.filter(p=>p.oldTeam!==S.team).length+'명 · 영입 '+(S.signed[S.team]||0)+' / '+S.quota+'명':'방출·미계약 '+catalog.length+'명 · 보상 및 FA 한도 제외';
 const help=foreign?'<div class="import85">'+muted('국내 예산과 별도입니다. 게임 환율은 1달러당 1,300원입니다.'+(f.asiaLimit?' 아시아 잔액 '+cashUSD86(f.asiaLimit-f.asiaSpent)+'.':'')+' KBO 복귀와 MLB 영입은 가상 시나리오입니다.')+
  (missingImport85()?btn('재계약 판단·빈자리 보강 위임','askFill85','','faint full gap'):'')+'</div>':'';
 return '<div class="stack"><div class="spread wrap"><h1>선수 영입</h1>'+go('home','홈으로 '+ico('arrow'),'smallBtn')+'</div>'+
 '<section class="panel market85"><div class="spread wrap">'+seg([['fa','FA 시장'],['free','자유계약'],['foreign','외국인']],'go',mode)+btn(cash,'finance','','plain small link')+'</div>'+
 '<div class="spread wrap">'+muted(side)+btn('계약 규정','rules','','plain small link')+'</div>'+help+'</section>'+
 (fa?rightsPanel85():foreign?renewPanel82():releaseReport86())+(fa&&undecided86().length?panel(muted('내부 FA에 대한 결정을 마치면 외부 FA 명단이 열립니다.')):summary82(true)+
 '<section class="panel flush">'+filters(mode)+'<div id="rows">'+marketRows()+'</div></section>')+'</div>'
}
function releaseReport86(){
 const list=S.departures86?.y===S.y?S.departures86.losses:[];
 if(!list.length)return '';
 return panel('<details><summary>우리 팀 자유계약 전환 '+list.length+'명</summary>'+muted('기존 계약과 최근 지명, 기용 방침, 관심 명단을 고려한 선수단 정리입니다. 이번 겨울에는 재영입할 수 없습니다.')+list.map(p=>'<div class="line">'+player(p,'자유계약 전환')+'</div>').join('')+'</details>')
}
function missingImport85(){
 const f=importLedger85();
 return f.used<f.slots||f.asiaLimit>0&&!f.asiaUsed
}
function askFill85(){
 dlg('외국인 영입 위임','<p>'+importSummary85()+'</p><p class="subline">남은 원소속 선수의 재계약과 포기를 부단장이 결정하고 빈자리를 채웁니다. 국내 FA와 지명은 그대로 두며 개막은 직접 진행합니다.</p>'+btn('외국인 영입 실행','fillForeign85','','primary full gap'))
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
 const cells=items=>'<div class="two gap finance85">'+items.map(([k,v])=>metric(k,wageDisplay89(v)+'억')).join('')+'</div>';
 dlg('재정 상세','<h3>국내 선수 예산</h3>'+cells([['운영 예산',x.max],['지명 후 가용',x.cash-reserve],['국내 연봉',x.pay-x.owed],['방출 잔여 연봉',x.owed],['지명 계약금',S.draftCost],['남은 지명 예상액',reserve],['보상·일시금·육성비 등',x.fees],['성과 옵션 유보',x.hold],['경쟁균형세',x.tax],['총지출 예정',x.committed+reserve]])+
 (typeof clubMoney91==='function'?clubMoney91():'')+
  (winterCapital89(S.team,S.y)?'<p class="subline">운영 예산에 취임 첫해 한시 지원 73.4억 원을 포함했습니다. 2005년 삼성의 실제 계약금 38억 원과 보상금 35.4억 원을 기준으로 잡았습니다.</p>':'')+
 (x.posting?'<p class="subline">예산에 포스팅 수익 중 '+fmt(x.posting)+'억 원이 포함됐습니다.</p>':'')+
 (x.aid?'<p class="subline">운영 예산에 구단의 필수 연봉·신인 지명 지원 '+fmt(x.aid)+'억이 포함됩니다.</p>':'')+
 '<p class="subline">'+(x.cap?'상위 40명 '+fmt(x.counted)+'억 / '+fmt(x.cap)+'억'+(x.exception?' · '+esc(x.exception.name)+' 50% 차감':''):'경쟁균형세 도입 전')+'</p>'+
 payReport89()+'<h3 class="gap">외국인 전용 예산</h3><div class="two gap usd86">'+metric('일반 '+f.used+' / '+f.slots+'명 · 사용 / 한도',cashUSD86(f.spent)+'<br>'+cashUSD86(f.limit))+metric('일반 잔액',cashUSD86(f.left).replace(' · ','<br>'))+
 (f.asiaLimit?metric('아시아 '+f.asiaUsed+' / 1명 · 사용 / 한도',cashUSD86(f.asiaSpent)+'<br>'+cashUSD86(f.asiaLimit))+metric('아시아 잔액',cashUSD86(f.asiaLimit-f.asiaSpent).replace(' · ','<br>')):'')+'</div>'+
 '<p class="subline">외국인 연봉 환산 '+wageDisplay89(f.cost)+'억 · 국내외 연봉 합계 '+wageDisplay89(x.totalPay)+'억. 두 예산은 서로 전용할 수 없습니다.</p>'+btn('규정 보기','rules','','full gap'))
}
