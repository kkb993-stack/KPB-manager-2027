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
