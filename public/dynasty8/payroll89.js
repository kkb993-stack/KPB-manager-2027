'use strict';
// Annual KBO salary notices. Values in 10,000 won, excluding rookie and
// foreign salaries. 2027 onward only the announced wage floor is known.
// See docs/team/annualPay89.md. Individual salaries below are estimates.
const leaguePay89=[4835,5748,6550,7129,7177,8058,8472,7972,8417,8687,8704,9441,9496,10638,11247,12656,13883,15026,15065,14448,12273,15259,14648,15495,16071,17536];
function floor89(y=S?.y||yr){
 if(y>=2027)return .33;
 return y>=2021?.3:y>=2015?.27:y>=2010?.24:y>=2005?.20:y===2004?.18:.15
}
function payGuide89(y){
 return (leaguePay89[clamp(y-2001,0,25)]/10000)*(1+clamp(y-2026,0,10)*.018)
}
function annualBudget89(t,y){
 const mean=payGuide89(y),market=({SS:9,LG:13,HT:11,WO:-16,HD:-9,BE:-6,SK:7}[t]||0);
 const published=teamAverage89(t,y);
 const base=mean*79+18+(published?(published-mean)*(published<mean?23:41):0);
 return one(base+market*clamp(mean/1.5,.35,1.2)+winterCapital89(t,y))
}
const money89=n=>Math.round(n*100)/100;
function marketWage89(ov,y=S?.y||yr){
 const min=floor89(y),unit=payGuide89(y)-min;
 return money89(min+unit*clamp(Math.pow(Math.max(0,ov-57)/13,2.35),0,12)*.46)
}
// 2005 Samsung's exceptional winter. The two signing bonuses totalled
// 38 eok, with another 35.4 eok of cash compensation. No extra funding
// in a continuous career or in subsequent seasons.
function winterCapital89(t,y){
 return S?.data89&&S.startYear===2005&&y===2005&&t==='SS'?73.4:0
}
function currentFA89(p,y){
 if(!p||p.foreign||p.replay||p.group||p.draftYear||p.status!=='signed')return;
 const id=identityKey84(p);
 for(let year=y-1;year>=Math.max(2001,y-7);year--){
  const row=actualContracts86[year]?.[id];
  if(!row)continue;
  const [name,span,max]=row,key=year+'/'+id;
  const guarantee=span-(plusYears87[key]||0),left=year+guarantee-y;
  if(left<=0||name!==p.name)return;
  // The public maximum includes a signing bonus and performance incentives.
  // Never charge a historical cash bonus again. Unknown splits remain estimates.
  const split=splitsFA87[key];
  const perYear=split?split[1]/guarantee:max/span*.58;
  return {year,span,max,left,price:money89(Math.max(floor89(y),perYear)),disclosed:!!split}
 }
}
function historicalPay89(){
 if(S.y!==S.startYear||S.contracts89)return;
 S.contracts89=true;
 for(const team of ids())for(const p of S.teams[team]){
  const terms=obligation89(p,team)||currentFA89(p,S.y);if(!terms)continue;
  if(!terms.kind&&(p.origin==='해외 복귀'||p.returned86===S.y||p.locked===S.y))continue;
  p.priorFA89=terms;
  p.salary=terms.price;p.years=terms.left;p.locked=S.y;
  if(!terms.kind||terms.kind==='FA')p.faCount=Math.max(p.faCount||0,1)
 }
 for(const t of ids())for(const p of S.teams[t])leaderPay89(t,p);
 if(kimReturn89())S.signedAdvance89=81
}
function wageWeight89(p){
 const h=p.last||{},arm=P(p);
 let usage=arm?Math.max((h.ip||0)/113,(h.g||0)/48):(h.pa||0)/460;
 if(!p.last){
  const id=identityKey84(p);
  const q=observed87(id,arm,S.y-1);
  usage=q?(arm?Math.max(q.size/113,q.g/48):q.size/460):p.age<=21?.05:.4
 }
 const merit=clamp((p.ov-55)/15,0,2.8);
 const years=clamp((p.service||0)/6,0,1);
 return Math.pow(merit,2.25)*(.34+clamp(usage,0,1)*.66)*(.6+years*.4)
}
// Use the league contract market to estimate ordinary annual renewals.
// All valid contracts are protected. The decision weights come from
// player ability, credited seasons and actual game usage at renewal.
function estimatePay89(){
 if(!S.data89||S.setPay89===S.y)return;
 const year=S.y;
 historicalPay89();
 const min=floor89(year),mean=payGuide89(year);
 const pool=[],club=new Map(),signed=[];
 for(const t of ids())for(const p of S.teams[t])if(!p.foreign&&p.draftYear!==year){club.set(p,t);signed.push(p)}
 let fixed=0;
 for(const p of signed){
  if(p.locked===year||p.years>1||p.id==='90687'&&year===2011&&p.origin==='해외 복귀'){
   p.salary=Math.max(min,p.salary);fixed+=p.salary
  }else pool.push([p,wageWeight89(p)*weightForClub89(club.get(p))])
 }
 const expected=S.free.filter(p=>p.group&&p.marketYear===year);
 const renewals=pool.length;
 const pressure=sum(expected,p=>Math.max(min,(p.ask||p.salary)*(p.age>34?.62:.69)));
 const late=signedAdvance89('SK');
 const total=(signed.length+expected.length-(late?1:0))*mean*.993+late;
 const allowance=Math.max(renewals*(mean-min)*.25,total-fixed-pressure-renewals*min);
 // Include incumbent pay protection in the estimate so a protected raise
 // cannot accidentally raise the market level for all other contracts.
 const bands=pool.map(([p,w])=>{
  const cap=year===S.startYear?teamSurvey89[year]?.[club.get(p)]?.[2]/10000:0;
  const ceiling=Math.min(cap||Infinity,mean*(p.age<=22&&!p.faCount?3.8:9.5));
  const last=p.last,paid=p.payHist?.at(-1);
  let low=min;
  if(last?.y===year-1&&Number.isFinite(paid)&&!p.deal?.group){
   const keep=last.injury?.7:last.war>=2?.96:last.war>=.5?.82:.56;
   low=clamp(paid*keep,min,ceiling)
  }
  return {p,w,low,ceiling}
 });
 let l=(mean-min)*.13,r=(mean-min)*1.65;
 for(let i=0;i<16;i++){
  const unit=(l+r)/2;
  let cost=0;
  for(const b of bands)cost+=clamp(min+b.w*unit,b.low,b.ceiling)-min;
  if(cost>allowance)r=unit;else l=unit
 }
 for(const {p,w,low,ceiling} of bands)p.salary=money89(clamp(min+w*l,low,ceiling));
 // After the first winter the league payroll curve can leave one club
 // over budget before making a single offer. Limit uncommitted raises only.
 // Preserve every contractual obligation, incumbent floor and GM decision.
 if(year!==S.startYear)for(const t of ids()){
  const f=finances(t),room=min*12;
  if(f.cash>=room)continue;
  const adjustable=bands.filter(b=>club.get(b.p)===t&&b.p.salary>money89(b.low));
  const free=sum(adjustable,b=>b.p.salary-money89(b.low));
  if(free<.005)continue;
  const cut=Math.min(1,(room-f.cash+.005*adjustable.length)/free);
  for(const {p,low} of adjustable)p.salary=money89(p.salary-cut*(p.salary-money89(low)))
 }
 S.setPay89=year
}

// Hundredths of an eok keep 1,500 / 2,400 / 2,700 / 3,300 man won legible.
function wageDisplay89(value){
 return S.data89?money89(value).toFixed(2).replace(/0$/,''):fmt(value)
}
function wonDisplay89(amount){
 const man=Math.round(amount*1e4),eok=Math.floor(man/10000),part=man%10000;
 return (eok?eok+'억':'')+(eok&&part?' ':'')+(part?part.toLocaleString('ko-KR')+'만':'')+' 원'
}
function payReport89(){
 if(!S.data89)return '';
 const roster=all().filter(p=>p.status==='signed'&&!p.foreign&&p.draftYear!==S.y);
 const same=own().filter(p=>!p.foreign&&p.draftYear!==S.y);
 const mean=a=>a.length?wonDisplay89(sum(a,p=>p.salary)/a.length):'–';
 const real=S.y<=2026;
 const current=same.filter(p=>p.priorFA89&&p.priorFA89.year+p.priorFA89.span>S.y&&p.locked===S.y&&!p.deal?.group);
 const item=(key,value)=>'<div class="line"><span>'+key+'</span><b>'+value+'</b></div>';
 const contracts=current.sort((a,b)=>b.salary-a.salary).map(p=>'<div class="line">'+player(p,p.priorFA89.year+' '+obligationLabel89(p.priorFA89)+' · 잔여 '+p.years+'년'+(p.priorFA89.known?' · 발표':' · 추정'))+'<b>'+wageDisplay89(p.salary)+'억</b></div>').join('');
 return '<details class="next85 payScale89 gap"><summary>'+S.y+'년 연봉 비교 · '+short(S.team)+'</summary>'+
  item('우리 팀 '+same.length+'명',mean(same))+rosterCosts89(S.team)+item('게임 리그 '+roster.length+'명',mean(roster))+
  (real?item('당시 KBO 평균',wonDisplay89(payGuide89(S.y))):'')+item('최저 연봉',wonDisplay89(floor89()))+
  (signedAdvance89('SK')?'<p class="subline">당시 KBO 집계 이후 계약한 김광현의 연봉 81억 원은 게임 평균과 SSG 운영 예산에 추가 반영됩니다.</p>':'')+
  '<p class="subline">신인·외국인 제외, 계약된 선수 기준입니다. '+(real?'당시 등록 선수 수와 게임 명단은 다를 수 있습니다.':'2027년 이후의 시장 규모는 추정합니다.')+' 구단 예산과 개인별 연봉은 게임에서 산정합니다.</p>'+
  (contracts?'<h4>취임 시 잔여 계약</h4>'+contracts+'<p class="subline">공개된 해당 연도 연봉과 게임 추정치를 구분합니다. 취임 전에 지급한 계약금은 다시 차감하지 않습니다.</p>':'')+'</details>'
}
function payHistory89(p){
 const v=p.priorFA89;
 if(!S.data89||p.replay||p.foreign)return '';
 if(!v)return p.announced89===S.y?muted('올해 연봉은 당시 KBO 발표액입니다.'):'';
 const active=(v.end||v.year+v.span-1)>=S.y&&p.locked===S.y&&!p.deal?.group;
 const price=active?(v.known?'올해 연봉은 당시 발표액':'올해 연봉은 게임 추정치'):'취임 당시 계약';
 const note=v.id==='65933'?' · 군 복무 연장 기간은 미확정':v.id==='76715'?' · 옵트아웃 시점은 비공개':'';
 return muted(v.year+'년 '+obligationLabel89(v)+' · 최대 '+v.span+'년 '+v.max+'억 원'+(v.guarantee!=null?' · 보장 '+v.guarantee+'억':'')+' · '+price+note)
}
