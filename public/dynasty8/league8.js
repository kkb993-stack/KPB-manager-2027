'use strict';
const scale8=()=>clamp(.46+((S?.y||yr)-2001)*.022,.46,1.22);
const budget8=t=>one((206+({SS:9,LG:13,HT:11,WO:-16,HD:-9,BE:-6,SK:7}[t]||0))*scale8()+42*(1-scale8()));
function prepareMarket(){
 S.bids={};S.competitors={};
 const profiles=Object.fromEntries(ids().map(t=>[t,chart(t)]));
 for(let p of S.free.filter(q=>q.group)){
  let offers=[];
  for(let t of ids().filter(t=>t!==S.team)){
   let need=needValue(profiles[t],p),rank=S.standings.find(q=>q.id===t)?.rank||5;
   let price=one(asking(p,t)*clamp(.82+(stable(p,S.salt+'offer'+S.y+t)%19)/100+need*.012+(p.oldTeam===t?.09:0)+(rank<=3?.05:0),.77,1.25));
   if(!legal(p,t,price)&&(p.oldTeam===t||p.ov+need>=68&&stable(p,S.salt+'suitor'+S.y+t)%100<42))
    offers.push({t,price,years:p.age>=35?2:p.age>=31?3:4})
  }
  S.competitors[p.id]=offers.sort((a,b)=>b.price-a.price).slice(0,3);
  S.bids[p.id]=offers[0]||null
 }
}
function terms8(p){
 const h=k=>stable(p,S.y+'_'+S.salt+k),teams=ids(),fav=h('fav')%3===0&&S.teams[p.oldTeam]?p.oldTeam:teams[h('club')%teams.length];
 const pref=fav===S.team?'선호':p.oldTeam===S.team?'잔류 희망':h('feel')%3===0?'비선호':'보통';
 let factor=({'선호':.92,'잔류 희망':.95,'보통':1,'비선호':1.13})[pref],years=p.age>=35?2:p.age>=31?3:4;
 let ask=asking(p),rival=S.bids[p.id]?.price||0,goal=Math.max(.4,one(Math.max(ask,rival)*factor*(.98+h('floor')%10/100)));
 return {fav,pref,years,goal,ask,lean:h('style')%2?'보장액 중시':'장기계약 선호',floor:.94+(h('decide')%10)/100}
}
function negotiate(p,x){
 let m=terms8(p),last=S.talks[p.id],score=(x.price+(x.bonus+x.option*(m.lean==='보장액 중시'?.24:.45))/x.years)/m.goal-
 Math.max(0,m.years-x.years)*(m.lean==='장기계약 선호'?.09:.04);
 if(score>=(last?m.floor:1.02))return 'yes';
 if(last||score<.64){S.talks[p.id]={closed:true};log(p.name+' 협상 결렬');return 'no'}
 S.talks[p.id]={first:x,counter:{years:m.years,price:m.goal,bonus:0,option:0}};
 return 'counter'
}
function advanceRating(p){
 let peak=27+stable(p,'peak')%6,h=p.last||{},young=p.age<=26;
 let exp=Math.min(1,P(p)?(h.ip||0)/85:(h.pa||0)/290);
 let delta=young?rand(-1,2)+Math.min(3,(p.pot-p.ov)*.13)+(exp||.55)+(p.plan?.level==='pick'?.6:0):p.age<=peak?rand(-1,3):p.age<=peak+3?rand(-2,1):-rand(1,5);
 if(h.injury)delta-=Math.min(2,h.injury/10);
 if(young&&Math.random()<.09){p.pot=clamp(p.pot+rand(-5,8),p.ov,99);delta+=rand(1,4)}
 return clamp(Math.round(p.ov+delta),40,p.pot)
}
function eligible8(p){
 let z=master.get(p.id);
 return !!p.draftYear&&!p.foreign&&!p.ineligible&&!z?.[3]&&!['MLB','아시아'].includes(p.origin)&&p.draftYear<=S.y&&S.y-p.draftYear<=5&&!p.awards?.some(a=>a.type==='신인왕')&&sum(p.history.filter(h=>h.y<S.y),h=>P(p)?h.outs??Math.round(3*(h.ip||0)):h.pa??((h.ab||0)+(h.bb||0)))<=(P(p)?90:60)
}
function order8(t,field,arms){
 if(t!==S.team)return;
 const planned=S.teams[t].filter(p=>p.plan),hard=p=>p.plan?.level==='pick';
 const roleFor=p=>p.plan?.role||p.pos;
 const priority=p=>hard(p)?200:p.ov+(p.plan?8:0);
 let rotation=arms.filter(p=>roleFor(p)==='SP').sort((a,b)=>priority(b)-priority(a)).slice(0,5);
 if(rotation.length<5)rotation.push(...arms.filter(p=>!rotation.includes(p)).sort((a,b)=>Number(hard(a))-Number(hard(b))).slice(0,5-rotation.length));
 const pen=arms.filter(p=>!rotation.includes(p)).sort((a,b)=>priority(b)-priority(a));
 arms.splice(0,arms.length,...rotation,...pen);
 for(let p of planned.filter(p=>!P(p)).sort((a,b)=>priority(b)-priority(a))){
  const at=field.indexOf(p);if(at<0)continue;
  let idx=8;
  if(p.plan.role!=='DH'){
   if(at<9)continue;
   const choices=field.slice(0,8).filter(q=>role(q)===role(p)&&!hard(q)).sort((a,b)=>priority(a)-priority(b));
   if(choices.length)idx=field.indexOf(choices[0]);
  }
  let other=field[idx];
  if(!other||hard(other)&&other!==p||!hard(p)&&priority(other)>priority(p))continue;
  if(at<8&&idx===8){
   let sub=field.findIndex((q,i)=>i>8&&role(q)===role(p)&&!hard(q));
   if(sub>=0){field[at]=field[sub];field[sub]=other;field[idx]=p;continue}
  }
  field[at]=other;field[idx]=p
 }
}
function record8(r){
 r.picks=own().filter(p=>p.plan).map(p=>({id:p.id,name:p.name,level:p.plan.level,role:p.plan.role,g:p.last.g,volume:P(p)?ipText(p.last.outs)+'이닝':p.last.pa+'타석',war:p.last.war}));
 r.added=own().filter(p=>p.signedYear===S.y||p.draftYear===S.y).map(p=>({id:p.id,name:p.name,kind:p.draftYear===S.y? p.draftRound+'R':p.foreign?'외국인':p.deal?.from===S.team?'잔류':'영입',war:p.last.war})).sort((a,b)=>b.war-a.war)
}
function before8(){
 for(let p of all()){
  let foreign=master.get(p.id)?.[3]||p.origin==='MLB'||p.asia;
  if(foreign&&!p.foreign){p.foreign=true;p.ineligible=true;p.origin||='KBO'}
  if(!p.history)p.history=[]
 }
 S.startYear??=S.career.at(-1)?.y||S.y;
 S.era??=false;setQuota();if(!S.competitors)prepareMarket()
}

