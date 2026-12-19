'use strict';
// No browser, saves or network. With both local JSON inputs, also perform an
// independent row-by-row comparison of decoded values with the source facts.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {outs} = require('../../scripts/dynasty8-ledger87.cjs');
const root = path.resolve(__dirname,'../../public/dynasty8');
const read = file => fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
const html = read(path.join(root,'index.html'));
const order = [...html.matchAll(/<script src="\.\/([\w]+)\.js(?:\?[^"]*)?"/g)].map(m=>m[1]);
const labs = ['ledgerBat87','ledgerPitch87','ledger87'];
const modules=['history','identity83','identity84','intake84','imports85','base','class85',
  'faHistory85','market85','roles86','engine','baseline','archive86','leagueRates87',
  'batRates87','armRates87',...labs,'rates87','stats86'];
assert.deepEqual(order.filter(name=>modules.includes(name)),modules,'Game script order');
const context = vm.createContext({document:{addEventListener(){}}});
for(const name of modules){
  vm.runInContext(read(path.join(root,name+'.js')),context,{filename:name+'.js'});
}
const {people,baseline,archiveLine86,ledgerLine87,ledgerClubs87,extraRecord87,history}=vm.runInContext(
  `({people,baseline,archiveLine86,ledgerLine87,ledgerClubs87,extraRecord87,
    history:(p,startYear)=>{S={y:startYear,phase:'off',startYear};return statsHistory86(p,true)}
  })`,context);
const original=JSON.stringify({people,baseline,ledgerClubs87});
const persons=new Map(people.map(row=>[row[0],row]));
const counts={b:0,p:0},fields={b:{},p:{}},teams={b:0,p:0},evidence={b:0,p:0};
for(const [year,book] of Object.entries(baseline)){
  const y=+year;
  for(const [key,base] of Object.entries(book)){
    const role=key[0],id=key.slice(1),pitch=role==='p',ref=key+' '+year;
    const line=ledgerLine87(id,y,pitch);
    const prior=archiveLine86(id,y,pitch);
    const merged=extraRecord87(id,y,pitch);
    counts[role]++;
    assert(Object.keys(line).length,ref+' empty');
    for(const [k,n] of Object.entries(line)){
      if(k!=='team')assert(Number.isFinite(n),ref+' '+k);
      if(Object.hasOwn(prior,k))assert.equal(n,prior[k],ref+' archive '+k);
      assert.equal(merged[k],n,ref+' merged '+k);
      fields[role][k]=(fields[role][k]||0)+1;
    }
    assert(!('war' in line||'gs' in line||'qs' in line),ref);
    const clubs=new Set(persons.get(id)[4].filter(row=>row[0]===y).map(row=>row[1]));
    if(!clubs.size)assert(line.team,ref+' missing club');
    if(line.team){
      if(clubs.size)assert(clubs.size===1&&clubs.has(line.team),ref+' club conflict');
      assert.equal(ledgerClubs87[key+'_'+y]?.[0],line.team,ref);
      teams[role]++;
      if(ledgerClubs87[key+'_'+y].length>1)evidence[role]++;
    }
    if(pitch){
      assert(Number.isInteger(line.outs)&&line.outs>=0,ref);
      assert.equal(line.ip,line.outs/3,ref);
      for(const k of ['whip','b9','h9','hr9','fip'])assert.equal(k in line,line.outs>0,ref+' '+k);
      if(line.outs){
        assert(line.h9>=line.hr9&&line.hr9>=0&&line.b9>=0,ref);
        assert(Math.abs(line.whip-(line.h9+line.b9)/9)<.0062,ref+' WHIP');
      }
    }else{
      const [,avg,hr,h,,pa]=base;
      assert(Number.isInteger(line.ab)&&line.ab>=h&&line.ab<=pa,ref);
      assert(Number.isInteger(line.tb)&&line.tb>=h+3*hr&&line.tb<=3*h+hr,ref);
      assert.equal(line.ab?Math.round(1000*h/line.ab)/1000:null,avg,ref);
      assert.equal(line.slg,line.ab?Math.round(1000*line.tb/line.ab)/1000:undefined,ref);
      if('obp' in line)assert(pa>0&&line.obp>=0&&line.obp<=1,ref+' OBP');
      if('ops' in line)assert.equal(line.ops,Math.round((line.slg+line.obp)*1000)/1000,ref);
      assert.equal('doubleRate' in line,h>0,ref);
      assert.equal('tripleRate' in line,h>0,ref);
      if(h)assert(line.doubleRate+line.tripleRate<=1.001,ref);
    }
    line.id='mutated';
    assert(!('id' in ledgerLine87(+id,y,pitch)),ref+' mutable result');
  }
}
assert.equal(JSON.stringify({people,baseline,ledgerClubs87}),original);
for(const [key,[team]] of Object.entries(ledgerClubs87)){
  const id=key.slice(1,6),y=+key.slice(7);
  const p={id,pos:key[0]==='p'?'RP':'OF'};
  const row=history(p,y+1).find(r=>r.h.y===y);
  assert(row?.real,key+' missing from history');
  assert.equal(row.h.team,team,key+' history club');
  assert(!history(p,y).some(r=>r.h.y>=y),key+' future season leaked');
}
assert.equal(history({id:'51359',draftYear:2021},2026).length,0);
assert.equal(history({id:'94107',replay:true},2011).length,0);
assert(!history({id:'51359',history:[{y:2024}]},2026).some(r=>r.h.y===2024));
assert.deepEqual(counts,{b:8188,p:5696});
assert.deepEqual(teams,{b:53,p:20});
assert.deepEqual(evidence,{b:48,p:13});
assert.deepEqual([fields.b.ab,fields.b.tb,fields.b.slg,fields.b.obp,fields.b.ops,fields.b.babip],[8188,8188,6346,1114,1111,347]);
assert.deepEqual([fields.p.outs,fields.p.whip,fields.p.fip,fields.p.kb],[5696,5657,5657,5419]);
for(const [id,y,p,key,value] of [
  [76715,2006,true,'outs',605],[76529,2006,true,'outs',163],[77637,2022,true,'outs',526],
  [75421,2006,true,'outs',238],[75620,2011,true,'outs',517],[77829,2022,true,'outs',520],
  [95436,2003,false,'tb',335],[71564,2010,false,'slg',.667],[51817,2022,false,'ab',409],
  [76232,2007,false,'slg',0],[67341,2022,false,'tb',318],[77463,2013,false,'tb',162],
  [51359,2024,false,'team','WO'],[51359,2025,false,'ab',14],[67539,2018,false,'team','LT'],
  [67504,2021,true,'team','LT'],[67504,2021,false,'team','LT'],[64793,2024,false,'team','SS'],
  [94107,2008,false,'tb',145],[76869,2008,false,'tb',0],[78517,2020,true,'ip',125/3],
  [74857,2024,true,'whip',undefined],[55167,2025,false,'slg',undefined],
  [95657,2000,true,'whip',.9],[95436,2003,false,'obp',undefined]
])assert.equal(ledgerLine87(id,y,p)[key],value,id+' '+y+' '+key);
for(const args of [[null,2007,false],['__proto__',2007,false],['ss02kim',2006,false],
  [76715,'2006',true],[76715,2006,'true'],[76715,2014,true],[51817,2001,false],
  [76232,2006,false],[73629,2022,true],[67119,2004,true],[51817,2026,false]]){
  assert.equal(Object.keys(ledgerLine87(...args)).length,0,String(args));
}
assert.deepEqual(['0','1/3','2/3','3','201 2/3'].map(outs),[0,1,2,9,605]);
assert.throws(()=>outs('201.2'));

function compare(file,pitch){
  const rows=JSON.parse(read(file)).data;
  const rate=(n,d,scale=100)=>Math.round(n*scale/d)/scale;
  const league=new Map();
  const terms=r=>13*r.HR+3*(Number(r.BB)+Number(r.HBP))-2*r.SO;
  if(pitch)for(const r of rows){
    const totals=league.get(r.year)||{er:0,outs:0,fip:0};
    totals.er+=Number(r.ER);
    totals.outs+=outs(r.IP);
    totals.fip+=terms(r);
    league.set(r.year,totals);
  }
  const seen=new Set();
  for(const r of rows){
    const {year:y,playerId:id}=r;
    const ref=y+' '+id,line=ledgerLine87(id,y,pitch);
    assert(!seen.has(ref),ref+' duplicate');
    seen.add(ref);
    assert.equal(persons.get(id)[1],r.선수명,ref);
    const team=r.teamCode==='OB'?'BE':r.teamCode;
    const clubs=persons.get(id)[4].filter(x=>x[0]===y);
    assert(clubs.length?clubs.every(x=>x[1]===team):line.team===team,ref);
    if(pitch){
      const n=outs(r.IP);
      assert.equal(line.outs,n,ref);
      if(!n)continue;
      const totals=league.get(y);
      const fip=3*terms(r)/n+(27*totals.er-3*totals.fip)/totals.outs;
      assert.equal(line.fip,Math.round(100*fip)/100,ref+' FIP');
      assert.equal(line.whip,rate(3*(+r.BB+ +r.H),n),ref+' WHIP');
      if(r.WHIP!==undefined)assert.equal(line.whip,+r.WHIP,ref+' WHIP direct');
      assert.equal(line.b9,rate(27*r.BB,n),ref+' BB/9');
      assert.equal(line.hr9,rate(27*r.HR,n),ref+' HR/9');
      assert.equal(line.h9,rate(27*r.H,n),ref+' H/9');
      assert.equal(line.kb,+r.BB?rate(r.SO,r.BB):undefined,ref+' K/BB');
    }else{
      const tb=+r.H+ +r['2B']+2*r['3B']+3*r.HR;
      assert.equal(line.ab,+r.AB,ref+' AB');
      assert.equal(line.tb,tb,ref+' TB');
      if(r.TB!==undefined)assert.equal(line.tb,+r.TB,ref+' TB direct');
      if(+r.H){
        assert.equal(line.doubleRate,rate(r['2B'],r.H,1000),ref);
        assert.equal(line.tripleRate,rate(r['3B'],r.H,1000),ref);
      }
    }
  }
  assert.equal(seen.size,pitch?counts.p:counts.b);
}
const [bat,pit]=process.argv.slice(2);
if(bat||pit){
  assert(bat&&pit,'Supply both local JSON files');
  compare(bat,false);
  compare(pit,true);
}
console.log('ledger87 OK',JSON.stringify({counts,teams,evidence,fields,sourceComparison:!!bat}));
