'use strict';
// node tests/simulation/path86.cjs [checks|2006|choo|lee|legacy|resume|2009] [count] [first seed] [years] [legacy game directory]
// A/B: the same game scripts and RNG seeds, with and without the five path hooks.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [mode='checks',count='100',first='1',years='11',oldDir]=process.argv.slice(2);
const cfg={mode,n:+count,first:+first,years:+years};
assert(['checks','2006','choo','lee','legacy','resume','2009'].includes(mode));
if(['legacy','resume'].includes(mode))assert(oldDir,'provide an 8.4 or 8.5 game directory');
else assert(!oldDir,'legacy game directories apply only to legacy or resume');
assert(Number.isSafeInteger(cfg.n)&&cfg.n>=1&&cfg.n<=100000);
assert(Number.isSafeInteger(cfg.first)&&cfg.first>0&&cfg.first+cfg.n<=2**32);
assert(Number.isInteger(cfg.years)&&cfg.years>=7&&cfg.years<=18);
function source(dir){
 const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
 const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
 assert.equal(files.pop(),'app.js');
 return files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},grade=x=>x;save=()=>{};\n'
}
const document={getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}};
const js=source('public/dynasty8');
const old=oldDir?new Function('document','finished',source(oldDir)+`
 return ()=>{yr=2006;sel='LT';initial();take('76715','SP');doAuto();
 if(finished)playYear();
 return JSON.parse(JSON.stringify(S))}`)(document,mode==='resume'):null;
console.log(JSON.stringify({...cfg,node:process.version,sha256:require('crypto').createHash('sha256').update(js).digest('hex')}));

function run(){
 const {n,mode,first,years}=cfg;
 const emit=x=>console.log(JSON.stringify(x));
 const key=p=>identityKey84(p);
 const keys=old?['76715']:mode==='2006'?['76529','76715','76232']:
  mode==='2009'?['79621','79540']:mode==='choo'?['51817','71433']:['71564','71433'];
 const hooks={initPath86,adjustPath86,pathReady86,pathStarter86,pathTools86};
 function set(enabled){
  ({initPath86,adjustPath86,pathReady86,pathStarter86,pathTools86}=enabled?hooks:{})
 }
 function reset(seed){
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 }
 function start(seed){
  reset(seed);
  if(old){
   S=old();
   const p=all().find(q=>key(q)==='76715');
   const original=JSON.stringify([p.id,p.last,p.history,p.pot,p.ov]);
   before8();restoreIdentity83();restoreScouts85();
   assert.equal(JSON.stringify([p.id,p.last,p.history,p.pot,p.ov]),original);
   if(mode==='resume')assert.equal(S.phase,'result');
   return
  }
  yr=mode==='2009'?2009:['choo','lee'].includes(mode)?2001:2006;
  sel=yr===2001?'SK':'LT';initial(true);
  if(mode==='choo'||mode==='lee'){
   const p=candidates().find(p=>key(p)===keys[0]);
   assert(take(p.id,mode==='lee'?'1B':'OF'))
  }else if(mode==='2006')assert(take('76232'));
  doAuto()
 }
 function checks(){
  const grades={},paths={},scores={};
  let bySeed=[];
  for(let seed=first;seed<first+n;seed++){
   const snapshots=[];
   for(const enabled of [false,true]){
    set(enabled);reset(seed);yr=2006;sel='LT';initial(true);
    const p=draft().players.find(p=>p.id==='76529');
    const display=draft().players.map(q=>[q.id,q.scout,q.grade,q.marketScout85,publicRating85(q),scoutReport85(q),q.ov,q.pos]);
    if(enabled){
     const kind=p.path86.kind;
     paths[kind]=(paths[kind]||0)+1;
     (scores[kind]??=[]).push(p.scout);
     if(kind==='breakout')bySeed.push(seed);
     grades[p.grade]=(grades[p.grade]||0)+1;
     assert.equal(p.talent85.roll,p.pot);
     assert.equal(p.pot>=93,kind==='breakout');
     const copy=JSON.parse(JSON.stringify(p));initPath86(copy,1);
     assert.equal(JSON.stringify(copy),JSON.stringify(p));
     for(const patch of [{school:'동산고'},{name:'다른 선수'},{classYear:2005},{replay:true},{editor85:{year:2006}},{sourceId:'x'}]){
      const q={...p,path86:undefined,...patch};
      initPath86(q,1);assert(!q.path86)
     }
    }
    delegateDraft();
    snapshots.push([display,draft().history.map(r=>[r.id,r.team,r.pos])])
   }
   assert.deepEqual(snapshots[0],snapshots[1],'draft leak at '+seed)
  }
  const p={id:'76715',name:'류현진',school:'동산고',ov:51,pot:63,pos:'SP',draftYear:2006,
    age:20,history:[{y:2006,ov:51,war:0}]};
  S.y=2007;
  for(const patch of [{editor85:{year:2006}},{school:'다른 학교'},{name:'동명이인'},{sourceId:'x'},{replay:true},{draftYear:2005},{pos:'OF'}]){
   const q={...p,...patch},copy=JSON.stringify(q);
   assert.equal(adjustPath86(q,1,{}),1);assert.equal(JSON.stringify(q),copy)
  }
  const history=JSON.stringify(p.history);
  assert(adjustPath86(p,1,{})>1);assert.equal(p.pot,99);
  assert.equal(JSON.stringify(p.history),history);
  const serialized=JSON.stringify(p);
  assert(pathReady86(p,'LT')>=74);assert.equal(JSON.stringify(p),serialized);
  const established={...p,marketScout85:90,ov:76,pot:99};
  assert.equal(adjustPath86(established,1,{}),1);
  const high={};
  for(const [id,[year]] of Object.entries(shortCareers86)){
   reset(first);yr=year;sel='LT';initial(true);
   const pick=draft().players.find(p=>key(p)===id);
   assert(pick&&pick.entryRound85<=1,id);
   const base={...pick,path86:undefined,talent85:undefined,pot:80};
   high[id]=0;
   for(let salt=1;salt<=50000;salt++){
    S.salt=salt;
    const x=seedTalent85({...base},'draft',pick.entryRound85);
    initPath86(x,pick.entryRound85);
    high[id]+=+(x.path86?.kind==='breakout');
    assert(x.ov<=x.pot&&x.pot===x.talent85.roll&&x.talent85.low<=x.pot&&x.talent85.high>=x.pot);
   }
   assert(high[id]>=4600&&high[id]<=5400,id)
  }
  // Follow both assignments at the same ability; hidden upside alone never wins a rotation spot.
  reset(8);yr=2006;sel='LT';initial(true);
  const na=take('76529');
  assert.equal(na.path86.kind,'breakout');assert.equal(pathStarter86(na),false);
  doAuto();S.y=2009;na.ov=88;
  assert(pathStarter86(na));
  assert.equal(lineup82('LT').roles.get(na),'SP');
  na.plan={level:'pick',role:'CL',until:S.y};
  assert.equal(lineup82('LT').roles.get(na),'CL');
  const edited={...na,editor85:{year:2009},pot:88,talent85:{tier:88,low:88,high:88,roll:88}};
  assert(!pathStarter86(edited));assert.equal(adjustPath86(edited,1,{}),1);
  const tools=traits(edited),copy={...tools};pathTools86(edited,tools);assert.deepEqual(tools,copy);
  const same=JSON.parse(JSON.stringify(na));
  assert.equal(pathStarter86(same),pathStarter86(na));
  assert.equal(adjustPath86(same,1,{}),adjustPath86(na,1,{}));
  emit({paths,grades,examples:bySeed.slice(0,15),scout:Object.fromEntries(Object.entries(scores).map(([k,a])=>[k,avg(a)])),high,salts:50000});
 }
 if(mode==='checks')return checks();
 const round=x=>Number.isFinite(x)?+x.toFixed(3):null;
 const mean=(arr,k)=>arr.length?round(sum(arr,r=>r[k])/arr.length):null;
 function summarize(careers){
  const rows=careers.flatMap(c=>c.rows.slice(6));
  const s=k=>sum(rows,r=>r[k]||0),ratio=(x,y)=>round(x/y);
  const pit=careers[0].pitch;
  const q=k=>[.1,.5,.9].map(f=>round(rows.map(r=>r[k]||0).sort((x,y)=>x-y)[Math.floor((rows.length-1)*f)]));
  return {count:careers.length,years:rows.length,
   rookieOVR:mean(careers.map(c=>c.rows[0]),'ov'),ov2:mean(careers.map(c=>c.rows[1]),'ov'),
   ov5:mean(careers.map(c=>c.rows[4]),'ov'),maxOV:mean(careers,'peak'),
   peak90:careers.filter(c=>c.peak>=90).length,war3:careers.filter(c=>c.rows.some(r=>r.war>=3)).length,
   sustained:careers.filter(c=>c.rows.filter(r=>r.war>=3).length>=2).length,
   ace:pit?careers.filter(c=>c.rows.some(r=>r.gs>=15&&r.war>=4)).length:undefined,
   zero:rows.filter(r=>!r.g).length,abroad:s('abroad'),ov:mean(rows,'ov'),g:mean(rows,'g'),war:mean(rows,'war'),warQ:q('war'),
   ...(pit?{gs:mean(rows,'gs'),ip:ratio(s('outs'),3*rows.length),era:ratio(27*s('er'),s('outs')),
    k9:ratio(27*s('k'),s('outs')),bb9:ratio(27*s('bb'),s('outs')),hr9:ratio(27*s('hr'),s('outs'))}:
    {pa:mean(rows,'pa'),paQ:q('pa'),avg:ratio(s('h'),s('ab')),obp:ratio(s('h')+s('bb'),s('pa')),
     slg:ratio(s('tb'),s('ab')),bb:ratio(s('bb'),s('pa')),k:ratio(s('k'),s('pa')),
     iso:ratio(s('tb')-s('h'),s('ab')),hr:mean(rows,'hr'),c:mean(rows,'c'),sb:s('sb'),cs:s('cs')})}
 }
 const results={before:[],after:[]};
 for(let seed=first;seed<first+n;seed++){
  for(const enabled of [false,true]){
   set(enabled);start(seed);
   const players=all(),group=keys.map(id=>{
    const p=players.find(q=>key(q)===id);assert(p,'draft missing '+id);
    return {id,seed,kind:p.path86?.kind,pitch:P(p),rows:[]}
   });
   const prior=mode==='resume'?JSON.stringify(players.find(p=>key(p)==='76715').history[0]):null;
   for(let i=0;i<years;i++){
    if(i){rollover();doAuto()}
    if(i||mode!=='resume')playYear();
    assert.equal(S.phase,'result');
    const pool=all();
    for(const c of group){
     const list=pool.filter(p=>key(p)===c.id);assert.equal(list.length,1,c.id);
     const p=list[0],h=p.last?.y===S.y?p.last:{};
     if(prior)assert.equal(JSON.stringify(p.history[0]),prior,'edited a completed 2006 season');
     assert(p.ov<=p.pot&&p.pot<=99);assert.equal(P(p),c.pitch);
     if(p.talent85)assert.equal(p.talent85.roll,p.pot);
     c.rows.push({...h,ov:p.ov,g:h.g||0,gs:h.gs||0,pa:h.pa||0,c:h.roleGames?.C||0,hr:h.hr||0,war:h.war||0,
      abroad:+(p.status==='abroad')})
    }
   }
   for(const c of group)c.peak=Math.max(...c.rows.map(h=>h.ov));
   results[enabled?'after':'before'].push(...group)
  }
 }
 for(const id of keys){
  const before=results.before.filter(c=>c.id===id),after=results.after.filter(c=>c.id===id);
  const groups=Object.groupBy(after,c=>c.kind||'ordinary');
  emit({id,before:summarize(before),after:summarize(after),
   paths:Object.fromEntries(Object.entries(groups).map(([k,cs])=>[k,summarize(cs)]))})
 }
}
new Function('document','assert','cfg','old',js+'('+run.toString()+')()')(document,assert,cfg,old);
