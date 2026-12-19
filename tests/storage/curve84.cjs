'use strict';
// Legacy 2026 spelling matches, negative controls and profile series. No browser storage.
const fs=require('node:fs'),assert=require('node:assert/strict');
const root='public/dynasty8/';
const read=x=>fs.readFileSync(root+x,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function run(){
 for(const [id,[name,school]] of Object.entries(signedClass82)){
  const [correct,origin,source]=prospectIds84[id];
  const original={id,name,school,draftYear:2026,age:20,history:[{y:2026,war:1,ov:64}],status:'signed'};
  const snapshot=JSON.stringify(original.history);
  S={y:2027,draft:{history:[{id,name}]}};
  for(const change of [{id:'missing'},{school:school+'x'},{name:name+'x'},{draftYear:2025},{replay:true}]){
   const p=identify83({...original,...change});
   assert.equal(p.sourceId,undefined);
   assert.equal(S.draft.history[0].name,name)
  }
  const p=identify83(identify83({...original}));
  assert.deepEqual([p.id,p.sourceId,p.name,p.school,p.age,p.ageEstimated],[id,source,correct,origin,2027-birth83[source],false]);
  assert.equal(S.draft.history[0].name,correct);
  assert.equal(JSON.stringify(p.history),snapshot)
 }
 const rows=[{team:'SK',y:2018,ov:76,war:-1.2,hr:0,ab:0,avg:0},{team:'SK',y:2019,ov:83,war:0,hr:9,ab:100,avg:.24},
             {team:'SK',y:2021,war:4.2,hr:25,ab:300,avg:.303333}];
 const before=JSON.stringify(rows);
 assert.equal(curveText84(rows[0],'avg'),'–');
 assert.equal(curveText84(rows[2],'avg'),'.303');
 assert.equal(curveText84(rows[2],'ov'),'–');
 assert.equal(curveText84({outs:55},'outs'),'18⅓');
 assert.equal(curveText84({outs:0,era:0},'era'),'–');
 assert.equal(curveText84({outs:78,era:0},'era'),'0.00');
 assert.match(curveGraph84(rows,'war',0),/class="zero"/);
 assert.match(curveGraph84(rows,'war',1),/class="series" d="M[^"]*L[^"]*M/);
 assert.match(curveGraph84(rows,'ov',2),/최고 83 · 2019/);
 assert.equal(curveGraph84(rows,'era',2).includes('기록이 없습니다'),true);
 for(const pos of ['SP','1B'])for(const [k] of curveFields84({pos})){
  const html=curveContent84({pos,history:rows},k,0);
  assert.doesNotMatch(html,/undefined|NaN|Infinity/);
  assert.match(html,/2018 SK/);assert.match(html,/2021 SSG/)
 }
 assert.equal(JSON.stringify(rows),before);
 console.log('PASS: 3 legacy aliases, 15 exclusions, 10 metric views, gap and no PA/IP')
}
new Function('document','assert',files.map(read).join('\n')+'\n;('+run.toString()+')()')(
 {getElementById:()=>({}),addEventListener(){}},assert);
