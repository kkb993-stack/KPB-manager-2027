'use strict';
// Initial careers only. Source links in docs/team/opening88.md and expansion88.md, moves88.md.
const retiredBy88=[
 [2001,"85110","김용수"],
 [2002,"89670","조계현"],
 [2004,"88510","김응국"],
 [2004,"89778","강석천"],
 [2005,"91514","박정태"],
 [2006,"87760","장종훈"],
 [2006,"89620","이강철"],
 [2006,"91818","조규제"],
 [2007,"92701","지연규"],
 [2008,"94450","김한수"],
 [2010,"89770","송진우"],
 [2010,"92704","정민철"],
 [2010,"91511","전준호"],
 [2010,"90350","조웅천"],
 [2011,"93410","양준혁"],
 [2011,"93715","구대성"],
 [2011,"96734","이영우"],
 [2013,"62761","박찬호"],
 [2014,"94132","최동수"],
 [2016,"96307","박진만"],
 [2016,"97571","손민한"],
 [2016,"98259","이혜천"],
 [2016,"96251","박명환"],
 [2016,"97202","진갑용"],
 [2017,"99222","홍성흔"],
 [2018,"95436","이승엽"],
 [2018,"94629","이호준"],
 [2019,"99810","이진영"],
 [2020,"70756","이범호"],
 [2020,"71432","박한이"],
 [2020,"63111","류제국"],
 [2021,"71752","김태균"],
 [2021,"72133","박용택"],
 [2021,"75808","정근우"],
 [2022,"74339","유한준"],
 [2022,"76249","민병헌"],
 [2023,"71564","이대호"],
 [2023,"78629","나지완"],
 [2023,"77248","오재원"],
 [2024,"74513","장원준"],
 [2025,"51817","추신수"],
 [2025,"74857","정우람"],
 [2025,"74206","김재호"],
 [2025,"71837","김강민"],
 [2025,"73113","박경수"],
 [2025,"62556","신본기"],
 [2025,"78148","정찬헌"],
 [2026,"75421","오승환"],
 [2026,"75125","박병호"],
 [2026,"78352","임창민"],
 [2026,"75566","이원석"],
 [2001,"89351","정명원"],
 [2005,"93147","이상훈"],
 [2007,"95712","강인권"],
 [2008,"94528","주형광"],
 [2009,"92301","정민태"],
 [2009,"92508","염종석"],
 [2010,"90419","김동수"],
 [2012,"93607","이종범"],
 [2013,"96362","박재홍"],
 [2013,"98330","김수경"],
 [2015,"70612","김상훈"],
 [2015,"72427","현재윤"],
 [2015,"94228","류택현"],
 [2016,"77623","최희섭"],
 [2016,"78640","서재응"],
 [2016,"96610","장성호"],
 [2017,"73228","전병두"],
 [2018,"97336","최영필"],
 [2019,"72466","조동찬"],
 [2019,"73339","이종욱"],
 [2019,"99606","정성훈"],
 [2020,"71118","이동현"],
 [2020,"73213","손시헌"],
 [2020,"74846","박정권"],
 [2021,"73342","이택근"],
 [2021,"74838","윤희상"],
 [2021,"76858","박희수"],
 [2021,"77463","채태인"],
 [2022,"71184","이성우"],
 [2022,"73136","이성열"],
 [2022,"74359","오주원"],
 [2022,"78217","김용의"],
 [2022,"78813","모창민"],
 [2022,"79229","유희관"],
 [2023,"76329","이현승"],
 [2024,"79150","정주현"]
];
const arrivalBook88=[
 [2013,"70820","이승호","LT","NC","special"],
 [2013,"99314","송신영","HH","NC","special"],
 [2013,"78248","고창성","BE","NC","special"],
 [2013,"61323","이태양","WO","NC","special"],
 [2013,"78813","모창민","SK","NC","special"],
 [2013,"75441","조영훈","HT","NC","special"],
 [2013,"78122","김태군","LG","NC","special"],
 [2013,"77454","김종호","SS","NC","special"],
 [2013,"74358","조평호","WO","NC","secondary"],
 [2013,"60263","이재학","BE","NC","secondary"],
 [2013,"61456","윤영삼","SS","NC","secondary"],
 [2013,"75344","허준","WO","NC","secondary"],
 [2013,"72643","문수호","SS","NC","secondary"],
 [2013,"78352","임창민","WO","NC","trade"],
 [2013,"75307","차화준","WO","NC","trade"],
 [2013,"71806","김동건","SK","NC","tryout"],
 [2013,"72261","황덕균","BE","NC","tryout"],
 [2013,"77853","한윤기","SK","NC","tryout"],
 [2013,"75867","김진성","WO","NC","release"],
 [2013,"76118","원종현","LG","NC","release"],
 [2013,"60566","이상호","SK","NC","release"],
 [2013,"78366","민태호","WO","NC","release"],
 [2013,"60102","이태원","LG","NC","release"],
 [2013,"75143","강병우","WO","NC","release"],
 [2013,"79657","박상혁","HT","NC","join"],
 [2013,"78694","이명환","HT","NC","join"],
 [2015,"70646","김상현","SK","KT","special"],
 [2015,"73153","이대형","HT","KT","special"],
 [2015,"64166","배정대","LG","KT","special"],
 [2015,"74223","용덕한","LT","KT","special"],
 [2015,"75730","윤근영","HH","KT","special"],
 [2015,"63935","이성민","NC","KT","special"],
 [2015,"77318","장시환","WO","KT","special"],
 [2015,"60264","정대현","BE","KT","special"],
 [2015,"61894","김주원","SK","KT","secondary"],
 [2015,"63137","이윤학","LG","KT","secondary"],
 [2015,"76225","김건국","NC","KT","secondary"],
 [2015,"62463","이준형","SS","KT","secondary"],
 [2015,"77462","김동욱","SS","KT","secondary"],
 [2015,"63448","김영환","SS","KT","secondary"],
 [2015,"62468","신용승","SS","KT","secondary"],
 [2015,"78753","김지열","WO","KT","secondary"],
 [2015,"71835","조중근","WO","KT","trade"],
 [2015,"71504","신명철","SS","KT","release"],
 [2015,"96610","장성호","LT","KT","release"],
 [2015,"78242","윤도경","BE","KT","release"],
 [2015,"60343","이해창","WO","KT","release"],
 [2015,"76119","김기표","LG","KT","release"],
 [2015,"72261","황덕균","NC","KT","release"],
 [2015,"78762","한윤섭","HH","KT","join"],
 [2015,"60848","최원재","SK","KT","join"],
 [2015,"79191","배우열","LG","KT","join"],
 [2001,"95549","마해영","LT","SS"],
 [2001,"70410","김주찬","SS","LT"],
 [2001,"96468","이계성","SS","LT"],
 [2001,"94204","심정수","BE","HD"],
 [2001,"95114","심재학","HD","BE"],
 [2006,"95549","마해영","HT","LG"],
 [2006,"94330","최상덕","HT","LG"],
 [2006,"73606","서동욱","HT","LG"],
 [2006,"97126","장문석","LG","HT"],
 [2006,"75131","손상정","LG","HT"],
 [2006,"99554","한규식","LG","HT"],
 [2024,"76267","최주환","SK","WO"],
 [2024,"71837","김강민","SK","HH"],
 [2024,"73117","우규민","SS","KT"],
 [2025,"63342","조상우","WO","HT"],
 [2013,"62937","신재영","NC","NC","draft"],
 [2013,"62918","김태형","NC","WO","trade"],
 [2013,"60304","이창섭","WO","WO","spring"],
 [2015,"62537","윤수강","LT","LT","spring"],
 [2015,"64021","박세웅","KT","KT","draft"],
 [2015,"64022","안중열","KT","KT","draft"],
 [2015,"64047","조현우","KT","KT","draft"],
 [2001,"70615","강영식","HT","SS","winter"],
 [2001,"91470","신동주","SS","HT","winter"],
 [2002,"70434","이용훈","SS","SK","winter"],
 [2002,"90213","김상진","SS","SK","winter"],
 [2002,"90419","김동수","SS","SK","winter"],
 [2002,"91803","김기태","SS","SK","winter"],
 [2002,"92401","김태한","SS","SK","winter"],
 [2002,"96441","정경배","SS","SK","winter"],
 [2002,"97815","오상민","SK","SS","winter"],
 [2003,"90419","김동수","SK","HD","winter"],
 [2003,"95235","진필중","BE","HT","winter"],
 [2003,"96138","손혁","HT","BE","winter"],
 [2003,"96362","박재홍","HD","HT","winter"],
 [2003,"97644","김창희","HT","BE","winter"],
 [2003,"99606","정성훈","HT","HD","winter"],
 [2004,"90315","권준헌","HD","HH","winter"],
 [2004,"92306","황윤성","HT","BE","winter"],
 [2004,"93147","이상훈","LG","SK","winter"],
 [2004,"95114","심재학","BE","HT","winter"],
 [2004,"96761","송지만","HH","HD","winter"],
 [2005,"71851","김건한","SK","HT","winter"],
 [2005,"74163","이용규","LG","HT","winter"],
 [2005,"90695","홍현우","LG","HT","winter"],
 [2005,"95601","이원식","HT","LG","winter"],
 [2005,"96362","박재홍","HT","SK","winter"],
 [2005,"98661","소소경","HT","LG","winter"],
 [2006,"70224","강봉규","BE","SS","winter"],
 [2006,"98420","강동우","SS","BE","winter"],
 [2007,"70615","강영식","SS","LT","winter"],
 [2007,"71504","신명철","LT","SS","winter"],
 [2010,"73342","이택근","WO","LG","winter"],
 [2010,"75258","금민철","BE","WO","winter"],
 [2010,"75464","박성훈","SS","WO","winter"],
 [2010,"76329","이현승","WO","BE","winter"],
 [2010,"76355","장원삼","WO","SS","winter"],
 [2010,"76430","김상수","SS","WO","winter"],
 [2011,"73543","박정준","LT","WO","winter"],
 [2011,"79349","고원준","WO","LT","winter"],
 [2011,"97541","이정훈","LT","WO","winter"],
 [2013,"72456","손주인","SS","LG","winter"],
 [2013,"74158","김태완","LG","SS","winter"],
 [2014,"71347","장민석","WO","BE","winter"],
 [2014,"72303","김민우","WO","HT","winter"],
 [2014,"74215","윤석민","BE","WO","winter"],
 [2014,"98259","이혜천","BE","NC","winter"],
 [2014,"99507","임재철","BE","LG","winter"],
 [2016,"61365","김대우","WO","SS","winter"],
 [2016,"73241","정재훈","LT","BE","winter"],
 [2016,"77463","채태인","SS","WO","winter"],
 [2016,"79356","박헌도","WO","LT","winter"],
 [2016,"99810","이진영","LG","KT","winter"],
 [2018,"64266","이성곤","BE","SS","winter"],
 [2018,"72456","손주인","LG","SS","winter"],
 [2018,"99606","정성훈","LG","HT","winter"],
 [2019,"61353","고종욱","WO","SK","winter"],
 [2019,"66838","김동엽","SK","SS","winter"],
 [2019,"79456","이지영","SS","WO","winter"],
 [2020,"64657","박준태","HT","WO","winter"],
 [2020,"75808","정근우","HH","LG","winter"],
 [2020,"77318","장시환","LT","HH","winter"],
 [2020,"77463","채태인","LT","SK","winter"],
 [2020,"79334","장영석","WO","HT","winter"],
 [2021,"63248","함덕주","BE","LG","winter"],
 [2021,"64153","양석환","LG","BE","winter"],
 [2021,"69104","남호","LG","BE","winter"],
 [2021,"74163","이용규","HH","WO","winter"],
 [2022,"60288","김응민","SS","NC","winter"],
 [2022,"61411","심창민","SS","NC","winter"],
 [2022,"69453","이학주","SS","LT","winter"],
 [2022,"78122","김태군","NC","SS","winter"],
 [2023,"61666","한승혁","HT","HH","winter"],
 [2023,"69645","장지수","HT","HH","winter"],
 [2023,"69727","변우혁","HH","HT","winter"],
 [2023,"78135","이형종","LG","WO","winter"],
 [2024,"62146","최성훈","LG","SS","winter"],
 [2024,"65586","전병우","WO","SS","winter"],
 [2025,"61411","심창민","NC","LG","release"],
 [2026,"61643","홍건희","BE","HT","winter"],
 [2026,"62244","박세혁","NC","SS","winter"],
 [2026,"62754","임기영","HT","SS","winter"],
 [2026,"63202","장승현","BE","SS","winter"],
 [2026,"66451","최충연","SS","LT","winter"],
 [2026,"78168","서건창","HT","WO","winter"],
 [2026,"78224","김재환","BE","SK","winter"]
];
const leavingBook88=[
 [2001,"93715","구대성","HH","NPB",2006],
 [2001,"92301","정민태","HD","NPB",2003],
 [2006,"90687","최향남","HT","미국",2007],
 [2008,"95657","임창용","SS","NPB",2014],
 [2009,"90687","최향남","LT","미국",2011],
 [2013,"76715","류현진","HH","MLB",2024],
 [2014,"75421","오승환","SS","NPB",2020],
 [2015,"76325","강정호","WO","MLB",0],
 [2016,"75125","박병호","WO","MLB",2018],
 [2020,"77829","김광현","SK","MLB",2022],
 [2021,"64300","김하성","WO","MLB",0],
 [2024,"67341","이정후","WO","MLB",0],
 [2024,"67119","고우석","LG","미국",0],
 [2025,"67304","김혜성","WO","MLB",0],
 [2026,"65357","송성문","WO","MLB",0]
];
function winterRecord88(){
 if(!launch88()||!S.notes88?.length)return '';
 const club=S.team,our=q=>q[0]===club||q[3]===club;
 const rows=[...S.notes88].sort((a,b)=>+our(b)-+our(a));
 const clubCount=rows.filter(our).length;
 const line=([t,name,why,from])=>{
  const team=why==='시즌 중 입단'?'무소속':from&&from!==t?short(from)+' → '+short(t):short(t);
  return '<li'+(t===club||from===club?' class="mine88"':'')+'><b>'+esc(name)+'</b><span>'+esc(team)+'</span><small>'+esc(why==='시즌 중 입단'?'미계약':why)+'</small></li>'
 };
 return '<details class="winter88"><summary>취임 시점 선수 변동 <span>'+esc(short(club))+' '+clubCount+'명 · 리그 '+rows.length+'명</span></summary>'+
  '<ol>'+rows.map(line).join('')+'</ol><p>새 커리어에 반영된 선수만 표시합니다. FA는 협상 결과에 따라 소속이 정해집니다.</p></details>'
}
// Annual totals can be labelled with a team joined after Opening Day.
// Only use transactions with a date or a pre-season registration record.
function launch88(){return S.data88&&S.y===S.startYear&&!S.career.length}
function reserveBefore88(t,p,why){
 S.teams[t]=S.teams[t].filter(q=>q!==p);
 (S.notes88??=[]).push([t,p.name,why]);
 if(!S.used.includes(p.id))S.used.push(p.id)
}
function addEntrant88(id,name,t,role){
 const z=master.get(id);
 if(z?.[3]||z&&z[1]!==name||!S.teams[t])return;
 const year=S.y;
 const previous=z?.[4].filter(r=>r[0]<year).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
 const row=previous||z?.[4].find(r=>r[0]===year);
 const birth=z?.[2]||birth83[id];
 if(!birth||year-birth<16||year-birth>=49)return;
 if(!z&&!Object.values(events83).some(a=>a[0]===name&&a[2]===id))return;
 const pos=role||row?.[2]||z?.[4][0]?.[2];
 if(!pos)return;
 const ov=previous?clamp(previous[3]-(year-previous[0]-1),49,82):54;
 const p=fromDB(z||[id,name,birth,0,[]],[year-1,t,pos,ov]);
 if(identityKey84(p)!==id)return;
 Object.assign(p,{oldTeam:t,age:year-birth,ageEstimated:false,pos,opening88:true});
 S.teams[t].push(p);if(!S.used.includes(id))S.used.push(id);
 return p
}
function openingMoves88(){
 if(!launch88()||S.movesDone88)return;
 S.movesDone88=true;S.notes88=[];
 const byId=new Map(all().map(p=>[identityKey84(p),p]));
 const owner=p=>ids().find(t=>S.teams[t].includes(p));
 for(const [y,id,name] of retiredBy88){
  const p=byId.get(id);
  if(y>S.y||p?.name!==name)continue;
  const t=owner(p);if(!t)continue;
  reserveBefore88(t,p,'은퇴');
  Object.assign(p,{status:'retired',retireYear86:y-1,processed:true,oldTeam:t,years:0,past88:true});
  S.retired.push(p)
 }
 if(!S.historyFirst86)return;
 // Registration exceptions for the expansion winter. Preserve actual FA talks.
 const away=S.y===2013?{'97571':'시즌 중 입단','79621':'등록 미확인','79453':'군 복무'}:
  S.y===2015?{'76469':'시즌 중 입단','63450':'군 복무'}:{};
 for(const [id,why] of Object.entries(away)){
  const p=byId.get(id),t=p&&owner(p);
  if(!t||master.get(id)?.[1]!==p.name)continue;
  if(why==='군 복무'){
   const [team,back]=id==='63450'?['KT',2017]:['NC',2014];
   S.teams[t]=S.teams[t].filter(q=>q!==p);
   if(!S.used.includes(p.id))S.used.push(p.id);
   (S.military88??=[]).push({p,team,back,from:S.y});
   S.notes88.push([team,p.name,why+' · '+back+'년 복귀 예정',t])
  }else reserveBefore88(t,p,why);
  if(why==='시즌 중 입단'){
   Object.assign(p,{status:'free',years:0,oldTeam:null,ask:salary(p.ov),marketYear:S.y,origin:'미계약'});
   S.free.push(p)
  }
 }
 const roles={'61894':'SP','62468':'OF','77853':'SP','62537':'C','62918':'RP','62937':'SP','61456':'RP','76118':'RP'};
 for(const [y,id,name,from,to,kind] of arrivalBook88){
  if(S.y!==y||!S.teams[to]||away[id])continue;
  let p=byId.get(id);
  if(p){
   const t=owner(p);if(p.name!==name||!t||p.foreign)continue;
   if(t!==to){
    if(t!==from&&!['spring','draft','secondary','special'].includes(kind))continue;
    transfer(p,t,to);p.oldTeam=to
   }
  }else{
   p=addEntrant88(id,name,to,roles[id]);if(!p)continue;
   byId.set(id,p)
  }
  if(roles[id])p.pos=roles[id];
  const note=({special:'특별 지명',secondary:'2차 드래프트',trade:'트레이드',release:'방출 후 입단',draft:'창단 지명',spring:'개막 소속',join:'합류',winter:'개막 전 이적',tryout:'입단 테스트'})[kind]||'이적';
  S.notes88.push([to,p.name,note,from])
 }
 // The opening contract precedes Go's April trade. In a new game, that trade is optional.
 if(S.y===2003){
  const p=byId.get('73732');
  if(p?.name==='고지행'&&owner(p)==='SS'){
   transfer(p,'SS','HH');p.oldTeam='HH';p.origin='해외 출신 입단';
   S.notes88.push(['HH',p.name,p.origin])
  }
 }
 // Choi was under contract for the 2011 season even though he played no first-team games.
 if(S.y===2011){
  const p=byId.get('90687')||addEntrant88('90687','최향남','LT','RP');
  if(p?.name==='최향남'&&owner(p)==='LT')Object.assign(p,{years:1,salary:.7,pos:'RP',origin:'해외 복귀'})
 }
 for(const [y,id,name,t,league,back] of leavingBook88){
  if(S.y<y||back&&S.y>=back||!back&&S.y!==y||!S.teams[t])continue;
  let p=byId.get(id);
  if(!p&&back&&S.y>y)p=addEntrant88(id,name,t);
  if(!p||p.name!==name||owner(p)!==t||p.group)continue;
  const years=back?back-S.y:Math.max(2,Math.min(6,34-p.age));
  const method=t==='HH'&&id==='76715'||['75125','77829','64300','67341','67119','67304','65357','76325'].includes(id)?'포스팅':'해외 계약';
  const move={y,id,name,t,league,years:back?back-y:years,method,fee:0,prior88:true,returnTeam88:back?(id==='90687'?'LT':t):null};
  if(S.y===y){
   dispatch86(move)
  }else{
   S.teams[t]=S.teams[t].filter(q=>q!==p);
   Object.assign(p,{status:'abroad',abroad:league,exitYear:y,processed:true,years:0,expat86:{...move,back}});
   (S.exits86??=[]).push(move);
   S.retired.push(p)
  }
 }
}
