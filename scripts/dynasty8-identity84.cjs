#!/usr/bin/env node
// Offline audit. Use --full for per-person and per-event JSON lines.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '../public/dynasty8');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const scripts = [...read('index.html').matchAll(/<script\s+src="\.\/([\w.-]+\.js)(?:\?[^"]*)?"/g)].map(x => x[1]);
if (scripts[0] !== 'history.js' || scripts.at(-1) !== 'app.js') throw Error('Check script order');
const ctx = vm.createContext({document: {addEventListener() {}, getElementById: () => ({value: 'audit'})}});
for (const file of scripts) {
  if (file === 'app.js') continue; // No boot or access to saved games.
  vm.runInContext(read(file), ctx, {filename: file});
  if (file === 'history.js') vm.runInContext('const original84Audit = JSON.stringify({people,classes})',ctx);
}

function inspect() {
  const original = JSON.parse(original84Audit);
  const records = [], events = [], errors = [];
  const byId = new Map(), byName = new Map(), bySource = new Map();
  const add = (map,key,item) => {
    if (!map.has(key)) map.set(key,[]);
    map.get(key).push(item);
  };
  let seed = 1;
  Math.random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  if (people.length !== original.people.length) errors.push('Master size changed');
  for (const [index,[id,name,birth,foreign,stats]] of people.entries()) {
    if (byId.has(id)) errors.push(['duplicate master ID',id]);
    if (original.people[index]?.[0] !== id) errors.push(['master ID changed',index,id]);
    const years = stats.map(r=>r[0]);
    const first = Math.min(...years), last = Math.max(...years);
    const record = {id,name,birth,foreign,first,last,team:stats.find(r=>r[0]===first)?.[1],
      before:original.people[index]?.[2], seasons:new Set(years).size,
      peak:Math.max(...stats.map(r=>r[3]))};
    byId.set(id,record);
    add(byName,name,record);
    records.push(record);
  }
  const years = Object.keys(classes).map(Number);
  for (const year of years) {
    const entries = classes[year];
    const appended = {2004:'박권수',2007:'김동명 임태훈 나현수 김광현 최진호 장필준 이상화 이재곤 봉중근 김유선 정영일',2009:'성영훈 정성철 오병일 오지환 김상수'}[year]||'';
    if(entries.slice(original.classes[year].length).map(row=>row[0]).join(' ')!==appended || entries.length<original.classes[year].length) errors.push(['draft size changed',year]);
    // Use an isolated empty roster so all historical rows can be examined before signing.
    S = {y:year,startYear:year,teams:Object.fromEntries(league(year).map(t=>[t,[]])),
      used:[],retired:[],free:[],foreignFree:[],career:[],streak:{},team:league(year)[0],salt:1};
    makeDraft();
    const generated = new Map(draft().players.map(p=>[p.id,p]));
    if (generated.size !== draft().players.length) errors.push(['duplicate draft ID',year]);
    for (const [index,[name,pos,school,round,team,key]] of entries.entries()) {
      const slot = 'd'+year+'_'+index, id = key || slot;
      const player = generated.get(id);
      const source = player?.sourceId || (byId.has(id) ? id : null);
      const masterRow = byId.get(source);
      const flags = [];
      if (!player) flags.push('filtered');
      if (player && (player.name !== name || player.school !== school)) flags.push('generatedMismatch');
      if (key && !byId.has(key) && key !== 'ss02kim') flags.push('unknownKey');
      if (masterRow) {
        if (masterRow.name !== name) flags.push('alias');
        if (masterRow.first < year) flags.push('priorRecord');
        if (masterRow.team !== team) flags.push('otherTeam');
        if (masterRow.birth && year-masterRow.birth < 17) flags.push('under17');
        if (masterRow.birth && player && player.age !== year-masterRow.birth) flags.push('ageDiff');
        if (masterRow.birth && year-masterRow.birth > 25) flags.push('over25');
      }
      const candidates = source || key ? [] : (byName.get(name)||[]).map(p=>p.id);
      const row = {year,index,slot,id,source,name,pos,school,round,team,age:player?.age,
        original:original.classes[year]?.[index],candidates,flags};
      events.push(row);
      if (source) add(bySource,source,row);
    }
  }
  for (const row of events) {
    if ((bySource.get(row.source)?.length || 0)>1) row.flags.push('repeatSource');
    if (row.candidates.length) {
      row.flags.push('namesake');
      for (const id of row.candidates) {
        const p = byId.get(id);
        if (p.first >= row.year && (!p.birth || row.year-p.birth>=17) && p.team === row.team)
          row.flags.push(bySource.has(id) ? 'possibleRedraft' : 'checkSameTeam');
      }
    }
    row.flags = [...new Set(row.flags)];
  }
  const sourceCounts = {direct:0, indirect:0, external:0, local:0, unresolved:0};
  const flags = {};
  for (const e of events) {
    sourceCounts[e.source ? (byId.has(e.source) ? e.source===e.id?'direct':'indirect':'external') :
      e.slot===e.id?'unresolved':'local']++;
    for (const flag of e.flags) flags[flag]=(flags[flag]||0)+1;
  }
  const missing = records.filter(p=>!p.birth);
  // KBO profiles cited in docs/team/identity84.md. Historical slot IDs remain stable.
  const expected = {
    d2001_25:'75441', d2002_67:'76746', d2002_85:'72546', d2005_32:'75258',
    d2008_14:'77466', d2008_16:'78513', d2015_22:'65048',
    d2012_19:'62947', d2012_37:'62648', d2012_51:'62926', d2014_11:'64021',
    d2014_28:'64793', d2015_24:'65062', d2015_41:'65109', d2015_48:'65844',
    d2017_12:'67539', d2018_69:'68211', d2019_1:'69238', d2019_55:'69860',
    d2019_102:'69762', d2020_29:'50848', d2020_44:'50464', d2021_97:'51307'
  };
  const forbidden = {
    d2012_40:'63606', d2013_50:'60566', d2014_114:'69860',
    d2016_109:'65905', d2020_78:'50848', d2021_64:'55226'
  };
  const review = [];
  for (const [slot,id] of Object.entries(expected)) {
    const row = events.find(e=>e.slot===slot);
    if (row?.source !== id) review.push([slot,row?.source,id]);
  }
  for (const [slot,id] of Object.entries(forbidden)) {
    if (events.find(e=>e.slot===slot)?.source===id) review.push([slot,id,'conflict']);
  }
  for (const [id,birth] of Object.entries({
    95114:1972,98233:1969,93147:1971,98533:1972,94526:1971,72351:1979,
    76231:1982,67539:1998,65844:1996,68211:1995,50464:2000,55226:2004
  })) {
    if (byId.get(id)?.birth !== birth) review.push([id,byId.get(id)?.birth,birth]);
  }
  const summary = {people:records.length, missing:missing.length,
    missingDomestic:missing.filter(p=>!p.foreign).length,
    missingForeign:missing.filter(p=>p.foreign).length,
    originalMissing:original.people.filter(p=>!p[2]).length, years:years.length,
    events:events.length,sourceCounts,flags,review,errors};
  return {summary,records,events};
}
const result = vm.runInContext('('+inspect.toString()+')()',ctx);
console.log(JSON.stringify({node:process.version,scripts:scripts.slice(0,-1),...result.summary}));
if (process.argv.includes('--full')) {
  for (const record of result.records) console.log(JSON.stringify({kind:'player',...record}));
  for (const event of result.events) console.log(JSON.stringify({kind:'draft',...event}));
}
if (result.summary.errors.length) process.exitCode = 1;

function careers() {
  save = () => {};
  const runs = [];
  for (const [start,team,name] of [[2008,'LT','나성범'],[2004,'LT','전준우'],
      [2015,'KT','박윤철'],[2017,'KT','이재홍']]) {
    let seed = 1;
    Math.random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    yr=start;
    sel=team;
    initial();
    const first = candidates().find(p=>p.name===name);
    if (!first || !take(first.id)) throw Error('Cannot reproduce initial pick: '+start+' '+name);
    for(let i=0;i<4;i++) {
      delegateDraft();
      playYear();
      rollover();
    }
    const describe = p => [p.id,p.sourceId || null,p.school,p.status,p.draftYear];
    const held = all().filter(p=>p.name===name).map(describe);
    const offered = draft().players.filter(p=>p.name===name).map(describe);
    delegateDraft();
    const after = all().filter(p=>p.name===name).map(describe);
    const preserved = held.length===1 && held[0][0]===first.id && after.length===1 && after[0][0]===first.id;
    runs.push({start,team,name,held,offered,after,preserved});
  }
  return runs;
}
if (process.argv.includes('--careers')) {
  const runs = vm.runInContext('('+careers.toString()+')()',ctx);
  for (const run of runs) console.log(JSON.stringify(run));
  if (runs.some(run=>!run.preserved || run.offered.length)) process.exitCode = 1;
}
