'use strict';
// Hidden development prior. Never use these professional seasons in the amateur board.
const careerEvidence86=new Map();
function evidence86(p){
 const id=identityKey84(p),key=id+'/'+p.draftYear+'/'+(P(p)?'p':'b');
 if(careerEvidence86.has(key))return careerEvidence86.get(key);
 const z=master.get(id);
 if(!z||z[3]||z[1]!==p.name)return null;
 const seasons=z[4].filter(r=>r[0]>=p.draftYear&&P({pos:r[2]})===P(p));
 let peak=0,years=0,total=0;
 for(let y of new Set(seasons.map(r=>r[0]))){
  const b=baseline[y]?.[(P(p)?'p':'b')+id];
  if(!b)continue;
  const load=P(p)?Math.max((b[0]||0)/45,(b[4]||0)/95):(b[5]||0)/410;
  if(load>=.75)years++;
  total+=Math.min(1.2,load);
  if(load>=.35)peak=Math.max(peak,...seasons.filter(r=>r[0]===y).map(r=>r[3]))
 }
 const data=seasons.length?{peak,years,total}:null;
 careerEvidence86.set(key,data);return data
}
function careerGrowth86(p,h,delta){
 if(!p.draftYear||p.foreign||p.replay||p.editor85&&!p.editor85.restored||p.path86||p.age>31||!h?.y)return delta;
 const record=evidence86(p),late=p.draftYear>=2019;
 const proven=(record&&(record.years>=3||record.peak>=78&&record.years>=1))||historicalTalent85(p)?.[1]>=85;
 const experience=P(p)?Math.max(h.ip/75,h.g/48):h.pa/340;
 if(proven){
  const room=clamp((p.pot-p.ov)/14,0,1);
  return delta+room*(p.age<=26?.62:.30)
 }
 if(!h.farm86&&experience>=.55)return delta;
 // A missing record can also be an unlinked identity. No player is hard-capped by absence.
 const congestion=clamp((p.ov-58)/14,0,1);
 const chance=stable(p,'adapt86/'+S.salt)%100;
 const obstacle=chance<17?.12:chance<44?.54:.94;
 const prior=!late&&record&&record.total<1.5?1.15:late?.7:1;
 const training=p.plan?.level==='pick'||p.course86?.y===h.y?.55:1;
 return delta-(h.farm86?1:.5)*congestion*obstacle*prior*training*(p.age<=26?3.1:1.8)
}
function trimClub86(t,priority){
 const roster=S.teams[t];
 if(roster.length<=56)return;
 const depth=new Map(),protectedIds=new Set();
 const score=p=>{
  const merit=publicRating85(p,t);
  const experience=clamp((p.last?.g||0)/15,0,5);
  const future=S.data88?careerArc88(p):null;
  return p.ov+merit+(future?Math.min(20,26*future.weight):0)+(p.age<=25&&merit>=78?Math.min(9,(merit-p.ov)*.45):0)+experience
 };
 for(const p of roster){
  depth.set(p,score(p));
  if(S.data88&&p.age<=32&&careerArc88(p)?.window>=.36||p.locked===S.y||p.years>1||p.last?.pa>=150||p.last?.ip>=38||p.last?.g>=45||
    p.draftYear&&S.y-p.draftYear<=3||p.ov>=80||p.last?.war>=1||
    t===S.team&&(p.plan||priority.has(p)||S.watch.includes(p.id)))protectedIds.add(p)
 }
 const pool=roster.filter(p=>!protectedIds.has(p)).sort((a,b)=>depth.get(a)-depth.get(b));
 let losses=[];
 for(const p of pool){
  let a=S.teams[t];if(a.length<=56)break;
  if(a.filter(q=>P(q)===P(p)).length<=(P(p)?22:23))continue;
  if(!P(p)&&p.pos!=='DH'&&a.filter(q=>role(q)===role(p)).length<=(role(p)==='OF'?6:2))continue;
  if(p.service>=faNeeds(p)&&p.ov>=68&&a.length<=66)continue;
  if(p.ov>=74&&a.length<=62)continue;
  releasePlayer(p,t);losses.push({id:p.id,name:p.name,pos:p.pos})
 }
 if(t===S.team&&losses.length){
  S.departures86={y:S.y,losses};log('선수단 정리 · '+losses.length+'명 자유계약 전환')
 }
}
function closeMarket86(manual,news,others){
 const depth=t=>S.teams[t].filter(x=>!(x.draftYear>=S.y-2&&!x.service)).length;
 // Make at most one extra first-team tryout per club, subject to the
 // ordinary budget and no immediate re-signing by the releasing club.
 const seniorTrial=new Set();
 const tryout=(t,p)=>S.data88&&!p.group&&!p.foreign&&p.age<=30&&p.ov>=55&&!seniorTrial.has(t)&&
  S.teams[t].length<73&&depth(t)<56&&careerArc88(p)?.window>=.18;
 const room=(t,p)=>S.teams[t].length<95&&(p.group||p.ov>=76?depth(t)<70:S.teams[t].length<55||tryout(t,p));
 // Process real FA rights before depth signings. Check bids at the actual closing balance.
 const candidates=S.free.slice().sort((a,b)=>Number(!!b.group)-Number(!!a.group)||byOV(a,b));
 for(const p of candidates){
  let t,price,years;
  if(p.group){
   if(alternateSign87(p))continue;
   for(const x of S.competitors[p.id]||[]){
    if(!others.includes(x.t)||!room(x.t,p)||legal(p,x.t,x.price))continue;
    t=x.t;price=x.price;years=x.years;break
   }
  }
  if(!t){
   let clubs=others.filter(u=>room(u,p)).map(u=>({u,f:finances(u).cash,fit:needValue(chart(u),p)}));
   clubs.sort((a,b)=>(b.u===p.oldTeam?40:0)-(a.u===p.oldTeam?40:0)+b.f-a.f+1.8*(b.fit-a.fit));
   for(const factor of p.group?[1,.9,.78]:[1]){
    let a=clubs.find(({u})=>!legal(p,u,Math.max(.3,one(asking(p,u)*factor))));
    if(!a)continue;
    t=a.u;price=Math.max(.3,one(asking(p,t)*factor));years=p.group?contractYears86(p):1;
    if(factor<.8)years=Math.max(1,years-1);
    break
   }
  }
  if(!t)continue;
  if(!p.group&&p.ov<76&&S.teams[t].length>=55)seniorTrial.add(t);
  let a=executeFA87(p,t,structureFA87(p,t,price,years),manual&&p.oldTeam===S.team?'cash':[]);
  if(a.from===S.team&&p.deal.group)news.push(a)
 }
}
