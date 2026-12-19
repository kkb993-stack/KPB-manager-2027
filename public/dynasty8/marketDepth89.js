'use strict';
// Confirmed first KBO contracts for 2027 as of Dec 18, 2026.
// Keys below are local, never official player numbers. Contract totals in
// ten-thousand USD guide the demand, not the simulated signing or team.
// See docs/team/marketDepth89.md for sources and role assumptions.
const incomingImports89=[
 ['beck','트리스탄 벡',1996,'SP','LG',87.8],
 ['richardson','라이언 리차드슨',2000,'SP','SK',100],
 ['hinds','리스 하인즈',2000,'OF','SK',87.8],
 ['suarez','호세 수아레즈',1998,'SP','BE',100],
 ['alexander','제이슨 알렉산더',1993,'SP','NC',90],
 ['julien','에드워드 줄리엔',1999,'2B','NC',100],
 ['watson','트로이 왓슨',1997,'SP','HH',100],
 ['scholtens','제시 숄튼스',1994,'SP','HH',87.5],
 ['mata','브라이언 마타',1999,'SP','SS',90],
 ['iwashita','이와시타 다이키',1996,'RP','SK',15,true],
 ['thorpe','루이스 소프',1995,'RP','KT',20,true],
 ['fukutani','후쿠타니 코지',1991,'RP','WO',20,true]
];
// Pitching samples: outs, strikeouts, ERA, starts (where available),
// games, WHIP (where available). Mixed competitions, see the source ledger.
// The reference levels are game assumptions, not official league averages.
const overseasArm89={
 beck:['mlb',530,132,4.08,5,85],
 richardson:['minor',1477,525,4.53,102,167,1.44],
 suarez:['mlb',1372,423,5.37,null,151],
 alexander:['mlb',502,125,5.54,26,40],
 watson:['minor',241,61,3.14,13,31,1.18],
 scholtens:['mlb',143,37,4.34,2,12,1.34],
 mata:['npb',102,38,2.65,null,7],
 iwashita:['independent',280,110,3.18,19,19],
 thorpe:['mlb',178,47,5.76,7,24,1.74],
 fukutani:['npb',1650,412,4.04,53,304]
};
function entrantProfile89(key){
 if(key==='hinds'){
  // 2025 and 2026 Triple-A. Home runs and steals per 140 games.
  const hr=140*(24+15)/(107+76),sb=140*(21+14)/(107+76);
  return {rating:1,skills:{slug:Math.round((hr-14)*.55),speed:Math.round((sb-10)*.4)}}
 }
 if(key==='julien'){
  // Weight both levels by games. OBP - AVG is a rough strike-zone proxy.
  const power=140*(30+58)/(355+403);
  return {rating:1,skills:{slug:Math.round((power-12)*.7),eye:Math.round((.426-.277-.08)*115)}}
 }
 const [source,outs,k,era,starts,g,whip]=overseasArm89[key];
 const [midEra,midK9]=({mlb:[4.65,8.5],minor:[4.35,8.6],npb:[3.55,7.4],independent:[3.6,8.8]})[source];
 const w=outs/(outs+330),run=(midEra-era)*w,miss=(k*27/outs-midK9)*w;
 const skills={stuff:Math.round(clamp(4*miss,-7,7)),movement:Math.round(clamp(5*run,-6,6))};
 if(whip!=null)skills.control=Math.round(clamp((1.35-whip)*45*w,-6,6));
 if(starts!=null)skills.stamina=Math.round((starts/g-.4)*13*w);
 return {rating:Math.round(clamp(2*run+.75*miss,-3,3)),skills}
}
const incomingSkills89=new Map(incomingImports89.map(([key])=>['intl27_'+key,entrantProfile89(key)]));
function importTools89(p,t){
 const profile=incomingSkills89.get(p.id);
 if(!profile||p.replay)return;
 for(const [k,value] of Object.entries(profile.skills)){
  // Preserve a little scouting variance. Relief and rotation duties keep
  // distinct stamina baselines even if the player's new role has changed.
  const base=k==='stamina'?(p.pos==='SP'?5:-5):0;
  t[k]=base+Math.round(value+.18*(t[k]-base))
 }
}
function depthMarket89(pool,held){
 if(!S.data89||S.y<2027||S.y>2027&&!S.replay)return;
 const seen=new Set(held),names=new Set();
 for(const p of all().concat(pool)){
  seen.add(importId87(p));
  if(p.status!=='retired'&&p.status!=='abroad'||p.exitYear>=S.y-2)names.add(p.name)
 }
 // Regular import in 2026, Asian quota in 2027. An existing contract or
 // negotiation always keeps its original slot, identity and renewal rights.
 const quota=id=>season26Asia87.has(id)||id==='56464';
 const offer=(id,name,pos,birth,asia,ov,usd,origin,year)=>{
  const replay=S.y>2027;
  const key=replay?'visit'+S.y+'_quota_'+id:id;
  if(seen.has(key)||names.has(name)||!replay&&S.used.includes(id))return;
  const p=person(key,name,pos,(replay?year:S.y)-birth,ov,ov+4,true);
  Object.assign(p,{origin,asia,usd,oldTeam:null,status:'free',ageEstimated:false,marketDepth89:true});
  if(replay)Object.assign(p,{replay:true,classYear:year});
  seen.add(key);names.add(name);pool.push(p)
 };
 for(const [key,name,birth,pos,,total,asia=false] of incomingImports89){
  if(S.y>2027&&!asia)continue;
  const ov=(asia?65:67)+Math.round(10*total/(asia?20:100))+incomingSkills89.get('intl27_'+key).rating;
  offer('intl27_'+key,name,pos,birth,asia,ov,Math.round(total),S.y>2027?'아시아':(asia?'아시아':'외인')+' · 27년 신규 후보',2027)
 }
 const book=form26Data87;
 if(S.y===2027){
  // The 2026 helper previously established these aliases only in 2026.
  for(const p of pool){
   const id=importId87(p);
   if(held.has(p.id)||id===p.id||!book.entries[id])continue;
   p.sourceId=id;p.age=S.y-book.entries[id][1];p.ageEstimated=false;
   p.pos=entry26Role87(id,book.entries[id][2])
  }
 }
 // Offer last year's unsigned KBO imports. Active, reserved, released,
 // retired and departed IDs are all already in seen. In the opt-in replay
 // only supplement the original Asian list with other observed entrants.
 for(const id of Object.keys(book.team)){
  const old=master.get(id),row=book.entries[id],asia=quota(id);
  if(S.y>2027&&(!asia||asianIds87.includes(id)))continue;
  if(S.y===2027&&seen.has(id))continue;
  if(!old?.[3]&&(!row||!id.startsWith('56')||id==='56708'||id==='56709'||Object.values(events83).some(x=>x[2]===id)))continue;
  const birth=old?.[2]??row?.[1],name=old?.[1]??row?.[0];
  if(!birth||!name)continue;
  const pos=entry26Role87(id,old?.[4].at(-1)?.[2]??row?.[2]??'OF');
  const sample=observed26_87(id,P({pos}));
  if(!sample)continue;
  const weight=clamp(sample.size/(pos==='SP'?155:pos==='RP'?55:500),0,1);
  const ov=clamp(Math.round(64+14*weight),64,78);
  offer(id,name,pos,birth,asia,ov,asia?20:Math.round(45+45*weight),
    S.y>2027?'아시아':(asia?'아시아':'KBO')+' · 가상 협상',id==='56464'?2027:2026)
 }
}
