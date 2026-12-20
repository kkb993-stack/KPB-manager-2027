'use strict';
const marks=[
 [['war','WAR',1],['avg','타율',3,'pa'],['hr','홈런'],['h','안타'],['rbi','타점'],['r','득점'],['sb','도루'],['obp','출루율',3,'pa'],['slg','장타율',3,'pa'],['ops','OPS',3,'pa'],['bb','볼넷'],['pa','타석']],
 [['war','WAR',1],['era','평균자책점',2,'ip'],['w','다승'],['k','탈삼진'],['sv','세이브'],['hold','홀드'],['wp','승률',3,'w'],['ip','이닝',1],['whip','WHIP',2,'ip']]
];
const pitStat=h=>h.ip!==undefined,paCut=y=>Math.round(games(y)*3.1),winRate=r=>r.w/(r.w+r.l||1),ipText=o=>Math.floor(o/3)+(o%3?' '+(o%3)+'/3':'');
function leaders(rows,pit,m,y){
 let [k,,d,cut]=m,sign=['era','whip'].includes(k)?1:-1;
 return rows.filter(({h})=>pitStat(h)===!!pit&&h.g&&Number.isFinite(h[k])&&(!cut||(cut==='w'?h.w>=10:cut==='ip'?h.ip>=games(y):(h.pa??h.ab+h.bb)>=paCut(y))))
 .sort((a,b)=>sign*(a.h[k]-b.h[k])||b.h.war-a.h.war).slice(0,5)
}
function awardSeason(rows){
 let board=rows.filter(x=>x.h.g).sort((a,b)=>b.h.war-a.h.war),out=[],won=new Set();
 function put(x,type,cat){
  if(!x)return;let {p,h}=x;out.push({...summaryPlayer(p,h),type,cat});(p.awards??=[]).push({year:S.y,type,cat,team:h.team})
 }
 if(S.data90){
  const [mvp,rookie]=awardsVote90(board);
  put(mvp,'MVP','정규시즌');put(rookie,'신인왕','신인상')
 }else{
 let nominees=board.slice(0,8).map(x=>({...x,score:x.h.war+(pitStat(x.h)?x.h.w*.04:x.h.hr*.018)+stable(x.p,'vote'+S.y)%80/100}));
 put(nominees.sort((a,b)=>b.score-a.score)[0],'MVP','정규시즌');
 put(board.find(({p})=>eligible8(p)),'신인왕','신인상');
 }
 for(let pos of ['P','C','1B','2B','3B','SS','OF','OF','OF','DH']){
  let check=({p,h})=>!won.has(p.id)&&(pos==='P'?P(p)&&h.ip>=40:!P(p)&&h.pa>=100);
  let winner=board.find(x=>check(x)&&(pos==='P'||x.h.role===pos||pos==='OF'&&['LF','CF','RF'].includes(x.h.role)));
  
  if(winner){won.add(winner.p.id);put(winner,'골든글러브',pos==='P'?'투수':posLabels[pos])}
 }
 marks.forEach((group,i)=>group.forEach(m=>{
  if(['war','whip','ip','bb','ops','pa'].includes(m[0]))return;
  let a=leaders(board,i,m,S.y);
  for(let x of a)if(x.h[m[0]]===a[0].h[m[0]]&&(x.h[m[0]]>0||m[0]==='era'))put(x,m[1]+'왕','개인 타이틀')
 }));
 S.awards[S.y]=out;return out
}
function entry86(x,t){
 const h=x.last,swing=Number.isFinite(h.swing)?h.swing:form82(x,h);
 const q=moundTools86(x,traits(x));
 const staff=typeof staffBonus86==='function'?staffBonus86(x,t):0;
 const raw=(P(x)?moundValue86(x,q,swing):x.ov+swing+(S.data90?gameBat90(x):0))+staff;
 const val=clamp(raw-h.penalty,30,108);
 const grade=x.ov*.6+val*.4+12*prospectTrust84(x,t);
 return {x,h,raw,val,...q,tempo90:S.data90?paceTrait90(x):0,info90:S.data90?sideInfo90(x):undefined,rest:0,grade,share:Math.exp((grade-70)/5.5)}
}
function prep(t){
 let a=S.teams[t].slice().sort(byOV),st={id:t,w:0,l:0,d:0,rf:0,ra:0};
 let {field,arms,roles}=lineup82(t);
 for(let x of a){
  let role=roles.get(x)||x.pos; x.last={role,penalty:cost82(x,role),team:t,y:S.y,ov:x.ov,war:0,g:0,k:0,h:0,bb:0,hbp:0,hr:0,...(P(x)?{w:0,l:0,hold:0,sv:0,er:0,ra:0,outs:0,ip:0,gs:0}:{rbi:0,pa:0,ab:0,tb:0,sb:0,r:0,sac:0,roe:0})};
  x.history.push(x.last)
 }
 const entry=x=>entry86(x,t);
 let reserve=field.findIndex((p,i)=>i>=9&&p.pos==='C');
 if(reserve>9)field.splice(9,0,field.splice(reserve,1)[0]);
 return {st,b:field.map(entry),p:arms.map(entry),meet:{}}
}
function match(away,home,maxInning=11,keep=true){
 const env=away.environment86||environment86(S.y);
 const tempo90=S.data90?(pitchPace90[S.y]||pitchPace90[2026]).adj/1000:0;
 const venue=S.data89&&!S.parkOff89?stadium89(home.st.id,S.y):null;
 function initSide(t){
  const defendingHome=t.st===home.st;
  const unavailableArm=typeof armUnavailable87==='function'?armUnavailable87:(q,k)=>unavailable(q,k,true);
  if(keep)for(let q of [...t.b,...t.p])if(q.rest)q.rest--;
  if(keep&&typeof substitutes86==='function')t=substitutes86(t);
  function atRole(q,r){
   let penalty=cost82(q.x,r);
   return {...q,role:r,val:clamp(q.raw-penalty,30,108)}
  }
  function recordRole(q,r){
   let counts=q.h.roleGames??={};
   counts[r]=(counts[r]||0)+1
  }
  // Before 2020 registration and game-day limits may differ. Reserve a spot for
  // today's starter, then batters and relievers. A benched import cannot enter in relief.
  const starterIndex=starter86(t,keep);
  let starter=t.p[starterIndex]||t.p[0];
  const limit=regularGameLimit85(t.st.id);
  const blocked=new Set();
  if(limit<forLimit(t.st.id)){
   let order=[starter,...t.b,...t.p.slice(S.data90?5:0).filter(q=>q!==starter)].filter(q=>q?.x.foreign&&!q.x.asia);
   if(S.data90&&keep&&order.length>limit){
    const game=t.st.w+t.st.l+t.st.d;
    const rested=q=>!q.rest&&(q.restThrough86==null||game>q.restThrough86);
    // Rotate a registered sixth starter through the back of the rotation.
    // A manager's specific assignment and medical rest take precedence.
    const spot=t.p.slice(13).find(q=>q.x.foreign&&!q.x.asia&&(q.x.pos==='SP'||q.h.role==='SP')&&rested(q));
    if(spot&&starterIndex===4&&!starter.x.foreign&&starter.x.plan?.level!=='pick'&&
       game-(spot.lastSpot90??-15)>=15&&game-(spot.lastDay86??-4)>=4){
     starter=spot;spot.lastSpot90=game
    }
    // Three position players can share two places. Give a healthy reserve a
    // turn at his own slot, without sitting a manager's designated starter.
    const spare=game%6===2&&order.every(q=>t.b.includes(q))&&order.find(q=>t.b.indexOf(q)>=9&&rested(q));
    const rotateOut=spare&&order.find(q=>t.b.indexOf(q)<9&&!q.x.plan&&rested(q)&&
     (q.h.role===spare.h.role||natural82(spare.x,q.h.role)));
    const priority=q=>{
     if(q===starter)return 100;
     if(rotateOut&&q===spare)return 54;
     if(q===rotateOut)return 45;
     if(!rested(q))return -100;
     if(t.b.includes(q))return t.b.indexOf(q)<9?50:1;
     // A reliever who worked yesterday yields to a fresh foreign arm.
     return (q.lastDay86===game-1?-20:0)+(t.p.indexOf(q)===5?10:5)-q.h.g*.048
    };
    order.sort((a,b)=>priority(b)-priority(a))
   }
   for(const q of order.slice(limit))blocked.add(q)
  }
  const coverIndex=(bench,r)=>{
   let rank=q=>cost82(q.x,r)*12-q.val+(q.x.pos==='C'&&r!=='C'&&r!=='DH'?75:0)+(q.x.pos==='DH'&&r!=='DH'?50:0);
   return bench.indexOf(bench.slice().sort((a,b)=>rank(a)-rank(b))[0])
  };
  let hitters=t.b.slice(0,9),bench=t.b.slice(9).filter(q=>!q.rest&&!blocked.has(q));
  for(const [i,b] of hitters.entries())if(blocked.has(b)){
   const rotateIn=S.data90&&keep&&limit===2&&b.x.foreign&&t.b.filter(q=>q.x.foreign&&!q.x.asia).length>limit
    ?bench.findIndex(q=>q.x.foreign&&!q.x.asia&&(q.h.role===b.h.role||natural82(q.x,b.h.role))):-1;
   let j=rotateIn>=0?rotateIn:coverIndex(bench,b.h.role);
   const sub=bench.splice(Math.max(0,j),1)[0]||t.b.slice(9).find(q=>!blocked.has(q)&&!hitters.some(h=>h.x===q.x));
   if(sub)hitters[i]={...sub,h:sub.h,subRole85:b.h.role}
  }
  if(keep&&typeof assignChances86==='function')assignChances86(t,hitters,bench,blocked);
  const modern=keep&&S.data90;
  const order90=modern?hitters.slice().sort((a,b)=>b.val-a.val):[];
  for(let [i,b] of hitters.entries()){
   let r=b.subRole85||b.h.role;
   // Share starts only with a competitive reserve at this position.
   const peer=bench.some(q=>natural82(q.x,r)&&q.val>=b.val-9);
   const rotate=!modern&&keep&&peer&&bench.filter(q=>q.x.pos!=='C').length>1&&b.x.plan?.level!=='pick'&&Math.random()<clamp(.28-(b.val-69)*.011+(b.rotate87||0),.015,.43);
   if(bench.length&&(modern?sitBatter90(b,r,bench,peer,order90.indexOf(b)):unavailable(b,keep,false)||rotate||keep&&r==='C'&&Math.random()<(b.x.plan?.level==='pick'?(!b.x.plan.targetPA||b.x.plan.targetPA>=450?.025:.075):.13))){
    // Weighted rotation among eligible reserves; count prior appearances across all positions.
    let options=bench.filter(q=>natural82(q.x,r)&&(!rotate||q.val>=b.val-9));
    let threshold=Math.max(...options.map(q=>q.grade))-12;
    let at=-1,best=0;
    for(let q of options){
     if(q.grade<threshold)continue;
     let score=q.share/(q.h.g+.5);
     if(score>best){best=score;at=bench.indexOf(q)}
    }
    if(at<0)at=coverIndex(bench,r);
    // A reserve catcher can bat for a sidelined fielder. Move the DH to the
    // field when that is a better fit, keeping both the order and nine players.
    if(r!=='C'&&r!=='DH'&&bench[at]?.x.pos==='C'){
     const j=hitters.findIndex(q=>q.h.role==='DH'&&!q.subRole85&&!q.rest&&!q.x.plan);
     if(j>i&&cost82(hitters[j].x,r)<=cost82(bench[at].x,r)){
      const dh=hitters[j];hitters[j]={...bench[at],subRole85:'DH'};bench[at]=dh
     }
    }
    b=bench.splice(Math.max(0,at),1)[0]
   }
   hitters[i]=atRole(b,r);
   if(keep)recordRole(b,r)
  }
   hitters.sort((a,b)=>b.val-a.val);
   if(hitters.length>=4)hitters.splice(2,0,...hitters.splice(0,1));
   if(keep&&t.st.id===S.team){
    // High playing-time requests get the extra trips of a top-order spot.
    let focus=hitters.filter(b=>b.x.plan?.level==='pick'&&(!b.x.plan.targetPA||b.x.plan.targetPA>=450));
    for(let [slot,b] of focus.entries())if(hitters.indexOf(b)>slot+1)hitters.splice(slot+1,0,...hitters.splice(hitters.indexOf(b),1))
   }
  const day=t.st.w+t.st.l+t.st.d;
  let reserve=t.p.slice(13).filter(q=>q!==starter&&!q.rest&&!blocked.has(q)&&(!keep||q.restThrough86==null||day>q.restThrough86));
  let relief=t.p.slice(5,13);
  for(let [i,q] of relief.entries())q.pen86=penSlots86[i];
  relief=relief.filter(q=>!q.rest&&!blocked.has(q));
  if((reserve.length||relief.length)&&unavailableArm(starter,keep,true)){
   starter=typeof spotStart87==='function'?spotStart87(reserve,relief,day):reserve.find(q=>q.x.pos==='SP')||reserve[0]||relief.at(-1)
  }
  relief=relief.filter(q=>q!==starter);
  reserve=reserve.filter(q=>q!==starter);
  if(keep&&starter&&typeof startRest87==='function')startRest87(starter,day);
  if(starter)starter=atRole(starter,'SP');
  let outsBefore=starter?.h.outs||0,arm=starter,bat=0,used=new Set(),threshold=outing86(arm);
  if(!arm)arm=starter={val:36,h:{},control:0,stuff:0,breaking:0,movement:0,command86:0};
  if(!hitters.length)hitters=[{val:34,slug:0,legs:0,h:{}}];
  if(keep){for(let b of hitters)b.h.g++;if(starter.x){arm.h.gs++;arm.h.g++;recordRole(arm,'SP')}}
  const bench90=modern&&hitters.length===9?substitutions90(t,hitters,blocked,atRole,recordRole):null;
  const manual90=S.data90&&keep?pitchLimit90(starter.x):0;
  const startLimit90=manual90||(S.data90&&keep?suggestedLimit90(starter):0);
  let through=threshold;
  return {manual90,startLimit90,outsBefore,earnedBefore:starter.h.er,defense:avg(hitters.filter(b=>b.role!=='DH').map(b=>b.val*.56+38+b.field)),runs:0,defend90:bench90?.defend90,hit:bench90?.hit||(()=>hitters[bat++%hitters.length]),starter,get arm(){return arm},relief88:[],change(i,lead,inherited=0,mid=false){
   const allowed=this.runs-lead;
   const taxed=arm===starter&&(i>=4&&allowed>=5||startLimit90&&S.y>=2014&&(i>=3&&allowed>=6||i>=5&&allowed>=4));
   const limit=mid&&arm===starter&&startLimit90?true:pitchChange90(arm,this,i,0);
   if(!limit&&(mid?through>i:i<=through&&!taxed))return;
   if(!limit&&arm===starter&&i===9&&threshold===8&&allowed<=1&&arm.stamina>=10&&lead>0&&Math.random()<.55)return;
   let ready=relief.filter(p=>!used.has(p)&&!p.rest);
   const fresh=ready.filter(q=>!keep||q.restThrough86==null||day>q.restThrough86);
   if(fresh.length)ready=fresh;
   if(!limit&&mid&&fresh.length<(i===9?1:2))return;
   const [r,last]=reliefPlan88(i,lead,defendingHome,mid,ready,day,inherited);
   let next=reliever86(ready,r,lead);
   if(next&&keep&&(ready.length>1||reserve.length)&&unavailableArm(next,keep,false)){
    used.add(next);
    next=reliever86(ready.filter(q=>q!==next),r,lead)||reserve.shift()
   }
   if(!next)next=reserve.shift();
   if(!next)return;
   used.add(next);
   const bridge90=limit&&mid&&i<7&&last===i&&inherited<2&&Math.abs(lead)>2;
   through=bridge90?i+1:last;
   arm=atRole(next,r);arm.beforeFrame88=!mid;
   if(keep){
    if(next.lastDay86===day-1||through>i)next.restThrough86=day+1;
    next.lastDay86=day;
    arm.h.g++;recordRole(arm,r)
    arm.inherited88=inherited;arm.lead88=lead;
    arm.before88=arm.h.outs;arm.runs88=arm.h.ra??arm.h.er;
    this.relief88.push(arm)
   }
  }}
 }
 let A=initSide(away),H=initSide(home),wp,lp;
 function half(off,def,inn,bottom){
  def.change(inn,def.runs-off.runs);let arm=def.arm,p=arm.h,outs=0,bases=[null,null,null],missed=0;
  // 9.16(i) A new pitcher cannot use missed outs from before entry.
  let priorMiss90=0;
  // 9.16(a), note 3. A runner who had reached on a fielding error
  // and is then caught attempting an extra base uses one out chance.
  function eraseChance90(runner){
   if(!S.data90||!runner.onError87)return;
   missed--;
   if(runner.source88)priorMiss90--
  }
  while(outs<3){
   if(keep&&(pitchChange90(arm,def,inn,outs)||splitFrame88(arm,inn,def.runs-off.runs,outs,bases))){
    def.change(inn,def.runs-off.runs,bases.filter(Boolean).length,true);
    if(arm!==def.arm){
     bases=bases.map(b=>b&&(b.source88?b:{...b,source88:arm,priorMiss90}));
     priorMiss90=missed;
     arm=def.arm;p=arm.h
    }
   }
   let bat=off.hit(inn,off.runs-def.runs,def),b=bat.h,z=Math.random(),diff=bat.val-arm.val;
   const match90=S.data90?versus90(bat,arm):null;
   let event90=0;
   let walk=clamp(env.walk+(match90?.w||0)+diff*.0007+bat.eye*.00215-arm.control*.001-arm.command86*.007+(bat.bbAdj87||0)+(arm.bbAdj87||0),.026,.218);
   // A walk removes an at-bat. Keep contact conditional on a non-walk.
   let free=walk+(env.hbp||0);
   let hit=clamp(.239+(match90?.h||0)*.905+(78-def.defense)*.0016+env.hit-(env.contact87||0)+diff*.0021+bat.contact*.00135-arm.stuff*.0007+(bat.avgAdj87||0)+(arm.avgAdj87||0),.12,.39)*(1-free)/.905;
   if(venue)hit*=venue.hit;
   if(keep){b.pa++;p.bf=(p.bf||0)+1}
   let scored=[],error=false,loose=false;
   const reconstructed=outs+missed;
   const missedAtBat90=priorMiss90;
   // Remove a missed out only when an independent running out later
   // retires that runner. A run scored does not erase the missed out.
   if(z<free){
    event90=z<walk?6:8;
    if(keep){if(z<walk){p.bb++;b.bb++}else{p.hbp=(p.hbp||0)+1;b.hbp=(b.hbp||0)+1}}
    if(bases[0]){if(bases[1]){if(bases[2])scored.push(bases[2]);bases[2]=bases[1]}bases[1]=bases[0]}bases[0]=bat
   }else{
    if(keep)b.ab++;
    if(z<free+hit){
     let roll=Math.random(),hr=clamp(.072+(match90?.r||0)+env.power+(bat.val-69)*.00285+bat.slug*.00565-(arm.val-70)*env.hrSuppression-arm.movement*.0025+(bat.hrAdj87||0)+(arm.hrAdj87||0),.004,.35);
     if(venue)hr=Math.min(.45,hr*venue.power);
     const triple=Math.max(0,(env.triple??.016)+(bat.tripleAdj87||0));
     const double=Math.max(0,(env.double??.189)+(bat.doubleAdj87||0));
     let n=roll<hr?4:roll<hr+triple?3:roll<hr+double+triple?2:1;
     event90=n;
     if(keep){b.h++;p.h++;b.tb+=n;if(n===4){p.hr++;b.hr++;if(venue)off.hr89=(off.hr89||0)+1}}
     for(let j=2;j>=0;j--)if(bases[j]){
      let goal=j+n+(j+n===2&&Math.random()<(env.advance??.63)?1:0);
      if(j===0&&n===1&&env.firstToThird&&!bases[2]&&Math.random()<env.firstToThird)goal=2;
      if(goal===2&&bases[2])goal--;
      if(env.extraOut90&&stretch90(env,bases,outs,goal,j)){
       eraseChance90(bases[j]);outs++;if(keep){p.outs++;const h=bases[j].h;h.oob90=(h.oob90||0)+1}bases[j]=null;continue
      }
      if(goal>=3){
       scored.push(bases[j]);
       // KBO 9.06(f,g). Only an out-of-park HR scores every trailing run.
       if(S.data90&&n<4&&bottom&&inn>=9&&off.runs+scored.length>def.runs){
        event90=Math.min(n,3-j);
        if(keep)b.tb-=n-event90;
        bases[j]=null;
        // Trailing runners reach the awarded bases, with no extra outs.
        for(let k=j-1;k>=0;k--)if(bases[k]){bases[k+event90]=bases[k];bases[k]=null}
        break
       }
      }else bases[goal]=bases[j];
      bases[j]=null
     }
     if(n===4)scored.push(bat);else bases[event90-1]=bat
    }else{
     let strike=z>env.strike-(match90?.k||0)+diff*.002+bat.contact*.0015-arm.stuff*.0016-arm.breaking*.002-env.miss*arm.command86-(bat.kAdj87||0)-(arm.kAdj87||0);
     if(strike)event90=7;
     if(!strike&&env.reach87&&Math.random()<env.reach87*clamp(1+(78-def.defense)*.025,.72,1.35)){
      error=true;missed++;
      if(keep)b.roe=(b.roe||0)+1;
      if(bases[2])scored.push(bases[2]);
      bases=[{...bat,onError87:true},bases[0],bases[1]]
     }else{
      outs++;
      if(keep){p.outs++;if(strike){b.k++;p.k++}}
      if(!strike&&outs<3){
       if(env.bunt87&&!bases[2]&&(bases[0]||bases[1])&&Math.random()<env.bunt87*clamp(1+(74-bat.val)*.047,.15,1.68)){
        bases=[null,bases[0],bases[1]];if(keep){event90=10;b.ab--;b.sac=(b.sac||0)+1}
       }else if(bases[0]&&Math.random()<(env.dp90?env.dp90*(bat.dp90||1):.20)){bases[0]=null;outs++;if(keep){p.outs++;b.gdp=(b.gdp||0)+1}}
       else if(bases[2]&&Math.random()<(env.fly87??.37)){scored.push(bases[2]);bases[2]=null;if(keep){event90=9;b.ab--;b.sf=(b.sf||0)+1}}
       else if(env.move90&&Math.random()<env.move90){
        // Productive groundouts. A runner on third can score on a grounder
        // while the batter is retired at first. It is still an at-bat.
        if(bases[2]&&Math.random()<.49){scored.push(bases[2]);bases[2]=null}
        if(!bases[2]&&bases[1]){bases[2]=bases[1];bases[1]=null}
        if(!bases[1]&&bases[0]){bases[1]=bases[0];bases[0]=null}
       }
      }
     }
    }
   }
   if(keep&&match90){countGamePitch90(bat,arm,event90,tempo90);recordSide90(b,match90.ph,event90);recordSide90(p,match90.bh,event90)}
   if(env.loose87&&outs<3&&bases[2]&&!scored.length&&Math.random()<env.loose87){
    loose=true;error=Math.random()<.625;scored.push(bases[2]);bases[2]=null
   }
   const looseOuts90=outs+missed,missedAtLoose90=priorMiss90;
   const live90=env.pickoff90&&!(bottom&&inn>=9&&off.runs+scored.length>def.runs);
   if(live90&&outs<3&&bases[0]&&Math.random()<env.pickoff90){
    const runner=bases[0];eraseChance90(runner);bases[0]=null;outs++;
    if(keep){p.outs++;runner.h.pko90=(runner.h.pko90||0)+1}
   }
   if((!env.pickoff90||live90)&&outs<3&&bases[0]&&!bases[1]&&Math.random()<(env.sprinter90?attempt90(bases[0],env):bases[0].legs*.009*(env.run||1))){
    let runner=bases[0];bases[0]=null;
    if(Math.random()<(env.pct90?safe90(runner,env):(runner.take87??(.62+runner.legs*.014)))){bases[1]=runner;if(keep)runner.h.sb++}
    else{eraseChance90(runner);outs++;if(keep){p.outs++;runner.h.cs=(runner.h.cs||0)+1}}
   }
   for(let r of scored){
    const source=runOwner88(r,arm,def.runs-off.runs);
    if(off.runs===def.runs){wp=off.arm;lp=source}
    off.runs++;
    if(keep){
     source.h.ra=(source.h.ra??source.h.er)+1;
     const limitER90=3+(S.data90?(source===arm?(loose?missedAtLoose90:missedAtBat90):r.priorMiss90||0):0);
     if(!r.onError87&&!error&&reconstructed<limitER90&&(!loose||(S.data90?looseOuts90:outs+missed)<limitER90))source.h.er++;
     if(!error&&!loose)b.rbi++;
     r.h.r++
    }
   }
   if(bottom&&inn>=9&&off.runs>def.runs)break
  }
 }
 for(let i=1;i<=maxInning;i++){
  half(A,H,i,false);if(i<9||A.runs>=H.runs)half(H,A,i,true);
  if(i>=9&&A.runs!==H.runs)break
 }
 let margin=A.runs-H.runs;
 if(keep){
  for(let [t,u,x,y] of [[away,home,A,H],[home,away,H,A]]){
   const h=x.starter.h;
   if(S.data90)finishStart90(x.starter);
   h.qs=(h.qs||0)+Number(h.outs-x.outsBefore>=18&&h.er-x.earnedBefore<=3);
   let s=t.st,j=t.meet[u.st.id]??={w:0,rf:0};s.rf+=x.runs;s.ra+=y.runs;j.rf+=x.runs;
   if(venue){
    const book=s.grounds89??={home:[0,0,0,0,0],road:[0,0,0,0,0]};
    const row=book[t===home?'home':'road'];
    row[0]++;row[1]+=x.runs;row[2]+=y.runs;row[3]+=x.hr89||0;row[4]+=y.hr89||0
   }
   if(x.runs>y.runs){s.w++;j.w++}else if(x.runs<y.runs)s.l++;else s.d++
  }
  reliefCredits88(A,H,margin,wp,lp)
 }
 return [A.runs,H.runs]
}
function calculate(t,lg=pitchingContext86()){
 for(let p of yearPlayers86(t)){
  let h=p.last;
  if(h.callups86)settleFarm86(h);
  if(h.roleGames){
   h.role=Object.keys(h.roleGames).sort((a,b)=>h.roleGames[b]-h.roleGames[a])[0];
   h.penalty=cost82(p,h.role)
  }
  if(P(p)){
   h.ip=h.outs/3;h.era=27*h.er/(h.outs||1);h.wp=winRate(h);h.whip=(h.bb+h.h)/(h.ip||1);
   h.war=pitchingWar86(h,lg)
   if(h.ip>0)h.fip=(13*h.hr+3*(h.bb+(h.hbp||0))-2*h.k)/h.ip+lg.era-lg.perIP;
  }else{
   h.avg=h.h/(h.ab||1);h.obp=obp87(h);h.slg=h.tb/(h.ab||1);h.ops=h.obp+h.slg;
   h.sf??=0;
   if(h.pa&&lg.obp&&lg.slg)h.opsPlus=Math.round(100*(h.obp/lg.obp+h.slg/lg.slg-1));
   let premium=((h.roleGames?.C||0)+(h.roleGames?.SS||0))/(h.g||1);
   h.war=one((h.ops-(lg.replacement??.61))*h.pa/32+h.sb*.02+.65*premium*h.pa/500)
  }
  let days=Math.min(160,Math.round(P(p)?Math.max(h.gs*6,h.g*3.8):S.data90?creditDays90(h):h.g*1.65));
  let min=S.y<2006?150:145;
  p.partial=(p.partial||0)+(days<min?days:0);h.credit=Number(days>=min||p.partial>=min);
  if(p.partial>=min&&days<min)p.partial-=min
 }
}
function playYear(interrupt=false){
 if(S.pending||S.phase!=='off'||!draft().done)return null;
 let moves=S.marketMoves||rivals();
 S.marketMoves=moves;
 const {clubs,schedule}=typeof openSeason86==='function'?openSeason86():{clubs:ids().map(prep),schedule:[]};
 let n=clubs.length;
 if(typeof runCalendar86==='function'){
  if(runCalendar86(clubs,schedule,interrupt))return 'break';
 }else{
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=0;k<games(S.y)/(n-1);k++)schedule.push((k+i+j)%2?[i,j]:[j,i]);
  for(let i=schedule.length-1;i>0;i--){let j=rand(0,i);[schedule[i],schedule[j]]=[schedule[j],schedule[i]]}
  for(let [a,b] of schedule)match(clubs[a],clubs[b],S.y>=2025?11:12)
 }
 let order=clubs.map(c=>c.st).sort((x,y)=>winRate(y)-winRate(x)),ps=[];
 const club=t=>clubs.find(c=>c.st.id===t);
 function series(label,a,b,need,wc=false){
  let w=0,l=0,d=0,scores=[];
  while(w<need&&l<need){
   let swap=!wc&&(need===4?[2,3,4]:need===3?[2,3]:[1]).includes(scores.length);
   let score=match(club(swap?a:b),club(swap?b:a),15,false);if(!swap)score.reverse();scores.push(score);
   if(score[0]>score[1])w++;else if(score[0]<score[1])l++;else d++;
   if(wc&&(w||d))break;
   if(scores.length>24)break
  }
  let winner=(wc?l<2:w>l)?a:b;
  ps.push({label,a,b,w,l,d,winner,scores});return winner
 }
 for(let i=0;i<n;){
  let j=i+1;while(j<n&&winRate(order[i])===winRate(order[j]))j++;
  let tie=order.slice(i,j);
  if(j-i>1){
   let points=(t,k)=>sum(tie,x=>club(t.id).meet[x.id]?.[k]||0);
   tie.sort((a,b)=>points(b,'w')-points(a,'w')||points(b,'rf')-points(a,'rf')||(S.career[0]?.finalOrder||[]).indexOf(a.id)-(S.career[0]?.finalOrder||[]).indexOf(b.id));
   if(tie.length===2&&((i===0&&S.y>=2020)||(i===4&&S.y>=2022))&&series((i+1)+'위 결정전',tie[0].id,tie[1].id,1)!==tie[0].id)tie.reverse();
   order.splice(i,tie.length,...tie)
  }
  tie.forEach((r,k)=>r.rank=i>=5?i+1:i+1+k);i=j
 }
 let [a,b,c,d,e]=order.map(r=>r.id);
 if(S.y>=2015)d=series('와일드카드',d,e,2,true);
 let semi=series('준플레이오프',c,d,S.y<2008&&S.y!==2005?2:3);
 let finalist=series('플레이오프',b,semi,[2008,2021].includes(S.y)?(S.y===2008?4:2):3);
 let champ=series('한국시리즈',a,finalist,4),second=champ===a?finalist:a;
 let finalOrder=[champ,second,...order.map(r=>r.id).filter(t=>t!==a&&t!==finalist)];
 let me=order.find(x=>x.id===S.team);
 const lg=pitchingContext86();lg.replacement=battingReplacement86(lg);
 for(let t of ids()){calculate(t,lg);for(let p of S.teams[t])if(p.deal?.y===S.y&&p.deal.option&&p.last.war>=2){S.fees[t]=feeRound89((S.fees[t]||0)+p.deal.option);p.deal.earned=true} S.streak[t]=finances(t).over?(S.streak[t]||0)+1:0}
 let rec={...me,y:S.y,team:S.team,champ,second,ps,finalOrder,standings:order};
 record8(rec);rec.highlights=highlights(rec);S.career.unshift(rec);S.standings=order;if(champ===S.team)S.titles++;S.phase='result';delete S.marketMoves;
 awardSeason(seasonRows(S.y));if(typeof clubResult91==='function')clubResult91(rec);log(S.y+' 정규 '+me.rank+'위 · 한국시리즈 우승 '+short(champ));save();return moves
}
function seasonRows(y){return all().flatMap(p=>p.history.filter(h=>h.y===y&&h.g).map(h=>({p,h})))}
