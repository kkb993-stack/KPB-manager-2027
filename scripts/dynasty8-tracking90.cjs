'use strict';
// node scripts/dynasty8-tracking90.cjs input-directory output-directory [hyparquet/src/node.js]
// Input files are <year>.parquet or park89pbp<year>.parquet. Tested with
// Node 22.16 and hyparquet 1.35.2. No network access or game writes.
// slothman3878 / kbo_playbyplay (processed pitch and PA aggregates)
// https://huggingface.co/datasets/slothman3878/kbo_playbyplay/tree/e2cd82b064902a4d42de128de6bf9043e62c6d80
// CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [source,dest,reader]=process.argv.slice(2);
if(!source||!dest)throw new Error('Expected input and output directories');
const hy=reader?require(path.resolve(reader)):require('hyparquet');
const compressors={ZSTD:b=>new Uint8Array(require('node:zlib').zstdDecompressSync(b))};
const {handGroups87,handChange87}=new Function(fs.readFileSync('public/dynasty8/handData87.js','utf8')+';return {handGroups87,handChange87}')();
const hands=Object.fromEntries(Object.entries(handGroups87).flatMap(([hand,numbers])=>numbers.split(' ').map(id=>[id,hand])));
const map=new Map(Object.entries(hands));
new Function('handedness87',fs.readFileSync('public/dynasty8/checkedHands90.js','utf8'))(map);
Object.assign(hands,Object.fromEntries(map));
const names={},unknown={},report={};
const cols=['game_pk','at_bat_number','pitch_number','pitcher','pitcher_name','batter','batter_name','pitch_type','release_speed_kmh','stand','events','balls','strikes','pitch_result','type'];
async function read(y){
 const file=fs.existsSync(path.join(source,y+'.parquet'))?y+'.parquet':'park89pbp'+y+'.parquet';
 const b=fs.readFileSync(path.join(source,file));
 return hy.parquetReadObjects({file:b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),columns:cols,compressors})
}
// [PA,AB,H,2B,3B,HR,BB,K,HBP,SF,SH]
const blank=()=>Array(11).fill(0);
const hitKinds=new Set(['single','double','triple','home_run']);
const noAB=new Set(['walk','hit_by_pitch','sac_bunt','sac_fly','catcher_interference']);
function add(a,k){
 a[0]++;if(!noAB.has(k))a[1]++;
 if(hitKinds.has(k))a[2]++;
 const i=['double','triple','home_run','walk','strikeout','hit_by_pitch','sac_fly','sac_bunt'].indexOf(k);
 if(i>=0)a[i+3]++
}
function appearance(seq,out,y,stats){
 const first=seq[0],last=seq.at(-1),k=last.events;
 if(!k){stats.interrupted++;return}
 const swap=seq.find(p=>p.pitcher!==first.pitcher);
 let id=last.pitcher;
 if(swap&&k==='walk'&&(swap.balls===3n||swap.balls===2n&&swap.strikes<2n)){id=first.pitcher;stats.inherited++}
 // KBO 9.15(b): a replacement who inherits two strikes and strikes out
 // leaves the plate appearance and strikeout with the preceding hitter.
 const replacement=seq.find(p=>p.batter!==first.batter);
 const inheritedK=k==='strikeout'&&replacement?.strikes===2n;
 const owner=inheritedK?first:last;
 if(inheritedK)stats.inheritedK++;
 const hand=(y===2026&&handChange87[id])||hands[id];
 const handIdx=hand?.startsWith('좌')?0:hand?.startsWith('우')?1:2;
 let stand=owner.stand==='L'?0:owner.stand==='R'?1:2;
 if(stand===2){
  const reg=(y===2026&&handChange87[owner.batter])||hands[owner.batter];
  if(reg?.endsWith('좌타'))stand=0;
  if(reg?.endsWith('우타'))stand=1;
  if(stand!==2)stats.registered++
 }
 const hitter=out.b[owner.batter]??=[blank(),blank(),blank()];
 const pitcher=out.p[id]??=[blank(),blank(),blank()];
 if(last.pitch_number>0n&&last.pitch_type&&last.release_speed_kmh>0){
  for(const bucket of [out.arsenal[last.pitcher],out.opposing[last.batter],out.league]){
   if(inheritedK&&bucket===out.opposing[last.batter])continue;
   const a=bucket[last.pitch_type];a[4]++;
   if(k==='strikeout')a[5]++;
   if(!noAB.has(k))a[6]++;
   if(hitKinds.has(k))a[7]++;
   if(k==='home_run')a[8]++
  }
 }
 add(hitter[handIdx],k);add(pitcher[stand],k);stats.complete++;
 if(stand===2)stats.noStand++;
 if(handIdx===2){stats.noThrow++;unknown[id]=(unknown[id]||0)+1}
}
async function compute(y){
 const rows=await read(y);
 const stats=report[y]={rows:rows.length,unpitched:0,untyped:0,pitches:0,inherited:0,inheritedK:0,complete:0,interrupted:0,noStand:0,noThrow:0,registered:0};
 const out={p:{},b:{},arsenal:{},opposing:{},league:{}},plate=new Map();
 for(const p of rows){
  for(const k of ['pitcher','batter']){
   const id=p[k],name=p[k+'_name'];
   assert.match(id,/^[0-9]{5}$/);
   (names[id]??={})[y]=name
  }
  const key=p.game_pk+'/'+p.at_bat_number;
  if(!plate.has(key))plate.set(key,[]);
  plate.get(key).push(p);
  if(p.pitch_number===0n){stats.unpitched++;continue}
  const type=p.pitch_type,v=p.release_speed_kmh;
  if(!type||!Number.isFinite(v)||v<=0){stats.untyped++;continue}
  const q=out.arsenal[p.pitcher]??={};
  const r=out.opposing[p.batter]??={};
  for(const bucket of [q,r,out.league]){
   const a=bucket[type]??=[0,0,0,0,0,0,0,0,0];
   a[0]++;a[1]+=v;
   if(p.type==='S')a[2]++;
   if(p.type==='X')a[3]++
  }
  stats.pitches++
 }
 for(const seq of plate.values())appearance(seq,out,y,stats);
 stats.arms=Object.keys(out.p).length;stats.bats=Object.keys(out.b).length;
 const sums=table=>Object.values(table).flat().reduce((a,b)=>a.map((n,i)=>n+b[i]),blank());
 assert.deepEqual(sums(out.p),sums(out.b));
 stats.total=sums(out.p);assert.equal(stats.total[0],stats.complete);
 stats.types=Object.keys(out.league).sort();
 fs.writeFileSync(path.join(dest,'observed'+y+'.json'),JSON.stringify(out));
 console.log(y,JSON.stringify(stats))
}
(async()=>{
 fs.mkdirSync(dest,{recursive:true});
 for(let y=2023;y<=2026;y++)await compute(y);
 for(const [k,v] of Object.entries({rows:882837,pitches:882439,inherited:22,unpitched:386,arms:1153}))assert.equal(Object.values(report).reduce((n,r)=>n+r[k],0),v,k);
 fs.writeFileSync(path.join(dest,'coverage.json'),JSON.stringify({names,unknown,report}));
 assert.equal(Object.keys(unknown).length,0);console.log('All pitchers identified')
})().catch(e=>{console.error(e);process.exitCode=1})
