'use strict';
// Private, season-scoped usage estimates. No fields are written on the player,
// scouting report, contract, or archived season row.
const usageCache87=new WeakMap();
function armUsage87(p){
 if(!p||!P(p)||p.replay||p.editor85&&!p.editor85.restored||typeof stylePrior87!=='function')return;
 const saved=usageCache87.get(p);
 if(saved?.y===S.y&&saved.pos===p.pos&&saved.id===p.id&&saved.draft===p.draftYear)return saved.profile;
 const a=stylePrior87(p);
 let profile;
 if(a&&a.g>0&&a.size>0&&a.trust>0){
  // The adjacent-year estimate can lag a starter/reliever conversion. Give
  // a substantial sample from this year extra weight for role, not results.
  const id=typeof importId87==='function'?importId87(p):identityKey84(p);
  const here=a.here&&typeof observed87==='function'&&observed87(id,true,S.y);
  const w=here?clamp(here.size/115,.05,.55):0;
  const blend=(key,otherwise=0)=>Number.isFinite(here?.[key])
   ?(a[key]??here[key])*(1-w)+here[key]*w:a[key]??otherwise;
  const size=blend('size'),g=blend('g');
  const actual=typeof verifiedArm26_87==='function'?verifiedArm26_87(p):null;
  const old=clamp(blend('start',(size/g-1)/4.6),0,1);
  // Keep the adjacent samples for pitchers with a brief season.
  const start=actual?old+(actual.startShare-old)*clamp(actual.g/16,.15,1):old;
  const close=clamp(blend('close')/.42,0,1.35),setup=clamp(blend('setup')/.32,0,1.35);
  const trust=clamp(a.trust,0,1)*(here?1:.65);
  const length=clamp((size/g-(1-start))/Math.max(.25,start),4,7.2);
  profile={start,close,setup,trust,size,g,length}
 }
 usageCache87.set(p,{y:S.y,pos:p.pos,id:p.id,draft:p.draftYear,profile});
 return profile
}
function starterFit87(p,t){
 if(!P(p))return false;
 if(t===S.team&&p.plan?.role==='SP'||typeof pathStarter86==='function'&&pathStarter86(p))return true;
 const record=typeof verifiedArm26_87==='function'?verifiedArm26_87(p):null;
 if(record&&record.g>=10&&record.gs===0)return false;
 const a=armUsage87(p);
 if(a&&a.trust>.42){
  if(a.start>=.38)return true;
  if(a.start<.15&&a.g>24)return false
 }
 return p.pos==='SP'
}
function workloadFit87(p,r,t){
 if(!P(p))return 0;
 const a=armUsage87(p);
 if(!a)return 0;
 const {start,close,setup,trust,g,size}=a;
 const requested=t===S.team&&p.plan?.role===r;
 const starter=start>.42,proven=clamp((size-90)/70,-1,1);
 const regular=clamp((g-39)/26,-1,1);
 let score;
 if(r==='SP'){
  score=trust*(12*(start-.55)+7*proven-14*Math.max(close,setup));
  if(S.data90&&!S.plainPitch90&&starter)score+=trust*clamp((size-115)*.25,-5,11);
  // Offset the generic out-of-position charge only on evidence of a switch.
  if(p.pos!=='SP'&&starter&&!requested)score+=clamp(18*trust*start,0,11)
 }else{
  const fit=regular*5.5-10*start;
  if(r==='CL')score=trust*(fit+52*close-14*setup);
  else if(r==='SU')score=trust*(fit+39*setup+23*close);
  else if(r==='MR')score=trust*(fit+6*setup+11*close);
  else score=trust*(regular+3*start);
  if(p.pos==='SP'&&!starter&&r!=='LR'&&!requested)score+=Math.min(11,15*trust)
 }
 return requested?Math.max(0,score):score
}
function armUnavailable87(q,keep,starting){
 if(!keep)return false;
 if(q.rest>0||q.restThrough86!=null&&q.day87<=q.restThrough86)return true;
 const skip=unavailable(q,true,true);
 if(q.rest>0)return true; // A medical absence cannot be waived.
 const a=armUsage87(q.x);
 const usage=starting?q.h.outs/3:q.h.g;
 const ceiling=starting?(S.y<2009?209:201):72;
 if(usage>=ceiling&&Math.random()<clamp((usage-ceiling+1)*.055,.1,.92))return true;
 if(!starting&&q.h.outs>270&&Math.random()<clamp((q.h.outs-270)/42,0,.9))return true;
 if(!skip||!a||starting&&q.command86>.8&&S.y<2009)return skip;
 if(!starting&&q.pen86==='CL'&&a.close*a.trust>.45&&usage<65)return false;
 const regular=starting?clamp((a.size-75)/75,0,1)*a.start:clamp((a.g-30)/25,0,1);
 return Math.random()>=regular*a.trust*.85
}
function spotStart87(reserve,relief,day){
 const records=new Map();
 const rank=q=>{
  const ready=q.restThrough86==null||day>q.restThrough86;
  const rested=q.lastDay86==null||day-q.lastDay86>=2;
  if(!records.has(q))records.set(q,typeof verifiedArm26_87==='function'?verifiedArm26_87(q.x):null);
  const a=records.get(q);
  const fit=!a?0:a.gs?Math.min(48,25+3*a.gs):a.sv+a.hold>=12?-42:-12;
  return (ready?200:0)+(rested?80:0)+(reserve.includes(q)?40:0)+(q.x.pos==='SP'?22:0)-
   (q.x.plan?.level==='pick'&&q.x.plan.role!=='SP'?90:0)+fit+
   (q.pen86==='LR'?15:q.pen86==='CL'?-30:0)+q.stamina-q.h.gs*.6
 };
 // A manager's relief plan takes precedence over historical starts.
 // Cover the gap with a rested, unassigned pitcher whenever possible.
 const pool=reserve.concat(relief);
 const available=pool.filter(q=>q.restThrough86==null||day>q.restThrough86);
 const eligible=available.length?available:pool;
 const flexible=eligible.filter(q=>q.x.plan?.level!=='pick'||q.x.plan.role==='SP');
 return (flexible.length?flexible:eligible).sort((a,b)=>rank(b)-rank(a))[0]
}
// A short outing lets late-inning specialists use their best pitches. Keep
// league centring in prepareRates87, and leave starters and unobserved arms alone.
function reliefEffect87(e,a){
 if(!S.data87||!a||e.h?.role==='SP'||e.x.replay||e.x.editor85)return;
 const leverage=clamp(((a.close||0)+(a.setup||0)-.075)/.24,0,1);
 const strength=leverage*a.trust*clamp(1-(a.start||0),0,1);
 if(!strength)return;
 const suppression=clamp(-((a.er??0)*.7+(a.fip??a.er??0)*.3)/1.4,0,1);
 if(Number.isFinite(a.strike))e.kAdj87=(e.kAdj87||0)+strength*clamp(.032+a.strike*.35,0,.052);
 e.avgAdj87=(e.avgAdj87||0)-strength*suppression*.022;
 e.bbAdj87=(e.bbAdj87||0)-strength*suppression*.007;
 e.hrAdj87=(e.hrAdj87||0)-strength*suppression*.012
}
function startRest87(q,day){
 q.restThrough86=day+3
}
function weightedArm87(options,r,lead=0){
 if(options.length===1)return options[0];
 const weights=options.map(q=>{
  const a=armUsage87(q.x);
  // Keep a GM pick available for the requested situation when another arm
  // could cover an unrelated inning. Emergency cover remains possible.
  const pick=q.x.plan?.level==='pick',requested=pick&&q.x.plan.role===r;
  const priority=pick?(requested?.65:-1.55):0;
  const leverage=lead>0&&lead<=3;
  const weight=!a?0:r==='SU'?(leverage?(a.setup-.47)*6.9:-a.setup*.16):r==='CL'?a.close*3.6:0;
  const score=a?a.trust*(clamp((a.g-40)/30,-1,1)+weight):0;
  const fit=requested?Math.max(0,score):score;
  // Share the remaining work with the fresher option instead of forcing
  // a prescribed appearance count or repeatedly using one setup pitcher.
  const fatigue=Math.max(0,q.h.outs/3-79)*.075+Math.max(0,q.h.g-65)*.07;
  return Math.exp(clamp(fit*.95+priority-q.h.g*.018-fatigue,-3,3.5))
 });
 let roll=Math.random()*sum(weights,w=>w);
 for(let i=0;i<options.length;i++)if((roll-=weights[i])<=0)return options[i];
 return options.at(-1)
}

// Signed pitchers who actually carried a full relief or rotation workload
// get a chance to compete even when an early scouting grade was low.
function openingArms90(pool,trust88){
 if(S.y>2026||S.noOpenArms90)return;
 for(const p of pool){
  if(!P(p)||p.plan||p.squad86==='farm'||p.replay||p.editor85||p.status!=='signed'||p.ov>=79)continue;
  const a=armUsage87(p);
  const here=a&&observed87(importId87(p),true,S.y);
  if(!here)continue;
  const work=Math.max((a.size-53)/60,(a.g-29)/25);
  const weight=clamp(work,0,1)*clamp(a.trust*1.3,0,1)*clamp(1-.036*(S.y-S.startYear),.60,1);
  const leverage=Math.max(a.close,a.setup);
  const grade=71+clamp((a.size-52)*.067,0,7)+clamp(leverage*6,0,6);
  const prior=trust88.get(p)||0;
  // A heavily used rookie arrives this year even in a decades-old save.
  // Use the same readiness as at a fresh start, with no guaranteed role.
  const first=p.draftYear===S.y&&!p.foreign&&here.g>=45&&here.start<.2&&
   Math.max(here.close,here.setup)>=.20&&leverage>=.45;
  const ready=first?Math.max(weight,clamp(a.trust*1.55,0,1)):weight;
  trust88.set(p,prior+ready*clamp(grade-p.ov-prior,0,first?31:27))
 }
}
