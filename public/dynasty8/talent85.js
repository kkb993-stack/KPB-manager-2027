'use strict';
// Negative tiers describe a range. Only new players roll, before scouting.
const talentRanges85={
 '-10':[90,99],'-9':[80,94],'-8':[70,84],'-7':[60,74],'-6':[50,64]
};
function draftTier85(round,draw){
 // Cumulative chances out of 10,000 by original round. The GM's pick does not set ability.
 const limits=round<=1?[80,6080,9580,9980]:
  round<=3?[30,2830,8630,9730]:
  round<=5?[11,1211,6311,9611]:
  round<=7?[6,606,4706,9006]:[4,404,3304,8104];
 const index=limits.findIndex(n=>draw<n);
 return index<0?-6:index-10
}
function historicalTalent85(p){
 const key=p.sourceId||p.id;
 const entry=!p.replay&&typeof ceilingData85!=='undefined'&&Object.hasOwn(ceilingData85,key)?ceilingData85[key]:null;
 if(!entry)return null;
 if(p.name===entry[0])return entry;
 const match=key==='71851'?[2001,'김희걸','포철공고','김건한']:key==='74359'?[2004,'오재영','청원고','오주원']:null;
 return match&&(p.classYear||p.draftYear)===match[0]&&p.name===match[1]&&p.school===match[2]&&entry[0]===match[3]?entry:null
}
function seedTalent85(p,source,round){
 // Called from creation paths only. Never migrate a player's existing career here.
 if(p.talent85||p.history?.length||p.last)return p;
 const key=p.sourceId||p.id;
 let tier=historicalTalent85(p)?.[1]??null;
 const draw=(purpose,size)=>stable({id:key},'talent85/'+(S?.salt??0)+'/'+purpose)%size;
 if(tier==null&&S?.data88&&(source==='undrafted'||source==='draft')&&p.age<=28){
  const career=developmentPrior87({...p,draftYear:p.draftYear||S.y});
  if(career?.weight>=.42)tier=career.weight>=1.08?-9:-8
 }
 if(tier==null){
  if(source!=='draft'&&source!=='undrafted'){
   // Preserve current ability, including established players already above 94.
   p.pot=Math.max(p.ov,Math.min(94,p.pot));
   return p
  }
  tier=draftTier85(round??9,draw('tier',10000));
  // Do not place a developed rookie in a band wholly below his current ability.
  while(tier>-10&&talentRanges85[tier][1]<p.ov)tier--
 }
 const [min,max]=tier>0?[tier,tier]:talentRanges85[tier];
 const low=Math.max(min,p.ov),high=Math.max(max,p.ov);
 const roll=low+draw('ceiling',high-low+1);
 p.talent85={tier,low,high,roll};
 // A ready-made young reliever may have little room to adapt after opponents adjust.
 // The risk is hidden, rolled once, and does not depend on the selecting club or grade.
 if(source==='draft'&&p.pos==='RP'&&p.age<=23&&p.ov>=66&&roll-p.ov<=9){
  const drawRisk=draw('adaptation',100);
  p.talent85.adaptation=drawRisk<24?0:drawRisk<66?1:2
 }
 p.pot=roll;
 return p
}
function shiftTalent85(p,delta){
 // Growth events still affect the current rating. A fixed ceiling is not rerolled.
 if(!p.talent85)p.pot=clamp(p.pot+delta,p.ov,Math.max(94,p.pot,p.ov));
 return p.pot
}
