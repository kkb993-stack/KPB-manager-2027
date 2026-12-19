'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
const restore=read('app.js').match(/^function restore\(s\)\{[\s\S]*?^\}/m)?.[0];
function verify(){
 save=()=>{};
 let seed=848;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const [id,n,b] of [['71638','오우진',1979],['98639','엄병열',1976],['55712','이승현',2002],['75648','임성민',1982]]){
  const z=master.get(id);
  assert.equal(z[1],n);assert.equal(z[2],b);assert.equal(birth83[id],b)
 }
 for(const [y,t,local,source,school,pos,age] of [
  [2001,'HT','d2001_69','75648','마산상고','SP',19],
  [2002,'SS','ss02kim','72442','신일고','LF',18],
  [2002,'HD','d2002_7','76360','유신고','SP',19],
  [2002,'BE','d2002_56','76231','부산고','OF',20],
  [2004,'LG','d2004_51','d2004_51','대구고','SP',19],
  [2024,'HH','d2024_70','54706','경북고','C',19]
 ]){
  yr=y;sel=t;eraChoice=2;initial(true);
  const p=draft().players.find(x=>x.id===local);
  assert(p,local);assert.equal(p.school,school);assert.equal(p.pos,pos);assert.equal(p.age,age);
  assert.equal(identityKey84(p),source);assert(!statsHistory86(p,true).length);
  if(source==='76231'){assert(p.pot<99);assert(all().some(q=>q.id==='95436'&&q.name===p.name))}
  delegateDraft();assert(draft().done);
  const q=all().find(x=>x.id===local);
  assert(S.teams[t].includes(q));assert.equal(identityKey84(q),source);
  if(y===2004||y===2024){
   const oldId=y===2004?'75648':'55712';
   q.id=oldId;delete q.sourceId;delete S.data87;
   S.watch=[oldId];const event=draft().history.find(z=>z.id===local);event.id=oldId;
   if(y===2004)q.pos='RF';
   const original=JSON.stringify([q.history,q.salary,q.pos,S.watch,event]);
   for(let n=0;n<2;n++){
    restore(JSON.parse(JSON.stringify(S)));
    const v=all().find(z=>z.id===oldId);
    assert.equal(identityKey84(v),source);
    assert.equal(JSON.stringify([v.history,v.salary,v.pos,S.watch,draft().history.find(z=>z.id===oldId)]),original)
   }
  }
 }
 for(const [year,t,id,source,pos,born] of [[2005,'HT','75648','75648','OF',1982],[2025,'HH','55712','55712','IF',2002]]){
  yr=year;sel=t;initial(true);
  const a=all().filter(q=>identityKey84(q)===source);
  assert.equal(a.length,1);assert.equal(a[0].id,id);assert.equal(a[0].age,year-born);
  assert.equal(pos==='OF'?['OF','LF','RF','CF'].includes(a[0].pos):['IF','2B','3B','SS','1B'].includes(a[0].pos),true,a[0].pos)
 }
 console.log('split87 OK')
}
new Function('document','assert',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};\n'+restore+'\n('+verify.toString()+')()')(
 {addEventListener(){},getElementById:()=>({value:'',checked:false})},assert);
