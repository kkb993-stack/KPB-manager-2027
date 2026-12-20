'use strict';
// Existing-club special selections for the first KBO season of NC and KT.
// New amateur selections and the incoming club's prior class stay separate.
function newcomer91(year){return year===2013?'NC':year===2015?'KT':null}

function eligibleExpansion91(t,year){
 // The list closes before winter. At this point the game has not yet taken
 // FA applications, so exclude players reaching their service-year threshold.
 const before=S.y===year-1;
 return S.teams[t].filter(p=>{
  if(p.foreign||p.status!=='signed'||p.draftYear===year)return false;
  const service=(p.service||0)+(before?p.last?.credit||0:0);
  const guaranteed=before?p.years>1:p.locked===year||p.years>1;
  return guaranteed||service<faNeeds(p)
 })
}
function valueExpansion91(p,t){
 const war=clamp(p.last?.war||0,-2,6);
 return .7*p.ov+.3*publicRating85(p,t)+war*1.4+clamp((29-p.age)*.55,-5,4)
}
function protectExpansion91(list,t){
 const ranked=list.map(p=>[p,valueExpansion91(p,t)+
   (p.plan?.level==='pick'?22:0)+(t===S.team&&S.watch?.includes(p.id)?2:0)]);
 return ranked.sort((a,b)=>b[1]-a[1]).slice(0,20).map(([p])=>p.id)
}
function chooseExpansion91(team,pool){
 // Position scarcity includes previous-year founding picks already enrolled.
 const depth=new Map();
 for(const p of S.teams[team])depth.set(role(p),(depth.get(role(p))||0)+1);
 const ranked=pool.map(p=>{
  const shortage=1-(depth.get(role(p))||0)/(targets[role(p)]||2);
  return [p,valueExpansion91(p,team)+clamp(shortage*5,-4,5)-Math.min(p.salary||0,10)*.35]
 });
 return ranked.sort((a,b)=>b[1]-a[1])[0]?.[0]
}
function applyExpansion91(team){
 const year=S.y;
 if(team!==newcomer91(year)||year<=S.startYear||!S.data88)return false;
 if(S.expansion91?.[year])return true;
 const plan=S.shield91;
 const manual=plan?.year===year&&plan.owner===S.team&&plan.manual&&Array.isArray(plan.ids);
 const result={team,selected:[],manual:!!manual,protected:[],fee:10};
 for(const from of ids()){
  if(from===team)continue;
  const list=eligibleExpansion91(from,year),auto=protectExpansion91(list,from);
  // Honor the submitted list first. A retired/released player may have left
  // between the manager's decision and the expansion ceremony.
  const valid=new Set(list.map(p=>p.id));
  const guard=new Set();
  for(const id of (from===S.team&&manual?plan.ids.concat(auto):auto)){
   if(valid.has(id)&&guard.size<20)guard.add(id)
  }
  if(from===S.team)result.protected=Array.from(guard);
  const p=chooseExpansion91(team,list.filter(p=>!guard.has(p.id)));
  if(!p)continue;
  transfer(p,from,team);
  p.oldTeam=team;
  result.selected.push({from,id:p.id,name:p.name,pos:p.pos,fee:10});
  log(short(team)+' 특별지명 · '+p.name+' ('+short(from)+') · 보상금 10억')
 }
 (S.expansion91??={})[year]=result;
 delete S.shield91;
 return true
}

function guardExpansion91(){
 const year=S.y+1,team=newcomer91(year);
 if(S.phase!=='result'||!S.data88||!team||S.teams[team]||S.expansion91?.[year])return false;
 if(S.shield91?.year===year&&S.shield91.owner===S.team&&S.shield91.ready)return false;
 const list=eligibleExpansion91(S.team,year).sort((a,b)=>valueExpansion91(b,S.team)-valueExpansion91(a,S.team));
 const limit=Math.min(20,list.length),valid=new Set(list.map(p=>p.id));
 const saved=S.shield91;
 const ids=saved?.year===year&&saved.owner===S.team&&Array.isArray(saved.ids)?
  [...new Set(saved.ids.filter(id=>valid.has(id)))].slice(0,limit):protectExpansion91(list,S.team);
 S.shield91={year,owner:S.team,ids};
 const top='<div class="x91lead"><b>'+year+' 시즌 · '+esc(clubName(team,year))+' 1군 합류</b>'+
 '<p>우리 구단에서 보호한 20명을 제외하고 '+short(team)+'가 한 명을 지명합니다. 지명되면 계약이 승계되고 구단은 보상금 10억 원을 받습니다.</p></div>';
 const card=p=>'<button class="x91player" type="button" data-x91="'+esc(p.id)+'" aria-pressed="'+ids.includes(p.id)+'">'+
  '<span class="x91name">'+esc(p.name)+(p.plan?.level==='pick'?' ★':'')+'<small>'+esc(p.pos)+' · '+p.age+'세</small></span>'+
  '<span class="x91metric">현재 '+Math.round(p.ov)+'<small>WAR '+(p.last?.g?fmt(p.last.war||0):'–')+'</small></span>'+
  '<b>'+(ids.includes(p.id)?'보호':'미보호')+'</b></button>';
 dlg('특별지명 보호 명단','<section class="x91">'+top+
  '<p>부단장 추천으로 시작합니다. 보호를 해제한 뒤 다른 선수를 누르세요. ★ 단장 픽</p>'+
  '<div class="x91bar"><strong aria-live="polite"></strong><button type="button" data-x-action="reset">추천 복원</button></div>'+
  '<div class="x91list">'+list.map(card).join('')+'</div>'+
  '<small>외국인과 FA 자격 예정자는 제외합니다. 은퇴·방출로 빈자리가 생기면 부단장이 보완합니다.</small>'+
  '<div class="x91actions"><button type="button" data-x-action="auto">부단장에게 맡기기</button>'+
  '<button type="button" class="primary" data-x-action="submit">명단 제출</button></div></section>');
 const panel=modal.querySelector('.x91'),state=S.shield91;
 const draw=()=>{
  const n=state.ids.length;
  panel.querySelector('strong').textContent='보호 '+n+' / '+limit+'명';
  panel.querySelector('[data-x-action="submit"]').disabled=n!==limit;
  for(const b of panel.querySelectorAll('[data-x91]')){
   const on=state.ids.includes(b.dataset.x91);
   b.setAttribute('aria-pressed',String(on));
   b.querySelector('b').textContent=on?'보호':'미보호';
   b.disabled=!on&&n===limit
  }
 };
 draw();
 panel.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button||button.disabled||S?.shield91!==state||state.ready||S.phase!=='result'||S.y+1!==year)return;
  const id=button.dataset.x91,action=button.dataset.xAction;
  if(id&&valid.has(id)){
   if(state.ids.includes(id))state.ids=state.ids.filter(q=>q!==id);
   else if(state.ids.length<limit)state.ids.push(id);
  }else if(action==='reset')state.ids=protectExpansion91(list,S.team);
  else if(action==='submit'||action==='auto'){
   if(action==='submit'&&state.ids.length!==limit)return;
   const next=document.querySelector('button[data-do="next"][data-key=""]:not(:disabled)');
   if(!next)return;
   state.ready=true;
   state.manual=action==='submit';
   close();
   next.click();
   return
  }else return;
  draw();save()
 });
 return true
}
