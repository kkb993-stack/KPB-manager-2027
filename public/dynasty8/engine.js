'use strict';
let S=null,yr=2001,sel='SS',timer;
const SAVE='road-kbo-real-v6',LEGACY='road-kbo-real-v3',own=()=>S.teams[S.team],sum=(a,f)=>a.reduce((s,x)=>s+f(x),0),ids=()=>Object.keys(S.teams),byOV=(a,b)=>b.ov-a.ov,short=(t,y=S.y)=>clubName(t,y).split(' ')[0];
const historicFA={
 2026:'LG김현수C1988 LG박해민B1990 HH김범수B1995 HH손아섭C1988 SS김태훈A1992 SS이승현B1991 SS강민호C1985 NC최원준A1997 KT강백호A1999 KT장성우B1990 KT황재균C1987 LT김상수B1988 HT양현종C1988 HT이준영B1992 HT조상우A1994 HT한승택C1994 HT박찬호A1995 HT최형우C1983 BE이영하B1997 BE최원준A1994 BE조수행B1993',
 2025:'HT임기영B1993 HT장현식B1995 HT서건창C1989 SS류지혁B1994 SS김헌곤C1988 LG최원태A1997 BE김강률C1988 BE허경민B1990 KT엄상백B1996 KT우규민C1985 KT심우준B1995 SK노경은B1984 SK최정C1987 LT구승민A1990 LT김원중A1993 HH하주석B1994 NC이용찬B1989 NC임정호C1990 NC김성욱C1993 WO문성현C1991'
};
// A different Kim Hyun-soo was selected by Samsung in 2002.
for(const row of classes[2002])if(row[5]==='76290')row[5]='ss02kim';
if(classes[2002][23]?.join('/')==='김현수/LF/신일고/2/SS/ss02kim'){
 prospectIds84.ss02kim=['김현수','신일고','72442'];birth83['72442']=1984
}
const master=new Map(people.map(r=>[r[0],r])), schoolMap=new Map(Object.values(classes).flat().filter(r=>r[5]).map(r=>[r[5],r[2]]));
const asiaPool=['라클란 웰스','왕옌청','다케다 쇼타','미야지 유라','도다 나츠키','스기모토 고우키','교야마 마사야','제리드 데일','다무라 이치로','가나쿠보 유토'];
const prospects=(prospectRaw.trim()+'\n비달 브루한|IF|2025|1998|72|85|2027\n재러드 켈레닉|OF|2026|1999|77|91|2027\n드루 워터스|OF|2025|1998|73|88|2027\n스펜서 하워드|SP|2025|1996|74|87|2026\n포레스트 휘틀리|SP|2026|1997|75|92|2027').trim().split('\n').map(row=>row.split('|'));
let dbPromise,saveSerial=0;
function storeDB(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const r=indexedDB.open('road-dynasty',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('saves');
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
 });
 return dbPromise
}
function initial(watchDraft=false){
 S={v:8,data87:true,data88:true,data89:true,data90:true,watchDraft85:watchDraft,startYear:yr,era:typeof eraChoice!=='undefined'&&eraChoice,faMode:typeof faChoice!=='undefined'?faChoice:'fixed',salt:rand(1,9999999),team:sel,y:yr,name:$('mgr').value.trim()||'단장',phase:'off',teams:{},free:[],foreignFree:[],retired:[],used:[],log:[],career:[],standings:[],titles:0,attempts:{},streak:{},fees:{},signed:{},draftCost:0};
 if(S.era===4){S.open91=true;S.era=3}
 if(S.era===3)S.timeline89=true;
 S.historyFirst86=S.era===2||S.era===3;S.era=!!S.era;
 for(let id of league(yr))S.teams[id]=[];
 for(let z of people){
  let r=z[4].filter(r=>r[0]===yr-1).sort((a,b)=>b[3]-a[3])[0];
  if(!r&&(r=openingFallback85[yr]?.[z[0]]))z=[...z.slice(0,4),z[4].concat([r])];
  if(!r)continue;
  let p=fromDB(z,r),id=r[1]==='HD'&&yr===2008?'WO':r[1];if(!S.teams[id])continue;
  S.used.push(p.id);
  // The 2025 injury replacement and the 2026 Asian quota candidate are the same player.
  if(yr===2026&&p.id==='55348'){
   Object.assign(p,{name:asiaPool[0],asia:true,origin:'아시아',status:'free',age:29,ageEstimated:false,oldTeam:null,usd:20,ov:76,pot:84});
   S.foreignFree.push(p)
  }else if(p.foreign){p.status='free';p.stint=1;reserve82(p,id);S.foreignFree.push(p)}
  else S.teams[id].push(p)
 }
 for(let t of ids())if(!S.teams[t].length)expand(t);
 classifyImports85();
 if(openings85[yr]){
  for(const [team,id,name,group] of openings85[yr]){
   const t=team==='HD'&&yr===2008?'WO':team;
   const p=S.teams[t]?.find(q=>q.id===id);
   if(!p)continue;
   listFA(t,p,group)
  }
 }else if(historicFA[yr]){
  for(let [i,item] of historicFA[yr].split(' ').entries()){
   let t=item.slice(0,2),name=item.slice(2,-5),group=item.at(-5),birth=+item.slice(-4);
   const key=modernFA85[yr][i];
   let p=S.teams[t].find(p=>p.id===key&&p.name===name);
   if(!p){let entry=people.find(z=>z[0]===key&&z[1]===name&&z[4].some(r=>r[1]===t&&r[0]<yr));if(!entry)continue;
    p=fromDB(entry,entry[4].filter(r=>r[0]<yr).at(-1));for(let i of ids())S.teams[i]=S.teams[i].filter(q=>q.id!==p.id)}
   p.age=yr-birth;p.ageEstimated=false;
   if(['김현수','손아섭','강민호','황재균','양현종','최형우','최정','우규민'].includes(name))p.faCount=2;
   else if(['박해민','장성우','김상수','허경민','노경은','이용찬'].includes(name))p.faCount=1;
   listFA(t,p,group)
  }
 }else autoFA(true)
 if(!S.data89&&(openings85[yr]||historicFA[yr]))estimateService85();
 enterWinter();log(nm(sel)+' 단장 취임');save()
}
function expand(t){
 enrollFounders87(t);
 let used=new Set(all().flatMap(p=>[p.id,p.sourceId].filter(Boolean)));
 for(let z of people){
  let r=z[4].find(r=>r[0]===S.y&&r[1]===t);
  if(!r||z[3]||used.has(z[0])||classes[S.y]?.some((q,i)=>(q[5]||events83['d'+S.y+'_'+i]?.[2])===z[0]))continue;
  // The expansion roster identifies entrants only. Never use that season's performance.
  const prior=z[4].filter(q=>q[0]<S.y).sort((a,b)=>b[0]-a[0]||b[3]-a[3])[0];
  const seed=prior||[S.y-1,t,r[2],rand(50,63)];
  let p=fromDB(z,seed);
  p.pos=r[2];p.oldTeam=t;p.stay=0;
  S.teams[t].push(p);S.used.push(p.id);used.add(p.id)
 }
 // Expansion in an historical opening is handled by the transaction book.
 if(launch88()&&S.historyFirst86)return;
 if(typeof applyExpansion91==='function'&&applyExpansion91(t))return;
 // In ongoing careers take at most one eligible player per established club.
 if(S.data88){
  for(const x of ids().filter(x=>x!==t)){
   const a=S.teams[x].filter(p=>!p.foreign&&!p.plan&&!p.group&&p.locked!==S.y&&p.draftYear!==S.y-1&&p.years<=1&&
    !(launch88()&&retiredBy88.some(([y,id])=>y<=S.y&&id===identityKey84(p)))).sort(byOV);
   if(a.length>20&&S.teams[t].length<39)transfer(a[20],x,t)
  }
  return
 }
 // Keep start-up teams competitive when historical players are already under contract.
 for(let x of ids().filter(x=>x!==t)){
  let a=S.teams[x].filter(p=>!p.foreign).sort(byOV).slice(20,23);
  for(let p of a){if(S.teams[t].length>=39)break;transfer(p,x,t)}
 }
}
function transfer(p,from,to){
 S.teams[from]=S.teams[from].filter(q=>q.id!==p.id);delete p.plan;delete p.squad86;p.stay=0;p.moved=true;p.jersey=null;S.teams[to].push(p)
}
const college=p=>p.college83??/대$/.test(p.school||''),fullCollege=p=>college(p)&&!/과학|과기|강릉영동|신안산|동원대|연성대|여주대|유원대학/.test(p.school);
function faNeeds(p){return p.faCount||p.post89?4:p.early89||(S.y>=2023?8:S.y>=2002?9:10)-(S.y>=2012&&fullCollege(p)?1:0)}
function listFA(id,p,group){
 S.teams[id]=S.teams[id].filter(q=>q.id!==p.id);
 p.group=group;p.oldTeam=id;p.status='free';p.years=0;p.prev=p.salary;p.marketYear=S.y;initBase89(p);
 let premium=(p.age<=30?1.18:p.age<=34?1:.8)*(['C','SP','SS'].includes(p.pos)?1.1:1);
 let market=((group==='A'?6.6:group==='B'?3.3:1.4)+Math.max(0,p.ov-65)**2*.029+Math.max(0,p.last?.war||0)*.66)*premium*scale8();
 p.ask=one(clamp(Math.max(.4,p.salary*(p.age>34?.82:1.04),market),.4,34*scale8()));if(typeof agencyAsk86==='function')p.ask=agencyAsk86(p,p.ask);S.free.push(p)
}
function autoFA(first=false){
 const rankPay=p=>avg(p.payHist?.slice(-3)||[p.salary]);
 let ranked=Object.values(S.teams).flat().filter(p=>!p.foreign&&!p.faCount).sort((a,b)=>rankPay(b)-rankPay(a));
 let choices=[];
 for(let t of ids()){
  let local=ranked.filter(p=>S.teams[t].includes(p));
  for(let p of S.teams[t]){
   if(p.foreign||p.locked===S.y||p.years>1||S.posting86?.id===p.id)continue;
   let need=faNeeds(p);
   if(first&&p.service>=need)p.service=need-(p.service-need)%4;
   if(p.service<need)continue;
   let a=local.indexOf(p)+1,b=ranked.indexOf(p)+1;
   let grade=S.y<2021?'일반':(p.faCount>=2||p.firstGroup==='C'||(!p.faCount&&p.age-1>=35))?'C':p.faCount?'B':(a<=3||S.y===2021)&&b<=30?'A':(a<=10&&b<=60||a<=3||b<=30)?'B':'C';
   if(S.teams[t].filter(q=>P(q)===P(p)).length<=(P(p)?10:14))continue;
   if((p.ov>=65||first)&&p.age<41)choices.push([t,p,grade])
  }
 }
 for(let args of choices.sort((a,b)=>byOV(a[1],b[1])).filter(([t,p])=>rand(1,100)<=clamp(26+(p.ov-65)*2+(p.age>=34?8:0),25,92)))if(S.teams[args[0]].filter(q=>P(q)===P(args[1])).length>(P(args[1])?10:14))listFA(...args)
}
function enterWinter(){
 S.signed={};S.fees={};S.attempts={};S.phase='off';S.draftCost=0;delete S.rookieFund85;S.holds86={};delete S.swap86;delete S.winterWrap86;delete S.interrupt86;
 // Entry ratings are estimates. A previously drafted or retired player keeps his career.
 const returns={2007:['77463','채태인','SS','1B',25,61,82,'부산상고','d2001_87'],2021:['51817','추신수','SK','DH',39,84,84,'부산고','d2001_3']};
 if(returns[S.y]){
  const [id,name,t,pos,age,ov,pot,school,key]=returns[S.y];
  if(S.teams[t]&&!S.used.includes(id)&&!S.used.includes(key)&&!all().some(p=>p.id===key||p.id===id||p.sourceId===id)){
   const p=person(id,name,pos,age,ov,pot);
   Object.assign(p,{school,origin:'해외 복귀',ageEstimated:false,oldTeam:t});
   seedTalent85(p,'return');S.teams[t].push(p);S.used.push(id);log(name+' · '+short(t)+' 입단')
  }
 }
 undrafted82();if(typeof openingPool87==='function')openingPool87();
 openingMoves88();addWinterClass88();
 if(S.data89){openingRights89();estimatePay89()}
 if(S.y===2026&&S.data87&&S.y===S.startYear&&typeof applyArmRole87==='function')all().forEach(applyArmRole87);
 S.approved=S.free.filter(p=>p.group&&p.oldTeam&&p.marketYear===S.y).length;S.bids={};S.talks={};setQuota();freezeRights85();prepareMarket();
 statePlus();makeDraft();reserveRookies85();autoPick(S.watchDraft85?0:Infinity);log(S.y+' 스토브리그 개막')
}
// Keep save IDs stable. A selection, a signing and a later KBO debut can be different events.
const events83={
 d2001_3:['추신수','부산고','51817','OF'],
 d2001_8:['김희걸','포철공고','71851'],
 d2001_9:['이대호','경남고','71564','1B'],
 d2001_19:['이승화','부산상고','71565'],
 d2001_87:['채태인','부산상고','77463','1B'],
 ...prospectIds84
};
// The save's original lookup key is immutable. A corrected source ID travels with it.
const legacyDraft84=new Map(draftLinks84.map(([year,i,name,school,oldId,newId])=>{
 const local='d'+year+'_'+i;
 return [year+'|'+(oldId||local),{name,school,id:newId||local}]
}));
const identityKey84=p=>p.sourceId||p.id;
function identify83(p){
 if(p.replay)return p;
 if(!S.data87&&typeof farmKeys87!=='undefined'&&farmKeys87.has(p.id)&&(p.draftYear||p.history?.length||p.status==='retired'))return p;
 const y=p.draftYear||p.classYear;
 const fix=legacyDraft84.get(y+'|'+p.id);
 if(fix&&fix.name===p.name&&fix.school===p.school&&fix.id!==p.id){
  p.sourceId=fix.id;
  if(fix.id==='d2004_51'&&!p.draftYear&&!p.history?.length&&p.status!=='retired')p.pos='SP';
  if(!birth83[fix.id]&&p.status!=='retired'){
   p.age=(college(p)?23:19)+S.y-y;p.ageEstimated=true
  }
 }
 // Two old careers used the other Kim Jae-hyun's key. Never move their saved records.
 if(p.name==='김재현'&&p.id==='62332'&&y===2006&&p.school==='원주고')p.sourceId='76869';
 if(p.name==='김재현'&&p.id==='76869'&&y===2012&&p.school==='대전고')p.sourceId='62332';
 if(p.id==='77759'&&p.name==='최진호'&&y===2011&&p.school==='중앙고')p.sourceId='61896';
 const e=events83[p.id],alias=signedClass82[p.id];
 if(e&&e[0]===p.name&&e[1]===p.school)p.sourceId=e[2];
 else if(e&&alias&&y===2026&&alias[0]===p.name&&alias[1]===p.school){
  p.sourceId=e[2];p.name=e[0];p.school=e[1];
  for(const event of S.draft?.history||[])if(event.id===p.id&&event.name===alias[0])event.name=p.name
 }
 const id=p.sourceId||p.id;
 if(p.status==='retired')return p;
 const birth=birth83[id]||bio82[id]?.[0]||
  (p.id==='d2027_45'&&p.name==='최지만'?1991:0);
 if(birth){p.age=S.y-birth;p.ageEstimated=false}
 return p
}
// Ratings below are estimates of amateur tools, not later professional results.
function pathways83(p){
 const e=events83[p.id];
 if(!e?.[3]||p.sourceId!==e[2]||p.draftYear||p.history.length)return;
 const outfield=e[3]==='OF';
 p.paths83=['SP',e[3]];
 p.pos=outfield?'OF':'SP';
 p.bat83=outfield?{contact:5,slug:2,eye:8,speed:6,field:1,durability:80}:
  {contact:4,slug:7,eye:2,speed:-6,field:-2,durability:75};
 if(outfield)p.amateur83=p.bat83
}
function roleAtDraft83(p,t,choice){
 if(!p.paths83)return;
 const [arm,bat]=p.paths83;
 if(choice==null&&S.timeline89&&S.y<=2026)choice=draftRoute89(p);
 else if(choice==null&&S.historyFirst86&&S.y===S.startYear&&p.paths83.includes(p.openingChoice87))choice=p.openingChoice87;
 delete p.openingChoice87;
 if(!p.paths83.includes(choice)){
  const depth=chart(t),need=r=>needValue(depth,{pos:r});
  // A thin rotation in winter is only one input to a multi-year development decision.
  const tools=p.bat83||{},hitter=clamp(Math.round(((tools.contact||0)+(tools.slug||0)+(tools.eye||0))/6),0,3);
  const fit=clamp(Math.round((need(bat)-need(arm))*.3),-2,2);
  choice=hitter+fit+(stable(p,'role85/'+S.y+'/'+S.salt+'/'+t)%11-5)>=0?bat:arm
 }
 p.pos=choice;
 if(choice===bat)p.amateur83=p.bat83;else delete p.amateur83;
 p.entryRole83=choice;
 delete p.bat83;delete p.paths83
}
function restoreIdentity83(){
 // An older save can contain an already-signed draftee and a separate
 // first-team entry under a later name. Keep both careers and their keys.
 const signed=all().concat(draft().founders87||[]);
 const reserved=new Set(signed.map(identityKey84));
 for(const p of signed){
  const source=events83[p.id]?.[2];
  if(source&&source!==identityKey84(p)&&reserved.has(source))continue;
  identify83(p);
  reserved.add(identityKey84(p))
 }
 for(const p of draft().players){
  const [y,i]=/^d(\d{4})_(\d+)$/.exec(p.id)?.slice(1)||[];
  const row=classes[y]?.[i];
  if(row&&+y===S.y&&+y>=2026&&!p.replay&&!p.history.length){
   p.name=row[0];p.pos=row[1];p.school=row[2]
  }
  identify83(p);
  if(!p.history.length&&!p.replay&&!p.draftYear&&!draft().done){
   const updated=legacyClass85(p);
   if(updated){p.name=updated[0];p.school=updated[2];p.pos=updated[1]}
  }
  if(!p.paths83)pathways83(p)
 }
 // Only suppress pending duplicate candidates. Preserve all signed histories.
 const d=draft();
 if(!d.done){
  const savedIds=new Map(signed.map(p=>[identityKey84(p),p.id]));
  const held=new Set(savedIds.keys()),before=d.players.length;
  d.players=d.players.filter(p=>{
   const id=identityKey84(p);
   if(held.has(id)){
    if(savedIds.has(id)&&S.watch?.includes(p.id)){
     S.watch=[...new Set(S.watch.map(k=>k===p.id?savedIds.get(id):k))]
    }
    return false
   }
   held.add(id);return true
  });
  if(before!==d.players.length){
   d.queue.length=Math.min(d.queue.length,d.pick+d.players.length);
   autoPick(S.watchDraft85?0:Infinity)
  }
 }
}
function makeDraft(){
 const y=S.y,roster=all(),used=new Set(roster.map(identityKey84)),localKeys=new Set(roster.map(p=>p.id));
 let entries=classes[y]||[];
 if(y>2027&&S.replay){
  const year=2001+(y-2028)%27;
  let names=new Set(Object.values(S.teams).flat().map(p=>p.name));
  let pool=Array.from({length:27},(_,i)=>classes[2001+(year-2001+i)%27]).flat();
  let taken=new Set(),valid=pool.filter(x=>{if(names.has(x[0])||taken.has(x[0]))return false;taken.add(x[0]);return true});
  const grads=valid.filter(x=>/대$/.test(x[2])).slice(0,15);
  entries=grads.concat(valid.filter(x=>!grads.includes(x))).slice(0,110)
 }
 const open=!!(S.open91&&S.data87);
 if(open){S.era=true;S.timeline89=true}
 let order=(S.career[open?0:1]?.finalOrder||[]).slice().reverse();
 if(!order.length)order=(orders[y]||ids()).slice();
 if(open&&y===2008)order=order.map(t=>t==='HD'?'WO':t);
 order=order.filter(t=>S.teams[t]);for(let t of ids())if(!order.includes(t))order.unshift(t);
 const expansion=S.data87&&S.era&&founder87(y),guide=S.historyFirst86&&y===S.startYear;
 const track=S.timeline89&&!guide&&y<=2026;
 let players=[],preferred=[];
 for(let [i,[name,pos,school,r,t,key]] of entries.entries()){
  let id=y>2027?'re'+y+'_'+i:key||'d'+y+'_'+i;
  const source=events83[id]?.[2]||id;
  if(y<=2027&&(used.has(source)||master.get(id)?.[3]))continue;
  // A corrected player may share the old lookup key of a different draftee.
  const collision=localKeys.has(id);
  if(collision)id='d'+y+'_'+i;
  if(localKeys.has(id))continue;
  if(guide||expansion||track)preferred.push({id,round:r,team:t==='HD'&&y===2008?'WO':t});
  const college=/대$/.test(school),early=r<=1,polished=rand(1,100)<=(early?18:3);
  let ov=clamp(Math.round(57-r*.68+(college?3:0)+rand(-5,5)+rand(-3,3)+(polished?12:0)),41,75);
  let pot=clamp(Math.round(Math.max(ov+4,80-r*1.24+rand(-11,11)+rand(-4,4))),ov,98);
  let p=source82(person(id,name,pos,college?23:19,ov,pot));
  p.classYear=y>2027?Number(Object.keys(classes).find(k=>classes[k].includes(entries[i]))):y;
  p.uncertainty=rand(4,11);p.school=school;p.replay=y>2027;p.ageEstimated=!bio82[id];p.salary=S.data89?floor89():.3;
  if(collision)p.sourceId=source;
  identify83(p);pathways83(p);
  if(p.id==='d2026_44')p.college83=false;
  if(p.age>=30&&!p.replay){
   p.ov=clamp(ov+rand(10,20),58,84);p.pot=Math.min(94,p.ov+rand(0,5))
  }else if(r===0||r===1||p.paths83){
   // Give early picks a wider major-league ceiling, without preselecting successes.
   p.pot=clamp(pot+(r===0?5:3)+(p.paths83?4:0),p.ov,99)
  }
  earlyTools85(p);seedTalent85(p,'draft',r);if(typeof initPath86==='function')initPath86(p,r);scout85(p,r);if(typeof entryChoice87==='function')entryChoice87(p,y,i);p.local=r===0?t:null;players.push(p);localKeys.add(id);used.add(identityKey84(p))
 }
 players.sort((a,b)=>b.scout-a.scout||byOV(a,b));
 let queue=[],regional=S.era&&entries.some(x=>x[3]===0)&&y<=2022;
 if(regional){
  const first=S.data87&&(y===2013?'NC':y===2015?'KT':null);
  if(first)for(let j=0;j<Math.min(2,players.filter(p=>p.local===first).length);j++)queue.push([first,0]);
  for(let pass=0;pass<(y===2007?2:1);pass++)for(const t of order){
   if(players.filter(p=>p.local===t).length>pass+(first===t?2:0))queue.push([t,0])
  }
 }
 let rounds=y>=2023?11:y<2003?12:y<=2009?9:10;
 for(let r=1;r<=rounds;r++){
  let line=[...order];
  if(regional&&r===1&&(y===2001||S.data87&&y===2002))line.unshift('SK','SK');
  if(S.era&&S.data87?snakeRound87(y,r):regional&&y===2001&&r%2===0)line.reverse();
  if(!S.era&&r===rounds&&queue.length>=players.length)break;
  for(let t of line)queue.push([t,r]);
  if(S.data87&&S.era&&(y===2013&&r===2||y===2015&&r===1)){
   for(let j=0;j<3;j++)queue.push([y===2013?'NC':'KT',1])
  }
 }
 // Only transfer picks already dealt when this career began.
 const trades=y===2027&&S.startYear>=2026?[[3,'SS','NC']]:y!==S.startYear?[]:({
  2022:[[3,'KT','LT'],[4,'SK','WO'],[4,'LT','NC']],
  2023:[[2,'HT','WO'],[3,'LT','SS'],[5,'KT','LG']],
  2024:[[1,'LG','WO'],[2,'HT','WO'],[3,'SS','WO'],[7,'HH','NC']],
  2025:[[1,'NC','WO'],[3,'NC','WO'],[3,'SK','WO'],[5,'LT','LG']],
  2026:[[1,'HT','WO'],[4,'HT','WO'],[3,'HH','NC'],[4,'SK','NC']]
 })[y]||[];
 for(const [round,from,to] of trades){
  const deal=queue.find(([t,r])=>r===round&&t===from);if(deal)deal[0]=to
 }
 for(let t of order)if(S.streak[t]>=3){
  let i=queue.findIndex(q=>q[0]===t&&q[1]===1);if(i>=0)queue.splice(i+9,0,...queue.splice(i,1))
 }
 queue.length=Math.min(queue.length,players.length);S.draft={order,queue,players,pick:0,history:[],done:!players.length,empty:!entries.length,rounds};
 if(preferred.length){
  // The ledger is keyed by the original slot owner. Only pre-career trades count.
  for(const [r,t,to] of trades){
   const a=preferred.find(x=>x.team===t&&x.round===r);if(a)a.team=to
  }
  const eligible=preferred.filter(x=>S.teams[x.team]||x.team===expansion);
  if(guide||expansion){
   const board=S.data87&&y<=2016?foundingOrder87(eligible,y):eligible.sort((a,b)=>a.round-b.round);
   S.draft.queue=board.map(x=>[x.team,x.round]);
   if(guide)S.draft.guide86=board.map(x=>x.id)
  }
  if(track)alignTimeline89(S.draft,eligible)
 }
 if(open)openBoard91(S.draft)
}
const draft=()=>S.draft,turn=()=>draft().queue[draft().pick],myPicks=()=>draft().history.filter(x=>x.team===S.team);
function candidates(){
 let d=draft();if(d.done||!turn())return [];
 let [id,r]=turn();if(!d.open91&&!r&&S.era)return d.players.filter(p=>p.local===id);
 if(S.y<2023||d.legacy)return d.players;
 let need=d.order.filter(t=>!d.history.some(x=>x.team===t&&x.college)),num=d.players.filter(college).length;
 if(need.includes(id)&&!d.queue.slice(d.pick+1).some(q=>q[0]===id))return d.players.filter(college);
 if(num<=need.length&&!need.includes(id))return d.players.filter(p=>!college(p));
 return d.players
}
const pickCost84=r=>Math.max(.3,3/Math.max(1,r));
function draftReserve84(t=S.team){
 const d=S.draft;
 if(t!==S.team||d?.done||!d?.queue||S.phase!=='off')return 0;
 // Reserve each remaining signing bonus plus the rookie's minimum salary.
 return sum(d.queue.slice(d.pick).filter(q=>q[0]===t),q=>pickCost84(q[1])+(S.data89?floor89():.3))
}
function selectPlayer(p,choice,source='manual'){
 let d=draft(),[t,r]=turn();
 if(S.y===2026&&!p.paths83&&typeof applyArmRole87==='function')applyArmRole87(p);
 roleAtDraft83(p,t,choice);p.draftYear=S.y;p.draftRound=r;p.draftNo=d.pick+1;
 d.players.splice(d.players.indexOf(p),1);
 if(t===founder87(S.y)&&!S.teams[t]){
  p.oldTeam=t;(d.founders87??=[]).push(p)
 }else S.teams[t].push(p);
 S.used.push(p.id);
 const info=pickInfo87(d.pick);
 if(info.overall87)p.draftOverall87=info.overall87;
 if(info.stage87)p.draftStage87=info.stage87;
 d.history.push({id:p.id,name:p.name,team:t,pos:p.pos,round:r,no:++d.pick,grade:p.grade,college:college(p),...info});
 if(S.timeline89)d.history.at(-1).source89=source;
 if(t===S.team){S.draftCost+=pickCost84(r);log((r?r+'R':'1차')+' '+p.name+' 지명')}
}
function autoPick(limit=Infinity){
 let d=draft();
 while(!d.done){
  if(!turn()||!d.players.length){d.done=true;break}
  let list=candidates();if(!list.length){d.pick++;continue}
  if(turn()[0]===S.team||limit<=0)break;
  const {p:chosen,recorded}=draftDecision89(list,turn()[0],'balanced');
  selectPlayer(chosen,null,recorded?'recorded':'scout');
  const event=d.history.at(-1);event.ai=true;event.school=chosen.school;limit--
 }
 assignNumbers()
}
function take(id,choice){
 if(S.pending||S.phase!=='off'||draft().done||turn()?.[0]!==S.team)return;
 let p=candidates().find(x=>x.id===id);if(!p)return;
 selectPlayer(p,choice);autoPick(S.watchDraft85?0:Infinity);save();return p
}
function finances(t=S.team,addition=null){
 let a=S.teams[t],pay=sum(a,p=>p.foreign?0:p.salary),cap=S.y<2023?0:S.y<=2024?114.2638:S.y===2025?137.1165:S.y===2026?143.9723:S.y===2027?151.1709:158.7294;
 if(addition){a=a.concat(addition);if(!addition.foreign)pay+=addition.salary}
 let top=a.filter(p=>!p.foreign&&p.draftYear!==S.y).sort((x,y)=>y.salary-x.salary).slice(0,40),exception=S.y>=2026?top.find(p=>p.stay>=7):null;
 let counted=sum(top,p=>p.salary)-(exception?.salary||0)/2,over=cap?Math.max(0,counted-cap):0;
 // At the result screen streak already includes this season. Apply the prior years' bracket.
 const previous=Math.max(0,(S.streak[t]||0)-(S.phase==='result'&&over>0?1:0));
 let tax=over*[.3,.5,1][Math.min(2,previous)],fees=S.fees[t]||0;
 let hold=S.phase==='off'?sum(a,p=>p.deal?.y===S.y&&!p.deal.earned?p.deal.option||0:0):0;const aid=t===S.team?S.rookieFund85||0:0;let max=budget8(t)+signedAdvance89(t)+aid+(S.reinvest86?.[t]||0),cash=max-pay-fees-hold-tax-(t===S.team?S.draftCost:0);
 let owed=sum(S.retired.concat(S.free,S.foreignFree,Object.values(S.teams).flat()),p=>p.debt?.team===t&&p.debt.end>=S.y?p.debt.price:0);
 cash-=owed;pay+=owed;
 const imports=importLedger85(t,addition);
 return {pay,cash,aid,posting:S.reinvest86?.[t]||0,hold,cap,exception,counted,tax,fees,over,max,imports,totalPay:pay+imports.cost,
  totalMax:max+imports.capacity,owed,committed:pay+fees+hold+tax+(t===S.team?S.draftCost:0)}
}
function forLimit(t){
 return (S.y>=2003&&S.y<2014?2:3)+((t==='NC'&&[2013,2014].includes(S.y))||(t==='KT'&&[2015,2016].includes(S.y))?1:0)
}
function projected84(p,t,price){
 return finances(t,{...p,salary:p.foreign?(S.data89?money89(price*.13):one(price*.13)):price,usd:p.foreign?price:undefined,renewals:p.oldTeam===t?p.stint||0:0,stay:p.oldTeam===t?p.stay:0})
}
const dollars=p=>p.usd??Math.min(100,Math.max(25,Math.round((p.ov-52)*3)));
function foreigners(){
 let held=new Set(all().map(p=>p.id)),pool=S.foreignFree.filter(p=>!p.retention||renewal82(p));
 for(let z of people)if(z[3]&&z[4][0][0]===S.y&&!held.has(z[0])){let q=fromDB(z,[S.y,null,z[4][0][2],66+stable({id:z[0]},'intl'+S.salt)%17]);q.pot=Math.min(99,q.ov+3+stable(q,'potential')%6);q.oldTeam=null;pool.push(seedTalent85(q,'foreign'))};
 for(let [n,pos,from,b,ov,pot,end] of prospects){
  if(S.y>=+from&&S.y<=+end&&!held.has('mlb:'+n))pool.push({...person('mlb:'+n,n,pos,S.y-b,+ov,+pot,true),origin:'MLB'})
 }
 if(S.y>=2026&&S.y<=2027&&!held.has('castro26'))pool.push({...person('castro26','카스트로','OF',S.y-1999,78,87,true),origin:'KBO'});
 if(S.y>=2026&&S.y<=2027)asiaPool.forEach((n,i)=>{
  if(i===0&&held.has('55348'))return;
  if(!held.has('aq'+i))pool.push({...person('aq'+i,n,['SP','SP','SP','RP','RP','RP','SP','IF','RP','SP'][i],[29,25,33,27,26,26,28,26,32,27][i]+S.y-2026,[76,73,72,72,68,71,70,70,72,73][i],84,true),asia:true,origin:'아시아',usd:[20,10,20,18,13,12,15,15,20,13][i]})
 });
 if(typeof addImports87==='function')addImports87(pool,held);
 if(typeof imports26_87==='function')imports26_87(pool,held);
 returnMarket85(pool,held);replayImports82(pool);
 if(S.data89&&typeof depthMarket89==='function')depthMarket89(pool,held);
 if(S.y===2026&&S.data87&&S.y===S.startYear&&typeof applyArmRole87==='function')pool.forEach(applyArmRole87);
 if(S.data90)pool.forEach(p=>{importField90(p);if(S.y===2026)assignImport90(p)});
 return pool.filter(p=>!p.asia||S.y>=2026).map(p=>{if(S.attempts[p.id]?.usd)p.usd=S.attempts[p.id].usd;return S.foreignFree.includes(p)?p:seedTalent85(p,'foreign')}).sort(byOV)
}
function maxUSD(p,t){return importMax85(p,t)}
function protectCount(p,t=S.team){
 if(S.data89){
  if(t==='NC'&&[2013,2014].includes(S.y)||t==='KT'&&[2015,2016].includes(S.y))return 0;
  if(S.y>=2005&&S.y<=2011)return 18
 }
 return p.group==='C'?0:p.group==='B'?25:20
}
const cashFactor=p=>p.group==='C'?1.5:p.group==='B'?2:3;
function charge(p,t,player=false){return p.foreign||!p.oldTeam||p.oldTeam===t||!p.group?0:S.data89?historyCharge89(p,player&&protectCount(p,t)>0):one((p.prev||p.salary)*(cashFactor(p)-(player?1:0)))}
function protectable(t){return S.teams[t].filter(x=>!x.foreign&&x.id!==S.posting86?.id&&x.draftYear!==S.y&&x.signedYear!==S.y&&x.compYear!==S.y).sort((x,y)=>(y.ov+.35*publicRating85(y,t))-(x.ov+.35*publicRating85(x,t)))}
const asking=(p,t=S.team)=>p.foreign?Math.min(dollars(p),p.asia?maxUSD(p,t):p.oldTeam===t||S.y<2019?350:100):p.ask||p.salary;
function legal(p,t,price=asking(p,t)){
 if(wellsConflict83(p))return '이미 등록된 선수';
 if(t===S.team&&S.talks?.[p.id]?.closed)return '협상 결렬';if(!Number.isFinite(price)||price<(p.foreign?1:S.data89?floor89():.3))return '제시액을 확인해 주세요';
 if(!p.foreign&&!p.group&&p.released===S.y&&p.oldTeam===t)return '방출한 구단은 이번 겨울 재영입할 수 없습니다';
 if(p.foreign){
  if(p.passed82===S.y&&p.noReturn===t)return '재계약 협상 종료';
  if(p.retention&&p.retention.team!==t)return '원소속팀 협상 중';
  let f=S.teams[t].filter(x=>x.foreign&&!x.asia);
  if(p.asia){if(S.y<2026||S.teams[t].some(x=>x.asia))return '아시아쿼터 마감'}
  else if(f.length>=forLimit(t))return '외국인 슬롯 마감';
  else if(S.y>=2014&&f.filter(x=>P(x)===P(p)).length>=forLimit(t)-1)return P(p)?'투수 슬롯 마감':'타자 슬롯 마감';
  if(price<Math.ceil(asking(p,t)*.85))return '최소 제안까지 '+cashUSD86(Math.ceil(asking(p,t)*.85)-price)+' 부족';
  if(!Number.isInteger(price))return '만 달러 단위로 입력하세요';
  if(price>maxUSD(p,t))return '외국인 계약 한도 '+cashUSD86(maxUSD(p,t))+' / '+cashUSD86(price-maxUSD(p,t))+' 초과';
  return ''
 }else if(p.group&&p.oldTeam&&p.oldTeam!==t&&(S.signed[t]||0)>=S.quota)return '외부 FA 한도 도달';
 const cash=projected84(p,t,price).cash+.001-charge(p,t),reserve=draftReserve84(t);
 if(cash<0)return '예산 부족';
 if(cash<reserve)return '남은 지명 예산 '+reserve.toFixed(2)+'억 필요';
 return ''
}
function wellsConflict83(p){
 const other=p.id==='aq0'?'55348':p.id==='55348'?'aq0':null;
 return other&&ids().some(id=>S.teams[id].some(q=>q.id===other))
}
function contract(p,t,price,years,protectedIds=[]){
 if(wellsConflict83(p))throw Error('이미 등록된 선수');
 if(p.group&&!p.foreign&&p.oldTeam&&p.oldTeam!==t&&(S.signed[t]||0)>=S.quota)throw Error('외부 FA 한도 도달');
 if(!p.foreign&&!S.free.some(q=>q.id===p.id)||all().some(q=>q.id===p.id&&ids().some(id=>S.teams[id].includes(q))))throw Error('이미 등록된 선수');let from=p.oldTeam,external=from&&from!==t,comp=null,fee=0;
 if(p.foreign){
  delete p.retention;p.renewals=from===t?p.stint||0:0;p.stint=p.renewals+1;p.usd=price;p.salary=(S.data89?money89(price*.13):one(price*.13));
  S.foreignFree=S.foreignFree.filter(x=>x.id!==p.id)
 }else{
  if(external&&p.group&&S.teams[from]){
   S.signed[t]=(S.signed[t]||0)+1;
   if(protectCount(p,t)&&protectedIds!=='cash'){
    let options=protectable(t),guard=protectedIds.length?protectedIds:options.slice(0,protectCount(p,t)).map(q=>q.id);
    const affordable=q=>!S.data89||finances(from,{...q,stay:0}).cash+charge(p,t,true)+.001>=draftReserve84(from);
    let q=options.find(q=>!guard.includes(q.id)&&affordable(q));
    if(q&&(q.ov>=60||publicRating85(q,from)>=78)){comp=q;transfer(q,t,from);q.compYear=S.y}
   }
   fee=charge(p,t,!!comp);S.fees[t]=(S.fees[t]||0)+fee;S.fees[from]=(S.fees[from]||0)-fee;
   if(protectedIds!=='cash'&&(t===S.team||from===S.team))log(short(t)+' → '+short(from)+' 보상 '+feeText89(fee)+'억'+(comp?' + '+comp.name:''))
  }
  if(p.group){p.faCount=(p.faCount||0)+1;p.firstGroup??=p.group;p.service=0;clearService89(p)}
  if(S.data89)price=Math.max(floor89(),price);p.salary=price;S.free=S.free.filter(x=>x.id!==p.id)
 }
 if(external){delete p.plan;delete p.squad86;p.stay=0;p.moved=true;p.jersey=null}
 p.deal={y:S.y,from,fee,comp:comp?.name||'',compId:comp?.id||null,years,price,group:p.group||'',foreign:p.foreign};p.years=years;p.status='signed';p.signedYear=S.y;S.teams[t].push(p);
 if(!S.used.includes(p.id))S.used.push(p.id);
 if(t===S.team||from===S.team)log(p.name+' · '+short(t)+' '+years+'년 계약');
 return {p,comp,fee,from,t}
}
function rivals(manual=false){
 delete S.posting86;
 settleForeign82();let news=[],pool=foreigners(),others=ids().filter(x=>x!==S.team);
 closeMarket86(true,news,others);
 if(typeof developmentMarket87==='function')developmentMarket87(others);
 for(let i=0;i<5;i++)for(let t of others){
  const list=typeof importOrder87==='function'?importOrder87(pool,t):pool;
  const index=pool.indexOf(list.find(p=>importBid85(p,t)!=null));if(index===-1)continue;
  const [p]=pool.splice(index,1);contract(p,t,importBid85(p,t),1)
 }
 assignNumbers();
 if(!manual)for(const x of news)collectComp87(x,'auto');
 return news
}
function releasePlayer(p,t){
 if(!p.foreign&&p.years>1)p.debt={team:t,end:S.y+p.years-1,price:p.salary};delete p.plan;delete p.squad86;p.oldTeam=t;p.released=S.y;p.status='free';p.group=null;p.ask=null;p.years=0;S.teams[t]=S.teams[t].filter(x=>x!==p);(p.foreign?S.foreignFree:S.free).push(p)
}
function rollover(){
 if(S.phase!=='result'||S.y>=2050)return [];
 S.y++;let legends=[];
 if(S.teams.HD&&S.y===2008){
  S.streak.WO=S.streak.HD||0;for(const q of all())if(q.debt?.team==='HD')q.debt.team='WO';
  S.teams.WO=S.teams.HD;delete S.teams.HD;if(S.team==='HD')S.team='WO';
  for(let p of [...S.free,...S.foreignFree])if(p.oldTeam==='HD')p.oldTeam='WO'
 }
 for(let key of ['free','foreignFree']){
  S[key]=S[key].filter(p=>{
   p.age++;p.ov=Math.max(40,p.ov-1);p.group=null;
   if(S.data89&&!p.foreign){p.salary=Math.max(p.salary,floor89());if(p.ask)p.ask=Math.max(p.ask,floor89())}
   if(!p.foreign&&p.ask&&p.marketYear<S.y){
    // A whole year without a contract reduces the ask. Never raise an existing offer.
    p.ask=S.data89?money89(Math.max(floor89(),Math.min(p.ask*.78,salary(p.ov)*1.18))):one(Math.max(.3,Math.min(p.ask*.78,salary(p.ov)*1.18)))
   }
   if(p.age>=42||p.age>31&&!p.last?.g||S.y-(p.released||p.marketYear||S.y)>(p.foreign||p.ov>=67?2:1)){p.status='retired';p.retireYear86=S.y-1;S.retired.push(p);return false}
   return true
  })
 }
 for(let t of ids()){
  const priorityLastSeason=new Set(S.teams[t].filter(p=>p.plan?.level==='pick'&&p.plan.until>=S.y-1));
  for(let p of [...S.teams[t]]){
   extensionWinter87(p,t);
   p.age++;p.stay=(p.stay||0)+1;
   p.service=(p.service||0)+(p.last?.credit||0);
   p.payHist=[...(p.payHist||[]),p.salary].slice(-3);
   adapt82(p);p.ov=advanceRating(p);
   const training=p.campReview86?.[S.y-1];
   if(training)training.change='시즌 전체 성장 '+p.last.ov+' → '+p.ov;
   delete p.squad86;if(p.plan&&(p.plan.until<S.y||p.plan.level==='pick'&&p.age>28))delete p.plan;
   if(p.years<=1&&(p.age>=42||(p.age>=35&&p.ov<58)||(p.age>28&&p.ov<55&&p.last?.g===0))){
    S.teams[t]=S.teams[t].filter(q=>q!==p);p.status='retired';p.retireYear86=S.y-1;S.retired.push(p);continue
   }
   if(p.foreign){let plan=p.plan;releasePlayer(p,t);reserve82(p,t);if(plan)p.plan=plan;continue}
   p.years--;if(p.years<=0){p.years=1;if(p.service<faNeeds(p))p.salary=renewSalary85(p)}else {p.locked=S.y;obligationYear89(p)}
  }
  // A recently used prospect should not be cut at the instant a one-year instruction expires.
  if(t===S.team&&S.shield91?.year===S.y&&S.shield91.manual)for(const p of S.teams[t])if(S.shield91.ids.includes(p.id))priorityLastSeason.add(p);
  trimClub86(t,priorityLastSeason)
 }
 for(let t of league(S.y))if(!S.teams[t]){S.teams[t]=[];expand(t)}
 for(let p of S.retired)if(!p.processed){p.processed=true;let e=induct(p);if(e)legends.push(e)}
 international86();autoFA();enterWinter();if(typeof clubWinter91==='function')clubWinter91();save();return legends
}
function fillDepth(){
 for(let t of ids())for(let role of [true,false]){
  let need=role?8:11;
  while(S.teams[t].filter(p=>P(p)===role).length<need){
   let free=S.free.find(p=>!p.group&&P(p)===role);
   if(free){contract(free,t,free.salary,1);continue}
   let donor=ids().find(x=>S.teams[x].filter(p=>P(p)===role&&!p.foreign).length>need+2);
   if(!donor)break;
   let q=S.teams[donor].filter(p=>!p.foreign&&P(p)===role).sort(byOV).at(-1);transfer(q,donor,t);log('선수 보충 · '+q.name+' → '+short(t))
  }
 }
 assignNumbers()
}
function salary(ov){if(S?.data89)return marketWage89(ov);return one(clamp(.3+Math.pow(Math.max(0,ov-58),2)/94*scale8(),.3,18))}
function person(id,name,pos,age,ov,pot,foreign=false){
 return {id,name,pos,age,ov,pot:Math.max(pot,ov),foreign,history:[],awards:[],service:0,stay:0,years:1,salary:salary(ov),status:'signed'}
}
function fromDB([id,n,b,f,a],r){
 let [y,t,pos,ov]=r,years=[...new Map(a.filter(z=>z[0]<=y).sort((a,b)=>a[3]-b[3]).map(z=>[z[0],z])).values()].sort((a,b)=>a[0]-b[0]),age=b?S.y-b:Math.min(39,(f?28:21)+S.y-a[0][0]);
 // Some pitchers have both a relief line and a generic 62-point SP row.
 // Resolve only with a previous season and strong, independent bullpen usage.
 const usage=y<S.y&&pos==='SP'&&ov===62&&baseline[y]?.['p'+id];
 if(usage&&usage[0]>=40&&usage[5]+usage[6]>=4&&a.some(q=>q[0]===y&&q[1]===t&&q[2]==='RP'))pos='RP';
 if(!f)ov=prior82(years,ov);
 let p=person(id,n,pos,age,ov,Math.min(99,ov+(f?3+stable({id},'pot')%5:rand(3,age<26?18:6))),!!f);
 p.school=schoolMap.get(id)||'';p.service=years.length;p.stay=years.filter(z=>z[1]===t).length;p.moved=years.some(z=>z[1]!==t);p.origin=f?'KBO':'';p.oldTeam=t;p.ageEstimated=true;
 p.pos=rosterRole86(p,y,t,a);
 if(y<S.y&&typeof attachDefense87==='function')attachDefense87(p,y,t);
 if(typeof openingRole87==='function'&&!winterRoles86.has(id+'/'+t+'/'+y))p.pos=openingRole87(p,y);
 if(S.data90)p.pos=firstField90(p,y,t);
 if(t==='SS'&&S.y===2026)p.jersey=({'구자욱':5,'원태인':18,'이재현':7,'김영웅':30,'강민호':47,'김지찬':58,'배찬승':55,'디아즈':0})[n];
 p.payHist=years.slice(-3).map(z=>salary(z[3]));return seedTalent85(identify83(source82(p)),'roster')
}

function prior82(years,ov){
 let past=years.slice(-3).reverse().map(z=>z[3]);
  let core=.64*ov+.24*(past[1]??ov)+.12*(past[2]??ov);
  return clamp(Math.round(core+Math.min(3,Math.max(0,core-54)*.32)+(years.length>=6?2:0)),40,96)
}
