'use strict';
// Historical openings can include players who did not sign domestically.
// Alternative careers and direct GM bids are never overwritten by these priors.
const foreignFA87={
 '2004/95436':'NPB','2007/97109':'NPB','2009/98259':'NPB','2010/70756':'NPB',
 '2010/71752':'NPB','2012/71564':'NPB','2014/75620':'미국','2016/76290':'MLB',
 '2017/76313':'미국','2021/77637':'MLB'
};
const waitingFA87=new Set('2007/96570 2007/93728 2011/97336 2011/93225 2017/74223 2018/71565 2019/73211 2020/75321 2023/79358 2025/60336 2026/76313'.split(' '));
const splitsFA87={
 '2005/94204':[20,30,10],'2005/96307':[18,17,4],
 '2025/65320':[24,34,12],'2025/62234':[3,17,6],'2025/61404':[2,2,2],
 '2025/65056':[34,32.5,11.5],'2025/64006':[24,18,8],
 '2026/62415':[35,25,5],'2026/66606':[22,20,6],'2026/68050':[50,30,20],'2026/60146':[2,3,1]
};
function openingFAKey87(p){
 if(!S.data87||S.y!==S.startYear||S.career.length||!p.group||p.foreign||p.replay||p.editor85&&!p.editor85.restored)return '';
 return S.y+'/'+identityKey84(p)
}
function alternativeFA87(p){
 const k=openingFAKey87(p);
 return foreignFA87[k]||(waitingFA87.has(k)?'유보':'')
}
function alternateClose87(p){
 const path=alternativeFA87(p);
 if(!path)return false;
 const threshold=path==='유보'?85:90;
 return stable(p,S.salt+'/alternativeFA/'+S.y)%100<threshold
}
function alternateSign87(p){
 if(!alternateClose87(p))return false;
 const league=alternativeFA87(p),t=p.oldTeam;
 if(league==='유보'){
  (S.noDeal87??=[]).push({y:S.y,id:p.id,t,name:p.name});
  log(p.name+' · FA 미계약 / 이번 겨울 협상 종료');return true
 }
 // Contract length and value are game estimates. A league move can be followed by a return.
 const years=2+stable(p,S.salt+'internationalFA')%2;
 const offer=Math.max(20,Math.round(asking(p)*years*(league==='NPB'?1.28:1.7)/.13));
 const bid={id:p.id,t,name:p.name,league,years,offer,fee:0,y:S.y,method:'해외 FA'};
 const result=dispatch86(bid,true);
 return result
}
function faAdvice87(p){
 const other=alternativeFA87(p);
 if(other)return muted(other==='유보'?'선수 측이 거취를 고민 중입니다. 부단장은 무리한 계약을 피합니다.':
  other+' 진출을 고려하고 있습니다. 국내 계약을 원한다면 직접 제안하세요.');
 const ref=splitsFA87[openingFAKey87(p)];
 return ref?muted('발표 조건 · 계약금 '+ref[0]+'억 / 연봉 합계 '+ref[1]+'억 / 인센티브 최대 '+ref[2]+'억'):''
}
function retentionBid87(p,t,need,rank){
 const years=contractYears86(p),old=t===p.oldTeam;
 const returning=years<=2?.205:years===3?.149:years>4?.078:.032;
 const local=returning+(p.age>=36?.022:p.age<33?-.023:.009);
 const interest=clamp(need*.010,-.03,.1);
 const amount=(years<=2?.725:years===3?.774:.834)+(stable(p,S.salt+'offer'+S.y+t)%19)/100+interest+(old?local:0)+(rank<=3?.028:0);
 return one(asking(p,t)*clamp(amount,.77,1.24))
}
function delegatedBid87(p){
 const local=p.oldTeam===S.team;
 if(!S.data87||!p.group)return true;
 if(alternateClose87(p))return false;
 if(local)return true;
 const years=contractYears86(p),fit=needValue(chart(S.team),p);
 const chance=years<=2?5:years===3?22:67;
 return stable(p,'delegateFA/'+S.y+'/'+S.salt)%100<clamp(chance+fit*3-2*Math.max(0,p.age-34),4,90)
}
function structureFA87(p,t,annual,years){
 const flat={years,price:annual,bonus:0,option:0};
 const plus=extensionLength87(p,years);if(plus)flat.plus87=plus;
 if(!S.data87||p.foreign||!p.group||annual<.5)return flat;
 const actual=!S.data89&&S.y===2005?null:splitsFA87[openingFAKey87(p)],roll=k=>stable(p,k+'/'+S.y+'/'+S.salt+'/'+t)%100;
 const total=one(annual*years);
 let up=roll('sign')<(years>1?88:35)?(.14+roll('up')*.0024):0;
 let bonusRate=roll('clause')<(S.y>=2015?76:38)?(.065+roll('value')*.0017):0;
 if(actual){
  const max=sum(actual,x=>x);up=actual[0]/max;bonusRate=actual[2]/max
 }
 // Fees, contingent pay and signing bonus draw from the first winter.
 // Prefer a different salary schedule over crossing the available budget.
 for(const scale of [1,.70,.42,.20,.05]){
  const incentive=bonusRate*Math.min(1,scale*2.6);
  const price=Math.max(.3,one(annual*(1-scale*up-incentive)));
  const left=one(total-years*price);if(left<=0)continue;
  const option=Math.min(left,one(total*incentive)),bonus=one(left-option);
  const available=projected84(p,t,price).cash-charge(p,t)-draftReserve84(t);
  if(available*(t===S.team?.43:.68)+.001>=bonus+option){
   return {...flat,price,bonus,option}
  }
 }
 return flat
}
function executeFA87(p,t,x,protectedIds){
 const result=contract(p,t,x.price,x.years,protectedIds);
 if(x.plus87){p.deal.plus87=x.plus87;p.years=x.years-x.plus87}
 if(x.bonus)S.fees[t]=feeRound89((S.fees[t]||0)+x.bonus);
 Object.assign(p.deal,{bonus:x.bonus||0,option:x.option||0});
 return result
}
function outsideMarket87(y){
 const away=(S.exits86||[]).filter(x=>x.y===y&&x.method==='해외 FA');
 const waiting=(S.noDeal87||[]).filter(x=>x.y===y);
 if(!away.length&&!waiting.length)return '';
 return '<section class="brief gap"><strong>해외 진출과 미계약</strong>'+
  away.map(x=>'<p>'+esc(x.name)+' · '+esc(short(x.t,y))+' → '+esc(x.league)+' / '+x.years+'년 '+cashUSD86(x.offer)+'</p>').join('')+
  waiting.map(x=>'<p>'+esc(x.name)+' · '+esc(short(x.t,y))+' / 국내 FA 미계약</p>').join('')+'</section>'
}
