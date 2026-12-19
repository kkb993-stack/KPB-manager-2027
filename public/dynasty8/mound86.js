'use strict';
// Only the tools used in games change. Saved ratings, scouting and career history stay intact.
function legacyWeight86(p){
 if(p.replay||p.editor85||p.marketScout85!=null||p.draftYear!==2006||S.y<2006||S.y>=2010||
    String(p.sourceId||p.id)!=='76715'||p.name!=='류현진'||p.school!=='동산고'||!P(p))return 0;
 // Fade the missing draft profile as the saved career develops.
 return (2010-S.y)/4
}
function moundReady86(p){
 const weight=legacyWeight86(p);
 if(!weight)return p.ov;
 const rookie={...p};
 earlyTools85(rookie);
 return p.ov+Math.max(0,rookie.ov-p.ov)*weight
}
function moundTools86(p,q){
 if(!P(p))return q;
 const legacy=legacyWeight86(p);
 if(legacy){
  // A completed 8.4 draft predates both the 8.5 readiness and pitch profiles.
  const rookie={...q};
  matureTools85({...p,marketScout85:0},rookie);
  for(const k of ['stuff','breaking','control','movement','stamina','durability'])q[k]+=(rookie[k]-q[k])*legacy;
  q.readiness86=moundReady86(p)
 }
 const start=S.startYear||S.y;
 if(!p.replay&&!p.draftYear&&typeof baseline!=='undefined'){
  // Historical rows lack innings. Regress strikeouts per appearance towards role
  // averages and use only prior seasons, with less weight as the career advances.
  let g=0,k=0,era=0,peak=0,sp=p.pos==='SP';
  for(let i=1;i<=3;i++){
   const row=baseline[start-i]?.['p'+p.id];
   if(!row?.[0]||!Number.isFinite(row[3])||!Number.isFinite(row[4]))continue;
   const w=[1,.55,.3][i-1];
   g+=w*row[0];era+=w*row[0]*row[3];k+=w*row[4];peak=Math.max(peak,row[0]*Math.sqrt(w))
  }
  if(g){
   const weight=clamp(g/(g+(sp?16:32)),0,.8)*clamp(1-(S.y-start)*.14,0,1);
   const miss=clamp((k/g-(sp?3.8:.78))*(sp?3.5:14),-9,11);
   const quality=clamp((4.4-era/g)*3,-8,9);
   for(const [key,prior] of Object.entries({stuff:miss,breaking:miss,control:quality,movement:quality,
    durability:clamp(35+peak*(sp?2.3:1.15),40,96),stamina:sp?clamp(peak*.6-7,-2,12):-4})){
    q[key]=Math.round(q[key]*(1-weight)+prior*weight)
   }
  }
 }
 // A complete arsenal helps above the raw rating most for young pitchers.
 if(typeof pathTools86==='function')pathTools86(p,q);
 const balance=Math.min(q.control,q.movement,q.stuff,q.breaking);
 q.command86=clamp((balance-2)/6,0,1);
 return q
}
function moundValue86(p,q,swing){
 const ov=q.readiness86??p.ov;
 return ov+q.command86*clamp(90-ov,0,11)+swing*.68
}
function starter86(team,keep){
 const day=team.st.w+team.st.l+team.st.d;
 if(!keep)return (day+rand(0,4))%Math.min(5,team.p.length);
 for(const q of team.p){
  // Include extra innings when the last reliever stayed past his planned exit.
  if(q.day87===day-1&&q.h.outs-q.outs87>3)q.restThrough86=Math.max(day,q.restThrough86??0);
  q.day87=day;q.outs87=q.h.outs
 }
 // A healthy ace can take five turns in 21 team games in early seasons.
 // The other four slots get four turns each. Preserve a four-game interval.
 if(S.y<2009&&team.p.length>=5){
  if(!team.rotation86){
   const arms=team.p.slice(0,5);
   const best=arms.filter(q=>q.stamina>=9&&q.val>=82).sort((a,b)=>b.val-a.val)[0];
   if(!best)team.rotation86=[0,1,2,3,4];
   else{
    const a=arms.indexOf(best),[b,c,d,e]=[0,1,2,3,4].filter(j=>j!==a);
    team.rotation86=[a,b,c,d,a,e,b,c,a,d,e,b,a,c,d,e,a,b,c,d,e]
   }
  }
  return team.rotation86[day%team.rotation86.length]
 }
 return day%Math.min(5,team.p.length)
}
function outing86(arm){
 if(!arm)return 4;
 const quality=arm.val-70;
 let length=5.45+quality*.055+arm.stamina*.055+arm.command86*.3;
 const a=typeof armUsage87==='function'?armUsage87(arm.x):null;
 // Early four-day aces already get more turns. Avoid stacking extra length.
 if(a&&a.start>.4&&!(arm.command86>.8&&S.y<2009)){
  // Correct for early hooks when estimating an outing from completed innings.
  const baseline=a.length+(S.data87?.48:.32)+clamp((a.size-115)/145,-.18,.35);
  length+=clamp((baseline-length)*a.trust*.55,-.48,.65)
 }
 if(arm.h.outs>600)length-=clamp((arm.h.outs-600)/72,0,1);
 return clamp(Math.round(length+rand(-1,1)),4,8)
}
function environment86(y){
 // 2006 KBO: .255 AVG, 3.58 ERA. Both clubs share the same run environment.
 const env=runEnv(y);
 if(y===2006)return {hit:env-.011,walk:.086,power:(env-.011)*.65-.014,hrSuppression:.00125,strike:.841,miss:.051};
 return {hit:env,walk:.095,power:env*.65,hrSuppression:.002,strike:.805,miss:0}
}
const penSlots86=['CL','SU','SU','MR','MR','MR','LR','LR'];
const penFallback86={CL:['CL','SU','MR','LR'],SU:['SU','MR','LR','CL'],MR:['MR','LR','SU','CL'],LR:['LR','MR','SU','CL']};
function penRole86(i,lead,home=false){
 // A home tie cannot turn into a save opportunity. On the road keep the
 // closer for a possible extra-inning lead in some tied games.
 if(i>=9&&(lead>0&&lead<=4||lead===0&&(home||Math.random()<.4)||lead===-1&&home))return 'CL';
 if(i>=7&&lead>=-2&&lead<=4||i===6&&lead>=1&&lead<=2)return 'SU';
 if(i<=5||Math.abs(lead)>=5)return 'LR';
 return 'MR'
}
function reliever86(ready,role){
 ready=ready.filter(q=>q.day87==null||q.restThrough86==null||q.day87>q.restThrough86);
 for(const r of penFallback86[role]){
  const options=ready.filter(q=>q.pen86===r);
  if(options.length)return typeof weightedArm87==='function'?weightedArm87(options,role):pick(options)
 }
 return ready[0]
}
function yearPlayers86(t){
 return S.teams[t].concat((S.foreignFree||[]).filter(p=>p.last?.team===t&&p.last.y===S.y&&p.last.g))
}
function pitchingContext86(){
 let outs=0,er=0,events=0;
 for(const t of ids())for(const p of yearPlayers86(t)){
  const h=p.last;
  if(!h||h.y!==S.y||!h.g||!pitStat(h))continue;
  outs+=h.outs;er+=h.er;events+=13*h.hr+3*(h.bb+(h.hbp||0))-2*h.k
 }
 return {era:outs?27*er/outs:4.4,perIP:outs?3*events/outs:0}
}
function pitchingWar86(h,lg){
 // ERA and a league-centred FIP estimate. Work in runs so a
 // walk-off with no recorded outs still counts. A win costs about ten runs.
 const events=13*h.hr+3*(h.bb+(h.hbp||0))-2*h.k;
 const runPrevention=lg.era*h.ip/9-h.er;
 const fieldIndependent=(lg.perIP*h.ip-events)/9;
 const replacement=h.ip*(.85+.3*h.gs/(h.g||1))/9;
 const leverage=.012*(h.hold+h.sv);
 const runsPerWin=clamp(5.5+lg.era,8.5,11.5);
 return one((.62*runPrevention+.38*fieldIndependent+replacement)/runsPerWin+leverage)
}
