#!/usr/bin/env node
// Offline inspection of the trusted local game. No installs, file writes, network, or user saves.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'../public/dynasty8',name+'.js'),'utf8');
const count=Number(process.argv.find(x=>x.startsWith('--seasons='))?.split('=')[1]||0);
if(!Number.isInteger(count)||count<0||count>2000)throw Error('Expected --seasons=0..2000');
const refs=[
 // 2001 entries are source rows to investigate, not instructions to force a KBO signing.
 ['이대호','71564',1982,2001],['채태인','77463',1982,2007],['추신수','51817',1982,2021],
 ['고우석','73629',1984],['고우석','67119',1998],['김현수','76290',1988,2006]
];
const ctx=vm.createContext({console,refs,count,full:process.argv.includes('--full'),
 document:{getElementById:()=>({value:'audit'}),addEventListener(){}}});
const index=fs.readFileSync(path.join(__dirname,'../public/dynasty8/index.html'),'utf8');
const scripts=[...index.matchAll(/<script src="\.\/([a-zA-Z0-9_-]+)\.js\?/g)].map(m=>m[1]);
if(scripts.pop()!=='app')throw Error('Game order changed');
for(const name of scripts)
 vm.runInContext(read(name),ctx,{filename:name+'.js'});
function audit(){
 const failures=[],queue=[],raw=Object.entries(classes).flatMap(([y,a])=>a.map((row,i)=>{
  const [name,pos,school,r,t,key]=row,e=events83['d'+y+'_'+i];
  const linked=e&&e[0]===name&&e[1]===school?e[2]:null;
  return [Number(y),name,pos,school,r,t,key||linked]
 }));
 const byName=new Map(),seen=new Set();
 for(const z of people){
  if(seen.has(z[0]))failures.push(['duplicate master ID',z[0]]);
  seen.add(z[0]);let a=byName.get(z[1])||[];a.push(z);byName.set(z[1],a)
 }
 for(const [y,n,pos,school,r,t,id] of raw){
  if(!id){
   const possible=(byName.get(n)||[]).map(z=>z[0]);
   queue.push([possible.length?'unlinked with namesake':'unlinked',y,n,school,pos,t,possible]);continue
  }
  const z=master.get(id);
  if(!z){
   if(y===2026&&intake84.some(([name,s,k])=>name===n&&s===school&&k===id))continue;
   queue.push(['local or missing key',y,n,id]);continue
  }
  if(z[1]!==n)queue.push(['check alias',y,n,id,z[1]]);
  if(z[2]&&(y-z[2]<18||y-z[2]>25))queue.push(['check age',y,n,id,y-z[2]]);
  if(z[4].length&&z[4].every(a=>P({pos:a[2]})!==P({pos})))queue.push(['check role change',y,n,id,pos])
 }
 console.log('Draft records',raw.length,'review flags (not confirmed errors)',queue.reduce((o,x)=>{o[x[0]]=(o[x[0]]||0)+1;return o},{}));
 if(full)for(const x of queue)console.log(JSON.stringify(x));
 let seed=0;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 save=()=>{};
 function start(y,t,s){yr=y;sel=t;seed=s;initial()}
 for(const [name,id,birth,debut] of refs){
  const z=master.get(id);
  if(!z||z[1]!==name){failures.push(['identity',name,id]);continue}
  if(z[2]&&z[2]!==birth)failures.push(['birth',name,id,z[2],birth]);
  if(debut&&z[4][0]?.[0]!==debut)failures.push(['first KBO season',name,id,z[4][0]?.[0],debut]);
  if(!z[2])failures.push(['missing birth',name,id,birth]);
  console.log('Reference',name,id,'DB birth',z[2]||'missing','first record',z[4][0],
   'same-name entries (not matches)',raw.filter(row=>row[1]===name).map(x=>[x[0],x[2],x[3],x[6]||null]))
 }
 for(const [y,n,id] of [[2003,'고우석','73629'],[2017,'고우석','67119']]){
  if(!raw.some(a=>a[0]===y&&a[1]===n&&a[6]===id))failures.push(['check namesake',y,n,id]);
 }
 if(raw.some(a=>a[0]===2002&&a[1]==='김현수'&&a[6]==='76290'))failures.push(['check 2002 Kim identity']);
 start(2001,'LT',1);delegateDraft();
 for(const [name,id] of refs.slice(0,3)){
  const matches=all().concat(draft().players).filter(x=>x.name===name);
  if(matches.length!==1){failures.push(['check missing, duplicate or intentionally excluded 2001 event',name,matches.length]);continue}
  const p=matches[0];
  console.log('2001 pool or roster',p.name,p.id,p.pos,'age',p.age);
  if(p.id!==id&&p.sourceId!==id)failures.push(['verify draft identity or alternate-history path',p.name,p.id])
 }
 start(2022,'SK',1);
 const choo=all().find(p=>p.id==='51817');
 if(!choo||choo.age!==40)failures.push(['2022 Choo season-year age',choo?.age,40]);
 if(choo)console.log('2022 Choo',choo.id,choo.pos,'age',choo.age,'OVR',choo.ov,'traits',traits(choo));
 if(count){
  let stats=[];
  for(let i=1;i<=count;i++){
   start(2022,'SK',i);delegateDraft();playYear();
   let p=all().find(x=>x.id==='51817'),h=p?.last;
   if(!h||h.y!==2022||!Number.isFinite(h.pa)){failures.push(['missing batting row',i]);continue}
   stats.push(h)
  }
  const sample=stats.filter(h=>h.pa>=300);
  function metric(k){
   let v=sample.map(h=>h[k]).sort((a,b)=>a-b);
   if(!v.length||!v.every(Number.isFinite))throw Error('Insufficient sample or invalid '+k);
   return [0.1,0.5,0.9].map(q=>+v[Math.floor((v.length-1)*q)].toFixed(3))
  }
  console.log('SSG 2022, seeds 1..'+count+', default roster, draft delegated, no GM signings; PA >= 300',sample.length,
    'AVG .200–.229',sample.filter(h=>h.avg>=.2&&h.avg<.23).length);
  for(let k of ['pa','avg','obp','slg','ops','hr','bb','k'])console.log(k,'p10 p50 p90',metric(k));
  console.log('KBO 2022 reference PA 499 AVG .259 OBP .382 SLG .430 HR 16 BB 71 K 100. One season is not a target distribution.')
 }
 for(let f of failures)console.error('REVIEW',JSON.stringify(f));
 console.log('Targeted flags',failures.length,'— numeric audit only. Verify role controls, historical evidence and conversions separately.');
 return failures.length
}
const flags=vm.runInContext('('+audit.toString()+')()',ctx);
if(flags&&process.argv.includes('--strict'))process.exitCode=1;
