'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const root='public/dynasty8/',read=f=>fs.readFileSync(root+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function verify(){
 let seed;save=()=>{};
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let tested=0;
 for(const [y,t,n,first] of [[2012,'NC',17,'노성호'],[2014,'KT',18,'심재민']]){
  for(const team of league(y))for(const mode of [1,2]){
   yr=y;sel=team;seed=15;eraChoice=mode;initial(true);autoPick(1);
   const expected=classes[y].filter(row=>row[4]===t);
   assert.equal(expected.length,n);
   assert(!S.teams[t]);assert.equal(draft().history[0].team,t);
   if(mode===2)assert.equal(draft().history[0].name,first);
   S=JSON.parse(JSON.stringify(S));restoreIdentity83();
   doAuto();
   assert.equal(draft().players.length,0);
   assert.equal(draft().history.length,classes[y].length);
   const a=draft().founders87;assert.equal(a.length,n);
   const ids=a.map(identityKey84);
   if(mode===2){
    assert(expected.filter(row=>row[5]).every(row=>ids.includes(row[5])));
    if(y===2012)assert.equal(draft().history[11].name,'나성범');
    if(y===2014)assert.equal(draft().history[27].name,'조현우')
   }
   assert(!all().some(p=>ids.includes(identityKey84(p))));
   assert(playYear());assert(!S.standings.some(s=>s.id===t));
   S=JSON.parse(JSON.stringify(S));rollover();assert.equal(S.y,y+1);
   assert(!draft().founders87);
   for(const [i,id] of ids.entries()){
    const matches=all().filter(p=>identityKey84(p)===id);
    assert.equal(matches.length,1,id);
    const p=matches[0];assert(S.teams[t].includes(p));
    assert.equal(p.age,a[i].age+1);assert.equal(p.draftYear,y);
    assert.equal(p.history.length,0);assert.equal(p.service||0,0)
   }
   tested++
  }
 }
 console.log(JSON.stringify({tested,ok:true}))
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:()=>({value:'',checked:true})},assert);
