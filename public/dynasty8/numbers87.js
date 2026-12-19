'use strict';
// Historical numbers can only be claimed while this player is with the same
// club. A retired number, a replay or an established save has priority.
function historicalNumber87(p,t,y){
 if(p.replay||p.editor85&&!p.editor85.restored)return;
 const id=importId87(p);
 if(y===2026&&form26Data87.team[id]===t)return form26Data87.jerseys[id];
 return archivalNumber87(id,t,y)
}
function markNumbers87(team,roster,reserved){
 if(!S.data87||S.phase!=='off'||S.career?.length&&S.y===2026)return;
 const current=new Map(roster.filter(p=>Number.isInteger(p.jersey)).map(p=>[p.jersey,p]));
 for(const p of roster){
  const n=historicalNumber87(p,team,S.y);
  if(!Number.isInteger(n)||reserved.has(n)||p.jersey===n)continue;
  const next=current.get(n),old=p.jersey;
  if(next){
   if(!Number.isInteger(old))continue;
   next.jersey=old;current.set(old,next)
  }else current.delete(old);
  p.jersey=n;current.set(n,p)
 }
}
