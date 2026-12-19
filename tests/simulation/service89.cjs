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
 const totals=[0,0,0],open=[0,0,0],checked=[0,0,0];
 const track=[[7,0,35],[8,0,35],[9,0,0],[10,0,0],[10,0,0],[11,0,0],[0,1,27]];
 for(let y=2001;y<=2026;y++){
  start(y);
  const r=rightLedger89[y],allIds=r.ok.concat(r.wait,r.held);
  assert.equal(allIds.length,new Set(allIds).size);
  assert.deepEqual(S.free.filter(p=>p.group).map(identityKey84).sort(),r.ok.slice().sort());
  for(const [i,group] of ['ok','wait','held'].entries()){
   for(const id of r[group]){
    totals[i]++;
    const p=byId(id);
    const detail=r.detail[id]||[];
    if(detail[0])checked[0]++;
    if(detail[1])checked[1]++;
    if(detail[2])checked[2]++;
    if(!p||!['signed','free'].includes(p.status)){
     assert.equal(group,'wait');
     continue
    }
    open[i]++;
    assert.equal(p.rights89.status,['filed','wait','held'][i]);
    assert.equal(p.status,i?'signed':'free');
    assert(p.service>=faNeeds(p),id+' '+p.name);
    if(detail[0])assert.equal(p.service,detail[0]);
    if(!i&&detail[2])assert.equal(p.group,detail[2]);
    assert.equal(p.faCount,p.rights89.count);
    assert(serviceBadge89(p));
   }
  }
  if(y>=2020){
   const p=byId('78168');
   assert.equal(p.name,'서건창');
   assert.deepEqual([p.service,p.faCount,p.partial],track[y-2020]);
   if(y===2025){
    assert.equal(byId('61411').oldTeam,'LG');
    p.partial=87;contract(p,p.oldTeam,1.5,1);
    assert.equal(serviceBadge89(p),'');
    assert.deepEqual([p.service,p.partial,p.faCount,faNeeds(p)],[0,0,1,4]);
    openingRights89();assert.equal(p.service,0)
   }
   if(y===2026){
    const ryu=byId('76715');assert(ryu.post89);assert.equal(ryu.faCount,0);assert.equal(faNeeds(ryu),4);
    assert(!byId('61411'));assert(!byId('75334'));assert(!byId('76650'))
   }
  }
 }
 assert.deepEqual(totals,[356,235,25]);assert.deepEqual(open,[356,205,25]);
 assert.deepEqual(checked,[378,508,178]);
 start(2020,'WO');doAuto();assert(playYear());rollover();
 const seo=byId('78168');
 assert.equal(seo.rights89.y,2020);assert.equal(serviceBadge89(seo),'');
 assert.equal(seo.service,7+seo.last.credit);
 start(2008,'LT',1);delete S.data89;
 const test=own()[0];test.service=3;test.partial=23;
 clearService89(test);assert.equal(test.partial,23);assert.equal(serviceText89(test),'FA 인정 3시즌');
 console.log(JSON.stringify({totals,open,checked,seo:'2020-26',legacy:true}));
}
new Function('document','assert',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert);
