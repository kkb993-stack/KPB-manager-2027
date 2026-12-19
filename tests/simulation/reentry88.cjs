'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t='HH',mode=2){yr=y;sel=t;eraChoice=mode;seed=1;initial(true)}
 const byId=id=>all().find(x=>identityKey84(x)===id);
 for(const [y,t,when,id,pos] of [[2001,'LT',2004,'70738','OF'],[2013,'LT',2015,'77869','OF'],[2015,'LT',2016,'62926','C'],[2015,'LT',2018,'64793','C']]){
  start(y,t);
  while(S.y<when){doAuto();assert(playYear());rollover()}
  assert.equal(byId(id)?.pos,pos,id);
 }
 start(2015,'KT');
 assert(!byId('63450'));
 S=JSON.parse(JSON.stringify(S));
 while(S.y<2017){doAuto();assert(playYear());rollover()}
 assert.equal(byId('63450').age,23);
 assert(S.teams.KT.includes(byId('63450')));
 assert.equal(byId('63450').pos,'SS');
 start(2003);assert(S.teams.HH.includes(byId('73732')));
 for(const [startYear,back,t,id] of [[2006,2007,'LT','90687'],[2009,2011,'LT','90687'],[2019,2020,'SS','75421'],[2023,2024,'HH','76715'],[2002,2003,'HD','92301']]){
  start(startYear);
  const p=byId(id);assert.equal(p.status,'abroad');
  const page=foreignCareer86(p);
  assert(page.includes('실제 진출 기록'));assert(!/NaN|undefined|만 달러|억 원/.test(page));
  while(S.y<back){doAuto();assert(playYear());rollover()}
  assert(S.teams[t].includes(p),id+' '+back);
  if(back===2011)assert.equal(p.salary,.7);
  if(back===2020)assert(foreignCareer86(p).includes('2019년 삼성 계약'))
 }
 start(2001);
 let seen=0;
 while(S.y<=2015){
  for(let [id,[y,t]] of Object.entries(reentry88))if(y===S.y){
   const p=byId(id);assert(S.teams[t].includes(p),id+' '+y+' '+t+' '+p?.oldTeam);seen++
  }
  doAuto();assert(playYear());rollover()
 }
 assert.equal(seen,19);
 console.log('Verified positional returns 4, overseas contracts 5, first entries '+seen);
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
