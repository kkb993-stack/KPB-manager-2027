'use strict';
// Only winter development reads this retrospective profile. No player or
// draft fields are written, and no extra random draws occur during creation.
const developmentRecords87=new Map();
function developmentPrior87(p){
 const id=identityKey84(p),z=master.get(id),arm=P(p);
 if(!z||z[3]||z[1]!==p.name&&!earlierName87(id,p.name)&&!historicalTalent85(p))return;
 const key=id+'/'+p.draftYear+(arm?'p':'b');
 if(developmentRecords87.has(key))return developmentRecords87.get(key);
 // Use unique KBO seasons, not separate records for each club after a trade.
 // Skip other sports roles, games before this draft and very late returns.
 let seasons=0,performance=0;
 const exposure={};
 for(let y=p.draftYear;y<=Math.min(2025,p.draftYear+12);y++){
  const q=observed87(id,arm,y);
  if(!q)continue;
  const share=arm?Math.max(q.size/125,q.g/50):q.size/450;
  const load=clamp(share,0,1);
  const quality=arm?-(.6*q.er+.4*(q.fip??q.er))/2:
   q.contact*11+(q.eye||0)*5+(q.iso??q.hitPower*3)*4;
  // A handful of appearances can indicate a debut, not a reliable rate.
  const trust=q.size/(q.size+(arm?35:150));
  exposure[y]=load;
  seasons+=load;performance+=load*trust*clamp(quality,-1,1)
 }
 const depth=clamp((seasons-.5)/4.5,0,1);
 const record={exposure,weight:depth*(1+performance/Math.max(seasons,1)*.48)};
 developmentRecords87.set(key,record);
 return record
}
// Completed in-game first-team statistics only. Use separate denominators for
// pitchers and hitters, regress small samples, and retain the existing injury,
// coaching, prospect and opportunity effects in advanceRating.
function seasonProgress87(h,arm){
 const league=leagueRates87[h.y]||leagueRates87[2025];
 const size=arm?h.ip:h.pa;
 if(!(size>0)||!league)return 0;
 let grade;
 if(arm){
  const command=h.bf?(h.k-h.bb)/h.bf-(league.k-league.bb):0;
  const prevention=league.era-(h.fip??h.era??league.era);
  grade=command*6+.28*prevention
 }else{
  grade=6*(h.obp-league.obp)+2.8*(h.slg-league.slg)
 }
 if(!Number.isFinite(grade))return 0;
 return clamp(grade,-1,1)*size/(size+(arm?38:160))
}
function growthAdjustment87(p,h){
 if(!Number.isInteger(p.draftYear)||p.draftYear>=S.y||h?.y!==S.y-1||p.age>28||p.foreign||p.replay||
    p.editor85&&!p.editor85.restored||p.path86&&p.path86.kind!=='proven'||
    p.entryRole83==='SP'&&P(p))return 0;
 const room=clamp((p.pot-p.ov)/11,0,1);
 if(!room)return 0;
 const form=seasonProgress87(h,P(p)),record=developmentPrior87(p);
 let support=0;
 if(record?.weight){
  // A short window smooths gaps in the historical workload. Current simulated
  // appearances supersede that proxy once the prospect earns a regular role.
  const load=record.exposure;
  const window=.45*(load[S.y]||0)+.35*(load[S.y+1]||0)+.2*(load[S.y-1]||0);
  const ready=clamp((78-p.ov)/11,0,1);
  const emerging=clamp(1-(P(p)?Math.max((h.ip||0)/105,(h.g||0)/40):(h.pa||0)/320),0,1);
  const base=p.path86?.kind==='proven' ? .3 : .8;
  support=record.weight*ready*emerging*(base+1.15*window)
 }
 // Already-established starters have less left to learn from a hot year.
 const formWeight=clamp((85-p.ov)/15,.16,1);
 return room*(p.age<=26?1:.6)*(Math.min(2,support)+form*formWeight*1.2)
}
// A full free-agent market can leave no one willing to develop unsigned
// rookies in later drafts. Give AI clubs one inexpensive trial after ordinary
// offers resolve. Rank only from the current game, without any hidden ceiling.
function developmentMarket87(others){
 const clubs=others.filter(t=>t!==S.team&&S.teams[t]?.length<70);
 if(!clubs.length)return;
 const score=p=>{
  if(p.status!=='free'||p.group||p.foreign||p.replay||p.age>25||!p.draftYear||
     p.faCount||p.debt||p.signedYear===S.y||p.editor85&&!p.editor85.restored)return 0;
  if(p.undrafted&&p.draftYear===S.y)return p.scout||p.ov;
  if(p.released!==S.y||p.last?.y!==S.y-1||p.ov<64)return 0;
  return p.ov+1.6*(26-p.age)+clamp(p.last.war||0,-1,2)
 };
 const prospects=S.free.map(p=>[p,score(p)]).filter(([,value])=>value>=72).sort((a,b)=>b[1]-a[1]);
 for(const [p] of prospects){
  if(!clubs.length)break;
  const options=clubs.map(t=>({t,fit:needValue(chart(t),p)-.25*S.teams[t].length,price:asking(p,t)}))
   .sort((a,b)=>b.fit-a.fit);
  const offer=options.find(x=>x.price<=Math.max(.3,1.6*scale8())&&!legal(p,x.t,x.price));
  if(!offer)continue;
  const {t,price}=offer;
  contract(p,t,price,1);
  clubs.splice(clubs.indexOf(t),1)
 }
}
