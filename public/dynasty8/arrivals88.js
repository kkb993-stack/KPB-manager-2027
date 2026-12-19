'use strict';
// Identities scheduled for a draft may be present under a local event key.
// Preserve the user's draft and every subsequent signing, release and retirement.
const scheduledIds88=new Map();
for(const [y,list] of Object.entries(classes))for(const [i,row] of list.entries()){
 const key=row[5]||'d'+y+'_'+i,id=events83[key]?.[2]||key;
 scheduledIds88.set(id,Math.max(+y,scheduledIds88.get(id)||0))
}
// For Go Ji-haeng (73732) the season file starts after his April trade.
const reentry88={
 '62349':[2012,"WO","해외파 특별 지명"],
 '62761':[2012,"HH","특례 입단"],
 '63111':[2013,"LG","해외파 특별 지명"],
 '64086':[2015,"HH","육성 계약"],
 '72195':[2002,"LG","해외 출신 입단"],
 '73168':[2003,"LG","해외 출신 입단"],
 '73540':[2003,"LT","해외 출신 입단"],
 '73732':[2003,"HH","해외 출신 입단"],
 '73830':[2003,"SK","지명권 보유"],
 '75799':[2005,"HH","해외 복귀"],
 '77257':[2007,"BE","해외파 특별 지명"],
 '77591':[2007,"LT","해외파 특별 지명"],
 '77623':[2007,"HT","해외파 특별 지명"],
 '78232':[2008,"BE","지명권 보유"],
 '78543':[2007,"LT","육성 계약"],
 '78640':[2008,"HT","지명권 보유"],
 '79720':[2009,"HH","해외 출신 입단"],
 '92704':[2002,"HH","해외 복귀"],
 '93147':[2002,"LG","해외 복귀"]
};
function addWinterClass88(){
 if(!S.data88||S.y>2026||S.joinYear88===S.y)return;
 const y=S.y,initialYear=y===S.startYear;S.joinYear88=y;S.classNews88=[];
 for(const {p,team,back,from} of S.military88||[]){
  if(y!==back||!S.teams[team]||all().some(a=>identityKey84(a)===identityKey84(p)))continue;
  Object.assign(p,{age:p.age+(back-from),status:'signed',oldTeam:team,signedYear:y,years:1,origin:'군 복무 복귀',stay:0});
  S.teams[team].push(p);
  S.classNews88.push([team,p.id,p.name,p.origin])
 }
 if(S.military88)S.military88=S.military88.filter(x=>x.back>y);
 const reserved=new Set([...S.used,...all().flatMap(p=>[p.id,identityKey84(p)]),...(S.draft?.founders87||[]).map(identityKey84)]);
 const signed=(id,name,t,pos,origin,grade,birth,development)=>{
  if(!pos||!S.teams[t]||reserved.has(id)||!name||!birth||birth>y-16||birth<y-48)return;
  if(grade==null||!Number.isFinite(grade)||retiredBy88.some(r=>r[1]===id&&r[0]<=y))return;
  const age=y-birth;
  const p=source82(person(id,name,pos,age,grade,grade+(age<=26?12:4)));
  Object.assign(p,{age,ageEstimated:false,oldTeam:t,origin,opening88:true,signedYear:y,school:schoolMap.get(id)||highSchool87.get(id)||p.school||''});
  if(development){
   Object.assign(p,{undrafted:true,draftYear:y,salary:S.data89?floor89():.3,uncertainty:10});
   seedTalent85(p,'undrafted',9)
  }else seedTalent85(p,'return');
  arrivalRating88(p);
  S.teams[t].push(p);S.used.push(id);reserved.add(id);
  if(initialYear)S.notes88.push([t,name,origin]);
  else S.classNews88.push([t,id,name,origin])
 };
 for(const z of people){
  const [id,name,birth,foreign,rows]=z;
  if(foreign||reserved.has(id)||scheduledIds88.get(id)>=S.startYear)continue;
  const walk=walkOnBook88[id];
  const enrolled=walk?.[0]===y;
  if(initialYear&&!enrolled)continue;
  const current=rows.filter(r=>r[0]===y&&S.teams[r[1]]).sort((a,b)=>b[3]-a[3]);
  if(!enrolled&&!current.length)continue;
  // The first known KBO appearance is an opportunity, not a second career.
  if(rows.some(r=>r[0]>=S.startYear&&r[0]<y))continue;
  const earlier=rows.filter(r=>r[0]<S.startYear).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
  const reentry=reentry88[id]?.[0]===y?reentry88[id]:null;
  const t=enrolled?walk[1]:reentry?.[1]||current[0][1];
  if(!S.teams[t])continue;
  let pos=walk?.[2]||earlier?.[2]||rows[0]?.[2];
  if(current.length){
   const pr=baseline[y]?.['p'+id],br=baseline[y]?.['b'+id];
   const arm=!!pr&&(!br||!br[5]||pr[0]>br[5]);
   if(arm){
    const prior=extraRecord87(id,y,true);
    pos=prior.startShare!=null?(prior.startShare>=.5?'SP':'RP'):current.find(q=>P({pos:q[2]}))?.[2]||'RP'
   }else{
    const row=current.find(q=>!P({pos:q[2]}))||current[0];
    const verified=entryRow87(id,rows,row);
    pos=br&&!pr&&P({pos:verified})?'B':verified
   }
  }
  if(pos==='B')pos=missingField87(id,y,t)||'IF';
  const skill=observed87(id,P({pos}),y);
  const exposure=skill?clamp(Math.max(skill.size/(pos==='SP'?155:P({pos})?60:480),P({pos})?skill.g/65:0),0,1):0;
  const floor=earlier?clamp(earlier[3]-Math.max(0,y-earlier[0]-1),48,74):enrolled?51:55;
  const signal=P({pos})?-(skill?.er||0)*3.5:(skill?.contact||0)*92+(skill?.iso||0)*35;
  const readiness=clamp(Math.round(floor*(1-exposure)+(73+clamp(signal,-6,9))*exposure+rand(-2,2)),45,84);
  signed(id,name,t,pos,reentry?.[2]||(enrolled?'육성 계약':earlier?'선수단 복귀':'1군 합류'),readiness,birth,!!enrolled)
 }
 // Six first-team debuts in the 2026 supplement lack a row in the older ledger.
 for(const [id,[year,t,pos]] of Object.entries(walkOnBook88)){
  if(year!==y||master.has(id)||reserved.has(id)||scheduledIds88.get(id)>=S.startYear)continue;
  const record=form26Data87.entries[id];if(!record)continue;
  signed(id,record[0],t,pos,'육성 계약',51+rand(-2,2),record[1],true)
 }
 if(initialYear||y===2013||y===2015)for(const p of all()){
  const id=identityKey84(p),walk=walkOnBook88[id];
  const route=reentry88[id];
  if(route?.[0]===y&&S.teams[route[1]]?.includes(p)&&!walk&&!p.draftYear&&!p.replay){
   p.origin=route[2];
   arrivalRating88(p)
  }
  if(walk&&walk[0]===y&&p.status==='signed'&&!p.foreign&&!p.draftYear&&!p.replay){
   Object.assign(p,{draftYear:y,undrafted:true,origin:'육성 계약',salary:S.data89?floor89():.3,uncertainty:10});
   seedTalent85(p,'undrafted',9)
  }
 }
 if(!initialYear&&y===2026){
  for(const [id,t] of Object.entries(form26Data87.team)){
   const p=form26Data87.entries[id];
   if(!p||master.has(id)||reserved.has(id)||scheduledIds88.get(id)>=S.startYear)continue;
   if(id.startsWith('56')&&id!=='56708'&&id!=='56709')continue;
   const pos=entry26Role87(id,p[2]);
   const line=observed26_87(id,P({pos}));
   const weight=Math.min(1,(line?.size||0)/(pos==='SP'?150:P({pos})?55:435));
   signed(id,p[0],t,pos,'1군 합류',Math.round(55+18*weight),p[1],false)
  }
 }
}
function routeNote88(p){
 if(p.foreign||p.replay||!S.data88)return '';
 const id=identityKey84(p),walk=walkOnBook88[id];
 if(walk&&walk[0]<=S.y&&(walk[0]<S.startYear||p.undrafted&&p.draftYear===walk[0])){
  return walk[0]+'년 '+short(walk[1],walk[0])+' 육성 계약'
 }
 const entry=reentry88[id];
 if(entry&&entry[0]<=S.y&&(entry[0]<S.startYear||p.origin===entry[2])&&!p.draftYear){
  return entry[0]+'년 '+short(entry[1],entry[0])+' · '+entry[2]
 }
 return ''
}
function arrivalsNote88(){
 if(S.joinYear88!==S.y||!S.classNews88?.length)return '';
 const list=S.classNews88.slice().sort((a,b)=>Number(b[0]===S.team)-Number(a[0]===S.team));
 const lines=list.map(([t,id,name,kind])=>'<li>'+btn(esc(name),'profile',id,'plain')+'<span>'+esc(short(t))+'</span><small>'+esc(kind)+'</small></li>').join('');
 return '<details class="winter88 milestones88"><summary>선수단 합류 <span>'+esc(short(S.team))+' '+list.filter(r=>r[0]===S.team).length+'명 · 리그 '+list.length+'명</span></summary><ol>'+lines+'</ol>'+
  '<p>확인된 육성 계약과 복귀, 첫 1군 기록을 기준으로 합류한 선수입니다. 실제 계약 시점과 차이가 있을 수 있습니다.</p></details>'
}
