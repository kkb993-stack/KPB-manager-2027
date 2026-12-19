'use strict';
// Historical priors affect development after selection, not a scout's opinion.
// Each entry is checked against the selection event, not just a name or ID.
const shortCareers86 = {
  '76529':[2006,'나승현','광주일고'],
  '74529':[2004,'김수화','효천고'],
  '71433':[2001,'이정호','대구상업고'],
  '79621':[2009,'정성철','광주제일고'],
  '79540':[2009,'오병일','부산고']
};
function initPath86(p,round){
 if(p.path86||p.editor85||p.replay||p.foreign||p.draftYear||p.history?.length||p.last||!p.talent85)return;
 const id=identityKey84(p),event=shortCareers86[id];
 const draw=(field,n)=>stable({id},'path86/'+S.salt+'/'+field)%n;
 const pace=draw('pace',101);
 if(event&&P(p)&&round<=1&&event[0]===p.classYear&&event[1]===p.name&&event[2]===p.school){
  const outcome=draw('career',1000);
  if(outcome<100){
   // An alternate high ceiling, not an automatic role, award or stat line.
   p.pot=93+draw('upside',7);
   p.talent85={tier:-10,low:93,high:99,roll:p.pot};
   p.path86={kind:'breakout',pace}
  }else if(id==='76529'||outcome<800){
   if(id!=='76529'){
    p.pot=Math.max(p.ov,Math.min(p.pot,68+draw('limit',7)));
    const tier=p.pot<60?-6:p.pot>74?-8:-7;
    const [low,high]=talentRanges85[tier];
    p.talent85={tier,low:Math.max(low,p.ov),high,roll:p.pot}
   }
   p.path86={kind:'limited',pace}
  }
  return
 }
 const prior=historicalTalent85(p);
 if(prior&&prior[1]>=90)p.path86={kind:'proven',pace}
}
function activePath86(p){
 const path=p.path86;
 if(!path||!p.draftYear||p.replay||p.foreign||!p.talent85||
    (p.editor85&&!p.editor85.restored)||!Number.isInteger(path.pace)||path.pace<0||path.pace>100)return;
 return path
}
function oldRookie86(p){
 return !p.path86&&!p.replay&&!p.foreign&&!p.editor85&&p.draftYear===2006&&
  (p.marketScout85==null||p.pot<99||p.ov<74)&&
  identityKey84(p)==='76715'&&p.name==='류현진'&&p.school==='동산고'&&P(p)
}
function adjustPath86(p,delta,h){
 const years=S.y-p.draftYear;
 if(!(years>=1&&years<=10)||p.age>30)return delta;
 if(oldRookie86(p)&&years<=6){
  // Old drafts could have a ceiling below a typical 8.5 rookie rating.
  // Only the next season changes. The completed season keeps its original OVR.
  if(p.pot<99){
   p.pot=99;
   p.talent85={tier:99,low:99,high:99,roll:99}
  }
  const gap=Math.max(0,Math.min(87,75+years*2)-p.ov);
  return delta+Math.min(12,gap*.48)
 }
 if(typeof growthAdjustment87==='function')delta+=growthAdjustment87(p,h);
 const path=activePath86(p);
 if(!path)return delta;
 const room=clamp((p.pot-p.ov)/14,0,1),pace=path.pace/100;
 if(path.kind==='limited'){
  // Soften the middle tier of the existing short-relief risk. Training still matters.
  const moderate=p.pos==='RP'&&p.talent85.adaptation===1&&years<=8&&p.ov>=56;
  return delta+(moderate ? .35+.8*pace : 0)
 }
 if(path.kind==='breakout'){
  const experience=clamp(((h.ip||0)+(h.farm86?.ip||0)*.6)/60,0,1);
  return delta+room*(1.7+pace+experience)*(years<=7?1:.45)
 }
 if(path.kind!=='proven'||p.age>28)return delta;
 // Don't apply a real batter's projection to an alternate pitching career.
 if(P(p)&&p.entryRole83==='SP')return delta;
 // A slow adjustment can cost development time despite a high ceiling.
 // Recent production and a deliberate development plan reduce that cost.
 const confidence=clamp((p.pot-88)/10,0,1);
 const lag=clamp((81-p.ov)/12,0,1),delay=clamp((.22-pace)/.13,0,1);
 const support=p.plan?.level==='pick'||(p.course86&&p.course86.y===h.y);
 const cost=1.65-.45*clamp((h.war||0)/4,0,1)-(support ? .65 : 0);
 return delta+room*confidence*((.1+pace*.5+lag*.88)*(1-delay)-delay*cost)
}
function pathReady86(p,t){
 const current=moundReady86(p);
 if(oldRookie86(p)&&S.y>2006&&S.y<=2010)return Math.max(current,76+(S.y-2007)*1.5);
 return current
}
function pathStarter86(p){
 return p.pos==='RP'&&p.ov>=82&&S.y>=p.draftYear+2&&activePath86(p)?.kind==='breakout'
}
function pathTools86(p,q){
 if(oldRookie86(p)&&p.marketScout85==null&&S.y>=2007){
  // moundTools86 has already blended the old first four seasons. Raise only
  // the part earned through subsequent development, without stacking bonuses.
  const prior=legacyWeight86(p);
  const developed=clamp((p.ov-62)/22,0,1);
  if(developed>prior){
   const profile={...q};
   matureTools85({...p,marketScout85:0},profile);
   const weight=(developed-prior)/(1-prior);
   for(const k of ['stuff','control','breaking','movement','stamina','durability'])
    q[k]+=(profile[k]-q[k])*weight
  }
 }
 if(activePath86(p)?.kind!=='breakout'||S.y<=p.draftYear)return;
 const progress=clamp((p.ov-75)/16,0,1)*clamp((S.y-p.draftYear)/4,0,1);
 for(const [k,target] of Object.entries({stuff:8,control:5,breaking:6,movement:4,stamina:10,durability:85}))
  q[k]+=Math.max(0,target-q[k])*progress
}
