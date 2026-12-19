'use strict';
// node tests/simulation/prospects84.cjs [careers per player, 5..100] [first seed] [--rows]
// Offline, one manual selection per career. The remaining decisions use the default office controls.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const args = process.argv.slice(2).filter(x => x !== '--rows');
const n = Number(args[0] ?? 10), first = Number(args[1] ?? 1);
assert(args.length <= 2 && Number.isInteger(n) && n >= 5 && n <= 100, 'expected 5..100 careers');
assert(Number.isSafeInteger(first) && first > 0 && first + n <= 2**32, 'invalid seed range');
const load = f => fs.readFileSync('public/dynasty8/' + f, 'utf8');
const files = [...load('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m => m[1]);
assert.equal(files.pop(), 'app.js');
const engine = files.map(load).join('\n');
const emit = obj => console.log(JSON.stringify(obj));
emit({node:process.version, files, sha256:createHash('sha256').update(engine).digest('hex'),
  first, n, generator:'LCG', period:[2007,2013], minPA:300});

function run() {
  save = () => {};
  const key = p => p.sourceId || p.id;
  const round = x => +x.toFixed(4);
  function metrics(rows, keys) {
    if (!rows.length) return null;
    const result = {};
    for (const k of keys) {
      const a = rows.map(r => r[k]).sort((x,y) => x-y);
      assert(a.every(Number.isFinite), k);
      result[k] = round(a.reduce((x,y) => x+y, 0)/a.length);
    }
    return result;
  }
  function groups(rows, k) {
    const out = {};
    for (const row of rows) out[row[k]] = (out[row[k]] || 0) + 1;
    return out;
  }
  function summary(rows) {
    const sample = rows.filter(r => r.pa >= 300);
    const keys = ['ov','pot','pa','avg','obp','slg','ops','hr','bb','k','war'];
    const quant = {};
    if (sample.length) for (const k of keys) {
      const a = sample.map(r => r[k]).sort((x,y) => x-y);
      quant[k] = [.1,.5,.9].map(q => round(a[Math.floor((a.length-1)*q)]));
    }
    const total = k => sample.reduce((s,r) => s+r[k],0);
    return {
      n:rows.length, noRecord:rows.filter(r => !r.team).length,
      zeroGamesOnRoster:rows.filter(r => r.team && !r.g).length,
      zeroPA:rows.filter(r => !r.pa).length, n300:sample.length,
      all:metrics(rows,['ov','pot','g','pa','war']),
      mean300:metrics(sample,keys), quant300:quant,
      rates300:sample.length ? {bb:round(total('bb')/total('pa')),k:round(total('k')/total('pa')),
        iso:round((total('tb')-total('h'))/total('ab')),sb:total('sb'),cs:total('cs')} : null,
      war5:sample.filter(r => r.war >= 5).length, ops900:sample.filter(r => r.ops >= .9).length,
      teams:groups(rows,'team'),roles300:groups(sample,'role')
    };
  }
  function usage(rows) {
    const signed = rows.filter(r => r.team);
    const bench = signed.filter(r => !r.starter);
    return {
      n:rows.length, roster:signed.length, startsBySlot:groups(signed.filter(r => r.starter),'starter'),
      reserves:bench.length, zeroGames:bench.filter(r => !r.g).length,
      reservePA:metrics(bench,['pa']), zeroGameOV:metrics(bench.filter(r => !r.g),['ov','pot']),
      blockedBy:metrics(bench.filter(r => r.depthGap != null),['depthGap']),
      zeroGameDepth:metrics(bench.filter(r => !r.g && r.depthGap != null),['depthGap'])
    };
  }
  function record(p) {
    // A free agent or retiree may still carry last year's batting line.
    const h = p.last?.y === S.y ? p.last : null;
    return {
      id:key(p),name:p.name,y:S.y,age:p.age,pos:p.pos,ov:p.ov,pot:p.pot,
      team:h?.team ?? null,status:p.status,role:h?.g ? h.role : null,
      g:h?.g ?? 0,pa:h?.pa ?? 0,war:h?.war ?? 0,
      avg:h?.avg,obp:h?.obp,slg:h?.slg,ops:h?.ops,hr:h?.hr,bb:h?.bb,k:h?.k,
      tb:h?.tb,h:h?.h,ab:h?.ab,sb:h?.sb,cs:h?.cs ?? 0
    };
  }
  for (const [id, position] of [['51817','OF'],['71564','1B']]) {
    const cases = [], targets = [], peers = [], leaders = [], leagueRows = [], environments = [];
    for (let seed=first; seed<first+n; seed++) {
      let u = seed;
      Math.random = () => (u = (Math.imul(u,1664525)+1013904223) >>> 0) / 4294967296;
      yr=2001; sel='SK'; initial();
      const available = candidates().filter(p => key(p) === id);
      assert.equal(available.length,1,'draft identity ' + id);
      const pick = take(available[0].id,position);
      assert(pick && own().includes(pick) && pick.pos === position);
      const start = {seed,ov:pick.ov,pot:pick.pot};
      const timeline = [];
      let cohort;
      for (let y=2001; y<=2013; y++) {
        if (y>2001) rollover();
        doAuto();
        assert(S.y === y && draft().done);
        if (y === 2001) {
          // Match without using any career outcomes. Break ties by draft order.
          const distance = p => Math.abs(p.ov-start.ov)+Math.abs(p.pot-start.pot);
          cohort = all().filter(p => p.draftYear === 2001 && !P(p) && key(p)!==id &&
            Math.abs(p.age-pick.age)<=1).sort((a,b) => distance(a)-distance(b) || a.draftNo-b.draftNo)
            .slice(0,3).map(p => ({id:key(p),ov:p.ov,pot:p.pot,pos:p.pos,age:p.age}));
          assert.equal(cohort.length,3);
          start.peers = metrics(cohort,['ov','pot']);
        }
        assert(playYear() && S.phase === 'result');
        const pool = all();
        const locate = id => {
          const matches = pool.filter(p => key(p) === id);
          assert.equal(matches.length,1,`identity ${id} seed ${seed} year ${y}`);
          assert(!P(matches[0]),'unexpected pitching path');
          return record(matches[0]);
        };
        const row = locate(id);
        if (row.team) {
          // lineup82 is deterministic in 8.3. This snapshot describes depth, not played games.
          const {roles} = lineup82(row.team);
          const player = pool.find(p => key(p) === id);
          row.starter = roles.get(player) ?? null;
          const rivals = [...roles].filter(([p,r]) => p!==player && !P(p) && natural82(player,r));
          if (rivals.length && !row.starter) row.depthGap = Math.min(...rivals.map(([p]) => p.ov)) - row.ov;
          if (details) row.competition = rivals.map(([p,role]) => ({id:key(p),role,ov:p.ov,pa:p.last.pa}));
        }
        timeline.push(row);
        const controls = cohort.map(p => locate(p.id));
        if (details) emit({seed,id,row,controls});
        if (y < 2007) continue;
        targets.push(row);
        peers.push(...controls);
        const batters = Object.values(S.teams).flat().filter(p => !P(p));
        const other = batters.filter(p => key(p)!==id && p.last.pa>=300).map(record);
        leagueRows.push(...other);
        leaders.push(...other.filter(p => p.team === row.team).sort((a,b) => b.war-a.war).slice(0,3));
        const total = k => sum(batters,p => p.last[k]);
        environments.push({runs:total('r')/ids().length/games(y),
          avg:total('h')/total('ab'),hrRate:total('hr')/total('pa'),
          ops:(total('h')+total('bb'))/total('pa')+total('tb')/total('ab'),
          hr30:batters.filter(p => p.last.hr>=30).length});
      }
      const prime = timeline.slice(6);
      cases.push({...start,earlyPA:sum(timeline.slice(0,6),r => r.pa),
        ov25:prime[0].ov,ov26:prime[1].ov,ov31:prime.at(-1).ov,pot31:prime.at(-1).pot,
        maxOV:Math.max(...prime.map(r => r.ov)),n300:prime.filter(r => r.pa>=300).length,
        noPA:prime.filter(r => !r.pa).length});
    }
    emit({id,position,cases,mean:metrics(cases,['ov','pot','earlyPA','ov25','ov26','ov31','pot31','maxOV']),
      peerStart:metrics(cases.map(c => c.peers),['ov','pot']), usage:usage(targets),
      earlyNoPA:cases.filter(c => !c.earlyPA).length,never300:cases.filter(c => !c.n300).length,
      target:summary(targets),matched:summary(peers),topTeammates:summary(leaders),
      leagueOthers300:summary(leagueRows),environment:metrics(environments,['runs','avg','hrRate','ops','hr30'])});
  }
}

new Function('document','assert','n','first','details','emit',
  engine+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
  {getElementById:id => ({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},
  assert,n,first,process.argv.includes('--rows'),emit);
