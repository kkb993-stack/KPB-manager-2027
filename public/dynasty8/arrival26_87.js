'use strict';
// 2026 professional profile, Korean name, school, original team and year.
// Keep the original save key. Several players share a name with another pick.
const draft26Links87=[
 [2020,97,"김범준","충암고",9,"HH","50710"],
 [2021,35,"조건희","서울고",3,"LG","51163"],
 [2021,70,"이준기","경기상고",7,"HH","51702"],
 [2022,84,"한승연","전주고",8,"HT","52628"],
 [2022,30,"유민","배명고",3,"HH","52765"],
 [2022,21,"김도현","백송고",2,"SK","52844"],
 [2023,106,"강민균","홍익대",11,"LG","53103"],
 [2023,32,"김기준","경북고",4,"LT","53540"],
 [2023,70,"최원준","청담고",8,"HH","53705"],
 [2023,80,"박재규","개성고",9,"HH","53706"],
 [2023,64,"김민준","북일고",7,"SK","53893"],
 [2023,63,"신성호","마산고",7,"NC","53989"],
 [2024,78,"박채울","충암고",8,"WO","54303"],
 [2024,109,"변건우","충암고",11,"SK","54808"],
 [2024,64,"원종해","장충고",7,"NC","54906"],
 [2024,104,"김준원","경북고",11,"NC","54910"],
 [2025,52,"이진용","북일고",6,"SS","55417"],
 [2025,53,"김동현","부산과기대",6,"LT","55502"],
 [2025,93,"김태균","경남고",10,"LT","55507"],
 [2025,84,"엄준현","전주고",9,"HT","55631"],
 [2025,21,"한지윤","경기상고",3,"HH","55767"],
 [2025,31,"배승수","덕수고",4,"HH","55798"],
 [2025,57,"최윤석","전주고",6,"SK","55894"],
 [2025,36,"홍재문","동의과학대",4,"NC","55996"],
 [2019,86,"박지한","개성고",8,"NC","69994"]
];
for(const [y,i,name,school,round,t,id] of draft26Links87){
 const p=classes[y]?.[i],key='d'+y+'_'+i,source=form26Data87.entries[id];
 if(!p||p[0]!==name||p[2]!==school||p[3]!==round||p[4]!==t||p[5]||prospectIds84[key])continue;
 if(source?.[0]!==name||!source[1]||birth83[id]&&birth83[id]!==source[1])continue;
 prospectIds84[key]=[name,school,id];birth83[id]=source[1]
}
const asianIds87=['55348','56719','56823','56415','56911','56011','56548','56632','56218','56348'];
const season26Asia87=new Set([...asianIds87,'54843','56168','56212','56503','56800','56474']);
function importId87(p){
 if(p.id==='castro26'&&p.name==='카스트로')return '56626';
 if(/^aq[0-9]$/.test(p.id)&&asiaPool[+p.id[2]]===p.name)return asianIds87[+p.id[2]];
 return identityKey84(p)
}
function observed26_87(id,arm){
 const z=(arm?form26Data87.pitchers:form26Data87.hitters)[id];
 if(!z)return;
 const [size,g,contact,eye,strike,hitPower]=z;
 if(size<(arm?2:8)||arm&&g<2||contact==null&&!arm)return;
 const data={size,g,contact,eye,strike,hitPower};
 if(arm){
  const [er,fip,close,setup,start]=z.slice(6);
  return {...data,er:clamp(er,-5,7),fip:clamp(fip,-5,7),close,setup,start}
 }
 return {...data,double:z[6],triple:z[7]}
}
function entry26Role87(id,fallback){
 const a=form26Data87.pitchers[id],b=form26Data87.hitters[id];
 if(a&&(!b||a[1]>b[0]))return a[10]>=.5?'SP':'RP';
 return fallback
}
function domestic26_87(){
 const book=form26Data87,y=S.y;
 if(y!==2026||y!==S.startYear||S.career.length||S.opening87||!S.data87)return;
 const held=new Set([...S.used,...all().map(identityKey84)]);
 const first=new Set(Object.entries(events83).filter(([k])=>k.startsWith('d2026_')).map(([,v])=>v[2]));
 const count={};S.opening87=count;
 for(const [id,t] of Object.entries(book.team)){
  const old=master.get(id),extra=book.entries[id];
  if(held.has(id)||first.has(id)||!S.teams[t]||old?.[3]||!old&&!extra)continue;
  if(!old&&id.startsWith('56')&&id!=='56708'&&id!=='56709')continue;
  const past=old?.[4].filter(r=>r[0]<y).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
  // Respect the last verified KBO role even if the player's current club
  // differs from that row (e.g. catcher 64793, Samsung to LG).
  const prior=past?entryRow87(id,old[4],past):extra?.[2];
  const pos=entry26Role87(id,prior??'B');
  const z=old||[id,extra[0],extra[1],0,[]];
  const sample=observed26_87(id,pos==='SP'||pos==='RP');
  const ratio=Math.min(1,(sample?.size||0)/(pos==='SP'?150:pos==='RP'?55:435));
  const grade=clamp(Math.round((past?.[3]||55)*(1-.78*ratio)+(56+18*ratio)*.78*ratio),50,81);
  const p=fromDB(z,[y-1,t,pos,grade]);
  if(held.has(identityKey84(p)))continue;
  p.pos=pos;p.oldTeam=t;p.ov=p.talent85?Math.min(grade,p.pot):grade;p.pot=Math.max(p.ov,p.pot);p.salary=salary(p.ov);
  p.opening87=past?'return':'entry';
  if(z[2]){p.age=y-z[2];p.ageEstimated=false}
  S.teams[t].push(p);S.used.push(id);held.add(id);count[t]=(count[t]||0)+1
 }
}
function imports26_87(pool,held){
 if(S.y!==2026||!S.data87)return;
 const book=form26Data87,seen=new Set([...held,...all().map(importId87)]);
 for(const p of pool){
  const id=importId87(p);seen.add(id);
  if(id===p.id||!book.entries[id])continue;
  p.sourceId=id;p.age=2026-book.entries[id][1];p.ageEstimated=false;
  p.pos=entry26Role87(id,book.entries[id][2])
 }
 for(const [id,t] of Object.entries(book.team)){
  if(seen.has(id)||!S.teams[t])continue;
  const old=master.get(id),extra=book.entries[id];
  if(!old?.[3]&&(!extra||!id.startsWith('56')||id==='56708'||id==='56709'||Object.values(events83).some(x=>x[2]===id)))continue;
  const name=old?.[1]??extra?.[0],birth=old?.[2]??extra?.[1];
  const pos=entry26Role87(id,old?.[4].at(-1)?.[2]??extra?.[2]??'OF');
  const asia=season26Asia87.has(id);
  const sample=observed26_87(id,P({pos}));
  const weight=clamp((sample?.size||0)/(pos==='SP'?155:pos==='RP'?55:500),0,1);
  const base=old?clamp(old[4].at(-1)[3],65,80):67;
  const ov=clamp(Math.round(.4*base+.6*(65+16*weight)),63,83);
  const p=person(id,name,pos,birth?2026-birth:29,ov,ov+4,true);
  Object.assign(p,{origin:asia?'아시아':'KBO',asia,oldTeam:null,status:'free',ageEstimated:!birth,return85:!!old});
  if(asia)p.usd=20;
  pool.push(p);seen.add(id)
 }
}
function realImport26_87(p){
 const id=importId87(p),team=form26Data87.team[id];
 if(!team)return;
 const sample=observed26_87(id,P(p));
 return {team,load:(sample?.size||0)/(P(p)?150:485)}
}
