'use strict';
// Batting seasons that have an ID and club in the ledger but no season row
// in people. A handful of defensive innings supports a group, not a starter.
const missingFieldIndex87=new Map();
{
 const add=(id,t,y,...roles)=>roles.forEach((role,i)=>{
  if(role)missingFieldIndex87.set(id+'/'+t+'/'+(y+i),role)
 });
 add(93626,'HT',2002,'LF'); // 이대진
 add(74215,'BE',2004,'IF','IF','3B','3B'); // 윤석민
 add(77466,'SS',2017,'1B','1B'); // 최원제
 add(78536,'LT',2012,'1B',null,null,'1B'); // 김대우
 add(77869,'SK',2009,'OF'); // 김기현
 add(60860,'SK',2014,'C'); // 김정훈
 add(61962,'SK',2013,'OF'); // 김정후 (김경근)
 add(64793,'HH',2014,'C'); // 김민수
 add(64793,'SS',2017,'C');
 add(64793,'SS',2023,'C','C');
 add(65040,'KT',2015,'IF'); // 김태훈
 add(65040,'KT',2020,'OF','RF');
 add(65707,'HH',2015,'3B','3B'); // 주현상
 add(67504,'LT',2019,'3B','3B','2B'); // 김민수 (김정율)
 add(65109,'LG',2017,'SS','SS','3B','3B'); // 백승현
 add(67644,'HT',2017,'C'); // 이정훈
 add(67644,'LT',2023,'LF','DH');
 add(67539,'LT',2017,'C','C','C'); // 나균안
 add(65522,'LT',2020,'C'); // 김강현
 add(50357,'WO',2020,'LF','LF'); // 박주홍
 add(51359,'WO',2024,'RF','CF'); // 장재영
 add(51417,'SS',2021,'OF') // 김현준
}
function missingField87(id,y,t){
 return missingFieldIndex87.get(id+'/'+t+'/'+y)
}
// Only for missing players when creating a new career. Resolve the real club
// and season before constructing a synthetic prior-year rating in fromDB.
function entryRow87(id,rows,r){
 return rosterRole86({id,pos:r[2],historical86:true},r[0],r[1],rows)
}
// Rebuild the domestic opening pool once. Transactions after that point belong
// to the save. A season appearance confirms a link, not an Opening Day date.
function openingPool87(){
 const y=S.y;
 if(y===2026&&typeof domestic26_87==='function')return domestic26_87();
 if(y!==S.startYear||S.career?.length||!baseline[y]||S.opening87)return;
 const held=new Set([...S.used,...all().flatMap(p=>[p.id,identityKey84(p)])]);
 const draft=new Set(),unlinked=new Set();
 for(const [i,[name,,school,,,key]] of (classes[y]||[]).entries()){
  const local=key||'d'+y+'_'+i,fix=events83[local];
  const id=fix&&fix[0]===name&&fix[1]===school?fix[2]:key;
  if(id)draft.add(id);else unlinked.add(name)
 }
 const count={};S.opening87=count;
 for(const z of people){
  const [id,name,birth,foreign,rows]=z;
  if(foreign||held.has(id)||draft.has(id))continue;
  const previous=rows.filter(r=>r[0]<y).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
  if(!previous&&unlinked.has(name)&&!distinctOpening87(y,id,name))continue;
  const clubs=new Set(rows.filter(r=>r[0]===y&&S.teams[r[1]]).map(r=>r[1]));
  const pitch=baseline[y]['p'+id],bat=baseline[y]['b'+id];
  if(!pitch&&!bat)continue;
  // A pitcher's zero-PA batting appearance can have the same game count as
  // the pitching line. Compare actual plate appearances, not games played.
  const arm=!!pitch&&(!bat||!bat[5]||pitch[0]>bat[5]);
  const extra=extraRecord87(id,y,arm);
  if(!clubs.size&&S.teams[extra.team])clubs.add(extra.team);
  if(clubs.size!==1)continue;
  const [t]=clubs;
  const line=rows.filter(r=>r[0]===y&&r[1]===t).sort((a,b)=>b[3]-a[3])
   .map(r=>entryRow87(id,rows,r)).find(pos=>P({pos})===arm);
  const prior=previous&&entryRow87(id,rows,previous);
  const pos=arm?(extra.startShare!=null?extra.startShare>=.5?'SP':'RP':line||'RP'):
    line||missingField87(id,y,t)||(prior&&!P({pos:prior})?prior:'DH');
  // Prior service is computed from earlier seasons alone. Infer readiness from
  // workload, with shrinkage toward the prior or the depth-player baseline.
  const volume=arm?(extra.ip||0):bat[5];
  const exposure=Math.min(1,volume/(arm?pos==='SP'?150:55:435));
  const base=previous?clamp(previous[3],52,81):55;
  const grade=clamp(Math.round(base*(1-.78*exposure)+(56+18*exposure)*.78*exposure),50,81);
  const p=fromDB(z,[y-1,t,pos,grade]);
  if(held.has(identityKey84(p))||draft.has(identityKey84(p)))continue;
  p.pos=pos;p.oldTeam=t;p.ov=p.talent85?Math.min(grade,p.pot):grade;p.pot=Math.max(p.ov,p.pot);
  p.salary=salary(p.ov);p.opening87=previous?'return':'entry';
  if(birth&&birth<y-15&&birth>y-50){p.age=y-birth;p.ageEstimated=false}
  S.teams[t].push(p);S.used.push(id);held.add(id);held.add(identityKey84(p));
  count[t]=(count[t]||0)+1
 }
}
function importOpening87(){
 return !!(S.historyFirst86&&S.y===S.startYear&&(baseline[S.y]||S.data87&&S.y===2026)&&!S.career?.length)
}
function realImport87(p){
 if(!p.foreign||p.replay)return;
 if(S.y===2026&&S.data87&&typeof realImport26_87==='function')return realImport26_87(p);
 if(p.asia||!baseline[S.y])return;
 const id=identityKey84(p),z=master.get(id);
 if(!z?.[3]||z[1]!==p.name)return;
 const current=z[4].filter(r=>r[0]===S.y&&S.teams[r[1]]);
 if(!current.length||new Set(current.map(r=>r[1])).size!==1)return;
 const arm=P(p),row=baseline[S.y][(arm?'p':'b')+id];
 if(!row)return;
 const load=arm?extraRecord87(id,S.y,true).ip/150:row[5]/485;
 return {team:current[0][1],load:Number.isFinite(load)?load:0}
}
// Include KBO returnees whose last domestic stint predates the previous season.
function addImports87(pool,held){
 if(S.y!==S.startYear||!baseline[S.y])return;
 const seen=new Set([...held,...pool.map(identityKey84)]);
 for(const z of people){
  const [id,name,birth,foreign,rows]=z;
  if(!foreign||seen.has(id))continue;
  const current=rows.filter(r=>r[0]===S.y).sort((a,b)=>b[3]-a[3])[0];
  const previous=rows.filter(r=>r[0]<S.y).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
  if(!current||!previous)continue;
  const ov=clamp(previous[3]-Math.max(1,S.y-previous[0]),62,84);
  const p=person(id,name,current[2],birth?S.y-birth:31,ov,ov+3,true);
  Object.assign(p,{origin:'KBO',return85:true,ageEstimated:!birth,status:'free',oldTeam:null});
  pool.push(p);seen.add(id)
 }
}
function importOrder87(pool,t){
 if(!importOpening87())return pool;
 return pool.map(p=>{
  const real=realImport87(p);
  const score=!real?0:real.team===t?200+real.load*50:-60;
  return {p,score:score+p.ov}
 }).sort((a,b)=>b.score-a.score).map(x=>x.p)
}
