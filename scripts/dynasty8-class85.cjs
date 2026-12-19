#!/usr/bin/env node
'use strict';
// Read-only. Load the game's own scripts in HTML order without booting the UI or opening any save.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict');
const dir = path.resolve(__dirname,'../public/dynasty8');
const read = name => fs.readFileSync(path.join(dir,name),'utf8');
const files = [...read('index.html').matchAll(/<script\s+src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.filter(f=>f==='class85.js').length,1,'Link class85.js exactly once');
const order = ['history.js','identity83.js','identity84.js','intake84.js','class85.js','engine.js'];
assert.deepEqual(files.filter(f=>order.includes(f)),order);
assert.equal(files.at(-1),'app.js');
const ctx = vm.createContext({assert,console,document:{getElementById:()=>({value:'class85'}),addEventListener(){}}});
for (const file of files.slice(0,-1)) {
  if (file==='class85.js') vm.runInContext('const preClass85 = JSON.stringify({people,classes})',ctx);
  vm.runInContext(read(file),ctx,{filename:file});
  if (file==='class85.js') vm.runInContext('const postClass85 = JSON.stringify({people,classes})',ctx);
}

function check() {
  const before = JSON.parse(preClass85), after = JSON.parse(postClass85);
  const count = x=>Object.values(x.classes).flat().length;
  assert.equal(count(before),2577);
  assert.equal(count(after),2594);
  const edits = [];
  for (const [year,rows] of Object.entries(before.classes)) {
    const expected = {2004:1,2007:11,2009:5}[year] || 0;
    const result = after.classes[year];
    assert.equal(result.length,rows.length+expected);
    for (const [i,row] of rows.entries()) {
      if (JSON.stringify(row)!==JSON.stringify(result[i])) edits.push(year+'_'+i);
    }
  }
  assert.deepEqual(edits,['2001_14','2004_10','2005_1','2006_1','2007_0','2007_1','2007_2','2009_2','2015_2']);
  for (const p of before.people) {
    if (['74840','79540','79621'].includes(p[0])) {
      assert.equal(p[2],0);
      p[2]=p[0]==='74840'?1985:1990;
    }
  }
  assert.deepEqual(after.people,before.people);
  const primary = year => classes[year].filter(r=>r[3]===0);
  const entries = primary(2007);
  assert.equal(entries.length,14);
  assert.deepEqual(entries.map(r=>r[2]).sort(),
    ['경주고','대구고','장충고','서울고','야탑고','안산공고','인하대','북일고',
      '경남고','경남고','신일고','덕수정보고','인하대','광주진흥고'].sort());
  assert.equal(primary(2004).length,7);
  assert.equal(primary(2009).length,8);
  assert.equal(primary(2021).length,9);
  assert(!classes[2021].some(r=>r[0]==='김유성'));
  assert.equal(classes[2023][18][5],'53262');
  assert.equal(classes[2008][48][5],undefined); // Different Lee Jae-gon, same school.
  assert.equal(classes[2004][35][5],'74647');
  assert.equal(classes[2006][21][5],'76430');
  assert.equal(classes[2009][72][5],'79402');
  assert.equal(classes[2011][70][5],undefined);
  assert.equal(classes[2020][106][5],'50393');
  assert.equal(classes[2021][88][5],'51298');
  assert.equal(classes[2015][2][1],'SP');
  assert.equal(classes[2009][2][0],'강윤구');
  assert.equal(classes[2006][1][0],'남윤희');

  // Use the real player generation and team pick order. No pre-existing browser storage.
  save = () => {};
  const start = (year,team,regional) => {
    let seed=1;
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    yr=year;sel=team;eraChoice=regional;initial(true);
    assert.equal(draft().pick,0);
  };
  const candidatesById = id => draft().players.filter(p=>identityKey84(p)===id);
  const matrix = [];
  for (const year of [2004,2007,2009,2021,2022]) {
    for (const regional of [false,true]) {
      start(year,'SK',regional);
      const d = draft(), first = primary(year);
      assert.equal(d.queue.filter(q=>q[1]===0).length,regional?first.length:0);
      assert.equal(new Set(d.players.map(identityKey84)).size,d.players.length);
      if (year===2007) {
        for (const t of ['SK','LG','SS','HH','LT','BE','HT']) {
          assert.equal(d.players.filter(p=>p.local===t).length,2);
        }
        const kim = candidatesById('77829');
        assert.equal(kim.length,1);
        assert.deepEqual([kim[0].name,kim[0].age,kim[0].pos,kim[0].school,kim[0].local],
          ['김광현',19,'SP','안산공고','SK']);
        assert.equal(candidatesById('77147')[0].age,27);
        assert.equal(candidatesById('77211')[0].age,18);
        assert.equal(candidatesById('77641')[0].age,23);
        if (regional) {
          autoPick();
          assert.equal(turn()[0],'SK');
          assert.equal(turn()[1],0);
          assert(take('77829'));
        }
      }
      if (year===2021) assert.equal(candidatesById('51057')[0].id,'d2021_4');
      if (year===2022) assert.equal(candidatesById('52980')[0].id,'d2022_0');
      delegateDraft();
      assert(d.done);
      if (regional) {
        for (const [name,,,,team] of first) {
          assert(d.history.some(e=>e.name===name && e.team===team && e.round===0),year+' '+name);
        }
      }
      matrix.push([year,regional,d.history.length,d.players.length]);
    }
  }

  // Restrict the re-draft check to the relevant roster transition. No simulated years.
  for (const [id,first,last] of [['67840',2006,2017],['77927',2007,2015],['62056',2007,2014]]) {
    start(first,orders[first][0],false);
    const p = take(id);
    assert(p,'First pick: '+id);
    start(last,'SK',false);
    assert.equal(candidatesById(id).length,1);
    S.teams.SK.push(p);
    makeDraft();
    assert.equal(candidatesById(id).length,0);
    S.teams.SK.pop();
    S.retired.push(p);
    makeDraft();
    assert.equal(candidatesById(id).length,0);
  }
  for (const [year,i,name,school,,id,reason] of draftLinks84) {
    if (reason!=='class85') continue;
    S.y=year+1;
    const key='d'+year+'_'+i;
    const p={id:key,draftYear:year,name,school,history:[{y:year,war:1.23}]};
    const log=JSON.stringify(p.history);
    identify83(p);identify83(p);
    assert.equal(p.id,key);
    assert.equal(p.sourceId,id);
    assert.equal(JSON.stringify(p.history),log);
    const namesake={id:key,draftYear:year,name,school:school+'(다른 학교)'};
    identify83(namesake);
    assert.equal(namesake.sourceId,undefined);
  }
  return {total:count(after),edits,redrafts:3,matrix};
}
const result = vm.runInContext('('+check.toString()+')()',ctx);
console.log(JSON.stringify({node:process.version,...result}));
