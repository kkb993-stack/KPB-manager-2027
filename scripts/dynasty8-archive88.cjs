'use strict';
// node scripts/dynasty8-archive88.cjs path/to/dashboard.db [--write]
// Pre-2000 seasons only for players already in this game's verified registry.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const root='public/dynasty8/',read=f=>fs.readFileSync(root+f,'utf8');
const db=new(require('node:sqlite').DatabaseSync)(process.argv[2],{readOnly:true});
db.exec('PRAGMA trusted_schema=OFF;PRAGMA query_only=ON;');
const source=vm.runInNewContext(read('history.js')+';people');
const known=new Map(source.map(x=>[x[0],x]));
const teams='삼성 MBC 해태 빙그레 청보 태평양 롯데 OB LG 쌍방울 한화 현대 두산'.split(' ');
const joined=new Set(),keys=new Set(),pack={},alpha='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
let bats=0,arms=0,skip=0;
const digit=n=>{assert(Number.isInteger(n)&&n>=0&&n<64,'digit '+n);return alpha[n]};
const pair=n=>n==null?'..':digit(Math.floor(n/64))+digit(n%64);
const outs=s=>{
 const m=/^(?:(\d+)\s*)?(?:([12])\/3)?$/.exec(s.trim());
 assert(m&&(m[1]||m[2]),s);return 3*Number(m[1]||0)+Number(m[2]||0)
};
for(let year=1982;year<2000;year++)for(const arm of [false,true]){
 const readTable=i=>db.prepare('SELECT * FROM kbo_'+(arm?'pitching':'hitting')+'_basic'+i+'_'+year).all();
 const table=readTable(1),other=Object.groupBy(readTable(2),x=>x.Player_ID);
 for(const r of table){
  const id=r.Player_ID,p=known.get(id);
  if(!p)continue;
  assert.equal(p[1],r.선수명,id);assert.equal(other[id]?.length,1,id);
  const b=other[id][0];
  assert.equal(b.선수명,p[1]);assert.equal(b.팀명,r.팀명);
  const t=teams.indexOf(r.팀명);assert(t>=0,r.팀명);
  const key=id+year+arm;assert(!keys.has(key));keys.add(key);
  if(!arm&&!r.PA&&db.prepare('SELECT 1 FROM kbo_pitching_basic1_'+year+' WHERE Player_ID=?').get(id)){skip++;continue}
  let values;
  if(arm){
   const n=outs(r.IP);if(n&&r.ERA!=null)assert(Math.abs(27*r.ER/n-r.ERA)<.00501,key);
   values=[r.G,r.W,r.L,r.SV,n,r.H,r.HR,r.BB,r.SO,r.ER,b.TBF];arms++
  }else{
   if(r.AB&&r.AVG!=null)assert(Math.abs(r.H/r.AB-r.AVG)<.00051,key);
   values=[r.G,r.PA,r.AB,r.H,r.HR,r.RBI,r.TB,b.BB,b.HBP,b.SO,r.SF];bats++
  }
  const code=digit(year-1982)+digit(t+(arm?32:0))+values.map(pair).join('');
  assert.equal(code.length,24);pack[id]=(pack[id]||'')+code;joined.add(id)
 }
}
db.close();
const payload="'use strict';\n// Matched seasons before 2000. Counts and outs, no ratings or later results.\nconst archiveClubs88="+JSON.stringify(teams)+";\nconst veteranData88={\n"+Object.entries(pack).map(([id,line])=>id+':"'+line+'"').join(',\n')+'\n};\n';
if(process.argv.includes('--write'))fs.writeFileSync(root+'veteranData88.js',payload);
console.log({players:joined.size,bats,arms,skip,bytes:Buffer.byteLength(payload)});
