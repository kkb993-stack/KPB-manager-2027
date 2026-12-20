'use strict';
// Use only on game-day entries. The prior informs a manager's workload choice.
// Do not write a future season's playing time into a player or a saved roster.
const roleUse90=new WeakMap();
function battingUse90(q){
 const {x:p,h}=q;
 if(roleUse90.has(h))return roleUse90.get(h);
 const prior=p.plan?.level!=='pick'&&stylePrior87(p);
 const now=prior?.here&&observed87(importId87(p),false,S.y);
 let usage;
 if(now?.g&&now.size){
  const n=games(S.y),g=clamp(now.g/n,0,1),pa=now.size/n;
  // Retain more uncertainty for abbreviated years and for alternate careers.
  const full=clamp((pa-.5)/2.9,0,1);
  const trust=clamp(.14+.44*prior.trust+.42*full,0,.97);
  // High PA per appearance and missing games point to full days out.
  const inactive=clamp((.91-g)/.1,0,1)*clamp((pa/g-3.85)/.42,0,1)*trust;
  usage={g,pa,trust,inactive}
 }
 roleUse90.set(h,usage);
 return usage
}
// A healthy player can pinch-hit on a scheduled day off. Injury, foreign
// eligibility and a GM's personal assignment take priority over rotation.
function sitBatter90(q,r,bench,peer,order){
 const resting=unavailable(q,true,false);
 if(q.rest||q.x.plan?.level==='pick')return resting||r==='C'&&Math.random()<(!q.x.plan.targetPA||q.x.plan.targetPA>=450?.025:.075);
 const catcher=r==='C';
 const fits=bench.some(b=>natural82(b.x,r)&&(catcher||b.x.pos!=='C'));
 const use=battingUse90(q);
 const cover=!catcher&&bench.some(b=>b.x.pos!=='C'&&b.x.pos!=='DH'&&cost82(b.x,r)<=3);
 // A scheduled day off can wait for a suitable positional replacement.
 // An actual injury is handled by q.rest above.
 if(!fits&&!cover)return false;
 const stable=clamp((q.val-68)/18,0,1);
 let rest=(catcher?.26:.2)+.14*(1-stable)-.15*stable;
 if(!peer&&!catcher)rest*=.62;
 if(use){
  // Solve PA/team-game ~= starts * PA/start + (appearances - starts).
  // Starts lost to injuries are not calendar rest days.
  const per=4.79-.093*Math.max(order,0);
  const adjustment=catcher?.022:r==='DH'?.10:.041;
  const expected=clamp((use.pa-use.g)/(per-1)+adjustment,.31,.995);
  rest+=use.trust*(1-expected-rest)+use.inactive*Math.max(0,expected-use.g-.04)
 }
 return Math.random()<clamp(rest,.008,.52)
}
// No substitutions before the sixth inning. The incoming player takes the
// same place in the batting order and covers its defensive position. Each
// appearance is counted only on entry. No re-entry, including the catcher.
function substitutions90(t,hitters,blocked,atRole,recordRole){
 const started=new Set(hitters.map(b=>b.x));
 for(const b of hitters)b.h.starts90=(b.h.starts90||0)+1;
 const reserves=t.b.filter((b,i)=>{
  if(started.has(b.x)||blocked.has(b)||b.rest||b.x.plan?.level==='pick')return false;
  // Some healthy rest days really are days off, particularly for catchers.
  if(i<9){
   const use=battingUse90(b);
   if(use&&Math.random()<clamp((1-use.g)*use.trust+(b.h.role==='C'?.07:0)+.69*use.inactive,0,.86))return false
  }
  return true
 });
 const count=hitters.length;
 let turn=0,inning=0;
 function fit(q,r){
  if(q.x.pos==='C'&&r!=='C'&&r!=='DH')return false;
  return natural82(q.x,r)||r!=='C'&&cost82(q.x,r)<=3
 }
 function replace(side,i,j,kind){
  const prev=hitters[i],r=prev.role;
  const [entry]=reserves.splice(j,1);
  const b=atRole(entry,r);
  hitters[i]=b;
  b.h.g++;
  b.h[kind]=(b.h[kind]||0)+1;
  const log=b.h.subRoles90??={};
  log[r]=(log[r]||0)+1;
  recordRole(b,r);
  if(r!=='DH')side.defense+=((b.val-prev.val)*.56+b.field-prev.field)/8
 }
 function protect(b){
  return !started.has(b.x)||b.x.plan?.level==='pick'
 }
 function defend90(inn,lead){
  if(inn<7||!reserves.length)return;
  const big=Math.abs(lead)>=5;
  if(lead<=0&&!big&&inn<9)return;
  let best=0,slot=-1,sub=-1;
  for(let i=0;i<count;i++){
   const b=hitters[i];
   if(protect(b)||b.role==='DH')continue;
   for(let j=0;j<reserves.length;j++){
    const q=reserves[j];
    if(!fit(q,b.role))continue;
    const glove=q.field-b.field-cost82(q.x,b.role);
    const delta=q.val-b.val;
    const value=glove+delta*.38+(b.role==='C'?4:0)+(big?11:lead>0?3:-4)+Math.random()*5;
    if(value>best){best=value;slot=i;sub=j}
   }
  }
  if(sub>=0&&Math.random()<(big?.89:lead>0?.65:.18))replace(this,slot,sub,'def90')
 }
 function hit(inn,lead,def){
  if(inn!==inning){inning=inn;def.defend90?.(inn,-lead)}
  const i=turn++%count,b=hitters[i];
  if(inn<6||!reserves.length||protect(b))return b;
  const close=Math.abs(lead)<=3;
  let best=-Infinity,sub=-1;
  for(let j=0;j<reserves.length;j++){
   const q=reserves[j];
   if(!fit(q,b.role))continue;
   if(q.x.pos==='C'&&b.role==='DH'&&inn<9)continue;
   const power=(q.slug-b.slug)*.32+(q.contact-b.contact)*.25;
   const value=q.val-b.val+power-cost82(q.x,b.role)*1.5;
   if(value>best){best=value;sub=j}
  }
  if(sub<0)return b;
  if(Math.abs(lead)<6){
   const prior=battingUse90(b);
   if(b.role==='DH'&&best<0&&prior?.pa>=3.5||prior?.inactive>.45&&best<6)return b
  }
  const timing=inn===6?.28:inn===7?.66:1;
  const chance=clamp((close?.36:.61)+best*.043+(b.role==='C'?.14:0),close?.01:.07,.95);
  if(Math.random()<timing*chance)replace(this,i,sub,'ph90');
  return hitters[i]
 }
 return {hit,defend90}
}

// Proxy for roster days in this game. A substitution is one day of evidence;
// regular starts also support unobserved off days. Bound a temporary call-up
// to its active window. Real club registration lists are not available here.
function creditDays90(h){
 const starts=h.starts90||0;
 let days=Math.max(h.g,starts*1.56+(h.g-starts)*.35);
 if(h.squad86===2)days=Math.min(days,sum(h.callups86||[],c=>c.days));
 return days
}

