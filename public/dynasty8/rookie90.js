'use strict';
// Only a signed hitter can earn an opportunity. In particular,
// do not derive a pre-draft grade, ceiling or stored season from this signal.
function opportunityBat90(p){
 if(!S.data90||S.y<2001||S.y>2026||P(p)||p.replay||
    p.squad86==='farm'||p.editor85&&!p.editor85.restored||
    p.classYear&&!p.draftYear||p.status!=='signed')return;
 const id=importId87(p),z=master.get(id);
 if(!z||z[1]!==p.name&&!earlierName87(id,p.name)&&!historicalTalent85(p))return;
 const q=observed87(id,false,S.y);
 if(!q)return;
 const volume=q.size/games(S.y);
 if(volume<1.45)return;
 const load=clamp((volume-1.45)/1.54,0,1);
 const signal=clamp(q.contact*52+(q.eye||0)*28+(q.iso??q.hitPower*3)*13,-3,4);
 const prior=p.last?.y===S.y?p.history?.at(-2):p.last;
 const form=prior?.y===S.y-1?clamp((prior.war||0)/3,-1,1):0;
 const history=clamp(1-.035*(S.y-S.startYear)+.06*form,.66,1);
 return {volume:Math.min(volume,4.25),signal,weight:load*history}
}
// Competition for a position and a reserve slot. Do not stack prior bonuses.
function regulars90(pool,battingEdge,trust88){
 for(const p of pool){
  if(p.plan)continue;
  const q=opportunityBat90(p);if(!q)continue;
  const ready=66+7.3*q.volume+q.signal;
  const old=trust88.get(p)||0;
  const room=clamp(ready-p.ov-old-(battingEdge.get(p)||0),0,32);
  trust88.set(p,old+room*q.weight)
 }
}
// A breakout hitter's spring grade understates his game-day readiness.
// This local value informs the batting order and late-game substitutions.
// Keep form, coaching, injury, eligibility, and GM decisions independent.
function gameBat90(p){
 const q=opportunityBat90(p);if(!q)return 0;
 const target=Math.min(p.pot,69+3.45*q.volume+q.signal*1.35);
 return clamp(target-p.ov,0,31)*q.weight
}