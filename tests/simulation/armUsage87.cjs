'use strict';
// node tests/simulation/armUsage87.cjs [seasons] [new|control|legacy] [snapshot folder]
const fs=require('node:fs'),assert=require('node:assert/strict');
const [count='3',mode='new',snapshot]=process.argv.slice(2),dir='public/dynasty8/';
const read=f=>fs.readFileSync(dir+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
assert.equal(files.pop(),'app.js');
assert(files.includes('armUsage87.js'));
const source=files.map(read).join('\n');
const document={addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})};
function oldGame(){
 const old=f=>fs.readFileSync('audit-82/86/public/dynasty8/'+f,'utf8');
 const scripts=[...old('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
 assert.equal(scripts.pop(),'app.js');
 return new Function('document',scripts.map(old).join('\n')+'\nvar render=()=>{},dlg=()=>{};save=()=>{};return ()=>{yr=2026;sel="WO";eraChoice=2;initial(true);doAuto();return JSON.parse(JSON.stringify(S))}')(document)
}
const records=snapshot?JSON.parse(fs.readFileSync(snapshot+'/pitchers.json','utf8')):null;
function audit(){
 save=()=>{};
 const f=form26Data87,gs=new Map(),facts=roleEvidence26_87,apply=applyArmRole87;
 if(mode==='control'){
  applyArmRole87=p=>p;
  verifiedArm26_87=()=>undefined;
  reliefEffect87=()=>{}
 }
 const pitchers=Object.keys(f.pitchers);
 assert.equal(pitchers.length,296);assert.equal(Object.keys(starts26_87).length,118);
 for(const id of pitchers){
  const h=facts(id),team=f.team[id];
  assert(h.gs>=0&&h.gs<=h.g&&h.sv+h.hold<=h.g);
  gs.set(team,(gs.get(team)||0)+h.gs);
  if(records){
   const raw=records.find(r=>r.playerId===id);
   assert.deepEqual([h.g,h.sv,h.hold],[+raw.G,+raw.SV,+raw.HLD]);
   assert(h.gs>=+raw.QS);
  }
 }
 assert.equal(gs.size,10);for(const n of gs.values())assert.equal(n,144);
 const totals={starts:0,rp:0,kiwoom:0,rpExperienced:0,rpMajor:0,rpNone:0,rpMissing:0,rpFullSeason:0,
  firstRotation:0,mapped:0,regulars:0,starterGS:0,noRealStarts:0,topBullpenGS:0};
 const people={},runs=[];
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=1;i<=n;i++){
  seed=i;yr=2026;sel='WO';eraChoice=2;initial(true);doAuto();
  const candidate={id:'51516',name:master.get('51516')[1],pos:'RP',history:[]};
  assert.equal(apply({...candidate}).pos,mode==='control'?'RP':'SP');
  for(const patch of [{plan:{role:'RP'}},{squad86:'farm'},{editor85:true},{replay:true},{entryRole83:'SP'},{history:[{}]},{name:'동명이인'}]){
   assert.equal(apply({...candidate,...patch}).pos,'RP')
  }
  if(mode==='legacy'){
   seed=i;S=legacy();assert(!S.data87);
   linkSeason86();statePlus();before8();restoreIdentity83();restoreScouts85();reserveRookies85();
   const prior=JSON.stringify(S);all().forEach(apply);assert.equal(JSON.stringify(S),prior)
  }
  const saved=new Map(all().filter(P).map(p=>[p.id,[p.pos,p.ov,p.pot]]));
  assert(playYear());assert.equal(S.phase,'result');
  const byTeam={};let rp=0;
  for(const t of ids()){
   const arms=S.teams[t].filter(P);
   assert.equal(sum(arms,p=>p.last.gs),144);
   for(const p of arms){
    const id=importId87(p),h=p.last,a=facts(id);
    assert.equal(h.gs,h.roleGames?.SP||0);assert(Number.isFinite(h.war));
    if(mode==='legacy'&&saved.has(p.id))assert.deepEqual([p.pos,p.ov,p.pot],saved.get(p.id));
    if(!h.gs)continue;
    totals.starts+=h.gs;
    if(h.gs>=10)totals.firstRotation++;
    if(a){
     totals.mapped+=h.gs;
     if(a.gs>=10)totals.regulars+=h.gs;
     if(a.gs>=4&&a.startShare>=.5)totals.starterGS+=h.gs;
     if(a.gs===0)totals.noRealStarts+=h.gs;
     if(a.sv+a.hold>=19)totals.topBullpenGS+=h.gs
    }
    if(p.pos!=='RP')continue;
    rp+=h.gs;totals.rp+=h.gs;
    if(t==='WO')totals.kiwoom+=h.gs;
    if(h.gs>=10)totals.rpFullSeason++;
    if(!a)totals.rpMissing+=h.gs;
    else if(a.gs===0)totals.rpNone+=h.gs;
    else{
     totals.rpExperienced+=h.gs;
     if(a.gs>=4&&a.startShare>=.5)totals.rpMajor+=h.gs
    }
    byTeam[t]=(byTeam[t]||0)+h.gs;
    const row=people[id]??={id,name:p.name,real:a?.gs??null,g:a?.g??null,gs:0};
    row.gs+=h.gs
   }
  }
  if(i<=3)runs.push({i,rp,byTeam})
 }
 assert.equal(totals.starts,n*1440);
 console.log(JSON.stringify({mode,n,brief:runs,totals,people:Object.values(people).sort((a,b)=>b.gs-a.gs).slice(0,30)}))
}
new Function('document','assert','n','mode','records','legacy',source+'\nvar render=()=>{},dlg=()=>{};('+audit.toString()+')()')(
 document,assert,+count,mode,records,mode==='legacy'?oldGame():null);
