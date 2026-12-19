'use strict';
// Retrospective performance priors. Applied only to game entries after selection.
// No amateur valuation, visible scouting report or completed season reads these.
const historicalRates87=new Map();
function observed87(id,arm,y){
 if(y===2026&&S?.data87&&typeof observed26_87==='function')return observed26_87(id,arm);
 const key=(arm?'p':'b')+id;
 const cell=y+key;
 if(historicalRates87.has(cell))return historicalRates87.get(cell);
 const row=baseline[y]?.[key],lg=leagueRates87[y];
 if(!row||!lg)return null;
 const h=extraRecord87(id,y,arm);
 let q;
 if(!arm){
  const [g,avg,hr,hits,,pa]=row;
  if(pa<8||avg==null)return null;
  const onField=Number.isFinite(h.ab)?h.ab:avg?Math.min(pa,Math.round(hits/avg)):pa;
  const iso=h.slg==null?null:h.slg-avg;
  q={size:pa,g,contact:avg-lg.avg,eye:h.br==null?null:h.br/100-lg.bb,
   strike:h.kr==null?null:h.kr/100-lg.k,hitPower:hr/pa-lg.hr,
   iso:iso==null?null:iso-(lg.slg-lg.avg),onField,double:h.doubleRate,triple:h.tripleRate,
   run:h.sb600==null||!lg.sb?null:h.sb600/600-lg.sb,take:h.stealSuccess}
 }else{
  const [g,w,l,era,k,sv,hold]=row;
  if(era==null||g<2)return null;
  const ip=h.ip??Math.min(g*(k/g>3?5.75:1.05),Math.max(g*.6,k/.8));
  if(ip<2)return null;
  const strike=h.strikePct!=null?h.strikePct/100:null;
  const walk=strike!=null&&h.kbb!=null?strike-h.kbb/100:null;
  const home=h.hr9??(h.hr!=null?h.hr*9/ip:null);
  const expected=lg.hr*9*(3+lg.whip);
  q={size:ip,g,contact:h.oppAvg==null?null:h.oppAvg-lg.avg,eye:walk==null?null:walk-lg.bb,
   strike:strike==null?null:strike-lg.k,hitPower:home==null?null:home-expected,
   er:clamp(era-lg.era,-5,7),fip:h.fip==null?null:clamp(h.fip-lg.era,-5,7),
   close:sv/setupDen87(g),setup:hold/setupDen87(g),start:h.startShare}
 }
 historicalRates87.set(cell,q);
 return q
}
function setupDen87(g){return Math.max(12,g)}
function stylePrior87(p){
 if(p.replay||p.editor85&&!p.editor85.restored)return;
 const id=typeof importId87==='function'?importId87(p):identityKey84(p),source=master.get(id),arm=P(p);
 const known26=S.data87&&S.y>=2026&&typeof form26Data87!=='undefined'&&form26Data87.team[id];
 const current=known26&&(form26Data87.entries[id]?.[0]===p.name||id!==p.id&&p.foreign||id==='55348'&&p.asia);
 if(!current&&(!source||source[1]!==p.name&&!earlierName87(id,p.name)&&!historicalTalent85(p)))return;
 const y=S.y,start=S.startYear??S.y;
 if(y<2001||y>2030)return;
 const seen=arm?27:98,age=p.draftYear!=null?y-p.draftYear:null;
 const scores={},weight={};
 const present=observed87(id,arm,y)?.size||0;
 const nearby=1-.62*clamp(present/(arm?135:475),0,1);
 let total=0,here=0;
 for(let off=-3;off<=3;off++){
  const fy=y+off;
  if(fy<(S.data88?1998:2000)||fy>(known26?2026:2025)||p.draftYear&&fy<p.draftYear)continue;
  const q=fy<2000?veteranPrior88(id,arm,fy):neutralStyle89(id,arm,fy,observed87(id,arm,fy));if(!q)continue;
  const w=[1,.30,.13,.055][Math.abs(off)]*(off>0?.94:1)*(off?nearby:1);
  const mass=q.size*w;
  total+=mass;if(!off)here=mass;
  for(const k in q)if(Number.isFinite(q[k])){
   scores[k]=(scores[k]||0)+mass*q[k];
   weight[k]=(weight[k]||0)+mass
  }
 }
 if(!total)return;
 // Small samples are pulled toward the player's own tools, not a fixed result.
 // A 2014 sample retains its size even when the manager started in 2001.
 // Preserve more of the signal for full seasons. Game development carries
 // greater weight for substitutes, injuries and alternate careers.
 const full=S.data88?clamp(here/(arm?65:375),0,1):0;
 const history=clamp(1-(y-start)*.062,.48,1);
 const blend=(history+(1-history)*full*.83)*(age!=null?clamp(.48+age*.14+here/(here+seen)*.6,.48,1):1);
 const trust=total/(total+seen*.8)*blend;
 const group={trust,here};
 for(const k in scores)group[k]=scores[k]/weight[k];
 return group
}
function lineupBat87(p){
 if(P(p)||p.replay||p.plan||p.editor85&&!p.editor85.restored||!baseline[S.y]&&!(S.data87&&S.y===2026))return 0;
 const b=observed87(typeof importId87==='function'?importId87(p):identityKey84(p),false,S.y);
 if(!b)return 0;
 const w=clamp(1-(S.y-(S.startYear??S.y))*.11,.25,1);
 const volume=b.size/games(S.y);
 return w*clamp(5.7*(volume-2.02),-4,11)
}
function prepareRates87(clubs){
 const bats=[],pitchers=[];
 for(const c of clubs){
  c.b.forEach((e,i)=>bats.push([e,i<9?.85/9:.15/Math.max(1,c.b.length-9)]));
  c.p.slice(0,13).forEach((e,i)=>pitchers.push([e,i<5?.64/5:.36/8]));
 }
 const lg=S.y===2026&&S.data87?form26Data87.lg:leagueRates87[S.y]||leagueRates87[2025];
 for(const [group,arm] of [[bats,false],[pitchers,true]]){
  const denom=sum(group,pair=>pair[1]);
  const mean=f=>sum(group,([e,w])=>w*f(e))/denom;
  const powerSuppression=clubs[0].environment86.hrSuppression;
  const miss=clubs[0].environment86.miss;
  // Neutral component of each player's quality before coaching, fatigue & form.
  function offsets(e){
   const v=e.raw-(arm?.68:1)*(e.h.swing||0);
   return arm?[
    -v*.0021-e.stuff*.0007,
    -v*.0007-e.control*.001-e.command86*.007,
    -v*powerSuppression-e.movement*.0025,
    v*.002+e.stuff*.0016+e.breaking*.002+miss*e.command86
   ]:[
    v*.0021+e.contact*.00135,
    v*.0007+e.eye*.00215,
    v*.00285+e.slug*.00565,
    -v*.002-e.contact*.0015
   ]
  }
  const center=[0,1,2,3].map(i=>mean(e=>offsets(e)[i]));
  const fields=['avgAdj87','bbAdj87','hrAdj87','kAdj87'];
  const contact=clubs[0].environment86;
  for(const [e] of group){
   const a=stylePrior87(e.x);
   if(!a)continue;
   const base=offsets(e).map((v,i)=>v-center[i]);
   const scale=a.trust;
   let target;
   if(!arm){
    const chance=clamp((lg.avg+a.contact)*(lg.ab-(a.eye||0)),.15,.39);
    const sluggers=(lg.hr+a.hitPower)/chance-lg.hr/(lg.avg*lg.ab);
    target=[a.contact*.97,a.eye,sluggers*1.11,a.strike];
    if(a.here&&e.x.plan?.level!=='pick'){
     const pa=a.here/games(S.y);
     const gap=clamp((3.36-pa)*.205,-.17,.27);
     e.rotate87=gap*scale
    }
    if(a.double!=null)e.doubleAdj87=clamp((a.double-(contact.double??.189))*scale*.83,-.105,.135);
    if(a.triple!=null)e.tripleAdj87=clamp((a.triple-(contact.triple??.016))*scale*.82,-.016,.065);
    if(a.run!=null){
     const speed=clamp(8.2+390*a.run,.55,29);
     e.legs+=(speed-e.legs)*scale;
     if(a.take!=null)e.take87=clamp(.70+scale*(a.take-.7),.45,.92)
    }
   }else{
    const quality=a.er*.74+(a.fip??a.er)*.26;
    const allowed=a.contact??quality*.027;
    target=[allowed*.74+quality*.013,a.eye,
     a.hitPower==null?null:a.hitPower/9.2+quality*.006,a.strike==null?null:a.strike*1.025]
   }
   for(const [i,k] of fields.entries()){
    if(!Number.isFinite(target[i]))continue;
    const limit=[arm?.072:.058,.071,.208,.128][i];
    const strength=arm?[.89,.94,.85,1][i]:[.93,.96,1,.98][i];
    e[k]=clamp((target[i]-base[i])*scale*strength,-limit,limit)
   }
   if(S.data87&&a.here){
    // A long season is evidence that the player can handle a large role.
    // Offsets are centred against all clubs below. Keep user-edited careers out.
    if(!arm){
     const regular=clamp((a.here/games(S.y)-2.15)*.54,-.8,1);
     e.avgAdj87=(e.avgAdj87||0)+scale*(regular*.0065+a.contact*.055)
    }else if(e.h?.role==='SP'){
     const volume=clamp((a.here-82)/73,0,1);
     const quality=clamp(-(.74*(a.er||0)+.26*(a.fip??a.er??0))/1.7,-.55,1);
     // Pitchers with a complete arsenal already have an additional
     // command bonus from the mound model. Avoid counting it twice.
     const amount=scale*volume*(1-.76*(e.command86||0));
     e.avgAdj87=(e.avgAdj87||0)-amount*(.006+.008*quality);
     e.bbAdj87=(e.bbAdj87||0)-amount*(.002+.003*quality);
     if(a.strike!=null)e.kAdj87=(e.kAdj87||0)+amount*clamp(.012+.10*a.strike,0,.022)
    }
   }
   if(arm&&typeof reliefEffect87==='function')reliefEffect87(e,a);
  }
  // Centre the shifts at league level, without balancing individual clubs.
  for(const k of arm?fields:fields.concat('doubleAdj87','tripleAdj87')){
   const drift=mean(e=>e[k]||0);
   for(const [e] of group)e[k]=(e[k]||0)-drift
  }
 }
}
