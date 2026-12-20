'use strict';
// node scripts/dynasty8-build90.cjs <tracking-output> <directory>
// Derived aggregates from slothman3878/kbo_playbyplay, CC BY 4.0.
// Keep the URL, licence and description of changes with the game files.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [source,dest]=process.argv.slice(2);
if(!source||!dest)throw Error('tracking-output and output directory required');
const orders=['FF','SL','CH','CU','FC','FO','SI','ST','KN','SV'];
const ref='// Aggregates by season, player, handedness and pitch type. slothman3878 / kbo_playbyplay\n// https://huggingface.co/datasets/slothman3878/kbo_playbyplay/tree/e2cd82b064902a4d42de128de6bf9043e62c6d80\n// CC BY 4.0 https://creativecommons.org/licenses/by/4.0/\n';
const sum=(a,f)=>a.reduce((n,r)=>n+f(r),0);
function pack(a){
 const result=[];
 for(const [k,row] of Object.entries(a)){
  const [n,v,s,x,pa,kout,ab,h,hr]=row;
  assert(orders.includes(k)&&v/n>=60&&v/n<=170&&pa>=ab&&ab>=h&&h>=hr&&pa<=n);
  result.push([orders.indexOf(k),n,Math.round(v/n*10),pa,kout,ab,h,hr])
 }
 return result.sort((a,b)=>b[1]-a[1]||a[0]-b[0])
}
let seen=0,pa=0;const years={};
const write=(f,data)=>fs.writeFileSync(path.join(dest,f),"'use strict';\n"+ref+data+'\n');
fs.mkdirSync(dest,{recursive:true});
for(let y=2023;y<=2026;y++){
 const q=JSON.parse(fs.readFileSync(path.join(source,'observed'+y+'.json'),'utf8'));
 const total=sum(Object.values(q.league),a=>a[0]);seen+=total;
 const g=years[y]={mix:pack(q.league),p:{},b:{}};
 for(const k of ['p','b']){
  const type=k==='p'?q.arsenal:q.opposing;
  const ids=[...new Set([...Object.keys(q[k]),...Object.keys(type)])];
  const groups={};
  let n=0,at=0;
  for(const id of ids){
   const splits=q[k][id]||[Array(11).fill(0),Array(11).fill(0),Array(11).fill(0)];
   const mix=pack(type[id]||{});
   const entry=[mix,splits[0],splits[1]];
   if(splits[2][0])entry.push(splits[2]);
   n+=sum(mix,r=>r[1]);at+=sum(splits,r=>r[0]);
   groups[id]=entry;
  }
  assert.equal(n,total);
  if(k==='b')pa+=at;
  // Left, right, unspecified. Never impute a side for a missing switch-hitter stance.
  g[k]=[0,1,2].map(i=>Array.from({length:11},(_,j)=>sum(Object.values(q[k]),rows=>rows[i][j])));
  write('relay'+y+k+'90.js','relayYears90['+y+'].'+k+'Data='+JSON.stringify(groups)+';');
  console.log(y,k,ids.length,n,at,JSON.stringify(g[k]))
 }
}
assert.equal(seen,882439);assert.equal(pa,226224);
write('relayBook90.js','const relayTypes90='+JSON.stringify(orders)+',relayYears90='+JSON.stringify(years)+';');
