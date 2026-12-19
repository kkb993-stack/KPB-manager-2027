'use strict';
// Budgets are a game model in separate accounts. Domestic fees never use import funds.
// Regular imports use ten-thousand USD units. The Asian quota has its own account.
function importLedger85(t=S.team,addition=null){
 const roster=addition?S.teams[t].concat(addition):S.teams[t];
 const regular=roster.filter(p=>p.foreign&&!p.asia),asian=roster.filter(p=>p.foreign&&p.asia);
 const slots=forLimit(t),swap=S.swap86?.y===S.y&&S.swap86.team===t?S.swap86:null;
 const limit=S.y>=2023?400+10*(sum(regular,p=>p.renewals||0)+(swap?.credit||0)):slots*135;
 const asiaLimit=S.y>=2026?20+10*sum(asian,p=>p.renewals||0):0;
 const spent=sum(regular,dollars)+(swap?.fee||0),asiaSpent=sum(asian,dollars);
 return {slots,used:regular.length,limit,spent,left:limit-spent,asiaLimit,asiaSpent,asiaUsed:asian.length,
  cost:S.data89?money89((spent+asiaSpent)*.13):one(sum(regular.concat(asian),p=>p.salary)+(swap?.fee||0)*.13),capacity:S.data89?money89(.13*(limit+asiaLimit)):one(.13*(limit+asiaLimit))}
}
function importMax85(p,t){
 const prior=p.oldTeam===t?p.stint||0:0;
 if(p.asia)return 20+10*prior;
 const fund=importLedger85(t);
 return Math.max(0,Math.min(fund.left+(S.y>=2023?10*prior:0),prior||S.y<2019?350:100))
}
function regularGameLimit85(t){
 if(S.y<2003||S.y>=2014&&S.y<2020)return forLimit(t)-1;
 return forLimit(t)
}
// In a new start, midseason replacements are not all exclusive renewal targets.
// The previous season's usage is an estimate of who still has an offer.
function classifyImports85(){
 for(const t of ids()){
  const players=S.foreignFree.filter(p=>!p.asia&&p.retention?.team===t);
  if(players.length<=forLimit(t))continue;
  const time=p=>baseline[S.y-1]?.[(P(p)?'p':'b')+p.id]?.[0]||0;
  const score=p=>p.ov+Math.min(14,time(p)/(P(p)?2:8));
  const order=players.sort((a,b)=>score(b)-score(a)),kept=[];
  for(const p of order){
   if(kept.length<forLimit(t)&&(S.y<2014||kept.filter(q=>P(q)===P(p)).length<forLimit(t)-1)){kept.push(p);continue}
   p.lastClub85=t;p.openMarket85=true;p.oldTeam=null;p.stint=0;
   delete p.retention;delete p.released;delete p.usd
  }
 }
}
// Limited alternative-history return offers. Only players with a previous KBO record, no
// current save identity, and no data after this career's opening season enter this list.
function returnMarket85(pool,held){
 if(S.y>2027)return;
 const year=S.startYear||S.y;
 const names=new Set(pool.map(p=>p.name));
 for(const p of all())if(p.foreign)names.add(p.name);
 const rows=[];
 for(const z of people){
  if(!z[3]||held.has(z[0])||names.has(z[1])||!z[2]||S.y-z[2]>36||S.y-z[2]<22)continue;
  const past=z[4].filter(r=>r[0]<year-1&&r[0]>=S.y-5).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
  if(!past||z[4].some(r=>r[0]===year-1)||pool.some(p=>p.id===z[0]))continue;
  const score=stable({id:z[0]},'return'+S.salt+S.y);
  rows.push({z,past,score})
 }
 for(const role of [false,true]){
  let need=(role?14:8)-pool.filter(p=>!p.retention&&!p.asia&&P(p)===role).length;
  for(const {z,past,score} of rows.sort((a,b)=>a.score-b.score)){
   if(need<=0)break;
   if(P({pos:past[2]})!==role||names.has(z[1]))continue;
   const ov=clamp(past[3]-(S.y-past[0])*2+score%7-3,60,81);
   const p=person(z[0],z[1],past[2],S.y-z[2],ov,ov+3,true);
   Object.assign(p,{origin:'KBO',return85:true,status:'free',oldTeam:null});
   names.add(p.name);pool.push(p);need--
  }
 }
}
function importBid85(p,t){
 const max=importMax85(p,t),ask=asking(p,t);
 const regular=importLedger85(t);
 const later=p.asia?0:Math.max(0,regular.slots-regular.used-1);
 const price=Math.min(ask,max,Math.max(0,max<100?max:Math.max(100,regular.left-later*85)));
 if(!legal(p,t,price))return price;
 return null
}
function fillImports85(t,pool,notes=[]){
 for(const p of [...(typeof importOrder87==='function'?importOrder87(pool,t):pool)]){
  const fund=importLedger85(t);
  if(fund.used>=fund.slots&&(S.y<2026||fund.asiaUsed))break;
  if(p.retention||p.asia&&fund.asiaUsed||!p.asia&&fund.used>=fund.slots)continue;
  const price=importBid85(p,t);
  if(price==null)continue;
  contract(p,t,price,1);pool.splice(pool.indexOf(p),1);
  notes.push(p.name+' 영입 · '+cashUSD86(price))
 }
}
function freezeRights85(){
 // Only actual FA entrants are included. Free releases do not consume a quota.
 S.rights85=S.free.filter(p=>p.group&&p.marketYear===S.y&&p.oldTeam).map(p=>({
  id:p.id,name:p.name,group:p.group,team:p.oldTeam,pos:p.pos,ask:asking(p)
 }))
}
function internalList85(){
 const rows=(S.rights85||[]).filter(x=>x.team===S.team);
 const seen=new Set(rows.map(x=>x.id));
 const list=rows.slice();
 for(const p of S.free)if(p.group&&p.oldTeam===S.team&&!seen.has(p.id)){
  list.push({id:p.id,name:p.name,pos:p.pos,team:S.team,group:p.group,ask:asking(p)});seen.add(p.id)
 }
 for(const t of ids())for(const p of S.teams[t])if(!seen.has(p.id)&&p.deal?.y===S.y&&p.deal?.from===S.team&&p.deal.group){
  list.push({id:p.id,name:p.name,pos:p.pos,team:S.team,group:p.deal.group});seen.add(p.id)
 }
 return list.map(x=>{
  const p=S.free.find(q=>q.id===x.id&&q.group);
  const team=ids().find(t=>S.teams[t].some(q=>q.id===x.id));
  const off=S.exits86?.find(a=>a.y===S.y&&a.id===x.id);
  return {...x,p,current:team,status:off?off.league+' 이적':team===S.team?'잔류':team?short(team)+' 이적':S.talks?.[x.id]?.closed?'결렬':
    S.talks?.[x.id]?.counter?'역제안':S.phase==='off'?'협상 대기':'미계약'}
 })
}
function availableFA85(p){return !!p.group&&p.status==='free'}
function nextService85(p){
 return Math.max(0,faNeeds(p)-(p.service||0))
}
function nextFA85(){
 return own().filter(p=>!p.foreign&&p.years<=1&&nextService85(p)<=1&&p.age<41)
  .sort(byOV)
}
function importSummary85(){
 const f=importLedger85();
 return '일반 외국인 '+f.used+'/'+f.slots+'명 · 잔액 '+cashUSD86(f.left)+(f.asiaLimit?' · 아시아 '+f.asiaUsed+'/1명':'')
}
// Registration days are unavailable before the first record year. Estimate only on
// creation, never recompute accrued service or change a live contract on load.
function estimateService85(){
 const history=new Map();
 for(const [year,entries] of Object.entries(openings85))if(+year<S.y)
  for(const [,id] of entries)history.set(id,[+year,(history.get(id)?.[1]||0)+1]);
 if(S.y>2025)for(const id of modernFA85[2025])history.set(id,[2025,(history.get(id)?.[1]||0)+1]);
 for(const p of Object.values(S.teams).flat().concat(S.free)){
  if(p.foreign)continue;
  const last=history.get(p.id);
  if(last){
   p.faCount=Math.max(p.faCount||0,last[1]);p.service=Math.min(p.service,S.y-last[0]);
   if(p.service>=4&&!p.group)p.service%=4;
  }else{
   const need=faNeeds(p);
   if(p.service===S.y-2000&&p.age>p.service+20){
    p.service+=clamp(p.age-p.service-20,0,13);
    p.serviceEstimated85=true
   }
   if(p.service>=need&&!p.group){
    p.faCount=1;p.service=(p.service-need)%4;p.serviceEstimated85=true
   }
  }
  if(p.group)p.service=Math.max(faNeeds(p),p.service);
  else startingService85(p)
 }
}
// Reserve list and bench pay moves with playing time. Multi-year guarantees stay intact.
function renewSalary85(p){
 const h=p.last||{},usage=P(p)?Math.max((h.g||0)/42,(h.ip||0)/110):Math.max((h.g||0)/110,(h.pa||0)/420);
 const ratio=.21+.79*clamp(usage,0,1);
 if(S.data89)return money89(floor89()+(salary(p.ov)-floor89())*ratio);
 return one(Math.max(.3,.3+(salary(p.ov)-.3)*ratio))
}
// The 28 eligible players include those who declined. IDs avoid KT/Lotte Kim Sang-su,
// KT/Doosan Kim Min-hyeok and KT/LG Kim Min-su collisions. No transfers are scripted.
// https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=12242
const eligible2027ids85=new Set('69446 65586 62404 65048 61666 79402 64504 64004 64166 78122 65653 79365 66108 67266 76232 79231 62869 60558 50854 63963 67703 78288 61895 76802 62895 62802 76812 76267'.split(' '));
const modernFA85={
 2025:'62754 63950 78168 62234 61404 65320 77263 79240 65056 73117 64006 73211 75847 63543 62528 62700 77211 63959 62934 60336'.split(' '),
 2026:'76290 62415 65769 77532 62360 60146 74540 66606 68050 78548 76313 76430 77637 65665 63342 63722 64646 72443 66291 67263 66209'.split(' ')
};
function startingService85(p){
 if(p.group||p.foreign)return;
 const need=faNeeds(p);
 const next=S.y===2026?eligible2027ids85.has(p.id):modernFA85[S.y+1]?.includes(p.id)||openings85[S.y+1]?.some(row=>row[1]===p.id);
 if(next)p.service=Math.max(need-1,p.service);
 else if(S.y===2026&&p.service>=need-1)p.service=need-2
}
// Club funds cover only the shortfall for compulsory rookie commitments.
// Freeze the decision at the opening of the market so later spending cannot increase it.
function reserveRookies85(){
 if(S.phase!=='off'||S.rookieFund85!=null)return;
 const need=draftReserve84();
 // Mandatory renewals can already exceed a small-market club's base
 // allocation. Cover that deficit once, then ring-fence the rookie class.
 // This leaves no discretionary room until the club frees salary.
 const aid=S.data87?Math.max(0,need-finances().cash):Math.min(need,Math.max(0,need-finances().cash));
 S.rookieFund85=aid>.001?aid:0
}
