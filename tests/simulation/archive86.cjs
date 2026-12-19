'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = path.resolve(__dirname, '../../public/dynasty8');
const read = name => fs.readFileSync(path.join(dir, name), 'utf8');
const scripts = [...read('index.html').matchAll(/<script src="\.\/([\w]+)\.js\?/g)].map(m => m[1]);
const modules = ['history','identity83','identity84','intake84','imports85','base','class85',
  'faHistory85','market85','roles86','engine','baseline','archive86','stats86'];
assert.deepEqual(scripts.filter(name => modules.includes(name)), modules, 'archive script order');
const sandbox = vm.createContext({ document:{ addEventListener(){} } });
for (const name of modules) vm.runInContext(read(name+'.js'),sandbox,{filename:name+'.js'});
const { baseline, master, modernFA85, archiveBat86, archivePitch86, archiveLine86, statText86, recent } =
  vm.runInContext(`({baseline, master, modernFA85, archiveBat86, archivePitch86, archiveLine86, statText86,
    recent:(player,year,extra={})=>{
      S={y:year,phase:'off',startYear:year,...extra};
      return statsHistory86(player)
    }})`,sandbox);
const empty = row => assert.equal(Object.keys(row).length,0);
const counts = {b:0,p:0};
const who = id => master.get(id)[1];

for (const [key,table] of [['b',archiveBat86],['p',archivePitch86]]) {
  const pitch = key==='p';
  for (const [id,seasons] of Object.entries(table)) {
    assert(master.has(id),id);
    const player = {id,pos:pitch?'RP':'OF'};
    for (const [year,fields] of Object.entries(seasons)) {
      const y = Number(year), ref = key+id+' '+year, base = baseline[y]?.[key+id];
      assert(y>=2000 && y<=2025 && base,ref);
      assert.equal(fields.length,pitch?5:7,ref);
      assert(fields.every(n=>Number.isInteger(n) && n>=0),ref);
      const line = archiveLine86(id,y,pitch);
      assert(!('war' in line) && !('gs' in line),ref);
      if (pitch) {
        assert.equal(line.ip,line.outs/3,ref);
        assert.equal(Math.round(line.er*2700/line.outs)/100,base[3],ref);
        assert.equal(line.whip,Math.round((line.h+line.bb)*300/line.outs)/100,ref);
        assert(line.hr<=line.h,ref);
      } else {
        assert.equal(Math.round(1000*base[3]/line.ab)/1000,base[1],ref);
        assert.equal(line.slg,Math.round(1000*line.tb/line.ab)/1000,ref);
        assert.equal(line.ops,Math.round((line.slg+line.obp)*1000)/1000,ref);
        assert(line.tb>=base[3]+3*base[2] && line.ab+line.bb<=base[5],ref);
      }
      const history = recent(player,y+1).find(row=>row.h.y===y);
      assert(history?.real,ref);
      for (const [k,v] of Object.entries(line)) assert.equal(history.h[k],v,ref+' '+k);
      line.bb = -1;
      assert(archiveLine86(+id,y,pitch).bb>=0,ref);
      counts[key]++;
    }
  }
}
assert.deepEqual(counts,{b:202,p:176});
assert.equal(new Set([...Object.keys(archiveBat86),...Object.keys(archivePitch86)]).size,63);

for (const [year,players] of Object.entries(modernFA85)) {
  const missing = [];
  let n = 0;
  for (const id of players) {
    const pitch = Object.hasOwn(archivePitch86,id);
    for (let y=year-3;y<year;y++) {
      const hit = baseline[y]?.[(pitch?'p':'b')+id];
      const line = archiveLine86(id,y,pitch);
      if (!hit) {
        empty(line);
        missing.push(id+'-'+y);
      } else {
        assert(Number.isFinite(pitch?line.whip:line.ops),who(id)+' '+y);
        n++;
      }
    }
  }
  assert.equal(n,year==='2025'?58:62);
  assert.deepEqual(missing.sort(),year==='2025'?['62934-2022','64006-2023']:['63342-2023']);
}

for (const [id,role,n] of [['76715','p',9],['76529','p',5],['76232','b',17],
  ['51817','b',4],['95436','b',10],['71564','b',17]]) {
  const expected = Object.keys(baseline).filter(y=>baseline[y][role+id]);
  assert.equal(expected.length,n,who(id));
  assert.deepEqual(Object.keys((role==='p'?archivePitch86:archiveBat86)[id]),expected,who(id));
}
const ryu = archiveLine86('76715',2006,true), na = archiveLine86('76529',2006,true);
assert.deepEqual([ryu.outs,ryu.h,ryu.bb,ryu.whip],[605,159,52,1.05]);
assert.deepEqual([na.outs,na.h,na.bb,na.whip],[163,55,30,1.56]);
assert.equal(statText86(ryu,'ip'),'201⅔');
assert.equal(statText86(na,'ip'),'54⅓');
assert.equal(archiveLine86(76232,2007,false).ops,0);
assert.equal(archiveLine86(51817,2022,false).ops,.812);
assert.equal(archiveLine86(95436,2003,false).ops,1.127);
assert.equal(archiveLine86(71564,2010,false).ops,1.111);
assert.equal(archiveLine86(77463,2013,false).obp,.459);
assert.equal(archiveLine86(73629,2003,true).outs,174);
assert.equal(archiveLine86(67119,2022,true).outs,182);
assert.equal(archiveLine86(76290,2006,false).ab,1);
assert.equal(archiveLine86(69516,2019,true).outs,19);
for (const args of [[76232,2006,false],[76715,2013,true],[71564,2016,false],[77463,2001,false],
  [67119,2003,true],[73629,2022,true],['ss02kim',2006,false],[69516,2006,false],
  [66606,2024,true],[67263,2024,false],['__proto__',2020,true],[null,2007,false],[76232,NaN,false]]) {
  empty(archiveLine86(...args));
}

const player = {id:'save-1',sourceId:'76715',pos:'SP'};
assert.equal(recent(player,2007)[0].h.outs,605);
assert.equal(recent({...player,replay:true},2007).length,0);
assert.equal(recent({...player,draftYear:2006},2007).length,0);
assert.equal(recent(player,2007,{startYear:2006}).length,0);
const game = {y:2006,outs:30,bb:1};
const row = recent({...player,history:[game]},2007)[0];
assert.equal(row.h,game);
assert(!row.real && !('whip' in row.h));
console.log('archive86 OK',counts,'FA 58 + 62, six featured careers 62, branch and identity checks passed');
