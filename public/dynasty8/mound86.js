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
 if(team.p.length>=5&&(S.y<2009||S.data90&&!S.plainPitch90&&S.y<=2026)){
  if(!team.rotation86){
   const arms=team.p.slice(0,5);
   let best=S.y<2009&&arms.filter(q=>q.stamina>=9&&q.val>=82).sort((a,b)=>b.val-a.val)[0];
   if(S.data90&&!S.plainPitch90&&!best){
    const plan=arms.map(q=>armUsage87(q.x));
    const scheduled=plan.map(a=>a&&a.size>=132&&a.trust>.65?a.g*a.start:0);
    const need=Math.max(...scheduled)-games(S.y)/5;
    if(need>.85){
     best=arms[scheduled.indexOf(Math.max(...scheduled))];
     team.turns90=Math.min(Math.floor(games(S.y)/21),Math.ceil(need/.8))
    }
   }
   if(!best)team.rotation86=[0,1,2,3,4];
   else{
    const a=arms.indexOf(best),[b,c,d,e]=[0,1,2,3,4].filter(j=>j!==a);
    team.rotation86=[a,b,c,d,a,e,b,c,a,d,e,b,a,c,d,e,a,b,c,d,e]
   }
  }
  const extra=team.turns90;
  if(extra&&day>=extra*21)return team.rotation86[16+(day-extra*21)%5];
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
 if(S.data90&&!S.plainPitch90&&a&&a.start>.5){
  length+=a.trust*clamp((a.length-5.5)*.42+(a.size-125)*.003,-.35,.63)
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
function reliever86(ready,role,lead=0){
 ready=ready.filter(q=>q.day87==null||q.restThrough86==null||q.day87>q.restThrough86);
 // Look for an experienced alternate in a save situation. Keep the
 // manager's explicit assignments and a healthy, established closer.
 if(role==='CL'&&lead>0&&typeof armUsage87==='function'){
  const regular=ready.find(q=>q.pen86==='CL');
  if(!regular?.x.plan){
   const established=regular?armUsage87(regular.x)?.close||0:0;
   const alternatives=ready.filter(q=>q!==regular&&!q.x.plan&&(armUsage87(q.x)?.close||0)>=.45);
   if(alternatives.length){
    const best=alternatives.sort((a,b)=>armUsage87(b.x).close-armUsage87(a.x).close)[0];
    const chance=clamp(.23+(armUsage87(best.x).close-established)*.6,.01,.58);
    if(!regular||Math.random()<chance)return best
   }
  }
 }
 for(const r of penFallback86[role]){
  const options=ready.filter(q=>q.pen86===r);
  if(options.length)return typeof weightedArm87==='function'?weightedArm87(options,role,lead):pick(options)
 }
 return ready[0]
}
// Earlier clubs used more multi-inning leverage appearances. Preserve
// flexible coverage when the regular closer needs rest.
function reliefPlan88(i,lead,home,mid,ready,day,inherited){
 const r=penRole86(i,lead,home);
 const close=lead>0&&lead<=3;
 const cl=ready.find(q=>q.pen86==='CL');
 const extra=cl&&cl.lastDay86!==day-1;
 if(mid&&i>=8&&lead>3&&lead<=2+inherited&&cl)return ['CL',9];
 if(i===8&&close&&extra&&Math.random()<(mid?.32:S.y<=2002?.64:S.y<=2010?.29:S.y<=2018?.15:.06))return ['CL',9];
 if(i===7&&close&&!mid&&Math.random()<(S.y<=2002?.92:S.y<=2010?.55:S.y<=2018?.34:.13))return ['SU',8];
 if(i===6&&close&&Math.random()<(S.y<=2002?.91:S.y<=2010?.5:S.y<=2018?.27:.05))return ['SU',7];
 if(i===6&&close)return ['SU',i];
 if(i===9&&!close&&cl&&day-(cl.lastDay86??0)>=3&&Math.abs(lead)<=5)return ['CL',i];
 if(i>=9&&lead===4&&Math.random()<.72)return ['MR',i];
 if(r==='CL'&&lead<=0&&!extra)return ['MR',i];
 if(r==='SU'&&!close&&(i===7||lead<0)&&Math.random()<.18)return ['MR',i];
 return [r,r==='LR'&&i<8?i+1:i]
}
// At most one pitching change during an inning. The runner count is part
// of the save situation, including when the tying run is on deck.
function splitFrame88(arm,i,lead,outs,bases){
 if(i<5||i>9||outs===0||!arm.beforeFrame88||arm.role==='CL')return false;
 const loaded=bases.some(Boolean);
 if(i>=8&&lead>=4&&lead<=5&&bases.filter(Boolean).length>=lead-2)return Math.random()<.51;
 if(i===9||lead===3&&arm.lead88===3)return false;
 const rate=S.y<=2002?.012:S.y<=2010?.14:S.y<=2018?.2:.49;
 const need=lead>=1&&lead<=4?.59:Math.abs(lead)<=3?1:.55;
 return Math.random()<rate*need*(loaded?1:.3)
}
// All inherited runners retain their original pitcher. A tying runner
// charged to the departed reliever voids his hold as well as the new arm's.
function runOwner88(runner,current,lead){
 const owner=runner.source88||current;
 if(lead===1){current.blown88=true;owner.blown88=true}
 return owner
}
// Each arm is a game-scoped copy. Assign decisions after both clubs finish:
// the preceding reliever's hold survives a later blown lead, even in a tie.
function reliefCredits88(A,H,margin,wp,lp){
 const win=margin>0?A:margin<0?H:null;
 if(win){
  if(wp===win.starter&&wp.h.outs-win.outsBefore<15){
   // The official scorer chooses the most effective reliever. Approximate
   // that judgement with outs, runs allowed and order of appearance.
   const grade=q=>q.h.outs-q.before88-4*(q.h.ra-q.runs88);
   wp=win.relief88.reduce((a,b)=>!a||grade(b)>grade(a)?b:a,null)||win.arm
  }
  wp.h.w++;lp.h.l++
 }
 for(const side of [A,H])for(const q of side.relief88){
  if(win&&(q===wp||q===lp))continue;
  const n=q.h.outs-q.before88;
  if(n<1||q.lead88<=0||q.blown88)continue;
  if(n<9&&!(q.lead88<=3&&n>=3)&&q.lead88>2+(q.inherited88||0))continue;
  if(q!==side.arm)q.h.hold++;
  else if(side===win)q.h.sv++
 }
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
