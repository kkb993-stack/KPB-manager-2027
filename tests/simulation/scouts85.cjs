'use strict';
// Run from the repository root. Optional arguments: draft sample, 13-year careers.
const fs=require('node:fs'),assert=require('node:assert/strict');
const [drafts='60',careers='20']=process.argv.slice(2);
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function measure(n,m){
 save=()=>{};
 function start(seed,y=2006,t='LT'){
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  yr=y;sel=t;initial(true)
 }
 const keys=['76529','76715','76232'],names=['나승현','류현진','양의지'];
 const cases=keys.map((id,i)=>({id,name:names[i],picks:[],grades:{},seasons:[],first:[]}));
 for(let seed=1;seed<=n;seed++){
  start(seed);
  const list=keys.map(id=>draft().players.find(p=>p.id===id));
  assert(list.every((p,i)=>p.name===names[i]));
  const scores=list.map(p=>p.scout),opinions=ids().map(t=>bestPick(draft().players,t,'balanced').id);
  const ceilings=list.map(p=>p.pot);
  for(let p of list)p.pot=p.ov;
  assert.deepEqual(list.map(p=>publicRating85(p)),scores);
  assert.deepEqual(ids().map(t=>bestPick(draft().players,t,'balanced').id),opinions);
  list.forEach((p,i)=>p.pot=ceilings[i]);
  delegateDraft();assert(draft().done);
  for(const [i,p] of list.entries()){
   const x=cases[i];x.grades[p.grade]=(x.grades[p.grade]||0)+1;
   assert(Number.isInteger(p.draftNo));x.picks.push(p.draftNo)
  }
 }
 function relay(limit,seed){
  start(seed,2001,'SS');
  while(!draft().done){
   autoPick(limit);if(turn()?.[0]===S.team){
    const p=bestPick(candidates(),S.team,'balanced');assert(take(p.id))
   }
  }
  return draft().history.map(p=>[p.team,p.id,p.pos,p.no])
 }
 for(let i=1;i<=10;i++)assert.deepEqual(relay(1,i),relay(Infinity,i));
 for(let seed=1;seed<=m;seed++){
  start(seed);
  const players=keys.map(id=>candidates().find(p=>p.id===id));
  assert(take('76232'));
  for(let i=0;i<13;i++){
   if(i)rollover();
   doAuto();assert(playYear());
   for(const [k,p] of players.entries()){
    assert.equal(all().filter(q=>identityKey84(q)===p.id).length,1);
    const h=p.last?.y===S.y?p.last:{};
    const r={ov:p.ov,g:h.g||0,gs:h.gs||0,c:h.roleGames?.C||0,pa:h.pa||0,ab:h.ab||0,h:h.h||0,outs:h.outs||0,er:h.er||0,hr:h.hr||0,war:h.war||0};
    if(!i)cases[k].first.push(r);
    if(i>=6)cases[k].seasons.push(r)
   }
  }
 }
 const stats=rows=>{
  if(!rows.length)return;
  const val=k=>sum(rows,p=>p[k]);
  const result=Object.fromEntries(['ov','g','gs','c','pa','hr','war'].map(k=>[k,+(val(k)/rows.length).toFixed(3)]));
  if(val('ab'))result.avg=+(val('h')/val('ab')).toFixed(3);
  if(val('outs'))result.era=+(27*val('er')/val('outs')).toFixed(2);
  return result
 };
 for(let x of cases)console.log(JSON.stringify({name:x.name,n,m,grades:x.grades,meanPick:+avg(x.picks).toFixed(2),rookie:stats(x.first),peak:stats(x.seasons)}))
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+measure.toString()+')('+Number(drafts)+','+Number(careers)+')')(
 {getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},assert);
