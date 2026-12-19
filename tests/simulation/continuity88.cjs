'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
// Usage: node tests/simulation/continuity88.cjs [snapshot] [careers] [seed offset]
const [root='public/dynasty8',n='3',offset='0']=process.argv.slice(2);
const read=f=>fs.readFileSync(root+'/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function start(y,t='HH',mode=2){yr=y;sel=t;eraChoice=mode;seed=1;initial(true)}
 const byId=id=>all().find(x=>identityKey84(x)===id);
 const watch=['72133','72351','73213','65207','62415','78168','79192','79456','77623','78640','77591','63111','76290','76715','76232','71564','51817','72443','73339','74540','74513'];
 const match={};
 const totals={};
 const report={};
 for(let loop=1;loop<=n;loop++){
  seed=loop+offset;yr=2001;sel='HH';eraChoice=2;initial(true);
  const appeared=new Set(),enrolled=new Set();
  for(let y=2001;y<=2026;y++){
   if(y>2001)rollover();
   doAuto();assert(draft().done);assert(playYear());
   const pool=all().concat(draft().founders87||[]);
   const ids=pool.map(identityKey84);
   assert.equal(ids.length,new Set(ids).size,'duplicate '+y+' '+ids.filter((x,i)=>ids.indexOf(x)!==i));
   const map=new Map(pool.map(x=>[identityKey84(x),x]));
   const group=y<=2005?'01-05':y<=2010?'06-10':y<=2015?'11-15':y<=2020?'16-20':'21-25';
   const a=totals[group]??={rows:0,known:0,ever:0,games:0,regular:0,realPA:0,simPA:0};
   for(const [id,p] of map){
    enrolled.add(id);
    if(p.last?.y===y&&p.last.g>0)appeared.add(id);
    if(watch.includes(id)){
     const line=report[id]??={name:p.name,career:new Set(),league:new Set(),starter:new Set(),star:new Set(),war:0,pa:0,ip:0};
     line.career.add(loop);
     const h=p.last;if(!h||h.y!==y||!h.g)continue;
     line.league.add(loop);
     if((h.pa||0)>=300||(h.ip||0)>=90||(h.hold||0)+(h.sv||0)>=19)line.starter.add(loop);
     if(h.war>=3)line.star.add(loop);
     line.war+=h.war||0;line.pa+=h.pa||0;line.ip+=h.ip||0
    }
   }
   for(const [key,v] of Object.entries(baseline[y]||{})){
    const bat=key[0]==='b',id=key.slice(1);
    if(master.get(id)?.[3]||(bat?v[5]<300:v[4]<90&&v[5]+v[6]<19))continue;
    const type=bat?(v[2]>=25?'power':'hitter'):(v[5]+v[6]>=19?'bullpen':'starter');
    const bucket=match[type]??={all:0,unknown:0,free:0,abroad:0,out:0,minor:0,wrong:0,used:0,regular:0,actual:{},game:{}};
    bucket.all++;
    a.rows++;
    if(enrolled.has(id))a.known++;
    if(appeared.has(id))a.ever++;
    const p=map.get(id),h=p?.last;
    if(bat)a.realPA+=v[5];
    if(!p||h?.y!==y||!h.g||bat===P(p)){
     const why=!p?'unknown':p.status==='free'?'free':p.status==='abroad'?'abroad':p.status==='retired'?'out':bat===P(p)?'wrong':'minor';
     bucket[why]++;continue
    }
    bucket.used++;a.games++;
    if(bat)a.simPA+=h.pa||0;
    if(bat?h.pa>=170:h.ip>=34){
     a.regular++;bucket.regular++;
     const measures=bat?{pa:[v[5],h.pa],avg:[v[1],h.avg],hr:[v[2],h.hr]}:
      {era:[v[3],h.era],k:[v[4],h.k],sv:[v[5],h.sv],hold:[v[6],h.hold]};
     for(const [name,[real,simulated]] of Object.entries(measures)){
      assert(Number.isFinite(real)&&Number.isFinite(simulated),name+' '+id+' '+y+' '+real+'/'+simulated);
      bucket.actual[name]=(bucket.actual[name]||0)+real;bucket.game[name]=(bucket.game[name]||0)+simulated
     }
    }
   }
  }
 }
 console.log(JSON.stringify({n,offset,totals,match,players:Object.fromEntries(Object.entries(report).map(([k,r])=>[k,[r.name,r.career.size,r.league.size,r.starter.size,r.star.size,+((r.war||0)/n).toFixed(2),Math.round(r.pa/n),Math.round(r.ip/n)]]))}));
}
new Function('document','assert','n','offset',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+n,+offset);
