'use strict';
// In later winters the career owns the draft order. Match the original rights
// holder and round in that order, including repeated picks within a round.
// Store only draft keys. They survive JSON round trips and avoid name collisions.
function alignTimeline89(d,rows){
 const slots=new Map();
 for(const {team,round,id} of rows){
  const k=team+'/'+round;
  if(!slots.has(k))slots.set(k,[]);
  slots.get(k).push(id)
 }
 d.guide86=d.queue.map(([team,round])=>slots.get(team+'/'+round)?.shift()||null);
 const unassigned=[...slots.values()].flat();
 if(unassigned.length)d.unmatched89=Object.fromEntries(rows.filter(x=>unassigned.includes(x.id)).map(x=>[x.id,x.team]))
}

// Keep the existing board, its contracted players, and all team rights intact.
// A saved draft that already started finishes under its original rules.
function canOpenDraft91(){
 const d=S?.draft;
 return !!(S?.data87&&S.phase==='off'&&!S.pending&&!S.receiving&&!S.mid86&&d&&!d.open91&&
   !d.done&&d.pick===0&&!d.history.length&&d.queue.length&&d.players.length)
}
function setOpenDraft91(enabled=true){
 if(!S?.data87)return false;
 S.open91=!!enabled;
 if(!enabled||!canOpenDraft91())return 'next';
 openBoard91(draft());
 return 'now'
}
function openBoard91(d){
 if(d.open91||d.pick||d.history.length)return;
 const year=S.y;
 const founder=founder87(year);
 const expansion=year===2012||year===2013?'NC':year===2014||year===2015?'KT':null;
 const order=d.order.slice();
 if(founder&&!order.includes(founder))order.push(founder);
 const line=d.queue.map(([team,r],i)=>({team,r,i,stage:pickInfo87(i).stage87}));
 // Two founding priority slots retain their position at the front of the
 // draft. They now permit any remaining player and count in the overall order.
 const priority=line.filter(s=>s.stage==='우선 지명');
 const local=line.filter(s=>s.r===0&&!priority.includes(s));
 const regular=line.filter(s=>s.r>0);
 const lead=[];
 // Turn the former regional slots into national rounds. If a team had no
 // local pick, bring its final regular slot forward instead of gifting a pick.
 // Scout/AI preferences remain in their original order within that team.
 while(local.length){
  for(const team of order){
   let slot=local.findIndex(s=>s.team===team);
   if(slot!==-1)local.splice(slot,1);
   else{
    slot=regular.findLastIndex(s=>s.team===team&&!s.stage);
    if(slot===-1)continue;
    regular.splice(slot,1)
   }
   lead.push(team)
  }
  // Old or imported boards may contain a franchise no longer in d.order.
  for(const s of local.slice())if(!order.includes(s.team)){
   lead.push(s.team);local.splice(local.indexOf(s),1)
  }
 }
 const rights=[],stages={};
 const add=(team,r,stage)=>{
  if(stage)stages[rights.length]=stage;
  rights.push([team,r])
 };
 for(const s of priority)add(s.team,1,s.stage);
 const depth=new Map();
 for(const t of lead){depth.set(t,(depth.get(t)||0)+1);add(t,depth.get(t))}
 const offset=Math.max(0,...depth.values());
 // Historical expansion boards normally override the simulated standings.
 // In a continued career sort each ordinary round by last year's finish,
 // retaining the special slots after the same rounds as before.
 if(founder&&year>S.startYear){
  const rank=s=>s.stage?Infinity:order.indexOf(s.team)*(snakeRound87(year,s.r)?-1:1);
  const round=s=>s.stage&&expansion==='NC'?2:s.r;
  regular.sort((a,b)=>round(a)-round(b)||rank(a)-rank(b)||a.i-b.i)
 }
 for(const s of regular){
  const round=s.stage==='특별 지명'&&expansion==='NC'?2:s.r;
  add(s.team,round+offset,s.stage)
 }
 if(d.guide86){
  const byTeam=new Map();
  for(const {team,i} of line){
   if(!byTeam.has(team))byTeam.set(team,[]);
   byTeam.get(team).push(d.guide86[i])
  }
  d.guide86=rights.map(([t])=>byTeam.get(t).shift()??null)
 }
 d.queue=rights;
 d.stages91=stages;
 d.rounds=Math.max(0,...rights.map(q=>q[1]));
 d.open91=true
}
function draftRoute89(p){
 // Entries from the earlier two-way pathway table carry a local draft key.
 if(S.y===2001&&!p.replay&&events83[p.id]?.[2]===p.sourceId){
  if(p.sourceId==='71564'||p.sourceId==='77463')return '1B';
  if(p.sourceId==='51817')return 'OF'
 }
 return p.openingChoice87
}
function draftDecision89(pool,team,style){
 const d=draft(),target=recordedPick86(pool);
 let shortlist=pool;
 if(S.timeline89&&d.guide86){
  if(target){
   // If a GM passes on a first-rounder, subsequent rounds can reconsider
   // that player on ordinary scouting merit, without peeking at potential.
   const passed=d.history.filter(x=>x.round<=1&&x.round<turn()[1]&&x.source89==='manual')
    .map(x=>d.guide86[x.no-1]).filter(Boolean);
   if(!passed.length)return {p:target,recorded:true};
   shortlist=pool.filter(p=>p===target||passed.includes(p.id))
  }else if(!d.guide86[d.pick]&&d.unmatched89){
   // Only a slot with no assignment gets this treatment. A nominated player
   // already selected by another club means we scout the full legal pool.
   const loose=pool.filter(p=>Object.hasOwn(d.unmatched89,p.id));
   const local=loose.filter(p=>d.unmatched89[p.id]===team);
   shortlist=local.length?local:loose.length?loose:pool
  }
 }else if(target)return {p:target,recorded:true};
 const p=bestPick(shortlist,team,style);
 return {p,recorded:!!target&&target===p}
}
function pickSource89(x){
 if(!x.ai)return ' · 직접 지명';
 return x.source89==='recorded'?' · 당시 지명 우선':x.source89==='scout'?' · 스카우트 선택':' · 위임 지명'
}
