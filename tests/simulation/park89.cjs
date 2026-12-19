'use strict';
// node tests/simulation/park89.cjs [seeds] [first seed] [--neutral]
// Compare the home team's games (both offenses) with its road games.
// Do not include the postseason, warm-ups, or the futures league.
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const scores={},gamesByYear={};
 const base=match;
 let n=0;
 match=function(a,h,extra=11,keep=true){
  if(!keep)return base(a,h,extra,keep);
  const sumHR=()=>sum(S.teams[a.st.id],p=>!P(p)?p.last?.hr||0:0)+sum(S.teams[h.st.id],p=>!P(p)?p.last?.hr||0:0);
  const old=sumHR();
  const [r,s]=base(a,h,extra,keep);
  const homers=sumHR()-old;
  function count(team,k){
   const row=scores[S.y][team];row[k]++;row[k+1]+=r+s;row[k+2]+=homers
  }
  n++;count(h.st.id,0);count(a.st.id,3);
  return [r,s]
 };
 for(let y=2001;y<=2026;y++){
  scores[y]=Object.fromEntries(league(y).map(t=>[t,[0,0,0,0,0,0]]));
  for(let i=0;i<count;i++){
   seed=offset+i;yr=y;sel='HH';eraChoice=2;initial(true);
   if(neutral)S.parkOff89=true;
   const pre=structuredClone(scores[y]);
   doAuto();assert(playYear());
   if(!neutral)for(const {id,grounds89:g} of S.standings){
    const box=[g.home,g.road].flatMap(([n,r,a,h,b])=>[n,r+a,h+b]);
    assert.deepEqual(box,scores[y][id].map((v,j)=>v-pre[id][j]),y+' '+id);
   }
   const h=sum(Object.values(scores[y]),r=>r[2]);
   const sumBat=sum(seasonRows(y).filter(x=>!pitStat(x.h)),x=>x.h.hr);
   gamesByYear[y]=(gamesByYear[y]||0)+sumBat;assert.equal(h,gamesByYear[y],'HR '+y)
  }
  for(let r of Object.values(scores[y]))assert.equal(r[0]+r[3],games(y)*count);
 }
 assert.equal(n,16064*count);
 console.log(JSON.stringify({n,neutral,count,offset,scores}))
}
new Function('document','assert','count','offset','neutral',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||5,+process.argv[3]||162,process.argv.includes('--neutral'));
