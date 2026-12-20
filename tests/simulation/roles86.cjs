// From the repository root: node tests/simulation/roles86.cjs [seed count] [trusted older game folders...]
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const count=Number(process.argv[2]||5);
assert(Number.isInteger(count)&&count>0&&count<=500);
const read=name=>fs.readFileSync(path.join(__dirname,'../../public/dynasty8',name),'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
assert.equal(files.filter(f=>f==='roles86.js').length,1);
const js=files.map(read).join('\n');
// UI control values only. No IndexedDB, browser state or network.
const controls=new Map();
const document={addEventListener(){},getElementById(id){
 if(!controls.has(id))controls.set(id,{value:'',checked:['autoD','autoF'].includes(id)});
 return controls.get(id)
}};
function earlier(dir){
 const file=f=>fs.readFileSync(path.join(dir,f),'utf8');
 const list=[...file('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(list.pop(),'app.js');
 return new Function('document',list.map(file).join('\n')+`
 var render=()=>{},dlg=()=>{};save=()=>{};
 const copies=[];
 const cases=[[2026,'WO','50167','SS']];
 for(const [id,bat] of [['d2001_3','OF'],['d2001_9','1B'],['d2001_87','1B']]){
  for(const role of ['SP',bat])cases.push([2001,'SK',id,role])
 }
 for(const [y,t,id,role] of cases){
  let seed=1;
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  yr=y;sel=t;initial();if(y===2001)take(id,role);
  doAuto();
  const p=own().find(x=>x.id===id);
  if(y===2001&&p.pos!==role)throw Error(id+' expected legacy '+role+', got '+p.pos);
  p.plan={level:'pick',role:role==='OF'?'RF':role,until:y+1};
  playYear();copies.push([id,JSON.stringify(S)])
 }
 return copies`)(document)
}
const earlierSaves=process.argv.slice(3).flatMap(earlier);
function run(){
 save=()=>{};notify=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t,i){yr=y;sel=t;seed=i;initial()}
 const get=id=>all().find(p=>p.id===id);
 const identity=p=>p.pos==='SP'||p.pos==='RP';
 const allowed=new Set(['SP','RP','C','1B','2B','3B','SS','LF','CF','RF','DH','IF','OF','B']);
 const raw=JSON.stringify(people);
 let changed=0,cross=0,verified=0,compared=0;
 for(const [id,name,,,rows] of people)for(const [y,t,pos] of rows){
  const p=Object.freeze({id,name,pos,historical86:true});
  const corrected=rosterRole86(p,y,t,rows);
  assert(allowed.has(corrected),id+' '+corrected);
  assert.equal(corrected,rosterRole86(p,y,t,rows.filter(r=>r[0]<=y)),'future season dependency');
  const b=baseline[y]?.['b'+id],a=baseline[y]?.['p'+id];
  if(b?.[5]>0&&!a)assert(!identity({pos:corrected}),'batting-only '+id+'/'+y);
  if(a?.[0]>0&&!b?.[5])assert(identity({pos:corrected}),'pitching-only '+id+'/'+y);
  if(corrected===pos)continue;
  changed++;
  assert.equal(rosterRole86(p,y,t,[]),pos);
  assert.equal(rosterRole86({...p,id:'test'},y,t,rows),pos,'display name collision');
  assert.equal(rosterRole86(p,y,'XX',rows),pos);
  for(const patch of [{draftYear:y},{replay:true},{editor85:true},{history:[{y}]},{plan:{level:'pick'}}]){
   assert.equal(rosterRole86({...p,...patch},y,t,rows),pos,'preserve gameplay or edits')
  }
  if(identity(p)!==identity({pos:corrected})){
   cross++;
   assert(identity(p)?b?.[5]>0&&!a:a?.[0]>0&&!b?.[5],id+' '+y+' mixed role')
  }
 }
 for(const key of winterRoles86.keys())assert(roleLedger86.has(key));
 // A batting ledger can have a season missing from people. In that case
 // openingPool87 constructs a new entry from the actual year being opened.
 // Assert both snapshots, including the new employer, for these transitions.
 const transitions=new Map([
  ['93626/HT/2002',['LF','HT','SP','return']],
  ['74215/BE/2005',['IF','BE','3B','entry']],
  ['65109/LG/2018',['SS','LG','3B','entry']],
  ['65109/LG/2020',['3B','LG','RP','entry']],
  ['67504/LT/2020',['3B','LT','2B','return']],
  ['65040/KT/2020',['OF','KT','RF','entry']],
  ['51417/SS/2021',['OF','SS','CF','entry']],
  ['67504/LT/2021',['2B','LT','3B','return']],
  ['65040/KT/2021',['RF','KT','1B','entry']],
  ['67644/LT/2023',['LF','LT','DH','return']],
  ['51359/WO/2024',['RF','WO','CF','return']],
  ['67644/LT/2024',['DH','KT','LF','return']]
 ]);
 // Identified regular-season role changes with measured 2026 GS and games.
 const armChanges=new Map([
  ['68415',['RP','SP',17,29]],['67143',['SP','RP',0,47]],['51516',['RP','SP',26,26]],
  ['52641',['RP','SP',17,27]],['55610',['RP','SP',13,24]],['54362',['RP','SP',11,21]],
  ['62869',['SP','RP',0,62]],['68856',['RP','SP',21,30]],['51867',['RP','SP',28,28]]
 ]);
 for(let year=2001;year<=2026;year++){
  start(year,'SS',1);
  const positions=new Map(all().map(p=>[p.id,p]));
  for(const p of positions.values()){
   const real=statsHistory86(p).find(x=>x.real&&x.h.y===year-1);
   if(!real?.h.role)continue;
   const h=real.h,key=p.id+'/'+h.team+'/'+h.y;
   if(transitions.has(key)){
    const expected=transitions.get(key);
    assert.deepEqual([h.role,p.oldTeam,p.pos,p.opening87],expected,key);
    assert(S.teams[expected[1]].includes(p),key+' wrong club');
    assert.equal(missingField87(p.id,h.y,h.team),h.role);
    transitions.delete(key)
   }else if(year===2026&&armChanges.has(p.id)){
    const stats=roleEvidence26_87(p.id);
    assert.deepEqual([h.role,p.pos,stats.gs,stats.g],armChanges.get(p.id),key);
    armChanges.delete(p.id)
   }else if(year===2001&&S.data90&&typeof winterField90!=='undefined'&&winterField90[p.id]){
    // Incoming 2001 staff coverage is not a rewrite of the prior season.
    const [club,name,assigned,prior='DH']=winterField90[p.id];
    assert.deepEqual([h.team,p.name,p.pos,h.role],[club,name,assigned,prior],key);
   }else assert.equal(p.pos,winterRoles86.get(key)??h.role,'history and roster differ '+key);
   compared++
  }
  for(const [key,role] of roleLedger86){
   const [id,t,y]=key.split('/');
   if(+y!==year-1)continue;
   const p=positions.get(id);
   assert(p,key);
   assert.equal(p.pos,winterRoles86.get(key)??role,'roster '+key);
   const item=statsHistory86(p).find(x=>x.h.y===+y);
   assert(item?.real,'missing real season '+key);
   assert.equal(item.h.team,t,key);
   assert.equal(item.h.role,role,'table '+key);
   assert.equal(type86(p,item.h),role==='RP'?'rp':role==='SP'?'sp':'bat',key);
   verified++
  }
 }
 assert.equal(verified,roleLedger86.size);
 assert.equal(armChanges.size,0);assert.equal(transitions.size,0,JSON.stringify([...transitions.keys()]));
 assert.equal(JSON.stringify(people),raw,'history mutation');
 for(const [id,json] of earlierSaves){
  S=JSON.parse(json);
  const snapshot=p=>JSON.stringify([p.id,p.pos,p.plan,p.history,p.last,p.service,p.jersey,p.salary]);
  const before=snapshot(get(id));
  before8();restoreIdentity83();restoreScouts85();
  assert.equal(snapshot(get(id)),before);
  const item=statsHistory86(get(id))[0];
  assert(!item.real);assert.deepEqual(item.h,get(id).last);
  assert(item.h.g>0);
  assert.equal(type86(get(id),item.h),get(id).pos==='SP'?'sp':'bat')
 }
 console.log('History',JSON.stringify({compared,verified,changed,cross,winter:winterRoles86.size,legacy:earlierSaves.length}));
 start(2026,'WO',1);
 for(const [id,pos] of Object.entries({
  50167:'CF',51302:'OF',76267:'1B',55392:'SS',60146:'RP',51454:'SP',62360:'RP',65040:'LF',
  55536:'SP',54944:'1B',69446:'SP',65320:'SP',77446:'RP',55455:'RP',65062:'RP',53455:'RP'
 }))assert.equal(get(id)?.pos,pos,id);
 assert.deepEqual(statsHistory86(get('50167')).map(x=>x.h.role),['CF','RF','CF']);
 // A synthetic legacy roster with a user-chosen position and a recorded
 // fictional season must not be repaired as a new historical roster.
 const old=get('50167');
 old.pos='IF';old.plan={level:'pick',role:'SS',until:S.y};
 old.history=[{y:2025,team:'WO',role:'SS',pa:350,g:98}];
 S=JSON.parse(JSON.stringify(S));before8();restoreIdentity83();restoreScouts85();
 assert.equal(get('50167').pos,'IF');
 assert.deepEqual(get('50167').plan,old.plan);
 assert.deepEqual(statsHistory86(get('50167'))[0].h,old.history[0]);
 function leagueCheck(){
  let emergency=0,spot=0;
  for(const t of ids()){
   const club=yearPlayers86(t),main=club.filter(p=>p.last.squad86===1);
   assert(main.filter(P).length<=14&&main.filter(p=>!P(p)).length<=14,t);
   assert.equal(sum(club,p=>p.last.gs||0),games(S.y),'rotation '+t);
   for(const r of field82)assert.equal(sum(club,p=>(p.last.roleGames?.[r]||0)-(p.last.subRoles90?.[r]||0)),games(S.y),t+' '+r);
   for(const p of club){
    const h=p.last,used=Object.entries(h.roleGames||{});
    assert.equal(sum(used,x=>x[1]),h.g);
    if(S.data90&&!P(p)){
     assert.equal(h.g,(h.starts90||0)+(h.ph90||0)+(h.def90||0));
     assert.equal(sum(Object.values(h.subRoles90||{}),x=>x),(h.ph90||0)+(h.def90||0));
    }
    assert(used.every(([r])=>(P(p)?pitch82:field82).includes(r)));
    assert.equal(h.gs||0,h.roleGames?.SP||0);
    if(h.squad86===2){
     assert(h.farm86?.g>0);
     if(h.callups86){
      assert.notEqual(p.squad86,'farm');assert(h.g<=sum(h.callups86,x=>x.days));
      for(const x of h.callups86)assert(x.days>0&&x.day+x.days<=games(S.y)+1)
     }else{assert.equal(h.g,0);assert.equal(h.credit,0);assert.equal(h.war,0)}
    }else assert(h.squad86===1&&!h.farm86);
    if(p.pos==='C')emergency+=sum(used,([r,g])=>r==='C'||r==='DH'?0:g);
    if(p.pos==='RP')spot+=h.gs
   }
  }
  return {emergency,spot}
 }
 const team={emergency:0,spot:0,cf:0,dh:0,first:0,short:0,shortBackup:0};
 for(let i=1;i<=count;i++){
  start(2026,'WO',i);doAuto();assert(playYear());
  const v=leagueCheck();
  team.emergency+=v.emergency;team.spot+=v.spot;
  if(i===1){
   assert.equal(v.emergency,0,'2026 seed 1 catcher coverage');
   assert.equal(get('50167').last.role,'CF','prefer the natural center fielder over a generic OF')
  }
  for(const [id,slots] of [['50167',['CF','DH']],['76267',['1B','DH']]]){
   const h=get(id).last;
   assert(h.g>0&&slots.includes(h.role),id+' '+i+' '+JSON.stringify(h.roleGames))
  }
  // An auto-drafted shortstop can win the starting job. Check actual SS
  // coverage by both players in that case, not an unconditional starting slot.
  const ss=get('55392'),starts=ss.last.roleGames?.SS||0;
  // The observed starter can now keep a competing shortstop in the minors.
  const historical=own().find(p=>p.id==='55371');
  if(!starts){
   assert(ss.last.squad86===2&&ss.last.farm86?.g>0,'missing reserve SS '+i);
   assert(historical?.last.roleGames?.SS>games(S.y)/2,'missing recorded shortstop '+i)
  }
  if(!starts||ss.last.role!=='SS'){
   assert(own().some(p=>p!==ss&&['SS','IF'].includes(p.pos)&&p.last.roleGames?.SS>games(S.y)/2));
   team.shortBackup++
  }
  const cf=get('50167').last.roleGames;
  team.cf+=cf.CF||0;team.dh+=cf.DH||0;
  team.first+=get('76267').last.roleGames?.['1B']||0;
  team.short+=starts
 }
 console.log('2026 WO',JSON.stringify({count,...team}));
 for(const r of ['SP','SU','CL','LR','MR']){
  let gamesPlayed=0,assigned=0,starts=0;
  for(let i=1;i<=count;i++){
   start(2026,'SS',i);doAuto();
   const p=get('51454'),farm=get('69446'),first=get('54404');
   assert(registration86(farm,'farm'));assert(registration86(first,'first'));
   $('role8').value=r;$('level8').value='pick';$('duration8').value='1';
   planSave(p);assert.equal(p.plan.role,r);
   assert(!registration86(p,'farm'));
   const l=lineup82('SS');
   assert(l.farm.includes(farm)&&l.arms.includes(first));
   assert.equal(l.roles.get(p),r);
   assert(playYear());leagueCheck();
   assert.equal(first.last.squad86,1);assert.equal(farm.last.squad86,2);
   assert(farm.last.farm86.ip>0);
   const h=p.last;
   assert(h.roleGames?.[r]>0);
   assert.equal(h.gs,r==='SP'?h.g:0);
   gamesPlayed+=h.g;assigned+=h.roleGames[r];starts+=h.gs
  }
  console.log('2026 SS',JSON.stringify({count,r,gamesPlayed,assigned,starts}))
 }
}
new Function('document','assert','count','earlierSaves',js+'\nvar close=()=>{},render=()=>{},dlg=()=>{};('+run.toString()+')()')(document,assert,count,earlierSaves);
