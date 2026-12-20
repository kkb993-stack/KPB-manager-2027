'use strict';

// The index contains changes and proven alternates only. A missing key keeps
// the original role. Neither names nor a player's other seasons are consulted.
const defenseMap87=new Map();
for(const [y,packed] of Object.entries(defensiveIndex87)){
 for(const item of packed.split(' '))if(item){
  const id=item.slice(0,5),team=item.slice(5,7);
  defenseMap87.set(id+'/'+team+'/'+y,item.slice(7).split(','))
 }
}
function defenseSource87(p,y,t){
 if(!t||!Number.isInteger(y)||p.draftYear||p.replay||p.editor85||p.plan||p.history?.length||
    p.pos==='SP'||p.pos==='RP'||p.pos==='CL')return;
 const key=p.id+'/'+t+'/'+y;
 if(winterRoles86.has(key))return;
 return defenseMap87.get(key)
}
function defenseRole87(p,y,t){
 if(!p.historical86&&(!S||y!==S.startYear-1||S.y!==S.startYear))return p.pos;
 return defenseSource87(p,y,t)?.[0]??p.pos
}
// Register backup coverage at creation only. Never migrate an existing save.
function attachDefense87(p,y,t){
 if(y!==S.startYear-1||S.y!==S.startYear||p.defense87)return;
 const roles=defenseSource87(p,y,t);
 if(roles?.length>1&&roles[0]===p.pos)p.defense87=roles.slice()
}
function secondary87(p,r){
 if(typeof coversField90==='function'&&coversField90(p,r))return true;
 const roles=p.defense87;
 return Array.isArray(roles)&&roles[0]===p.pos&&!p.editor85&&!p.draftYear&&!p.replay&&roles.includes(r,1)
}
