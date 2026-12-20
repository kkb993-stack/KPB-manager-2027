'use strict';
// node scripts/dynasty8-tempo90.cjs <vic.db> <tracking-output> <destination> <source-dir> <hyparquet src/node.js>
// Converts pitch counts and P/PA to residual tendencies (hundredths of one pitch) only.
// No source tables or individual pitch rows are written into the product.
// Data and validation notes: docs/team/tempo90.md.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [dbPath,relay,dest,source,reader]=process.argv.slice(2);
const db=new(require('node:sqlite').DatabaseSync)(dbPath,{readOnly:true});
const sql=s=>db.prepare(s).all();
const hy=reader?require(path.resolve(reader)):require('hyparquet');
const compressors={ZSTD:b=>new Uint8Array(require('node:zlib').zstdDecompressSync(b))};
const read=name=>JSON.parse(fs.readFileSync(path.join(relay,name+'.json'),'utf8'));
const sum=(a,f=x=>x)=>a.reduce((s,x)=>s+f(x),0);
const hist=Array.from({length:6},()=>Array(24).fill(0));
const kind={walk:1,strikeout:2,hit_by_pitch:3,sac_bunt:4,home_run:5};
const years={},raw={},counts=[0,0],kept=[0,0];
async function scan(y){
 const file=fs.readFileSync(path.join(source,fs.existsSync(path.join(source,y+'.parquet'))?y+'.parquet':'park89pbp'+y+'.parquet'));
 const columns=['game_pk','pitch_number','at_bat_number','batter','pitcher','events','inning_topbot'];
 const rows=await hy.parquetReadObjects({file:file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),columns,compressors});
 const plate=new Map(),p={},b={},starters=new Map(),appear=new Map();
 for(const q of rows){
  const key=q.game_pk+'/'+q.at_bat_number;
  const a=plate.get(key)||[null,0];
  a[0]=q.events;
  const team=q.game_pk+'/'+q.inning_topbot;
  if(!starters.has(team))starters.set(team,q.pitcher);
  if(q.pitch_number!==0n){
   a[1]++;
   p[q.pitcher]=(p[q.pitcher]||0)+1;
   b[q.batter]=(b[q.batter]||0)+1;
   const outing=team+'/'+q.pitcher;
   appear.set(outing,(appear.get(outing)||0)+1)
  }
  plate.set(key,a)
 }
 for(const [e,n] of plate.values())if(e)hist[kind[e]||0][Math.min(n,23)]++;
 const startersNP=[...starters].map(([team,id])=>appear.get(team+'/'+id)||0).sort((a,b)=>a-b);
 assert.equal(startersNP.length,1440);
 const games=[...appear].filter(([key])=>{const [game,half,id]=key.split('/');return starters.get(game+'/'+half)!==id});
 const q=read('observed'+y);
 const a={};
 for(let [t,n] of [['b',b],['p',p]]){
  a[t]=Object.fromEntries(Object.entries(q[t]).map(([id,rows])=>[id,[n[id]||0,...[0,6,7,8].map(j=>sum(rows,r=>r[j]))]]))
 }
 raw[y]=a;
 console.log(y,rows.length,sum(Object.values(p)),startersNP.length,[.5,.9,.95,.99].map(v=>startersNP[Math.floor(v*1440)]),sum(startersNP)/1440,sum(games,r=>r[1])/games.length)
}
function past(y){
 const map=(k,t)=>Object.fromEntries(sql('select * from kbo_'+k+'_'+y).map(a=>[a.Player_ID,a]));
 const bp=map('pitching_basic1'),bp2=map('pitching_basic2'),bb=map('hitting_basic1'),bb2=map('hitting_basic2'),bd=map('hitting_detail1');
 const p={},b={};
 for(const [id,q] of Object.entries(bp)){
  const r=bp2[id];assert.equal(q.선수명,r.선수명);assert.equal(q.팀명,r.팀명);
  p[id]=[+r.NP,+r.TBF,+q.BB,+q.SO,+q.HBP];
 }
 for(const [id,q] of Object.entries(bb)){
  const r=bb2[id],d=bd[id];
  for(const row of [r,d]){assert.equal(q.선수명,row.선수명);assert.equal(q.팀명,row.팀명)}
  if(q.PA>0)b[id]=[q.PA*d['P/PA'],+q.PA,+r.BB,+r.SO,+r.HBP];
 }
 return {p,b}
}
(async()=>{
 for(let y=2023;y<=2026;y++)await scan(y);
 const dist=hist.map(row=>row.slice(0,row.findLastIndex(v=>v>0)+1));
 const mean=dist.map(row=>sum(row.map((n,j)=>n*j))/sum(row));
 console.log('means',mean);
 for(let y=2001;y<=2026;y++){
  const q=y===2026?raw[y]:past(y);
  const pa=sum(Object.values(q.p),a=>a[1]),np=sum(Object.values(q.p),a=>a[0]);
  if(raw[y])for(let [id,row] of Object.entries(q.p)){
   if(!raw[y].p[id]&&row[1]===0)continue;
   assert.equal(row[0],raw[y].p[id][0],y+' '+id+' NP');
   assert.equal(row[1],raw[y].p[id][1],y+' '+id+' BF')
  }
  const split=Object.values(q.p);
  assert.equal(pa,sum(Object.values(q.b),a=>a[1]),'total PA '+y);
  const pace=np/pa;
  const expected=([n,g,w,k,h])=>(g-w-k-h)*mean[0]+w*mean[1]+k*mean[2]+h*mean[3];
  const residual=(np-sum(split,expected))/pa;
  const out=years[y]={pace:+pace.toFixed(4),adj:Math.round(residual*1000),b:{},p:{}};
  for(let t of ['b','p']){
   const i=t==='p'?1:0;
   for(const [id,row] of Object.entries(q[t])){
    let [n,g]=row;
    assert(row.every(Number.isFinite),y+' '+id);
    if(g>0)counts[i]++;
    if(g<30||n/g<1||n/g>8)continue;
    const rate=Math.round(Math.min(.48,Math.max(-.48,(n-expected(row)-residual*g)/(g+85)))*100);
    if(!rate)continue;
    kept[i]++;out[t][id]=rate
   }
  }
 }
 const header="'use strict';\n// Derived tendencies, not an archive of season lines. See docs/team/tempo90.md.\n// slothman3878 / kbo_playbyplay, https://huggingface.co/datasets/slothman3878/kbo_playbyplay\n// CC BY 4.0 https://creativecommons.org/licenses/by/4.0/\n";
 const data=Object.entries(years);
 for(const [name,start,end] of [['pitchPace90',0,14],['pitchRecent90',14,26]]){
  const prefix=start?'Object.assign(pitchPace90,':'const countHist90='+JSON.stringify(dist)+',pitchPace90=';
  fs.writeFileSync(path.join(dest,name+'.js'),header+prefix+JSON.stringify(Object.fromEntries(data.slice(start,end)))+(start?')':'')+';\n')
 }
 console.log('coverage',counts,kept)
})().catch(e=>{console.error(e);process.exitCode=1});
