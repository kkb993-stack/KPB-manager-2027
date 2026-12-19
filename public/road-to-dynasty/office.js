'use strict';
// Game-side decision rules. Hidden potential is never used for amateur rankings.
function stable(p,key){
 let h=2166136261;for(const c of p.id+'|'+key)h=Math.imul(h^c.charCodeAt(0),16777619);
 return h>>>0
}
function traits(p){
 let num=k=>stable(p,k)%21-10;
 return {durability:stable(p,'durability')%101,contact:num('contact'),eye:num('eye'),slug:num('power'),legs:stable(p,'speed')%15+1,control:num('control'),stuff:num('stuff')}
}
function unavailable(b,regular,pitch){
 if(!regular)return false;
 if(b.rest>0){b.rest--;return true}
 let risk=(100-b.durability)/100;
 if(Math.random()<(pitch?.02:.009)*(.3+risk)){b.rest=pitch?rand(1,4):rand(4,21);b.h.injury=(b.h.injury||0)+b.rest+1;return true}
 return Math.random()<(pitch?.025+.20*risk:.058+.335*risk)
}
function advanceRating(p){
 let peak=27+stable(p,'peak')%6;
 let gain=p.age<peak?rand(-1,4):p.age>peak+3?-rand(1,4):rand(-2,2);
 if(p.age<27&&Math.random()<.08){p.pot=clamp(p.pot+rand(-6,7),p.ov,99);gain+=2}
 return clamp(p.ov+gain,40,p.pot)
}
function runEnv(y){return ({2014:.016,2015:.009,2016:.012,2017:.01,2018:.013,2019:-.006,2021:-.004,2022:-.008,2023:.001,2024:.012,2025:-.012})[y]??0}
// KBO FA approval announcements for the contract season. Other years use the save's market.
const faCounts={2016:22,2017:15,2018:18,2019:15,2020:19,2021:16,2022:14,2023:21,2024:19,2025:20,2026:21,2027:22};
function setQuota(){
 S.faMode=S.faMode==='official'?'official':'fixed';
 S.approved??=S.free.filter(p=>p.group).length+Object.values(S.teams).flat().filter(p=>p.group&&p.signedYear===S.y).length;
 S.quota=S.faMode==='official'?clamp(Math.ceil((faCounts[S.y]??S.approved)/10),1,4):2;
 S.watch??=[];S.bids??={};S.attempts??={}
}
const role=p=>['LF','RF','CF'].includes(p.pos)?'OF':p.pos;
const targets={SP:5,RP:7,C:1,'1B':1,'2B':1,'3B':1,SS:1,OF:3,DH:1,IF:1,B:1};
function chart(t){
 let groups={};for(let x of S.teams[t]) (groups[role(x)]??=[]).push(x);
 for(let g of Object.values(groups))g.sort(byOV);return groups
}
function needValue(c,p){
 let r=role(p),threshold=c[r]?.[(targets[r]||1)-1]?.ov??48;
 return clamp((75-threshold)*.39,-3,10)
}
function estimate(p){
 let u=p.uncertainty||7,n=p.scout??p.ov;
 return [Math.max(p.ov,n-u),Math.min(99,Math.max(p.ov,n+u))]
}
function bestPick(list,t,style){
 let c=chart(t),count={};
 for(let x of draft().history)if(x.team===t){let k=role(x);count[k]=(count[k]||0)+1}
 let score=p=>{
  let w=style==='future'?.85:style==='now'?.20:.60;
  return (p.scout??p.ov)*w+p.ov*(1-w)+needValue(c,p)-Math.min(10,(count[role(p)]||0)*(P(p)?2:4))+(t===S.team&&S.watch?.includes(p.id)?4:0)
 };
 let best=null,value=-Infinity;
 for(let p of list){let n=score(p);if(n>value){best=p;value=n}}
 return best
}
function delegateDraft(style='balanced'){
 if(S.phase!=='off'||draft().done)return [];
 let d=draft(),start=d.history.length;
 while(!d.done){
  autoPick();if(d.done)break;
  let p=bestPick(candidates(),S.team,style);
  if(!p)throw Error('지명 후보를 확인해 주세요.');
  selectPlayer(p);d.history.at(-1).ai=true;d.history.at(-1).strategy=style
 }
 let picked=d.history.slice(start).filter(x=>x.team===S.team);
 log('AI 잔여 지명 완료 · '+picked.length+'명');save();return picked
}
function protectionPlan(n,style='balanced',locked=[],exclude=[]){
 let eligible=protectable(S.team),c=chart(S.team);
 let list=eligible.filter(p=>!exclude.includes(p.id)),result=list.filter(p=>locked.includes(p.id));
 if(result.length>n||list.length<n)return null;
 const weight={balanced:.34,now:.1,future:.58}[style]??.34;
 function quality(p){
  let cover=(c[role(p)]||[]).indexOf(p)<(targets[role(p)]||1);
  return p.ov*(1-weight)+p.pot*weight+clamp((29-p.age)*weight,-6,5)+(cover?3:0)+clamp(p.last?.war||0,-2,5)+Number(S.watch?.includes(p.id))*2
 }
 for(let p of list.sort((a,b)=>quality(b)-quality(a)))if(!result.includes(p)&&result.length<n)result.push(p);
 return result.map(p=>p.id)
}
function teamBid(p){
 if(!p.group||p.foreign)return null;
 if(!Object.hasOwn(S.bids,p.id)){
  let options=ids().filter(t=>t!==S.team&&t!==p.oldTeam&& !legal(p,t)).map(t=>({t,need:needValue(chart(t),p)})).sort((a,b)=>b.need-a.need);
  let choice=options[0],price=one(asking(p)*(.90+(stable(p,'bid'+S.y)%25)/100)),years=p.age>=35?2:p.age>=31?3:4;
  S.bids[p.id]=choice&&p.ov+choice.need>=67&&!legal(p,choice.t,price)?{t:choice.t,price,years}:null
 }
 return S.bids[p.id]
}
function bidChance(p,price,years){
 let bid=teamBid(p),target=Math.max(asking(p),bid?.price||0);
 let preferred=p.foreign?1:p.age>=35?2:p.age>=30?3:4;
 return clamp(Math.round(79+145*(price/target-1)+(p.oldTeam===S.team?10:0)-Math.abs(years-preferred)*4-(bid?7:0)),0,100)
}
function highlights(r){
 let list=[];
 for(let p of own()){
  let h=p.last;if(!h?.g)continue;
  let tests=P(p)?[['w','승',50],['sv','세이브',100],['k','탈삼진',500]]:[['h','안타',500],['hr','홈런',100],['sb','도루',100]];
  const add=(title,detail)=>list.push({id:p.id,name:p.name,title,detail,jersey:p.jersey});
  for(let [k,label,step] of tests){
   let total=sum(p.history,h=>h[k]||0),goal=Math.floor(total/step)*step;
   if(goal&&total-h[k]<goal)add('통산 '+goal+label,'현재 '+total+label)
  }
  if(h.hr>=30&&h.sb>=30&&!P(p))add('30–30 클럽',h.hr+'홈런 · '+h.sb+'도루');
  else if(!P(p)&&h.hr>=40)add('시즌 '+h.hr+'홈런','장타율 '+h.slg.toFixed(3));
  if(P(p)&&h.w>=20)add('시즌 '+h.w+'승','ERA '+h.era.toFixed(2))
 }
 if(S.career.length&&r.w>Math.max(...S.career.map(q=>q.w)))list.unshift({title:'단장 취임 후 최다승',name:short(S.team),detail:r.w+'승'});
 if([r,...S.career].slice(0,3).filter(q=>q.champ===q.team).length===3)list.unshift({title:'왕조 달성',name:nm(S.team),detail:'한국시리즈 3연패 이상'});
 return list
}
