'use strict';
// Published maximum terms are a calibration anchor for a historical opening only.
// Successful offers are simulated, never written back to the history ledger.
function benchmark86(p){
 if(S.career.length||p.foreign||!p.group||!p.oldTeam)return null;
 const v=actualContracts86[S.y]?.[identityKey84(p)];
 return v&&v[0]===p.name?{years:v[1],max:v[2],annual:v[2]/v[1]}:null
}
function contractYears86(p){
 if(!p.group||p.foreign)return 1;
 let guide=benchmark86(p);
 if(guide)return clamp(guide.years,1,8);
 const roll=stable(p,'tenure/'+S.y+'/'+S.salt)%100;
 if(p.age<=30)return roll<8?5:roll<12?3:4;
 if(p.age<=33)return roll<80?4:roll<96?3:2;
 if(p.age<=35)return roll<(p.ov>=75?64:47)?4:roll<83?3:2;
 if(p.age<=38)return roll<(p.ov>=78?23:9)?4:roll<50?3:roll<89?2:1;
 return roll<10&&p.ov>=77?3:roll<56?2:1
}
function agencyAsk86(p,value){
 const guide=benchmark86(p);
 if(guide){
  const adj=clamp(value/guide.annual,.58,1.5);
  return Math.max(.3,one(guide.annual*(.90+.10*adj)))
 }
 const sample=(p.history||[]).filter(h=>h.y<S.y).slice(-3);
 const season=sample.length?avg(sample.map(h=>h.war||0)):0;
 const market=scale8(),future=p.age<=30?1.12:p.age<=33?1:p.age<=36?.90:.76;
 const quality=clamp((p.ov-65)/20,0,1.4);
 const earned=(1.1+quality**1.6*11.6+clamp(season,0,8)*2.35)*market*future;
 // A high previous salary alone cannot turn a declining role player into a top FA.
 if(S.data89){
  const wave=S.y<2013?.58:S.y<2015?.78:.95;
  return one(clamp((.28*value+.72*earned)*wave,.4,34*market))
 }
 return one(clamp(.28*value+.72*earned,.4,34*market))
}
function leverage86(p){
 const random=k=>stable(p,'agent/'+S.y+'/'+S.salt+k)%100;
 const fav=(!p.oldTeam||!S.teams[p.oldTeam]||random('local')>=42)?ids()[random('team')%ids().length]:p.oldTeam;
 const pref=fav===S.team?'선호':p.oldTeam===S.team?'잔류 희망':random('feel')<24?'비선호':'보통';
 const years=contractYears86(p),ask=asking(p),rival=S.bids?.[p.id]?.price||0;
 const lean=random('style')<(p.age<=30?69:p.age<=33?34:14)?'연평균 금액 중시':
  random('years')<(p.age>=33?77:48)?'계약 기간 중시':'보장액 중시';
 const factor={'선호':.94,'잔류 희망':.964,'보통':1,'비선호':1.065}[pref];
 const goal=Math.max(.3,one(Math.max(ask*.98,rival*.975)*factor*(.99+random('edge')*.00055)));
 return {fav,pref,years,ask,goal,lean,floor:.95+random('tolerance')*.00045}
}
const guaranteed86=x=>(x.years-(x.plus87||0))*x.price+(x.bonus||0);
function response86(p,x){
 const m=terms8(p),annual=m.lean==='연평균 금액 중시',duration=m.lean==='계약 기간 중시';
 const short=Math.max(0,m.years-x.years),extra=clamp(x.years-m.years,0,2);
 const plus=x.plus87||0;
 let guaranteed=(x.years*x.price+(x.bonus||0))/x.years;
 let factor=annual?.42:duration?.24:.10;
 // Market asks include the published option maximum. Compare both sides in
 // expected guaranteed-equivalent cash using the same player's risk discount.
 const listed=publishedOffer89(p);
 if(listed&&listed.option){
  const ref=listed.price*listed.years+listed.bonus+listed.option;
  const risk=Math.min(.22,listed.option/ref*factor);
  m.goal*=1-listed.option/ref+risk
 }
 let likely=guaranteed+Math.min(m.ask*.22,x.option*factor/x.years);
 let score=likely/m.goal-short*(duration?.177:annual?.045:.109)+extra*(duration?.066:annual?-.024:.038);
 const conditional=plus/x.years*(duration?.27:annual?.11:.20);
 score-=conditional;
 let feedback=plus&&conditional>.04?'연장 조건을 줄이거나 계약금으로 확정 수입을 높여 주세요.':short&&!annual?'선수 측은 '+m.years+'년 보장을 최우선으로 봅니다. 단기 계약이라면 연봉을 더 올려야 합니다.':
  x.option>0&&guaranteed<m.goal*.96?'WAR 옵션은 확정 수입이 아닙니다. 일부를 계약금이나 연봉으로 돌려 주세요.':
  S.bids[p.id]?.price>guaranteed?'경쟁 구단이 연평균 금액에서 앞섭니다. 계약금까지 포함해 격차를 줄여 주세요.':
  duration?'기간을 더 보장한다면 연봉을 조금 낮출 수 있습니다.':
  annual?'긴 계약보다 연평균 보장액이 중요합니다. 계약금도 반영됩니다.':'총 보장액을 높여 주시면 합의에 가까워집니다.';
 return {m,score,feedback}
}
function bargain86(p,x){
 let last=S.talks[p.id];
 if(last?.closed)return 'no';
 const round=(last?.round||(last?1:0))+1;
 let {m,score,feedback}=response86(p,x);
 if(score>=(round===1?1.015:round===2?(m.floor+1)/2:m.floor))return 'yes';
 if(round>=3||score<.54||round===2&&score<.68){
  S.talks[p.id]={closed:true,round,first:x};log(p.name+' 협상 결렬');return 'no'
 }
 let competing=S.bids[p.id],rise='';
 if(round===1&&competing&&stable(p,S.salt+'compete'+S.y)%100<47){
  let price=one(competing.price*1.04+.1);
  if(!legal(p,competing.t,price)){
   competing.price=price;
   const q=S.competitors[p.id]?.find(a=>a.t===competing.t);if(q)q.price=price;
   m=response86(p,x).m;rise=short(competing.t)+'에서 연평균 제안액을 '+fmt(price)+'억 원으로 상향했습니다.'
  }
 }
 const wanted=one(m.goal*(round===1?1.04:.995));
 let bonus=one(Math.min(x.bonus,wanted*.8)),price=one(Math.max(.3,wanted-bonus/m.years));
 const counter={years:m.years,price,bonus,option:0};
 S.talks[p.id]={round,first:x,counter,feedback,rise};
 return 'counter'
}
function undecided86(){
 return S.free.filter(p=>p.group&&p.oldTeam===S.team&&!S.talks[p.id]?.closed&&!S.holds86?.[p.id])
}
function chooseRights86(k,choice){
 if(S.phase!=='off'||S.marketMoves||S.pending)return;
 const a=S.free.filter(p=>p.group&&p.oldTeam===S.team&&!S.talks[p.id]?.closed&&(p.id===k||k==='all'));
 if(!a.length)return;
 if(choice==='release'&&!confirm(a[0].name+' 선수와 이번 겨울 잔류 협상을 끝낼까요? 다른 구단으로 이적할 경우 규정에 따라 보상을 받습니다.'))return;
 S.holds86??={};
 for(const p of a)if(choice==='release'){
  S.talks[p.id]={closed:true,released:true};log(p.name+' 잔류 협상 포기')
 }else S.holds86[p.id]=true;
 save();render()
}
function roomRights86(){
 const rights=internalList85(),pending=undecided86(),soon=nextFA85();
 const rows=rights.map(x=>{
  let q=x.p,closed=S.talks[x.id]?.closed,hold=S.holds86?.[x.id];
  let label=!q?x.status:closed?S.talks[x.id]?.released?'포기':'협상 결렬':hold?'유보':x.status;
  let tags=esc(x.group)+' · '+label+(q?' · 연 '+fmt(asking(q))+'억':'');
  return '<div class="rightsline86"><div>'+player(x,tags)+(q?miniHistory86(q):'')+'</div>'+
   (q&&!closed?'<div class="rightActions86">'+btn(S.talks[x.id]?.counter?'역제안 확인':'잔류 협상','offer',x.id,'smallBtn faint')+
    (!hold?btn('유보','hold86',x.id,'smallBtn'):'')+btn('포기','drop86',x.id,'smallBtn plain bad')+'</div>':'')+'</div>'
 }).join('');
 let preview=soon.length?'<details class="next85"><summary>다음 겨울 FA 자격 예상 '+soon.length+'명</summary>'+muted('이번 시즌 등록과 계약 만료를 가정합니다. 신청 여부는 달라질 수 있습니다.')+soon.map(p=>'<div class="line">'+player(p,nextService85(p)?'인정 1시즌 필요':'자격 충족 예상')+'</div>').join('')+'</details>':'';
 preview=retained89()+preview;
 if(!pending.length){
  const held=rights.filter(x=>x.p&&!S.talks[x.id]?.closed).length;
  const replies=rights.filter(x=>x.p&&S.talks[x.id]?.counter).length;
  const open=typeof matchMedia==='function'&&matchMedia('(min-width:750px)').matches?' open':'';
  return '<section class="panel rights85"><details class="held86"'+open+'><summary>내부 FA '+rights.length+'명 · '+(held?'잔류 협상 재개 '+held+'명':'잔류 결과와 자격 전망')+(replies?' · 역제안 '+replies+'건':'')+'</summary>'+
   (rows||muted('올해 신청한 선수가 없습니다.'))+preview+'</details></section>'
 }
 return '<section class="panel rights85">'+title('내부 FA '+rights.length+'명',badge(pending.length?'결정 대기 '+pending.length+'명':'외부 협상 가능','blue'))+
 (pending.length?'<p class="subline">먼저 잔류 협상, 유보, 포기를 결정하세요. 유보한 선수와는 시장 마감 전까지 다시 협상할 수 있습니다.</p>':'')+
 (rows||muted('올해 신청한 선수가 없습니다. 방출 선수는 자유계약 탭에 있습니다.'))+
 (pending.length?btn('남은 선수 모두 유보 · 외부 FA 열기','hold86','all','full gap'):'')+preview+'</section>'
}
function counterCash86(p,talk){
 const x=talk.counter,delta=one(x.price-(talk.first?.price??x.price));
 const after=projected84(p,S.team,x.price).cash-charge(p,S.team)-x.bonus-x.option-draftReserve84();
 return '<p class="counterCost86">직전 제시 대비 연봉 '+(delta>0?'+':'')+fmt(delta)+'억<br>역제안 수락 후 국내 가용 '+after.toFixed(2)+'억'+(charge(p,S.team)?' · 현금 보상 기준':'')+'</p>'
}
function marketAdvice86(p,why=''){
 const m=terms8(p),talk=S.talks[p.id],guide=benchmark86(p);
 const unavailable=talk?.counter&&(why||check8(p,talk.counter));
 return '<div class="brief gap agent86"><div class="spread wrap"><strong>'+short(m.fav)+' 선호</strong>'+badge('우리 팀 · '+m.pref,'blue')+'</div>'+
  '<p>'+p.age+'세 · '+m.lean+'<br>희망 '+m.years+'년 '+fmt(m.ask*m.years)+'억 원 · 연평균 '+fmt(m.ask)+'억</p>'+
  faAdvice87(p)+(guide?muted('실제 '+S.y+' 계약 참고 · 최대 '+span87({years:guide.years,plus87:plusYears87[openingFAKey87(p)]})+' '+guide.max+'억 원 (발표 총액 기준)'):muted('구단 분석 · 나이와 최근 성적을 반영한 가상 협상'))+'</div>'+
  (talk?.counter?'<div class="counter gap"><strong>에이전트 · '+(talk.round||1)+'차 회신</strong><p>'+esc(talk.feedback||'계약 조건을 다시 검토해 주세요.')+'</p>'+(talk.rise?'<p>'+esc(talk.rise)+'</p>':'')+
   '<b>'+talk.counter.years+'년 · 연봉 '+fmt(talk.counter.price)+'억 · 계약금 '+fmt(talk.counter.bonus||0)+'억</b><p>보장 총액 '+fmt(guaranteed86(talk.counter))+'억 원</p>'+counterCash86(p,talk)+(!why?btn('역제안에서 조정','package86','counter','full faint mb'):'')+btn('선수 측 역제안 수락','agree','','primary full',!!unavailable)+(unavailable?'<p class="bad">수락 불가 · '+esc(unavailable)+'</p>':'')+'</div>':'')
}
function publishedOffer89(p){
 if(!S.data89||p?.status!=='free'||!p.group||p.foreign)return;
 const id=openingFAKey87(p),split=splitsFA87[id],deal=benchmark86(p);
 if(!split||!deal||plusYears87[id]||Math.abs(sum(split,x=>x)-deal.max)>.001)return;
 return {years:deal.years,price:split[1]/deal.years,bonus:split[0],option:split[2]}
}
function suggestPackage86(kind){
 const {p}=offerState,m=terms8(p);if(!p.group)return;
 if(kind==='published'){
  const offer=publishedOffer89(p);if(!offer)return;
  for(const [id,value] of [['price',offer.price],['years',offer.years],['bonus8',offer.bonus],['option8',offer.option]])$(id).value=value;
  if($('plus87'))$('plus87').value=0;
  updateOffer();return
 }
 const counter=S.talks[p.id]?.counter;
 if(counter&&kind==='counter'){
  for(let [id,value] of [['price',counter.price],['years',counter.years],['bonus8',counter.bonus],['option8',counter.option]])$(id).value=value||0;
  if($('plus87'))$('plus87').value=0;
  updateOffer();$('price').focus();$('price').select();return
 }
 let baseAvg=counter?guaranteed86(counter)/counter.years:m.ask;
 let years=kind==='length'?Math.min(Math.max(m.years,6),m.years+1):m.years;
 let base=one(baseAvg*(kind==='length'?.946:kind==='annual'?1.06:.92));
 $('price').value=base;$('years').value=years;
 $('bonus8').value=kind==='guarantee'?one(baseAvg*.12*years):0;
 $('option8').value=kind==='annual'?one(baseAvg*.1):0;
 if($('plus87'))$('plus87').value=0;
 updateOffer()
}
function offerReview86(p,x){
 if(!p.group)return '';
 const {score,m}=response86(p,x);
 const level=score<.54?'결렬 위험':score<.83?'조건 차이 큼':score<.98?'조정 여지 있음':'긍정적';
 return '부단장 예상 · '+level+'　/　보장 기간 연평균 '+fmt(guaranteed86(x)/(x.years-(x.plus87||0)))+'억 · '+m.lean
}
function compensationRank86(x,pool){
 const c=chart(S.team),diff=feeRound89(x.fee-charge(x.p,x.t,true));
 return pool.map(q=>{
  const gain=needValue(c,q),price=one(q.salary*(q.years||1));
  const current=publicRating85(q),available=finances(S.team,{...q,stay:0}).cash-diff;
  const score=q.ov*.65+current*.35+clamp(gain,-1,6)+clamp((27-q.age)*.42,-2,3)-price*.4;
  const basis=gain>2?posLabels[q.pos]+' 보강':q.age<=25&&current>=72?'육성 여력':q.ov>=70?'즉시 전력':'선수층 보완';
  return {q,score,basis,available}
 }).sort((a,b)=>b.score-a.score)
}
// Both delegation modes settle after the full market has closed.
function collectComp87(x,key){
 if(!x||x.comp||!x.fee||!x.p.group||!protectCount(x.p,x.t))return false;
 const deal=S.teams[x.t]?.find(a=>a.id===x.p.id)?.deal;
 if(!deal||deal.y!==S.y||deal.compMode87)return false;
 const pool=protectable(x.t).slice(protectCount(x.p,x.t));
 let q=key==='auto'?paymentChoice86(x,pool):pool.find(v=>v.id===key);
 if(!q&&!['auto','cash'].includes(key))return false;
 if(q){
  let price=charge(x.p,x.t,true),diff=x.fee-price;
  transfer(q,x.t,S.team);q.compYear=S.y;
  S.fees[x.t]=feeRound89(S.fees[x.t]-diff);S.fees[S.team]=feeRound89(S.fees[S.team]+diff);
  x.comp=q;x.fee=price;
  Object.assign(deal,{comp:q.name,compId:q.id,fee:price});
  assignNumbers()
 }
 deal.compMode87=key==='auto'?'auto':q?'pick':'cash';
 log(short(x.t)+' → '+short(S.team)+' 보상 '+feeText89(x.fee)+'억'+(q?' + '+q.name:''));
 return true
}
function paymentChoice86(x,pool){
 return compensationRank86(x,pool).find(x=>x.available>=0&&x.score>=62)?.q
}
function signedList86(){
 const a=[];
 for(let t of ids())for(let p of S.teams[t]){
  const d=p.deal;if(d?.y!==S.y||!d.group||d.foreign)continue;
  a.push({id:p.id,name:p.name,t,from:d.from,group:d.group,pos:p.pos,years:d.years,plus87:d.plus87||0,bonus:d.bonus||0,option:d.option||0,guarantee:one(guaranteed86(d)),total:one(d.years*d.price+(d.bonus||0)+(d.option||0)),fee:d.fee,comp:d.comp,
   compId:d.compId??null,compMode87:d.compMode87??null})
 }
 return a.sort((a,b)=>b.total-a.total)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled||!S)return;
 const k=b.dataset.key;
 switch(b.dataset.do){
 case 'hold86':chooseRights86(k,'hold');break;
 case 'drop86':chooseRights86(k,'release');break;
 case 'package86':suggestPackage86(k);break;
 case 'start86':if(S.winterWrap86){delete S.winterWrap86;play()}break
 }
});
