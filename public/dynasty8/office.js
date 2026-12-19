'use strict';
// Game-side decision rules. Hidden potential is never used for amateur rankings.
function stable(p,key){
 let h=2166136261;for(const c of p.id+'|'+key)h=Math.imul(h^c.charCodeAt(0),16777619);
 return h>>>0
}
// 2021 regular season BB. The six-column baseline does not include walks.
const walks83={2021:{b51817:103}};
function battingPrior83(p){
 const start=S?.startYear||S?.career?.at(-1)?.y||S?.y;
 if(!start||p.draftYear||p.replay||typeof baseline==='undefined')return null;
 const key='b'+p.id;
 let pa=0,hr=0,hits=0,ab=0,bb=0,bbPA=0,usage=0,weight=0;
 for(let i=1;i<=3;i++){
  let y=start-i,row=baseline[y]?.[key];
  if(!row||!row[5])continue;
  let [g,avg,power,h,,n]=row,w=[1,.55,.3][i-1];
  pa+=n*w;hr+=power*w;usage+=w*clamp(g/games(y),0,1);weight+=w;
  // Rounded AVG only identifies approximate AB. Non-AB includes HBP and sacrifices.
  let atBats=avg>0?clamp(Math.round(h/avg),h,n):0;
  if(atBats){hits+=h*w;ab+=atBats*w}
  let known=walks83[y]?.[key];
  if(known!=null){bb+=known*w;bbPA+=n*w}
  else if(n>=80&&atBats){bb+=clamp(n-atBats-.034*n,.03*n,.17*n)*w*.55;bbPA+=n*w*.55}
 }
 if(!pa)return null;
 return {
  contact:clamp(Math.round(115*(hits-.268*ab)/(ab+160)),-12,12),
  slug:clamp(Math.round(435*(hr-.024*pa)/(pa+150)),-12,20),
  eye:clamp(Math.round(370*(bb-.095*bbPA)/(bbPA+160)),-16,26),
  durability:clamp(Math.round(44+55*usage/weight),45,98)
 }
}
function traits(p){
 let num=k=>stable(p,k)%21-10;
 let t={durability:stable(p,'durability')%101,contact:num('contact'),eye:num('eye'),slug:num('power'),field:num('field'),speed:num('speed'),breaking:num('breaking'),movement:num('movement'),stamina:num('stamina')+(p.pos==='SP'?5:-5),control:num('control'),stuff:num('stuff')};
 if(!P(p)){
  let prior=battingPrior83(p);
  if(prior)Object.assign(t,prior);
  else{
   // Unknown profiles use modest variation within this career.
   let offset=k=>stable(p,(S?.salt||0)+'/'+k)%13-6;
   t.contact=offset('contact');t.eye=offset('eye');t.slug=offset('power');t.durability=68+3*offset('health')
  }
  if(p.amateur83)for(let k of ['contact','slug','eye','speed','field','durability'])
   if(Number.isFinite(p.amateur83[k]))t[k]=p.amateur83[k]
  if(p.draftYear){
   // A prospect's observed tools separate as he develops. No saved tool is mutated.
   let mature=clamp(((p.ov??64)-64)/20,0,1)*clamp(((p.age??18)-18)/5,0,1);
   for(let k of ['contact','slug','eye']){
    let specialization=clamp(Math.abs(t[k])/7,.35,1);
    t[k]+=Math.round(t[k]*mature*specialization)
   }
   t.durability=clamp(Math.round(t.durability+8*mature),0,98)
  }
 }
 matureTools85(p,t);
 if(S?.data89&&p.foreign&&p.marketDepth89&&typeof importTools89==='function')importTools89(p,t);
 t.legs=clamp(7+t.speed*.65+((p.ov??70)-70)*.16,1,16);
 return t
}
// Only estimates available to the club enter playing-time decisions.
function prospectTrust84(p,t=S.team){
 if(!p.draftYear||P(p)||p.age>26)return 0;
 return clamp((entryOpinion85(p,t)-68)/20,0,1)*clamp((27-p.age)/3,0,1)
}
function unavailable(b,regular,pitch){
 if(!regular)return false;
 if(b.rest>0)return true;
 let risk=(100-b.durability)/100;
 if(Math.random()<(pitch?.014:.008)*(.3+risk)){
  b.rest=pitch?rand(5,20):rand(5,22);
  b.h.injury=(b.h.injury||0)+b.rest;return true
 }
 let veteranRest=clamp(((b.x?.age||0)-33)*.021,0,.18);
 const priority=b.x?.plan?.level==='pick'&&!pitch;
 return Math.random()<(pitch?.025+.14*risk:(.022+.19*risk+veteranRest)*(priority?.49:1))
}
function runEnv(y){return ({2014:.016,2015:.009,2016:.012,2017:.01,2018:.013,2019:-.006,2021:-.004,2022:-.008,2023:.001,2024:.012,2025:-.012})[y]??0}
// KBO FA approval announcements for the contract season. Other years use the save's market.
const faCounts={2016:22,2017:15,2018:18,2019:15,2020:19,2021:16,2022:14,2023:21,2024:19,2025:20,2026:21,2027:22};
function setQuota(){
 S.faMode=S.faMode==='official'?'official':'fixed';
 S.approved??=S.free.filter(p=>p.group).length+Object.values(S.teams).flat().filter(p=>p.group&&p.signedYear===S.y).length;
 S.quota=S.faMode==='official'?clamp(Math.ceil((faCounts[S.y]??S.approved)/10),1,4):2;
 S.salt??=2026;S.talks??={};S.watch??=[];S.bids??={};S.attempts??={}
}
const role=p=>['LF','RF','CF'].includes(p.pos)?'OF':p.pos;
const targets={SP:5,RP:8,CL:1,SU:2,MR:3,LR:2,C:1,'1B':1,'2B':1,'3B':1,SS:1,OF:3,DH:1,IF:1,B:1};
function chart(t){
 let groups={};for(let x of S.teams[t]??draft()?.founders87??[]) (groups[role(x)]??=[]).push(x);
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
  return entryOpinion85(p,t)*w+p.ov*(1-w)+needValue(c,p)-Math.min(10,(count[role(p)]||0)*(P(p)?2:4))+((t===S.team&&S.watch?.includes(p.id))?4:0)+(style==='future'&&p.age<21?2:0)
 };
 let best=null,value=-Infinity;
 for(let p of list){let n=score(p);if(n>value){best=p;value=n}}
 return best
}
function recordedPick86(list){
 const d=draft(),id=d.guide86?.[d.pick];
 return id&&list.find(p=>p.id===id)
}
function delegateDraft(style='balanced'){
 if(S.pending||S.phase!=='off'||draft().done)return [];
 let d=draft(),start=d.history.length;
 while(!d.done){
  autoPick();if(d.done)break;
  const {p,recorded:actual}=draftDecision89(candidates(),S.team,style);
  if(!p)throw Error('지명 후보를 확인해 주세요.');
  selectPlayer(p,null,actual?'recorded':'scout');d.history.at(-1).ai=true;d.history.at(-1).strategy=actual?'recorded':style
 }
 let picked=d.history.slice(start).filter(x=>x.team===S.team);
 log('부단장 잔여 지명 완료 · '+picked.length+'명');save();return picked
}
function protectedProspect87(p){
 return p.plan?.level==='pick'&&(p.plan.until==null||p.plan.until>=S.y)||p.course86?.y===S.y&&p.course86.team===S.team
}
function protectionPlan(n,style='balanced',locked=[],exclude=[]){
 let eligible=protectable(S.team),c=chart(S.team);
 let list=eligible.filter(p=>!exclude.includes(p.id)),result=list.filter(p=>locked.includes(p.id));
 if(result.length>n||list.length<n)return null;
 const weight={balanced:.34,now:.1,future:.58}[style]??.34;
 function quality(p){
  let place=(c[role(p)]||[]).indexOf(p),cover=place>=0&&place<(targets[role(p)]||1);
  return p.ov*(1-weight)+publicRating85(p)*weight+clamp((29-p.age)*weight,-6,5)+(cover?3:0)+clamp(p.last?.war||0,-2,5)+Number(!!S.watch?.includes(p.id))*2
 }
 for(let p of list.sort((a,b)=>Number(!!protectedProspect87(b))-Number(!!protectedProspect87(a))||quality(b)-quality(a)))if(!result.includes(p)&&result.length<n)result.push(p);
 return result.map(p=>p.id)
}
function teamBid(p){return S.bids[p.id]||null}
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
