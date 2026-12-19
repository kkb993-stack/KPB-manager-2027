// node tests/simulation/rules84sim.cjs public/dynasty8
// In-memory fixtures, independent of actual rookies and team signings.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=process.argv[2]||'public/dynasty8';
const load=f=>fs.readFileSync(path.join(dir,f),'utf8');
const files=[...load('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function run(){
 const seed=n=>Math.random=()=>(n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296;
 S={team:'SK',y:2007,startYear:2001,teams:{},salt:7};
 const tools={contact:4,slug:7,eye:3,speed:0,field:0,durability:70};
 const draft={id:'rookie',pos:'1B',age:19,ov:58,draftYear:2001,pot:95,scout:89,amateur83:tools};
 const grown={...draft,age:25,ov:85};
 const initial=JSON.stringify(draft);
 const young=traits(draft),mature=traits(grown);
 assert.equal(JSON.stringify(draft),initial,'tool estimates must remain unchanged');
 assert.deepEqual(traits(grown),mature,'no accumulated display-time growth');
 for(const k of Object.keys(tools)){
  assert.equal(young[k],tools[k]);
  assert.equal(traits({...grown,id:'51817',name:'not the source player'})[k],mature[k]);
 }
 for(const k of ['slug','eye','contact'])assert(mature[k]>young[k]);
 assert.equal(battingPrior83({...draft,id:'95436'}),null);
 // Playing time and injury effect while holding the random draws constant.
 function growth(age,ov,pa,injury=0){
  let total=0;
  for(let i=1;i<=100;i++){
   seed(i*9871);
   const p={...draft,age,ov,last:{pa,injury}};
   const next=advanceRating(p);
   assert(next<=p.pot);
   total+=next-ov
  }
  return total/100
 }
 let progress=[0,60,180,320].map(pa=>growth(22,69,pa));
 assert(progress.every((x,i)=>!i||x>progress[i-1]));
 assert(growth(28,82,300)>growth(28,82,0));
 assert(growth(22,69,180,20)<growth(22,69,180));
 // A competitive reserve must share starts, while an explicit GM pick keeps precedence.
 function squad(){
  const positions=['C','SS','CF','2B','3B','RF','LF','1B','DH','1B','1B',...Array(5).fill('SP'),...Array(8).fill('RP')];
  return positions.map((pos,i)=>({id:'test'+i,name:'test'+i,pos,age:27,ov:i===7?78:i===9?76:i===10?74:85,pot:89,history:[]}))
 }
 seed(101);
 S.teams.SK=squad();S.teams.SS=squad();
 const forced=S.teams.SK[10];forced.plan={level:'pick',role:'1B'};
 assert.equal(lineup82('SK').roles.get(forced),'1B');
 const a=prep('SK'),b=prep('SS');
 for(let i=0;i<500;i++)match(a,b);
 const gamesAtFirst=t=>S.teams[t].slice(7,11).map(p=>p.last.roleGames?.['1B']||0);
 const picked=gamesAtFirst('SK'),automatic=gamesAtFirst('SS');
 assert(picked[3]>picked[0]+picked[2]);
 assert(automatic[0]>automatic[2]&&automatic[2]>0&&automatic[3]>0);
 for(let team of ['SK','SS'])assert.equal(sum(S.teams[team],p=>p.last.roleGames?.['1B']||0),500);
 console.log(JSON.stringify({progress,firstBase:{automatic,picked}}))
}
new Function('document','assert',files.map(load).join('\n')+'\n;('+run.toString()+')()')(
 {getElementById:()=>({value:''}),addEventListener(){}},assert);
