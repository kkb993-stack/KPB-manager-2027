'use strict';
// From repository root. Optional args: game directory, number of 27-year careers, spending mode.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [root='public/dynasty8',count='5',mode='standard']=process.argv.slice(2);
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ordered=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(ordered.pop(),'app.js');
const n=Number(count);assert(Number.isInteger(n)&&n>0);
function check(){
 save=()=>{};
 let obs=[];
 for(let i=0;i<n;i++){
  let s=i+1;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  yr=2001;sel=['SS','HD','LG','BE','HH','HT','SK','LT'][i%8];initial();
  for(let y=2001;y<=2027;y++){
   if(S.y!==y)rollover();
   assert.equal(S.y,y);
   let fa=S.free.filter(p=>p.group),free=S.free.filter(p=>!p.group),mine=fa.filter(p=>p.oldTeam===S.team);
   let before=finances().cash,limit=forLimit(S.team),prior=own().filter(p=>p.foreign).length;
   let talent=draft().players.filter(p=>p.pot>=99).length;
   doAuto();assert(draft().done);let f=finances();
   let recruits=own().filter(p=>p.foreign&&!p.asia).length;
   let eligible=foreigners().filter(p=>!p.asia),legalNow=eligible.filter(p=>!legal(p,S.team));
   const gaps=limit-recruits;
   assert(gaps>=0&&legalNow.length===0,'unfilled viable slot '+y);
   assert(playYear());
   const roster=Object.values(S.teams).flat(),a=all().map(p=>p.sourceId||p.id);
   assert.equal(new Set(a).size,a.length,'duplicate '+y);assert(roster.every(p=>Number.isFinite(p.last.war)));
   let r={seed:i+1,y,t:S.team,gaps,prior,limit,none:+(recruits===0),short:+(gaps>0),paid:recruits,
    emptyMarket:+(gaps>0&&eligible.length===0),preCash:before,negative:+(before<-.01),postCash:f.cash,red:+(f.cash<-.01),fa:fa.length,internal:mine.length,
    free:free.length,starsFree:free.filter(p=>p.ov>=80).length,faUnresolved:S.free.filter(p=>p.group).length,
    leagueFilled:roster.filter(p=>p.foreign&&!p.asia).length/sum(ids(),forLimit),
    perTeam99:roster.filter(p=>p.pot===99).length/ids().length,undrafted99:talent};
   obs.push(r)
  }
 }
 for(let [bucket,records] of Object.entries(Object.groupBy(obs,r=>r.y<2008?'2001-07':r.y<2015?'2008-14':r.y<2021?'2015-20':'2021-27')).concat([['all',obs]])){
  console.log(JSON.stringify({bucket,n:records.length,...Object.fromEntries(Object.keys(records[0]).slice(3).map(k=>[k,+(sum(records,r=>r[k])/records.length).toFixed(4)]))}))
 }
}
const checks=mode==='full'?['autoI','autoE','autoD','autoF']:['autoD','autoF'];
new Function('document','assert','n',ordered.map(read).join('\n')+'\n;var render=()=>{},dlg=()=>{};('+check.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:checks.includes(id)})},assert,n);
