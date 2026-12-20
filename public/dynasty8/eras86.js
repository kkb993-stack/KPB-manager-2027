'use strict';
// Per-season batting environment. Cross-check: https://www.yagoonara.com/kbo-seasons
// AVG per thousand and walks per 10,000 PA. H, HR, K, PA come from the local record book.
const battingFactors86=[[274,1038],[263,827],[269,906],[266,939],[263,887],[255,865],[263,927],[267,920],[275,1025],[270,972],[265,958],[258,912],[268,969],[289,949],[280,926],[290,933],[286,795],[286,812],[267,854],[273,938],[260,1051],[260,881],[263,914],[277,919],[262,915]];
// HBP frequency, historic extra-base shares and running intensity, in scaled units.
const contactFactors86=[[123,176,16,20],[161,176,16,19],[147,179,16,17],[165,173,13,16],[182,167,13,20],[140,168,13,20],[133,173,15,20],[124,166,21,25],[135,176,16,25],[148,170,14,27],[125,166,17,23],[123,174,18,25],[157,177,18,26],[134,187,21,22],[154,180,15,21],[139,170,17,18],[168,179,15,14],[151,183,13,16],[128,174,17,18],[126,172,14,16],[141,174,13,17],[129,173,16,16],[124,171,17,18],[137,171,16,20],[144,175,16,19]];
const weather86=new Map();
function eraProfile86(y){
 if(y===2026&&S?.data87&&typeof form26Data87!=='undefined'){
  const a=form26Data87.lg;return {avg:a.avg,walk:a.bb,strike:a.k,homers:a.hr/(a.avg*a.ab)}
 }
 if(weather86.has(y))return weather86.get(y);
 if(y>2025||y<2001)return {avg:.267,walk:.092,strike:.186,homers:.093};
 const [av,walk]=battingFactors86[y-2001];
 let hit=0,hr=0,pa=0,k=0;
 for(const [key,row] of Object.entries(baseline[y])){
  if(key[0]==='b'){hit+=row[3];hr+=row[2];pa+=row[5]}
  else if(key[0]==='p')k+=row[4]
 }
 const profile={avg:av/1000,walk:walk/10000,strike:k/pa,homers:hr/hit};
 weather86.set(y,profile);return profile
}
function leagueEnvironment86(clubs){
 // Adjust the common league baseline once before Opening Day, preserving differences
 // between teams. No adjustment uses a game's outcome, an individual target or a name.
 const y=S.y,base=environment86(y),ref=eraProfile86(y);
 const live26=y===2026&&S.data87&&typeof form26Data87!=='undefined'?form26Data87.lg:null;
 const [hbp,double,triple,sb]=live26?[live26.hbp*10000,live26.double*1000,live26.triple*1000,19]:contactFactors86[y-2001]||[137,175,16,19];
 const course=S.data90?runningEnv90(y):{};
 const contact={...scoreProfile87(y),...course,hbp:hbp/10000,double:double/1000,triple:triple/1000,run:sb/13,
  advance:y>=2019?.76:y>=2008?.66:y<=2005?.61:.63,
  firstToThird:course.rush90||(y>=2019?.30:y>=2008?.18:0)};
 if(course.dp90){
  contact.bunt87*=y<2007?1.16:y<2014?1.1:y<2019?1.21:1.09;
  contact.advance+=y<2019?.105:.065;
  contact.reach87*=1.034
 }
 if(y===2006)return {...base,...contact,walk:.081,power:base.power-(course.dp90?.0046:.0005),hit:base.hit-(course.dp90?.004:.0015),strike:.8475};
 const bats=[],arms=[];
 for(const c of clubs){
  c.b.forEach((b,i)=>bats.push({b,w:i<9?.85/9:.15/Math.max(1,c.b.length-9)}));
  c.p.slice(0,13).forEach((p,i)=>arms.push({p,w:i<5?.64/5:.36/8}));
 }
 const bat=f=>sum(bats,({b,w})=>f(b)*w)/sum(bats,x=>x.w);
 const arm=f=>sum(arms,({p,w})=>f(p)*w)/sum(arms,x=>x.w);
 const attack=bat(x=>x.val),pitch=arm(x=>x.val);
 const defense=bat(x=>x.val*.56+38+x.field);
 const advantage=attack-pitch;
 const walk=ref.walk*((y>=2019?.983:.967)+(course.dp90&&y<2014?.021:0))-advantage*.0007-bat(x=>x.eye)*.00215+arm(x=>x.control)*.001+arm(x=>x.command86)*.007;
 const hit=.905*(ref.avg-.004+(course.dp90?(y<2006?.0044:y<2014?.003:.0024):0))-.239-(78-defense)*.0016-advantage*.0021-bat(x=>x.contact)*.00135+arm(x=>x.stuff)*.0007;
 const strike=1-ref.strike*.990-advantage*.002-bat(x=>x.contact)*.0015+arm(x=>x.stuff)*.0016+arm(x=>x.breaking)*.002;
 const impact=bat(x=>(x.val-69)*.00285+x.slug*.00565)-arm(x=>(x.val-70)*base.hrSuppression+x.movement*.0025);
 let target=ref.homers*(y>=2017?.911:.892);
 let power=target-.072-impact;
 // Account for clipping on light hitters. Approximate a typical opposing pitching staff.
 const opp=arm(x=>(x.val-70)*base.hrSuppression+x.movement*.0025);
 for(let step=0;step<3;step++){
  const expected=bat(b=>clamp(.072+power+(b.val-69)*.00285+b.slug*.00565-opp,.01,.32));
  power+=target-expected
 }
 return {...base,...contact,hit:clamp(hit,-.045,.045),walk:clamp(walk,.062,.13),power:clamp(power,-.10,.09),strike:clamp(strike,.745,.885)}
}
function battingReplacement86(lg={}){
 let hits=0,total=0,walks=0,ab=0,pa=0;
 for(let t of ids())for(let p of yearPlayers86(t)){
  let h=p.last;
  if(!h?.pa)continue;
  hits+=h.h;walks+=h.bb+(h.hbp||0);total+=h.tb;ab+=h.ab;pa+=h.pa-(h.sac||0)
 }
 lg.obp=pa?(hits+walks)/pa:0;
 lg.slg=ab?total/ab:0;
 return pa&&ab?clamp(lg.obp+lg.slg-.112,.57,.70):.61
}
