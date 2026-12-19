'use strict';
// node tests/simulation/hand87.cjs
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 assert(handedness87.size>=3100);assert(highSchool87.size>=2000);
 for(const [y,name,id,school,hand] of [
  [2001,'추신수','51817','부산고','좌투좌타'],[2022,'추신수','51817','부산고','좌투좌타'],
  [2001,'이승엽','95436','경북고','좌투좌타'],[2001,'이대호','71564','경남고','우투우타'],
  [2006,'류현진','76715','동산고','좌투우타'],[2006,'양의지','76232','광주진흥고','우투우타']
 ]){
  seed=y;yr=y;sel='HH';eraChoice=2;initial(true);
  const index=searchIndex86();
  const row=index.find(z=>identityKey84(z.p)===id);
  assert(row);assert.equal(row.p.name,name);
  const p=row.p,before=JSON.stringify(p);
  assert.equal(biographic87(p).hand,hand);assert.equal(biographic87(p).school,school);
  const result=searchFilter86(index,{query:[school,name,hand.slice(0,2)].join(' ')});
  assert.equal(result.length,1);assert.equal(result[0].p,p);
  assert(!biographic87({...p,replay:true}).hand);
  assert.equal(JSON.stringify(p),before)
 }
 assert.equal([...Object.values(handGroups87)].flatMap(x=>x.split(' ')).length,handedness87.size);
 console.log({hands:handedness87.size,schools:highSchool87.size})
}
new Function('document','assert','count','offset',scripts.map(read).join('\n')+'\n'+read('app.js').match(/^const grade=.*roundName=.*$/m)[0]+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+(process.argv[2]||100),+(process.argv[3]||0));
