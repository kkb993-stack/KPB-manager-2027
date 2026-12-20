'use strict';
// No winner names, roster IDs or future season lines enter the vote.
// The 99 ballots and their preferences are game assumptions, not real voters.
function rookieBallot90(p){
 if(p.foreign||p.ineligible||['MLB','아시아'].includes(p.origin)||p.awards?.some(a=>a.type==='신인왕'))return false;
 const id=identityKey84(p),z=master.get(id);
 if(z?.[3])return false;
 // Documented signing seasons and pre-career service periods. Never
 // project that service into a player's simulated years. See mvp90.md.
 const joined={'72351':2002,'70356':2000};
 const service=id==='72443'&&!p.draftYear?[2006,2007].filter(y=>y<S.startYear).length:0;
 const entry=p.draftYear||walkOnBook88[id]?.[0]||scheduledIds88.get(id)||joined[id];
 if(!entry||entry>S.y||entry<S.y-5-service)return false;
 let pa=0,outs=0;
 // Use only the years before the manager took over. A player's alternative
 // career may have reached the majors earlier or later than in the KBO.
 if(!p.draftYear){
  if(!z||p.replay||z[1]!==p.name&&!earlierName87(id,p.name)||reentry88[id]?.[2]?.includes('해외'))return false;
  if(z[4].some(r=>r[0]<entry))return false;
  for(let y=entry;y<S.startYear;y++){
   pa+=baseline[y]?.['b'+id]?.[5]||0;
   if(baseline[y]?.['p'+id]){
    const ip=extraRecord87(id,y,true).ip;
    if(!Number.isFinite(ip))return false;
    outs+=Math.round(ip*3)
   }
  }
 }
 for(const h of p.history||[])if(h.y<S.y){
  outs+=h.outs??Math.round(3*(h.ip||0));pa+=h.pa??((h.ab||0)+(h.bb||0))
 }
 return pa<=60&&outs<=90
}
function voteRace90(board,rookie){
 const season=S.y;
 const eligible=rookie?board.filter(x=>rookieBallot90(x.p)):board;
 if(!eligible.length)return;
 const rows=eligible.map(x=>({x,pitch:pitStat(x.h),badges:[],race:0,triple:0,first:0,points:0}));
 const keys=[['avg','타율'],['hr','홈런'],['rbi','타점'],['obp','출루율'],['slg','장타율'],['sb','도루'],['h','안타'],['r','득점'],
  ['era','ERA'],['w','다승'],['k','탈삼진'],['sv','세이브'],['hold','홀드'],['wp','승률']];
 for(let i=0;i<keys.length;i++){
  const [key,label]=keys[i],low=key==='era';
  const list=rows.filter(a=>{
   const h=a.x.h;
   if(a.pitch!==(i>=8)||!Number.isFinite(h[key]))return false;
   if(key==='wp')return h.w>=10;
   if(low)return h.ip>=games(season)*(rookie?.5:1);
   if(i===0||i===3||i===4)return h.pa>=paCut(season)*(rookie?.52:1);
   return h[key]>0
  }).sort((a,b)=>(low?1:-1)*(a.x.h[key]-b.x.h[key]));
  if(!list.length)continue;
  const top=list[0].x.h[key],major=i<3||i>=8&&i<=10;
  let rank=0;
  list.forEach((a,j)=>{
   const v=a.x.h[key];
   if(v!==list[j-1]?.x.h[key])rank=j;
   if(rank>2)return;
   const w=major?(a.pitch?.69:.54):i===11?.60:.155;
   a.race+=w*[1,.43,.20][rank];
   if(!rank){
    a.badges.push(label);if(major)a.triple++;
    if(major&&!low&&j===0&&list[1]&&['k','w','hr','rbi'].includes(key)){
     a.race+=clamp(v/Math.max(1,list[1].x.h[key])-1,0,.5)*1.24
    }
   }
  })
 }
 const n=99,points=season>=2016&&season<=2021?(rookie?[5,3,1]:[8,4,3,2,1]):[1];
 for(const a of rows){
  const h=a.x.h,team=S.standings.findIndex(t=>t.id===h.team);
  a.value=h.war*(a.pitch?1.15:1);
  if(a.triple===3)a.race+=1.42;
  if(rookie)a.race*=.55;
  a.team=team===0?.33:team>0&&team<=2?.15:0;
  a.base=a.value+a.race+a.team
 }
 const pool=rows.sort((a,b)=>b.base-a.base).slice(0,rookie?12:16);
 let seed=(S.salt^Math.imul(season,49157)^(rookie?34591:0))>>>0;
 const draw=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const voters=[];
 for(let v=0;v<n;v++){
  const tradition=draw()*1.7+.18,club=draw()*2,preference=(draw()-.5)*1.35;
  const ballot=pool.map(a=>({a,score:a.value*(1.25-.27*tradition)+a.race*tradition+
    a.team*club+(a.pitch?preference:0)+(draw()+draw()+draw()-1.5)*1.64}))
    .sort((a,b)=>b.score-a.score).map(t=>t.a);
  voters.push(ballot);ballot[0].first++;
  points.forEach((x,i)=>{if(ballot[i])ballot[i].points+=x})
 }
 pool.sort((a,b)=>b.points-a.points||b.first-a.first||b.base-a.base);
 const runoff=season<2016&&pool.length>1&&pool[0].first<=n/2;
 if(runoff){
  const [a,b]=pool;
  a.final=voters.filter(v=>v.indexOf(a)<v.indexOf(b)).length;b.final=n-a.final;
  if(b.final>a.final){pool[0]=b;pool[1]=a}
 }
 const view={n,runoff,ranked:points.length>1,top:pool.slice(0,3).map(({x,badges,points,first,final})=>({
  id:x.p.id,name:x.p.name,team:x.h.team,war:x.h.war,role:x.h.role,badges,points,first,final
 }))};
 return {winner:pool[0].x,view}
}
function awardsVote90(board){
 const mvp=voteRace90(board,false),rookie=voteRace90(board,true);
 const year=S.career.find(r=>r.y===S.y);
 if(year)year.ballot90=[mvp?.view,rookie?.view];
 return [mvp?.winner,rookie?.winner]
}

function voteCard90(r){
 const ballots=r.ballot90;if(!ballots)return '';
 return ballots.map((v,index)=>{
  if(!v?.top?.length)return '';
  const winner=v.top[0],kind=index?'신인왕':'MVP';
  const desc=v.ranked?'순위 점수제':v.runoff?'결선 투표':r.y<2016?'과반 득표':'최다 득표';
  const max=v.ranked?(index?5:8)*v.n:v.n;
  const count=v.runoff?winner.final:winner.points;
  const bar=v.top.map((a,i)=>{
   const name=esc(a.name),value=v.runoff?a.final:a.points;
   const stat=value==null?'1차 '+a.first+'표':value+(v.ranked?'점':'표');
   const note=v.ranked?'1위 '+a.first+'표':v.runoff&&value!=null?'1차 '+a.first+'표':'WAR '+fmt(a.war);
   const titles=Array.isArray(a.badges)&&a.badges.length?(index?'신인 중 ':'')+a.badges.map(esc).join(' · ')+' 1위':'';
   return '<li><div class="voteHead90"><span class="voteRank90">'+(i+1)+'</span>'+
    btn(name,'profile',a.id,'plain link')+'<span>'+esc(short(a.team,r.y))+' · '+esc(a.role||'')+'</span>'+
    '<strong>'+stat+'</strong></div><div class="voteBar90"><i style="width:'+
    (100*(value??a.first)/max).toFixed(1)+'%"></i></div><div class="voteDesc90"><span>'+titles+'</span><span>'+note+'</span></div></li>'
  }).join('');
  const rule=v.ranked?(index?'1~3위에 5·3·1점':'1~5위에 8·4·3·2·1점')+'을 줍니다.':v.runoff?'과반 득표자가 없어 1·2위로 결선 투표를 진행했습니다.':'한 사람당 한 표씩 행사합니다.';
  return '<details class="ballot90 panel"><summary><span>'+kind+' 투표 · '+esc(winner.name)+'</span><strong>'+count+(v.ranked?'점':'표')+'</strong></summary>'+
   '<p>'+r.y+'시즌 '+desc+' · 모의 투표 '+v.n+'인</p><ol>'+bar+'</ol><small>'+rule+
   ' 타이틀 경쟁, WAR와 팀 순위를 반영합니다.'+(index?' 신인 순위는 후보끼리 비교하며 타율과 ERA는 별도 출전 기준을 적용합니다.':'')+'</small></details>'
 }).join('')
}
