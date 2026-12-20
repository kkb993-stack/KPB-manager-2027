// node tests/simulation/league84sim.cjs public/dynasty8 5
// 27-season Samsung careers. Sample league depth and cost as the draft classes mature.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [dir='public/dynasty8',n='5']=process.argv.slice(2);
assert(Number.isInteger(+n)&&+n>=1);
const source=f=>fs.readFileSync(path.join(dir,f),'utf8');
const files=[...source('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
const engine=files.map(source).join('\n');
console.log(JSON.stringify({dir,n:+n,sha256:require('node:crypto').createHash('sha256').update(engine).digest('hex')}));
function check(){
 save=()=>{};
 const snapshots=[];
 for(let seed=1;seed<=n;seed++){
  let u=seed;
  Math.random=()=>(u=(Math.imul(u,1664525)+1013904223)>>>0)/4294967296;
  yr=2001;sel='SS';initial();
  for(let y=2001;y<=2027;y++){
   if(y>2001)rollover();
   doAuto();assert(playYear());
   let active=Object.values(S.teams).flat(),batters=active.filter(p=>!P(p));
   let regulars=batters.filter(p=>p.last.pa>=300),arms=active.filter(p=>p.last.ip>=80);
   const count=(a,f)=>a.filter(f).length;
   const value=(a,f)=>sum(a,f)/Math.max(1,a.length);
   const total=k=>sum(batters,p=>p.last[k]);
   const teams=ids().length;
   const g=teams*games(y);
   assert.equal(S.data90?sum(batters,p=>p.last.starts90||0):total('g'),9*g);
   assert.equal(sum(active,p=>p.last.gs||0),g);
   assert.equal(sum(active,p=>P(p)?p.last.hr:0),total('hr'));
   assert(active.every(p=>Number.isFinite(p.last.war)));
   const band=y<2007?'2001-06':y<2014?'2007-13':y<2021?'2014-20':'2021-27';
   snapshots.push({band,regularOV:value(regulars,p=>p.ov),starterOV:value(arms,p=>p.ov),
    shortstopOV:value(regulars.filter(p=>p.last.role==='SS'),p=>p.ov),
    ssClubOV:value(regulars.filter(p=>p.last.team==='SS'),p=>p.ov),
    ov90perTeam:count(regulars,p=>p.ov>=90)/teams,ov95perTeam:count(regulars,p=>p.ov>=95)/teams,
    qualified:count(batters,p=>p.last.pa>=paCut(y))/teams,hr30:count(batters,p=>p.last.hr>=30)/teams,
    hr:total('hr')/total('pa'),bb:total('bb')/total('pa'),runs:total('r')/g,
    avg:total('h')/total('ab'),ops:total('tb')/total('ab')+(total('h')+total('bb'))/total('pa'),
    unsigned80:count(S.free,p=>p.ov>=80)/teams,overBudget:count(ids(),t=>finances(t).cash<0)/teams})
  }
 }
 for(let [band,a] of Object.entries(Object.groupBy(snapshots,r=>r.band))){
  console.log(JSON.stringify({band,n:a.length,...Object.fromEntries(Object.keys(a[0]).slice(1).map(k=>[k,+(sum(a,r=>r[k])/a.length).toFixed(4)]))}))
 }
}
new Function('document','assert','n',engine+'\nvar render=()=>{},dlg=()=>{};('+check.toString()+')()')(
 {getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},assert,+n);
