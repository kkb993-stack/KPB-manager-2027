'use strict';
// The source seasons describe opportunity and skill, not a promised job.
// Only the simulated record counts toward service time and league totals.
const arcCache88=new Map();
function careerArc88(p){
 if(!S.data88||S.y>2026||p.foreign||p.replay||p.editor85&&!p.editor85.restored||
    p.path86?.kind==='limited'||p.path86?.kind==='breakout')return;
 const id=identityKey84(p),arm=P(p),z=master.get(id);
 if(!z||z[3]||z[1]!==p.name&&!earlierName87(id,p.name)&&!historicalTalent85(p))return;
 const key=(arm?'p':'b')+id;
 let arc=arcCache88.get(key);
 if(!arc){
  const rows={};let seasons=0;
  for(const y of new Set(z[4].map(r=>r[0]).concat(2026))){
   const q=observed87(id,arm,y);if(!q)continue;
   const load=clamp(arm?Math.max(q.size/135,q.g/52):q.size/(games(y)*3.5),0,1);
   const quality=arm?-(.62*q.er+.38*(q.fip??q.er))/1.65:
    q.contact*10+(q.eye||0)*6+(q.iso??q.hitPower*3)*5+(q.run||0)*1.5;
   const trust=q.size/(q.size+(arm?28:135));
   rows[y]={load,quality:clamp(quality*trust,-1,1)};
   seasons+=load
  }
  const trend={};
  for(const sy of Object.keys(rows)){
   const year=Number(sy);
   for(let y=Math.max(2001,year-2);y<=Math.min(2026,year+1);y++){
    const it=trend[y]??={weight:0,merit:0,now:rows[y]?.load||0};
    const mass=rows[sy].load*([.15,.5,.25,.1][year-y+1]);
    it.weight+=mass;it.merit+=mass*rows[sy].quality
   }
  }
  for(const q of Object.values(trend)){
   q.skill=q.merit/Math.max(q.weight,.1);
   q.window=clamp(q.now*.59+q.weight*.68,0,1)
  }
  arc={trend,seasons};
  arcCache88.set(key,arc)
 }
 return arc.trend[S.y]
}
function opportunity88(p){
 if(!S.data88||p.plan||p.squad86==='farm'||S.y<=S.startYear||S.y>2026)return 0;
 const q=careerArc88(p);if(!q)return 0;
 const form=p.last?.war||0;
 const evidence=clamp((q.window-.16)/.84,0,1);
 const ability=clamp((p.ov-54)/19,0,1);
 const early=clamp((S.y-S.startYear)/5,.22,1);
 return evidence*ability*early*clamp(8+3.8*q.skill+clamp(form,-2,1),3,12)
}
function emerge88(p,delta,h){
 const q=careerArc88(p);
 if(!q||!h||h.y!==S.y-1||p.age>34||p.ov>=p.pot||p.ov>82)return delta;
 const target=62+16*q.window+5*q.skill;
 const shortfall=clamp(target-p.ov-delta,0,17);
 // A late debut is possible, but a minority of players develop slowly even
 // with a strong historical sample. Injuries and the user's plans still apply.
 const roll=stable(p,'rise88/'+S.salt)%100;
 const pace=roll<12?.13:roll<35?.30:.49;
 const weight=clamp(q.window*1.55,0,1)*(h.injury?.65:1)*(p.age>30?.65:1);
 return delta+shortfall*pace*weight
}
function arrivalRating88(p){
 if(p.draftYear||p.age<22)return;
 const q=careerArc88(p);if(!q||q.window<.2)return;
 const noise=stable(p,'entry88/'+S.salt)%7-3;
 const score=clamp(65+14*q.window+7*q.skill+noise,58,84);
 if(p.ov>=score)return;
 p.ov=Math.min(p.pot,Math.round(score));p.salary=salary(p.ov)
}
