'use strict';
// node tests/simulation/rates87.cjs [game_directory]
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir=process.argv[2]||'public/dynasty8',read=f=>fs.readFileSync(dir+'/'+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};
 let seed=5418;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const counts={};let n=0;
 for(let y=2000;y<=2025;y++){
  const keys=Object.keys(baseline[y]).sort();
  const book=yearBook87(y);
  assert.deepEqual([...book.keys()],keys);
  const reference=leagueRates87[y];assert(reference.avg>.20&&reference.avg<.35&&reference.era>2&&reference.era<7);
  for(const key of keys){
   const id=key.slice(1),pitch=key[0]==='p',h=extraRecord87(id,y,pitch);
   assert(master.has(id),key);n++;
   for(const [k,v] of Object.entries(h)){
    if(k==='team'){assert(CLUBS[v]);counts.team=(counts.team||0)+1;continue}
    assert(Number.isFinite(v),[y,key,k,v].join(' '));counts[k]=(counts[k]||0)+1
   }
   if(pitch){
    assert(Number.isInteger(h.outs)&&h.outs>=0);
    if(h.outs)assert.equal(h.ip,h.outs/3);
    assert(h.startShare==null||h.startShare>=0&&h.startShare<=1);
    assert(h.kbb<=h.strikePct+.11)
   }else{
    assert(h.ab>=0&&h.ab<=baseline[y][key][5]);
    if(h.ab)assert(Math.abs(h.slg-h.tb/h.ab)<.00051);
    if(h.ops!=null)assert(Math.abs(h.ops-h.obp-h.slg)<.0011);
    assert(h.obp==null||h.obp>=0&&h.obp<=1)
   }
  }
 }
 assert.equal(n,13884);assert.equal(counts.ab,8188);assert.equal(counts.outs,5696);
 assert.equal(counts.ops,6346);assert.equal(counts.whip,5657);assert.equal(counts.kbb,5696);assert.equal(counts.sb600,6161);assert.equal(counts.team,73);
 assert.equal(yearBook87(2026).size,0);
 assert.deepEqual(extraRecord87('not a player',2024,false),{});
 yr=2006;sel='HH';eraChoice=2;initial(true);
 const ryu=S.draft.players.find(p=>p.name==='류현진'),koo=own().find(p=>p.id==='93715');
 assert(ryu&&koo);assert.equal(pastCareer87(ryu),'');
 const old=statsHistory86(koo,true);
 assert.equal(old[0].h.y,2000);assert.equal(type86(koo,old[0].h),'rp');
 assert.equal(old[0].h.sv,21);assert(!old.some(x=>x.h.y>=2006));
 assert.equal(pastCareer87({...koo,replay:true}),'');
 assert.equal(pastCareer87({...koo,draftYear:2006}),'');
 doAuto();playYear();
 const rows=Object.values(S.teams).flat().map(p=>({p,h:p.last})).filter(x=>x.h);
 const table=compareLeague87(rows,2006);
 assert.match(table,/WHIP/);assert.match(table,/2006년 KBO/);assert.doesNotMatch(table,/NaN|undefined|Infinity/);
 assert.equal(compareLeague87(rows,2007),'');
 yr=2026;sel='HH';initial();
 const arm=statsHistory86({id:'76715',name:'류현진',pos:'SP'},true).find(x=>x.h.y===2006).h;
 assert.equal(arm.team,'HH');assert.equal(arm.outs,605);assert.equal(arm.k,204);
 assert.equal(arm.era,2.23);assert.equal(type86({},arm),'sp');
 const two=statsHistory86({id:'68050',name:'강백호',pos:'DH'},true,true).filter(x=>x.h.y===2025);
 assert.equal(two.length,2);assert.equal(type86({},two[0].h),'bat');assert.notEqual(type86({},two[1].h),'bat');
 console.log('rates87 OK',n,JSON.stringify(counts))
}
new Function('document','assert',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)})},assert);
