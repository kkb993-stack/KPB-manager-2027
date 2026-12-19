'use strict';
// Run at the repository root. Optional argument is a pristine 8.3 or 8.4 public/dynasty8 directory.
// Existing player histories and browser storage are never read or changed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
function engine(dir){
 const read=x=>fs.readFileSync(path.join(dir,x),'utf8');
 return [...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]).filter(x=>x!=='app.js').map(read).join('\n')
}
const current=engine('public/dynasty8'),prior=process.argv[2]&&engine(process.argv[2]);
const doc={getElementById:()=>({value:'검증'}),addEventListener(){}};
function run(src,f,...args){
 return new Function('document','assert','args',src+'\n save=()=>{};var render=()=>{},dlg=()=>{};return ('+f.toString()+')(...args)')(doc,assert,args)
}
const cases=run(current,function(){
 const byId=new Map();
 for(const [y,rows] of Object.entries(classes))for(const [i,[name,pos,school,,,id]] of rows.entries()){
  if(!id)continue;
  if(!byId.has(id))byId.set(id,[]);
  byId.get(id).push({year:+y,index:i,name,school,id})
 }
 return [...byId.values()].filter(x=>x.length>1)
});
assert(cases.length>=15);
function sign([first,second]){
 let seed=7361;
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 yr=first.year;sel=orders[yr][0];initial();
 const entry=classes[yr][first.index];
 if(!entry&&yr===2007&&[67,72].includes(first.index))return null;
 const alias=yr===2006&&first.index===1&&entry[0]==='남윤성'?'남윤성':first.name;
 let p=candidates().find(x=>x.name===alias&&x.school===first.school);
 assert(p,'first choice unavailable '+first.name);
 assert(take(p.id));S.watch??=[];if(!S.watch.includes(p.id))S.watch.push(p.id);
 return {game:JSON.stringify(S),key:p.id,year:second.year}
}
function advance(input,first){
 let seed=88;
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 S=JSON.parse(input.game);before8();restoreIdentity83();
 const p=all().find(x=>x.id===input.key);
 assert.equal(identityKey84(p),first.id);
 assert(S.watch.includes(input.key));
 assert(draft().history.some(x=>x.id===input.key));
 while(S.y<input.year){delegateDraft();assert(draft().done);assert(playYear());rollover()}
 const same=x=>identityKey84(x)===first.id;
 assert.equal(all().filter(same).length,1,first.name+' duplicate before');
 assert.equal(draft().players.filter(same).length,0,first.name+' offered');
 delegateDraft();assert(draft().done);
 assert.equal(all().filter(same).length,1,first.name+' duplicate after');
 assert.equal(all().find(same).id,input.key)
}
let oldCases=0;
for(const c of cases){
 assert.equal(c.length,2);
 for(const src of prior?[current,prior]:[current]){
  const input=run(src,sign,c);
  if(!input&&src===prior)continue;
  if(src===prior)oldCases++;
  run(current,advance,input,c[0])
 }
}
if(prior)assert(oldCases>=15);
console.log('Pass',cases.length,'current repeat draftees and',oldCases,'prior saves');
function legacyChanges(){
 let n=0;
 for(const [year,i,name,school,oldId,newId] of draftLinks84){
  if(oldId===newId)continue;
  const key=oldId||'d'+year+'_'+i;
  S={y:year+1};
  const p={id:key,name,school,draftYear:year,age:21,history:[{y:year,war:2.5}]};
  const prev=JSON.stringify(p.history);
  identify83(p);identify83(p);
  assert.equal(p.id,key);assert.equal(identityKey84(p),newId||'d'+year+'_'+i);
  assert.equal(JSON.stringify(p.history),prev);
  const other={id:key,name,school:school+' (동명이인)',draftYear:year};
  identify83(other);assert.equal(other.sourceId,undefined);n++
 }
 return n
}
console.log('Pass',run(current,legacyChanges),'key migrations with namesake checks');
