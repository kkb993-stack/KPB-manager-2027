'use strict';
// node tests/simulation/growth87.cjs [base|off|on|pair|checks] [n] [first] [all|lee|choo|2006|2026|extended] [8.6 folder]
// The old folder is test input only. Each career starts in fresh memory, no real saves.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [mode='on',n='10',first='1',which='all',base='audit-82/86/public/dynasty8']=process.argv.slice(2);
assert(['base','off','on','pair','checks'].includes(mode));
assert(['all','lee','choo','2006','2026','extended'].includes(which));
const cfg={mode,n:Number(n),first:Number(first),which};
assert(Number.isInteger(cfg.n)&&cfg.n>0&&cfg.n<=1000);
assert(Number.isInteger(cfg.first)&&cfg.first>0&&cfg.first+cfg.n<=2**32);
function source(dir){
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
return files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},grade=x=>x;save=()=>{};\n';
}
const js=source(mode==='base'?base:'public/dynasty8');
console.log(JSON.stringify({...cfg,node:process.version,sha:require('node:crypto').createHash('sha256').update(js).digest('hex').slice(0,12)}));
const doc={getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}};
function run(){
 const {mode,n,first,which}=cfg;
 const enabled=typeof growthAdjustment87==='function';
 if(mode==='off'&&enabled)growthAdjustment87=developmentMarket87=undefined;
 let trials=0;
 if(mode==='on'&&enabled){
  const market=developmentMarket87;
  developmentMarket87=clubs=>{
   const current=S.teams[S.team].length,len=S.free.length;
   market(clubs);
   assert.equal(S.teams[S.team].length,current);
   assert(len-S.free.length<=clubs.length);trials+=len-S.free.length
  }
 }
 if(mode==='on'||mode==='checks')assert(enabled);
 const emit=obj=>console.log(JSON.stringify(obj));
 const init=(seed,year)=>{
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  yr=year;sel=year===2001?'SK':'LT';initial(true)
 };
 if(mode==='checks')return checks(init,emit);
 const round=x=>Number.isFinite(x)?+x.toFixed(3):null;
 const average=(arr,f)=>round(sum(arr,f)/arr.length);
 const q=(arr,f)=>[.1,.5,.9].map(p=>round(arr.map(f).sort((a,b)=>a-b)[Math.floor((arr.length-1)*p)]));
 function report(id,careers){
  if(!careers.length)return emit({id,n:0});
  const games=careers.flatMap(c=>c.rows.filter(h=>h.year>=7&&h.year<=10));
  const arm=careers[0].arm,mean=k=>average(games,h=>h[k]||0),s=k=>sum(games,h=>h[k]||0);
  const regular=h=>arm?h.ip>=100||h.g>=40:h.pa>=300;
  const firstTeam=careers.map(c=>c.rows.find(h=>h.g>0)?.year).filter(Boolean);
  const reached=f=>careers.filter(c=>c.rows.some(f)).length;
  const summary={id,n:careers.length,first:firstTeam.length,debut:q(firstTeam,y=>y),
   first4:reached(h=>h.year<=4&&h.g>0),regular:reached(regular),
   warQ3:q(careers,c=>c.rows[2].war||0),paQ3:q(careers,c=>(arm?c.rows[2].ip:c.rows[2].pa)||0),
   regular6:reached(h=>h.year<=6&&regular(h)),
   sustained:careers.filter(c=>c.rows.filter(h=>h.war>=2).length>=2).length,
   peak90:reached(h=>h.ov>=90),retired:reached(h=>h.year<=7&&h.status==='retired'),
   unsigned:reached(h=>h.year===1&&h.status==='free'),free5:reached(h=>h.year<=5&&h.status==='free'),
   ov:[1,3,5,7].map(y=>average(careers,c=>c.rows.find(h=>h.year===y)?.ov||0)),
   seasons:games.length,abroad:games.filter(h=>h.status==='abroad').length,zero:games.filter(h=>!h.g).length,
   war:mean('war'),warQ:q(games,h=>h.war||0),g:mean('g')};
  emit({...summary,...arm?{ip:mean('ip'),gs:mean('gs'),era:round(27*s('er')/s('outs')),bb:round(s('bb')/s('bf')),
   k:round(s('k')/s('bf')),hr9:round(27*s('hr')/s('outs')),ace:reached(h=>h.gs>=15&&h.war>=4)}:
   {pa:mean('pa'),paQ:q(games,h=>h.pa||0),avg:round(s('h')/s('ab')),obp:round((s('h')+s('bb')+s('hbp'))/s('pa')),
   slg:round(s('tb')/s('ab')),iso:round((s('tb')-s('h'))/s('ab')),bb:round(s('bb')/s('pa')),k:round(s('k')/s('pa')),
   hr:mean('hr'),sb:s('sb'),cs:s('cs'),catcher:mean('catcher')}})
 }
 for(const scenario of which==='extended'?['2026','lee','choo','2006']:which==='all'?['lee','choo','2006']:[which]){
  const year=scenario==='2026'?2026:scenario==='2006'?2006:2001;
  const focus=year===2026?[]:year===2001?[scenario==='lee'?'71564':'51817','72443','76290','76232']:['76715','76529','76232','76290'];
  const groups=new Map([...focus,'laterB','laterP','otherB','otherP','breakout'].map(k=>[k,[]]));
  trials=0;
  const league=[],missing={},later=new Set();
  for(let seed=first;seed<first+n;seed++){
   init(seed,year);
   if(year===2001){
    const choice=scenario==='lee'?'1B':'OF',p=candidates().find(p=>identityKey84(p)===focus[0]);
    assert(take(p.id,choice));assert.equal(p.pos,choice)
   }
   const tracked=new Map();
   const duration=year===2001?15:13;
   for(let i=0;i<duration;i++){
    if(i)rollover();
    doAuto();playYear();assert.equal(S.phase,'result');
    const players=all(),active=players.filter(p=>p.last?.y===S.y);
    const field=active.filter(p=>p.last.g),rosters=Object.values(S.teams).flat();
    league.push({season:S.y,first:i<3,last:i>=duration-3,avgOV:avg(field.map(p=>p.ov)),
     seen:field.length,star:field.filter(p=>p.ov>=85).length,rosters:rosters.length,stars:rosters.filter(p=>p.ov>=85).length,
     clubs:ids().length,
     runs:sum(S.standings,t=>t.rf)/sum(S.standings,t=>t.w+t.l+t.d),
     elite:active.filter(p=>p.ov>=85&&p.last.g).length/ids().length});
    for(const p of players){
     if(!p.draftYear||p.draftYear!==S.y||p.foreign||p.replay)continue;
     const id=identityKey84(p),arm=P(p);
     const use=focus.includes(id),cohort=i<=3&&p.entryRound85>=4&&!use;
     if(!use&&!cohort)continue;
     assert(!tracked.has(id),'duplicate '+id);
     const record=evidence86(p);
     const key=use?id:((record?.years>=5?'later':'other')+(arm?'P':'B'));
     if(key.startsWith('later'))later.add(id);
     const c={id,rows:[],arm,draft:p.draftYear,uid:p.id};
     groups.get(key).push(c);tracked.set(id,c);
     if(id==='76529'&&p.path86?.kind==='breakout')groups.get('breakout').push(c)
    }
    const pool=new Map(players.map(p=>[p.id,p]));
    for(const [id,c] of tracked){
     const p=pool.get(c.uid);
     assert(p&&p.ov<=p.pot&&p.pot<=99,'missing/invalid '+id);
     if(focus.includes(id))assert.equal(players.filter(q=>identityKey84(q)===id).length,1);
     assert.equal(P(p),c.arm);
     const h=p.last?.y===S.y?p.last:{};
     if(S.y-p.draftYear<10)c.rows.push({g:h.g,pa:h.pa,ip:h.ip,er:h.er,outs:h.outs,k:h.k,bb:h.bb,bf:h.bf,hr:h.hr,gs:h.gs,h:h.h,ab:h.ab,hbp:h.hbp,tb:h.tb,sb:h.sb,cs:h.cs,war:h.war,year:S.y-p.draftYear+1,ov:p.ov,status:p.status,catcher:h.roleGames?.C||0})
    }
   }
   for(const id of focus)if(!tracked.has(id))missing[id]=(missing[id]||0)+1;
  }
  emit({scenario,missing,trials,seasons:league.length,later:[...later].sort(),runs:average(league,h=>h.runs),
   total:Object.fromEntries(['seen','star','rosters','stars','clubs'].map(k=>[k,sum(league,h=>h[k])])),
   activeOV:average(league,h=>h.avgOV),elite:average(league,h=>h.elite),
   early:average(league.filter(h=>h.first),h=>h.elite),late:average(league.filter(h=>h.last),h=>h.elite)});
  for(const [id,cs] of groups)if(cs.length)report(id,cs)
 }
}
function checks(init,emit){
 const adjust=growthAdjustment87,market=developmentMarket87;
 let alternate=0;
 const set=enabled=>{
  growthAdjustment87=enabled?adjust:undefined;developmentMarket87=enabled?market:undefined
 };
 for(const y of [2001,2006])for(let seed=cfg.first;seed<cfg.first+cfg.n;seed++){
  const snapshots=[];
  for(const flag of [false,true]){
   set(flag);init(seed,y);
   const board=draft().players.map(p=>[p.id,p.name,p.pos,p.ov,p.grade,p.scout,p.marketScout85,publicRating85(p),scoutReport85(p),p.path86]);
   if(y===2006&&flag)alternate+=+(draft().players.find(p=>p.id==='76529').path86.kind==='breakout');
   delegateDraft();
   snapshots.push([board,draft().history.map(h=>[h.id,h.team,h.pos,h.no])])
  }
  assert.deepEqual(snapshots[0],snapshots[1],'draft changed at '+y+'/'+seed)
 }
 // Real players and a historical namesake must not share an identity cache hit.
 const kim=S.free.find(p=>p.id==='76290');
 assert(kim&&kim.name==='김현수'&&kim.undrafted);
 assert(developmentPrior87(kim).weight>0);
 assert(!developmentPrior87({...kim,name:'동명이인'}));
 const user=S.team;
 const choices=ids().filter(t=>t!==user);
 const before=JSON.stringify(S.teams[user]);
 market([user]);assert(S.free.includes(kim));
 market(ids());assert(!S.free.includes(kim));
 assert.equal(JSON.stringify(S.teams[user]),before);
 assert.equal(choices.filter(t=>S.teams[t].includes(kim)).length,1);
 const signed=S.teams;
 const noRehire=choices.find(t=>signed[t].includes(kim));
 releasePlayer(kim,noRehire);market(ids());
 assert(!signed[noRehire].includes(kim));assert(!signed[user].includes(kim));
 init(8,2006);delegateDraft();
 const manual=S.free.find(p=>p.id==='76290');
 assert.equal(legal(manual,S.team,.3),'');
 contract(manual,S.team,.3,1);
 manual.plan={role:'LF',level:'pick',until:S.y};
 market(ids());
 assert(S.teams[S.team].includes(manual));
 assert.equal(lineup82(S.team).roles.get(manual),'LF');
 const trial={...manual,age:20,ov:63};
 const hot={y:2006,pa:450,obp:.411,slg:.550};
 const cold={y:2006,pa:450,obp:.251,slg:.311};
 S.y=2007;
 assert(adjust(trial,hot)>adjust(trial,cold));
 assert(seasonProgress87(hot,false)>seasonProgress87({...hot,pa:15},false));
 assert(seasonProgress87({y:2006,ip:128,bf:530,k:142,bb:37,fip:2.9},true)>
        seasonProgress87({y:2006,ip:128,bf:530,k:61,bb:76,fip:5.6},true));
 for(const patch of [{editor85:{year:2006}},{foreign:true},{replay:true},{path86:{kind:'limited'}},
  {path86:{kind:'breakout'}},{draftYear:undefined},{pos:'SP',entryRole83:'SP'}]){
  const player={...trial,...patch},snapshot=JSON.stringify(player);
  assert.equal(adjust(player,hot),0);
  assert.equal(JSON.stringify(player),snapshot)
 }
 const profile=JSON.stringify(trial);
 assert.equal(adjust(trial,{...hot,y:2005}),0);
 assert.equal(adjust(trial,hot),adjust(JSON.parse(profile),hot));
 assert.equal(JSON.stringify(trial),profile);
 if(legacy){
  S=legacy();
  const ids=['76715','76529','76232','76290'];
  const focus=()=>ids.map(id=>all().find(p=>identityKey84(p)===id));
  const history=()=>focus().map(p=>JSON.stringify([p.id,p.draftYear,p.history.find(h=>h.y===2006),p.path86,p.pot]));
  const snapshot=history(),ratings=focus().map(p=>p.ov);
  linkSeason86();statePlus();before8();restoreIdentity83();restoreScouts85();reserveRookies85();
  assert.deepEqual(history(),snapshot);assert.deepEqual(focus().map(p=>p.ov),ratings);
  for(let i=0;i<4;i++){
   rollover();doAuto();playYear();assert.equal(S.phase,'result');assert.deepEqual(history(),snapshot)
  }
 }
 emit({draftPairs:2*cfg.n,alternate,manual:true,legacy:!!legacy})
}
const legacy=mode==='checks'&&fs.existsSync(base)?new Function('document',source(base)+
 'return ()=>{yr=2006;sel="LT";initial(true);doAuto();playYear();return JSON.parse(JSON.stringify(S))}')(doc):null;
for(const variant of mode==='pair'?['off','on']:[mode]){
 if(mode==='pair')console.log(JSON.stringify({variant}));
 new Function('document','assert','cfg','legacy',js+checks.toString()+';('+run.toString()+')()')(doc,assert,{...cfg,mode:variant},legacy)
}
