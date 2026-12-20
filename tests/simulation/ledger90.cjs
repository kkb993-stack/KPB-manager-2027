'use strict';
// node tests/simulation/ledger90.cjs <vic.db> <folder with 2026 hitters.json, pitchers.json> <observed folder>
// Checks every row, including zeros and source IDs absent from the game roster.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [source,latest,relay]=process.argv.slice(2);
const db=new(require('node:sqlite').DatabaseSync)(source,{readOnly:true});
const read=(folder,file)=>JSON.parse(fs.readFileSync(path.join(folder,file+'.json'),'utf8'));
const sql=s=>db.prepare(s).all();
const total={b:0,p:0};
for(let y=2023;y<=2026;y++){
 const data=read(relay,'observed'+y);
 for(const side of ['b','p']){
  const arm=side==='p',t=arm?'pitching':'hitting';
  const extra=arm?'b.TBF,b."2B",b."3B",b.SF,b.SAC':'b.BB,b.HBP,b.SO';
  const rows=y===2026?read(latest,arm?'pitchers':'hitters'):
    sql('select a.*,'+extra+' from kbo_'+t+'_basic1_'+y+' a inner join kbo_'+t+'_basic2_'+y+' b on a.Player_ID=b.Player_ID');
  const keys=[arm?'TBF':'PA',arm?null:'AB','H','2B','3B','HR','BB','SO','HBP','SF','SAC'];
  const expected=new Set();
  for(const a of rows){
   const id=String(a.Player_ID??a.playerId);
   assert(!expected.has(id));expected.add(id);
   const m=(data[side][id]||[]).reduce((n,z)=>n.map((v,j)=>v+z[j]),Array(11).fill(0));
   for(const [i,k] of keys.entries())if(k)assert.equal(m[i],+a[k],[y,t,id,a.선수명,k,m[i],a[k]].join(' '));
  }
  const absent=Object.keys(data[side]).filter(id=>!expected.has(id));
  assert.deepEqual(absent,[]);
  total[side]+=rows.length;
  console.log(y,t,rows.length,keys.filter(Boolean).length,'OK')
 }
}
db.close();
console.log(total);
