#!/usr/bin/env node
'use strict';
// Read only. Follow the HTML through the data script, without application startup or a save.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = path.resolve(__dirname, '../public/dynasty8');
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
const files = [...read('index.html').matchAll(/<script\s+src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.filter(f=>f==='contracts86.js').length, 1);
const ctx = vm.createContext({document:{addEventListener(){},getElementById(){return {value:''}}}});
const stop = Math.max(files.indexOf('contracts86.js'),files.indexOf('engine.js'));
for (const f of files.slice(0,stop+1)) {
  assert.notEqual(f, 'app.js');
  vm.runInContext(read(f), ctx, {filename:f});
}
const {people,openingFallback85,openings85,modernFA85,historicFA,actualContracts86} =
  vm.runInContext('({people,openingFallback85,openings85,modernFA85,historicFA,actualContracts86})', ctx);
const master = new Map(people.map(p=>[p[0],p]));
// Per opening, number of domestic contracts and sum in 1,000,000 KRW.
const expected = [
  [6,5868], // 2001
  [4,6320], // 2002
  [4,4400], // 2003
  [12,20170], // 2004
  [11,20296], // 2005
  [14,18680], // 2006
  [9,11360], // 2007
  [6,9220], // 2008
  [10,5219], // 2009
  [6,3175], // 2010
  [2,5100], // 2011
  [16,26150], // 2012
  [11,24260], // 2013
  [15,52350], // 2014
  [19,63060], // 2015
  [21,76620], // 2016
  [13,55300], // 2017
  [17,42805], // 2018
  [14,49000], // 2019
  [18,39020], // 2020
  [15,44650], // 2021
  [14,88600], // 2022
  [20,80315], // 2023
  [19,60550], // 2024
  [19,59910], // 2025
  [20,64300], // 2026
];
const all = [];
let approved=0, fallback=0;
assert.equal(Object.keys(actualContracts86).length,expected.length);
for (let year=2001;year<=2026;year++) {
  const entrants = openings85[year] || historicFA[year].split(' ').map((s,i)=>
    [s.slice(0,2),modernFA85[year][i],s.slice(2,-5),s.at(-5)]);
  const approvedById = new Map(entrants.map(e=>[e[1],e]));
  assert.equal(approvedById.size, entrants.length);
  approved+=entrants.length;
  const entries = Object.entries(actualContracts86[year]);
  let amount=0;
  for (const [id,tuple] of entries) {
    const tag=year+' '+id;
    const [name,term,total]=tuple;
    const entrant=approvedById.get(id), p=master.get(id);
    assert.ok(p && entrant && !p[3] && p[1]===name && entrant[2]===name,tag);
    assert.equal(tuple.length,3,tag);
    assert.ok(Number.isInteger(term) && term>0 && Number.isFinite(total) && total>0,tag);
    const origin=entrant[0];
    if (!p[4].some(s=>s[1]===origin && s[0]===year-1)) {
      const tmp=openingFallback85[year]?.[id];
      assert.ok(tmp && tmp[1]===origin && tmp[0]===year-1,tag);
      fallback++;
    }
    const age=year-p[2];
    assert.ok(age>=18 && age<=49,tag);
    amount+=Math.round(total*100);
    all.push({year,id,age,term,total});
  }
  assert.deepEqual([entries.length,amount],expected[year-2001],String(year));
}
assert.equal(approved,356);
assert.equal(all.length,335);
assert.equal(fallback,2);
assert.equal(new Set(all.map(p=>p.id)).size,263);
assert.equal(actualContracts86[2025]['60336'],undefined);
assert.equal(actualContracts86[2026]['76313'],undefined);
assert.equal(actualContracts86[2026]['66606'][2],48);
assert.equal(actualContracts86[2026]['67263'][2],38);
assert.equal(actualContracts86[2012]['99137'][2],2);
assert.equal(actualContracts86[2012]['70820'][2],24);
const mean=xs=>xs.reduce((x,v)=>x+v,0)/xs.length;
const median=xs=>{
  xs.sort((x,y)=>x-y);
  const i=Math.floor(xs.length/2);
  return xs.length%2 ? xs[i] : (xs[i-1]+xs[i])/2;
};
console.log({approved,contracts:all.length,uniqueIds:new Set(all.map(p=>p.id)).size,fallback});
for (const start of [2001,2021,2025]) {
  for (const [lo,hi] of [[0,29],[30,32],[33,35],[36,38],[39,49]]) {
    const sample=all.filter(p=>p.year>=start && p.age>=lo && p.age<=hi);
    if(!sample.length)continue;
    const values=[mean(sample.map(p=>p.term)),median(sample.map(p=>p.total)),median(sample.map(p=>p.total/p.term))];
    console.log(start+'-26',lo+'-'+hi,sample.length,...values.map(v=>v.toFixed(2)));
  }
}

// Optional integration check. Require the live HTML linkage rather than adding a missing script.
if (process.argv.includes('--opening')) {
  assert.equal(files.at(-1),'app.js');
  assert.equal(files.filter(f=>f==='agency86.js').length,1);
  for (const file of files.slice(stop+1,-1)) vm.runInContext(read(file),ctx,{filename:file});
  const compare = vm.runInContext(`(()=>{
    save=()=>{};
    let seed=86;
    Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    let entrants=0,found=0,errors=[];
    for(yr=2001;yr<=2026;yr++){
      sel='SS';
      initial();
      for(const p of S.free.filter(p=>p.group)){
        entrants++;
        const data=actualContracts86[yr]?.[p.id];
        const guide=benchmark86(p);
        if(guide)found++;
        if(Boolean(data)!==Boolean(guide) || (data && (
           data[1]!==guide.years || data[2]!==guide.max ||
           data[2]/data[1]!==guide.annual || contractYears86(p)!==data[1]
        ))) errors.push([yr,p.id,'opening']);
        S.career.push({});
        if(benchmark86(p))errors.push([yr,p.id,'career']);
        S.career.pop();
      }
    }
    return {entrants,found,errors};
  })()`,ctx);
  assert.equal(compare.entrants,approved);
  assert.equal(compare.found,all.length);
  assert.equal(compare.errors.length,0,JSON.stringify(compare.errors));
  console.log(compare);
}
