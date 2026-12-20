'use strict';
const scale8=()=>clamp(.46+((S?.y||yr)-2001)*.022,.46,1.22);
const clubBase91=t=>!S||S.data89?annualBudget89(t,S?.y||yr):one((187+({SS:9,LG:13,HT:11,WO:-16,HD:-9,BE:-6,SK:7}[t]||0))*scale8()+42*(1-scale8()));
const budget8=t=>clubBase91(t)+(S&&typeof clubFunds91==='function'?clubFunds91(t).amount:0);
function prepareMarket(){
 S.bids={};S.competitors={};
 const profiles=Object.fromEntries(ids().map(t=>[t,chart(t)]));
 for(let p of S.free.filter(q=>q.group)){
  let offers=[];
  for(let t of ids().filter(t=>t!==S.team)){
   let need=needValue(profiles[t],p),rank=S.standings.find(q=>q.id===t)?.rank||5;
   let price=S.data87?retentionBid87(p,t,need,rank):one(asking(p,t)*clamp(.82+(stable(p,S.salt+'offer'+S.y+t)%19)/100+need*.012+(p.oldTeam===t?.09:0)+(rank<=3?.05:0),.77,1.25));
   if(!legal(p,t,price)&&(p.oldTeam===t||p.ov+need>=68&&stable(p,S.salt+'suitor'+S.y+t)%100<42))
    offers.push({t,price,years:typeof contractYears86==='function'?contractYears86(p):4})
  }
  S.competitors[p.id]=offers.sort((a,b)=>b.price-a.price).slice(0,3);
  S.bids[p.id]=offers[0]||null
 }
}
function terms8(p){return leverage86(p)}
function negotiate(p,x){return bargain86(p,x)}
function advanceRating(p){
 let peak=27+stable(p,'peak')%6,h=p.last||{},young=p.age<=26;
 let exp=Math.min(1,P(p)?(h.ip||0)/85:(h.pa||0)/290);
 let delta=young?rand(-1,2)+Math.min(2.6,(p.pot-p.ov)*.105)+exp*.9:p.age<=peak?rand(-1,2):p.age<=peak+3?rand(-2,1):-rand(1,4);
 if(young&&p.ov<68&&exp>.5)delta+=1;
 if(p.draftYear&&!P(p)&&p.age<=29){
  // Give short call-ups some development value. Gains taper near the player's ceiling.
  let room=clamp((p.pot-p.ov)/12,0,1),upside=clamp((p.pot-79)/14,0,1);
  let tools=traits(p),hitting=clamp((tools.contact+tools.slug+tools.eye)/20,0,1);
  let practice=clamp((h.pa||0)/120,0,1);
  delta+=room*(upside*.8+hitting*.5)*(young?.55+practice*1.35:.25+exp*1.2)
 }
 const risk=p.talent85?.adaptation;
 if(risk&&p.pos==='RP'&&p.draftYear&&S.y>p.draftYear&&S.y<=p.draftYear+8&&p.ov>=56){
  // Productive seasons and a specific coaching assignment soften stagnation.
  const relief=clamp((h.war||0)*.55,0,1.5)+(p.plan?.level==='pick'?1:0);
  delta-=clamp((risk===2?5.8:2.7)-relief,0,p.ov-54)
 }
 if(typeof growth86==='function')delta+=growth86(p,h);
 if(h.injury)delta-=Math.min(2,h.injury/10);
 if(young&&Math.random()<.09){shiftTalent85(p,rand(-5,8));delta+=rand(1,4)}
 if(typeof careerGrowth86==='function')delta=careerGrowth86(p,h,delta);
 if(typeof adjustPath86==='function')delta=adjustPath86(p,delta,h);
 if(S.data88)delta=emerge88(p,delta,h);
 return clamp(Math.round(p.ov+delta),40,p.pot)
}
function eligible8(p){
 let z=master.get(p.id);
 return !!p.draftYear&&!p.foreign&&!p.ineligible&&!z?.[3]&&!['MLB','아시아'].includes(p.origin)&&p.draftYear<=S.y&&S.y-p.draftYear<=5&&!p.awards?.some(a=>a.type==='신인왕')&&sum(p.history.filter(h=>h.y<S.y),h=>P(p)?h.outs??Math.round(3*(h.ip||0)):h.pa??((h.ab||0)+(h.bb||0)))<=(P(p)?90:60)
}
function record8(r){
 if(typeof signedList86==='function')r.deals86=S.announced86===S.y?S.announcements86:signedList86();
 if(S.swap86?.y===S.y)r.swap86=S.swap86;
 r.picks=own().filter(p=>p.plan).map(p=>({id:p.id,name:p.name,level:p.plan.level,role:p.last.role||p.plan.role,cost:p.last.penalty,g:p.last.g,volume:P(p)?ipText(p.last.outs)+'이닝':p.last.pa+'타석',war:p.last.war}));
 r.added=own().filter(p=>p.signedYear===S.y||p.draftYear===S.y).map(p=>({id:p.id,name:p.name,kind:p.undrafted?'육성':p.draftYear===S.y? p.draftRound+'R':p.foreign?p.renewals?'재계약':'외국인':p.deal?.from===S.team?'잔류':'영입',war:p.last.war})).sort((a,b)=>b.war-a.war)
 if(typeof capture84==='function')capture84(r)
}
function before8(){
 migrate82();for(let p of all()){
  let foreign=master.get(p.id)?.[3]||p.origin==='MLB'||p.asia;
  if(foreign&&!p.foreign){p.foreign=true;p.ineligible=true;p.origin||='KBO'}
  if(!p.history)p.history=[]
 }
 S.startYear??=S.career.at(-1)?.y||S.y;
 S.era??=false;setQuota();if(!S.competitors)prepareMarket()
}

const field82=['C','SS','CF','2B','3B','RF','LF','1B','DH'],pitch82=['SP','CL','SU','MR','LR'];
Object.assign(posLabels,{CL:'마무리',SU:'셋업',MR:'중간계투',LR:'롱릴리프'});
function natural82(p,r){
 if(typeof secondary87==='function'&&secondary87(p,r))return true;
 return p.pos===r||p.pos==='RP'&&['SU','MR','LR'].includes(r)||r==='DH'&&!P(p)||p.pos==='OF'&&['LF','RF','CF'].includes(r)||p.pos==='IF'&&['1B','2B','SS','3B'].includes(r)||p.pos==='B'&&['1B','LF','RF'].includes(r)
}
function cost82(p,r){
 if(r==='SP'&&typeof pathStarter86==='function'&&pathStarter86(p))return 0;
 if(natural82(p,r))return 0;
 let n=P(p)?(p.pos==='RP'&&r==='CL'||p.pos==='SP'&&r==='LR'?1:3):
 r==='C'?6:r==='1B'?2:['SS','2B','3B','IF'].includes(p.pos)&&['SS','2B','3B'].includes(r)?(r==='SS'?4:3):
 role(p)==='OF'&&['LF','RF','CF'].includes(r)?(r==='CF'?4:2):5;
 return Math.max(0,n-(p.learn?.[r]||0))
}
function lineup82(t){
 const roles=new Map(),hard=p=>p.plan?.level==='pick'&&t===S.team&&p.age<=28;
 const order=p=>hard(p)?3:t!==S.team?0:p.squad86==='first'?1:p.squad86==='farm'?-1:0;
 const sorted=S.teams[t].slice().sort((a,b)=>order(b)-order(a)||byOV(a,b));
 const pool=sorted.filter((p,i)=>order(p)>=0||sorted.slice(0,i).filter(q=>P(p)===P(q)).length<14);
 const wanted=p=>p.plan?.role,slots=[...field82,'SP','SP','SP','SP','SP','CL','SU','SU','MR','MR','MR','LR','LR'],selected=[];
 const battingEdge=new Map(),trust88=new Map();
 if(S.data88)for(const p of pool)trust88.set(p,opportunity88(p));
 for(let p of pool)if(p.draftYear&&!P(p)){
  let q=traits(p);
  battingEdge.set(p,clamp((q.contact+q.slug+q.eye)/9,-1,3)+1.5*prospectTrust84(p,t))
 }
 if(typeof lineupBat87==='function')for(let p of pool)if(!P(p))battingEdge.set(p,(battingEdge.get(p)||0)+lineupBat87(p));
 if(S.data90){regulars90(pool,battingEdge,trust88);openingArms90(pool,trust88)}
 // Reserve explicit assignments, then fill eligible positions before emergency coverage.
 for(let pass of ['pick','normal','cover'])for(let [i,r] of slots.entries()){
  if(selected[i])continue;
  let best,score=-Infinity;
  for(let p of pool){
   if(P(p)!==pitch82.includes(r)||roles.has(p))continue;
   if(pass==='pick'&&(!hard(p)||wanted(p)!==r))continue;
   let penalty=cost82(p,r),request=t===S.team&&wanted(p)===r;
   if(pass==='normal'){
    if(r==='C'&&p.pos!=='C')continue;
    if(!P(p)&&!natural82(p,r)&&penalty&&!request)continue;
    if(r==='SP'&&!request){
     const fit=q=>typeof starterFit87==='function'?starterFit87(q,t):q.pos==='SP'||typeof pathStarter86==='function'&&pathStarter86(q);
     if(!fit(p)&&pool.some(q=>!roles.has(q)&&fit(q)))continue;
    }
   }
   let s=(typeof pathReady86==='function'?pathReady86(p,t):typeof moundReady86==='function'?moundReady86(p):p.ov)-penalty+(order(p)===1?2:0)+(request?8:0)-(penalty&&!request?8:0);
   if(pass==='normal')s+=trust88.get(p)||0;
   if(P(p)&&pass!=='pick'&&typeof workloadFit87==='function')s+=workloadFit87(p,r,t);
   if(pass==='normal'&&!P(p))s+=(battingEdge.get(p)||0)+(p.pos===r?1:0);
   if(pass==='normal'&&!request&&typeof secondary87==='function'&&secondary87(p,r))s-=6;
   if(pass==='normal'&&S.data90&&S.y===2026&&!request)s+=assignment90(p,r);
   if(r==='DH'&&p.pos==='DH')s+=6;
   if(r!=='DH'&&p.pos==='DH'&&!request)s-=18;
   if(pass==='cover'&&p.pos==='1B'&&r!=='1B')s-=12;
   if(pass==='cover'&&p.pos==='C'&&r!=='C'&&r!=='DH'&&!request)s-=20;
   if(r==='DH'&&p.pos==='C'&&!request&&pool.filter(x=>x.pos==='C'&&!roles.has(x)).length===1)s-=8;
   if(pass!=='pick'&&p.plan&&t===S.team&&!request&&slots.includes(wanted(p))&&slots.indexOf(wanted(p))>i)s-=11;
   if(s>score){score=s;best=p}
  }
  if(best){roles.set(best,r);selected[i]=best}
 }
 // Use a natural defender when the same nine bats can play at lower cost.
 const dhSlot=field82.indexOf('DH'),dh=selected[dhSlot],ix=field82.indexOf(dh?.pos);
 if(dh&&ix>=0&&ix<dhSlot&&!dh.plan&&selected[ix]&&!selected[ix].plan){
  const other=selected[ix];
  if(other.pos!==dh.pos&&(!natural82(other,dh.pos)||['OF','IF','B','DH'].includes(other.pos))){
   selected[ix]=dh;selected[dhSlot]=other;roles.set(dh,dh.pos);roles.set(other,'DH')
  }
 }
 let rest=pool.filter(p=>!roles.has(p));
 const field=selected.slice(0,9).filter(Boolean),arms=selected.slice(9).filter(Boolean);
 const reserve=(group,pitching)=>{
  let queue=rest.filter(q=>P(q)===pitching);
  
  // A registration locks a place on the 1st team without promising a start.
  for(let q of queue.filter(p=>order(p)>0)){
   if(group.length+queue.filter(p=>order(p)>0).length<=14)break;
   let removal=p=>p.ov+cost82(q,roles.get(p))*9+(roles.get(p)==='C'&&q.pos!=='C'?90:0);
   let out=group.filter(p=>order(p)<=0).sort((a,b)=>removal(a)-removal(b))[0];
   if(!out)break;
   let r=roles.get(out);roles.delete(out);roles.set(q,r);group[group.indexOf(out)]=q;
   queue=queue.filter(p=>p!==q);queue.push(out)
  }
  const bench=queue.filter(p=>order(p)>0);
  queue=queue.filter(p=>order(p)<=0).sort((a,b)=>(trust88.get(b)||0)-(trust88.get(a)||0)+byOV(a,b));
  const select=predicate=>{
   const idx=queue.findIndex(predicate);
   if(idx>=0&&group.length+bench.length<14)bench.push(queue.splice(idx,1)[0])
  };
  if(pitching){
   // Prefer a proven import for the swing start when three imports share two game slots.
   if(S.data90&&regularGameLimit85(t)===2&&pool.filter(q=>q.foreign&&!q.asia).length>2)
    select(q=>q.pos==='SP'&&q.foreign&&!q.asia&&armUsage87(q)?.start>=.5);
   select(q=>q.pos==='SP')
  }
  else{
   const catcher=q=>q.pos==='C',middle=q=>['IF','2B','SS','3B'].includes(q.pos),outfield=q=>role(q)==='OF';
   if(!bench.some(catcher))select(catcher);
   if(!bench.some(middle))select(middle);
   if(!bench.some(outfield))select(outfield);
   if(S.data90)select(q=>q.pos!=='C'&&opportunityBat90(q)?.volume>=2.6);
   if(bench.filter(middle).length<2)select(middle);
   select(q=>q.pos!=='C'&&q.pos!=='DH')
  }
  group.push(...bench,...queue.slice(0,Math.max(0,14-group.length-bench.length)))
 };
 reserve(field,false);reserve(arms,true);
 return {roles,field,arms,farm:sorted.filter(p=>!field.includes(p)&&!arms.includes(p))}
}
function adapt82(p){
 let h=p.last;
 if(!h?.penalty||h.y!==S.y-1)return;
 let amount=P(p)?h.ip:h.pa;
 if(amount>=(P(p)?20:90)){p.learn??={};p.learn[h.role]=(p.learn[h.role]||0)+Math.min(h.penalty,amount>=(P(p)?50:280)?2:1)}
}
const bio82={'73629':[1984,'광주제일고','2003 KIA 1차'],'67119':[1998,'충암고','2017 LG 1차'],'76290':[1988,'신일고','2006 두산 육성선수'],'ss02kim':[1984,'신일고','2002 삼성 2R']};
function source82(p){
 let z=bio82[p.id];if(z){p.age=S.y-z[0];p.school=z[1];p.ageEstimated=false}
 return p
}
function migrate82(){
 for(let p of all().concat(S.draft?.players||[])){
  if(p.id==='76290'&&(p.draftYear===2002||S.y===2002&&S.draft?.players.includes(p))){
    p.id='ss02kim';
    for(let q of S.draft?.history||[])if(q.id==='76290')q.id=p.id;
    for(let k of ['watch','used'])S[k]=(S[k]||[]).map(i=>i==='76290'?p.id:i)
  }
  if(p.status!=='retired')source82(p);
  if(p.plan?.role==='RP')p.plan.role='MR';
  if(p.plan?.level==='pick'&&p.age>28&&S.phase==='off')p.plan.level='suggest';
  if(p.plan&&!field82.includes(p.plan.role)&&!pitch82.includes(p.plan.role))p.plan.role=field82.find(r=>natural82(p,r))||p.pos;
  if(S.phase==='off'&&p.foreign&&!p.openMarket85&&((p.released===S.y&&p.last?.y===S.y-1)||(!S.career.length&&!p.last&&p.stint===1&&!p.released))&&p.oldTeam&&S.foreignFree.includes(p)&&!p.retention&&p.passed82!==S.y&&S.pending?.id!==p.id)reserve82(p,p.oldTeam)
 }
}
function undrafted82(){
 if(S.y===2006&&!all().some(p=>p.id==='76290')){
  let p=source82(person('76290','김현수','LF',18,55,rand(76,95)));
  Object.assign(p,{status:'free',ask:S.data89?floor89():.3,draftYear:2006,undrafted:true,marketYear:2006,scout:79,uncertainty:10});
  seedTalent85(p,'undrafted',9);S.free.push(p)
 }
}
function reserve82(p,t){
 let war=p.last?.war||0,was=dollars(p),h=k=>stable(p,'foreign'+S.y+'/'+S.salt+k)%100;
 let cap=p.asia?20+10*(p.stint||1):350;
 let target=clamp(Math.round(was*(.88+clamp(war,-1,6)*.084)+(p.ov-70)*.32),p.asia?10:25,cap);
 let abroad=h('offer')<clamp(7+war*11+(p.ov-77)*1.6-(p.age>33?14:0),3,86);
 let league=abroad?(h('league')<(war>=3?57:25)?'MLB':'NPB'):'';
 let price=league?Math.round(target*(.95+h('bid')*.004)):0;
 let need=Math.ceil(Math.max(target*.95,price*(.88+h('home')*.0016)));
 p.retention={team:t,y:S.y,was,league,price,target,need};p.usd=target;p.released=S.y
}
const renewal82=p=>p.retention?.team===S.team&&p.retention.y===S.y;
function end82(p,why){
 let a=p.retention;if(!a)return;
 delete p.retention;p.passed82=S.y;p.noReturn=a.team;
 if(a.league){
  S.foreignFree=S.foreignFree.filter(q=>q!==p);
  p.status='abroad';p.abroad=a.league;p.exitYear=S.y;S.retired.push(p);p.processed=true
 }else{delete p.plan;p.stint=0;p.renewals=0;p.oldTeam=null}
 if(a.team===S.team)log(p.name+' · '+(a.league?a.league+' 이적':'재계약 포기')+' ('+why+')')
}
function settleForeign82(auto=false){
 for(let p of [...S.foreignFree].sort(byOV)){
  let a=p.retention;if(!a||auto&&a.team!==S.team)continue;
  let price=Math.max(a.target,a.need);
  const prefer=typeof importOpening87==='function'&&importOpening87()&&!p.asia;
  const keep=prefer?realImport87(p)?.team===a.team:p.ov>=(p.asia?68:72);
  if((auto||a.team!==S.team)&&!legal(p,a.team,price)&&keep&&price<=a.target*1.22&&(p.asia||importLedger85(a.team).left+(S.y>=2023?10*(p.stint||0):0)-price>=Math.max(0,forLimit(a.team)-importLedger85(a.team).used-1)*85))contract(p,a.team,price,1);
  else end82(p,auto?'부단장 판단':'시장 마감')
 }
}
function form82(p,h){
 let n=rand(1,1000),d=rand(-3,3)+rand(-3,3);
 if(n<=40){h.form='플루크';d=rand(9,15)}
 else if(n<=90){h.form='부진';d=-rand(8,14)}
 else if(n<=175){h.form='호조';d=rand(5,8)}
 else if(n<=245){h.form='슬럼프';d=-rand(5,8)}
 h.swing=d;return d
}
const tools82=p=>P(p)?[['구위','stuff'],['제구','control'],['변화구','breaking'],['무브먼트','movement'],['체력','stamina']]:[['컨택','contact'],['장타력','slug'],['선구안','eye'],['주루','speed'],['수비','field']];
function ceiling82(p){return publicRating85(p)}
function skill82(p,k){
 let v=traits(p)[k],cur=clamp(p.ov+v,25,99);
 return [cur]
}
function replayImports82(pool){
 // Only in the opt-in historical replay era. Never duplicate a player who is active.
 if(S.y<=2027||!S.replay)return;
 const names=new Set([...Object.values(S.teams).flat(),...pool,...S.foreignFree,...S.retired.filter(p=>p.exitYear>=S.y-2)].map(p=>p.name));
 const add=(name,pos,year,asia,id)=>{
  if(names.has(name))return false;
  names.add(name);
  let key='visit'+S.y+'_'+id,h=stable({id:key},'intl'+S.salt);
  let ov=(asia?65:67)+h%(asia?12:16);
  let p=person(key,name,pos,24+(h>>>9)%9,ov,ov+3+(h>>>15)%6,true);
  Object.assign(p,{asia,origin:asia?'아시아':'KBO',classYear:year,replay:true,ageEstimated:true});
  if(asia)p.usd=20;
  pool.push(p);return true
 };
 let need=[12,18],start=2000+(S.y-2028)%26;
 let db=people.filter(z=>z[3]&&z[4].length).sort((a,b)=>(a[4][0][0]-start+26)%26-(b[4][0][0]-start+26)%26);
 for(let [id,name,,,a] of db){
  let [yr,,pos]=a[0],i=+P({pos});
  if(need[i]&&add(name,pos,yr,false,id))need[i]--;
  if(!need[0]&&!need[1])break
 }
 asiaPool.forEach((n,i)=>add(n,['SP','SP','SP','RP','RP','RP','SP','IF','RP','SP'][i],2026,true,'aq'+i))
}
