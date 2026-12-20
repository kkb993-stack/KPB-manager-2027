'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');assert.equal(scripts.length,new Set(scripts).size);
// node tests/simulation/baseAudit90.cjs [trials per year] [--without-walkoff]
// Instrument only an in-memory copy of the actual browser script order.
// No game or save writes. --without-walkoff is a control, not a past version.
const control=process.argv.includes('--without-walkoff'),trials=+(process.argv[2]||4);
assert(Number.isSafeInteger(trials)&&trials>0);
let source=scripts.map(read).join('\n').replaceAll('\r\n','\n');
console.log('Scripts',scripts.length,source.length);
const patch=(from,to)=>{if(source.split(from).length!==2)throw Error('missing '+from);source=source.replace(from,to)};
if(control)patch('if(S.data90&&n<4&&bottom&&inn>=9&&off.runs+scored.length>def.runs){','if(false){');
patch('let A=initSide(away),H=initSide(home),wp,lp;', 'if(keep)u90.matches++;let A=initSide(away),H=initSide(home),wp,lp;');
patch('let bat=off.hit(inn,off.runs-def.runs,def)', 'const pre90=keep?bases.slice():null,beforeO90=outs,beforeR90=off.runs,beforeP90=p.outs;let bat=off.hit(inn,off.runs-def.runs,def)');
patch('let scored=[],error=false,loose=false;', 'let scored=[],error=false,loose=false;const preRoe90=b.roe||0,priorStart90=missOnEntry90.get(arm)||0,missStart90=currentMiss90;if(keep){u90.pa++;auditBases90.set(b,arm)}');
patch('function half(off,def,inn,bottom){','function half(off,def,inn,bottom){const missOnEntry90=new Map();let currentMiss90=0;');
patch('arm=def.arm;p=arm.h','arm=def.arm;p=arm.h;missOnEntry90.set(arm,currentMiss90)');
patch('const live90=env.pickoff90',`// Derive error-runner retirements independently from arrivals and departures.
   function retiredErr90(r){
    if(!r.onError87||bases.some(q=>q?.h===r.h)||scored.some(q=>q.h===r.h))return;
    currentMiss90--;u90.erased++;
    if(auditBases90.get(r.h)!==arm){
     missOnEntry90.set(arm,(missOnEntry90.get(arm)||0)-1);u90.inheritedErased++
    }
   }
   const roeReached90=keep&&(b.roe||0)>preRoe90;
   if(roeReached90)currentMiss90++;
   if(keep&&event90>=1&&event90<=3)for(const r of pre90)if(r)retiredErr90(r);
   const afterLoose90=outs+currentMiss90,priorLoose90=missOnEntry90.get(arm)||0;
   const runnerFirst90=bases[0];
   const live90=env.pickoff90`);
patch('for(let r of scored){',`if(keep){
   const here=()=>[S.y,auditSeed90,u90.matches,away.st.id,home.st.id,inn,+bottom,off.runs,def.runs,beforeO90,outs,pre90.map(q=>q?.x?.name),bat.x?.name,arm.x?.name,event90,bases.map(q=>q?.x?.name),scored.map(q=>q?.x?.name)];
   const after=bases.filter(Boolean).concat(scored).map(q=>q.h);
   const expected=pre90.filter(Boolean).length+1-(outs-beforeO90);
   if(runnerFirst90)retiredErr90(runnerFirst90);
   if(currentMiss90!==missed||currentMiss90<0||priorMiss90!==(missOnEntry90.get(arm)||0))mark90('missedOut',here);
   if(afterLoose90<3&&outs+missed>=3&&loose&&!error&&!scored[0].onError87)u90.lateOut++;
   if(after.length!==expected)mark90('missing',here);
   if(outs>3||outs<beforeO90||p.outs-beforeP90!==outs-beforeO90)mark90('invalidOut',here);
   if(new Set(after).size!==after.length)mark90('duplicate',here);
   if(bases.length!==3||after.some(v=>v!==b&&!pre90.some(q=>q?.h===v)))mark90('unknownRunner',here);
   if(pre90.some(q=>q?.h===b))mark90('battingRunner',here);
   for(let runner of scored)if((runner.source88||arm)!==auditBases90.get(runner.h))mark90('lostPitcher',here);
   if(bottom&&inn>=9&&off.runs+scored.length>def.runs){
    u90.walkoffs++;
    if(event90!==4){
     const n=def.runs-off.runs+1;
     if(scored.length>n){mark90('postwalkoff',here);u90.excess+=scored.length-n}
     if(event90>0&&event90<4&&!loose){
      const j=pre90.findIndex(q=>q?.h===scored[n-1].h);
      if(j>=0&&event90>3-j){mark90('extraTB',here);u90.tb+=event90-3+j}
      if(outs>beforeO90)mark90('extraOut',here)
     }
    }
   }
  }
   for(let r of scored){`);
patch('const source=runOwner88(r,arm,def.runs-off.runs);',`const source=runOwner88(r,arm,def.runs-off.runs);
    const checkR90=source.h.ra||0,checkER90=source.h.er,runnerScore90=r.h.r,beforeRBI90=b.rbi;
    const affected90=source===arm?(loose?priorLoose90:priorStart90):missOnEntry90.get(source)||0;
    const charged90=!r.onError87&&!error&&(loose?afterLoose90:beforeO90+missStart90)-affected90<3;`);
patch('r.h.r++',`r.h.r++;
     if(affected90&&charged90&&(loose?afterLoose90:beforeO90+missStart90)>=3)u90.reliever++;
     if(source.h.ra-checkR90!==1||r.h.r-runnerScore90!==1)u90.invalidR++;
     if(b.rbi-beforeRBI90!==Number(!error&&!loose))u90.invalidRBI++;
     if(source.h.er-checkER90!==Number(charged90))mark90('invalidER',()=>[S.y,auditSeed90,u90.matches,away.st.id,home.st.id,inn,+bottom,off.runs,def.runs,beforeO90,outs,bat.x?.name,arm.x?.name,r.x?.name,event90,affected90]);`);
patch('if(bottom&&inn>=9&&off.runs>def.runs)break', 'if(keep&&off.runs-beforeR90!==scored.length)u90.invalidR++;if(bottom&&inn>=9&&off.runs>def.runs)break');
function experiment(){
 save=()=>{};let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let totals={};
 for(let y=2001;y<=2026;y++){
  for(let i=0;i<trials90;i++){
   seed=auditSeed90=4700+i+y*50;yr=y;sel='HH';eraChoice=3;faChoice='official';initial();doAuto();assert(playYear());
   const p=Object.values(S.teams).flat(),arms=p.filter(P),bat=p.filter(x=>!P(x));
   const b=k=>sum(bat,q=>q.last[k]||0),g=k=>sum(arms,q=>q.last[k]||0);
   assert.equal(g('outs'),b('pa')-b('bb')-b('hbp')-b('h')-b('roe')+b('gdp')+b('cs')+b('pko90')+b('oob90'));
   assert.equal(g('ra'),b('r'));assert.equal(g('ra'),sum(S.standings,x=>x.ra));
   assert.equal(g('bf'),b('pa'));assert.equal(g('gs'),games(y)*league(y).length);
   assert.equal(g('np90'),b('seen90'));
   for(const key of ['bb','h','k','hbp','hr'])assert.equal(g(key),b(key));
   for(const {last:h} of arms){assert(h.ra>=h.er&&h.er>=0);assert(h.outs>=h.k)}
   for(const {last:h} of bat){
    assert(h.h+h.bb+h.hbp+h.roe>=h.r+(h.oob90||0)+(h.cs||0)+(h.pko90||0));
    assert(h.r>=h.hr&&h.rbi>=h.hr);
    assert.equal(h.pa,h.ab+h.bb+h.hbp+(h.sf||0)+h.sac)
   }
   for(let k of ['h','r','gdp','rbi','sb','cs','oob90','pko90','pa','hr','roe'])totals[k]=(totals[k]||0)+b(k);
   for(let k of ['er','ra','outs','np90'])totals[k]=(totals[k]||0)+g(k);
  }
  if(y===2001||y%5===0||y===2026)console.log(y,JSON.stringify(u90))
 }
 return {u90,totals,examples:examples90}
}
const result=new Function('document','assert','trials90',source+`
const u90={pa:0,matches:0,walkoffs:0,excess:0,tb:0,invalidR:0,invalidRBI:0,lateOut:0,reliever:0,erased:0,inheritedErased:0},examples90={},auditBases90=new WeakMap();
let auditSeed90;
function mark90(k,f){u90[k]=(u90[k]||0)+1;const a=examples90[k]??=[];if(a.length<4)a.push(f())}
var render=()=>{},dlg=()=>{},close=()=>{};return (`+experiment.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+trials);
console.log(JSON.stringify(result));
assert.equal(result.u90.matches,16064*trials);
assert.equal(result.u90.pa,result.totals.pa);
assert.equal(result.u90.invalidR,0);
assert.equal(result.u90.invalidRBI,0);
for(const key of Object.keys(result.examples)){
 if(control&&['postwalkoff','extraTB','extraOut'].includes(key))continue;
 assert.fail(key+' '+JSON.stringify(result.examples[key][0]))
}
if(!control){assert.equal(result.u90.excess,0);assert.equal(result.u90.tb,0)}

