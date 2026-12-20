// node tests/simulation/career84sim.cjs public/dynasty8 10 1 auto
// Args: source directory, careers per draftee, first LCG seed, auto|pick.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [dir='public/dynasty8',count='10',start='1',mode='auto']=process.argv.slice(2);
const n=Number(count),first=Number(start);
assert(Number.isSafeInteger(n)&&n>=1&&Number.isSafeInteger(first)&&first>0);
assert(['auto','pick'].includes(mode));
const load=f=>fs.readFileSync(path.join(dir,f),'utf8');
const files=[...load('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
const sources=files.map(load).join('\n');
console.log(JSON.stringify({dir,n,first,mode,files,sha256:require('node:crypto').createHash('sha256').update(sources).digest('hex')}));
function measure(){
 save=()=>{};
 const key=p=>p.sourceId||p.id;
 const mean=(a,k)=>a.length?+(sum(a,r=>r[k])/a.length).toFixed(4):null;
 const summarize=(a,keys)=>Object.fromEntries(keys.map(k=>[k,mean(a,k)]));
 const quant=(a,k)=>[.1,.5,.9].map(q=>a.map(r=>r[k]).sort((a,b)=>a-b)[Math.floor(q*(a.length-1))]);
 const line=p=>{
  let h=p.last?.y===S.y?p.last:{};
  return {ov:p.ov,pot:p.pot,pa:h.pa||0,g:h.g||0,injury:h.injury||0,bb:h.bb||0,
    hr:h.hr||0,avg:h.avg||0,obp:h.obp||0,ops:h.ops||0,war:h.war||0,absent:+!h.team,
    full:+(h.pa>=300),noPA:+!h.pa}
 };
 for(let [id,pos] of [['51817','OF'],['71564','1B']]){
  const careers=[],annual=[],league=[],youth=[],peaks=[],absences=[],elite=[];
  for(let seed=first;seed<first+n;seed++){
   let u=seed;
   Math.random=()=>(u=(Math.imul(u,1664525)+1013904223)>>>0)/4294967296;
   yr=2001;sel='SK';initial();
   const draftPick=candidates().find(p=>key(p)===id);
   assert(draftPick,'candidate missing');
   const p=take(draftPick.id,pos),timeline=[];
   assert.equal(p.pos,pos);
   let tracked;
   for(let y=2001;y<=2013;y++){
    if(y>2001)rollover();
    doAuto();
    if(mode==='pick'&&own().includes(p))p.plan={level:'pick',role:pos==='OF'?'RF':pos,until:S.y};
    if(S.free.includes(p)||S.retired.includes(p)){
     const rivals=ids().filter(t=>t!==S.team);
     const eligible=rivals.filter(t=>!legal(p,t));
     absences.push({seed,y,ov:p.ov,reason:p.status==='retired'?'retired':p.group?'unsignedFA':'free',
      ask:p.ask||0,canBuy:eligible.length})
    }
    assert(draft().done&&playYear());
    const pool=all(),active=Object.values(S.teams).flat(),hitters=active.filter(q=>!P(q));
    assert.equal(pool.filter(q=>key(q)===id).length,1,'identity');
    assert.equal(sum(hitters,q=>S.data90?q.last.starts90||0:q.last.g),9*games(y)*ids().length);
    assert.equal(sum(active,q=>q.last.gs||0),games(y)*ids().length);
    assert.equal(sum(hitters,q=>q.last.hr),sum(active,q=>P(q)?q.last.hr:0));
    if(y===2001)tracked=hitters.filter(q=>q!==p&&q.draftYear===2001&&q.age<=21)
      .map(q=>({q,pot:q.pot,early:0,best:0,n300:0}));
    let r=line(p);
    if(mode==='pick'&&own().includes(p))assert.equal(p.last.role,p.plan.role);
    assert(!P(p));timeline.push(r);
    for(let a of tracked){
     let row=line(a.q);
     if(y<=2004)a.early+=row.pa;
     if(y===2004)youth.push({pot:a.pot,pa:a.early,zero:+!a.early,ov:row.ov});
     if(y>=2007){
      peaks.push({...row,ceiling:a.pot});
      a.best=Math.max(a.best,row.ov);
      a.n300+=row.full
     }
    }
    if(y<2007)continue;
    annual.push(r);
    const qualified=hitters.filter(q=>q.last.pa>=300);
    league.push({ov:mean(qualified,'ov'),n300:qualified.length,ov90:qualified.filter(q=>q.ov>=90).length,
      hr30:hitters.filter(q=>q.last.hr>=30).length,ops:mean(qualified.map(q=>q.last),'ops'),
      runs:sum(hitters,q=>q.last.r)/(games(y)*ids().length),
      ssOV:mean(qualified.filter(q=>q.last.role==='SS'),'ov')||0,
      shortstops:qualified.filter(q=>q.last.role==='SS').length})
   }
   let early=sum(timeline.slice(0,4),r=>r.pa),prime=timeline.slice(6);
   for(let a of tracked)if(a.pot>=90||a.q.grade==='S'){
    elite.push({pot:a.pot,grade:a.q.grade,peak:a.best,n300:a.n300,ov90:+(a.best>=90),
       zero4:+!a.early,earlyPA:a.early,never300:+!a.n300})
   }
   careers.push({seed,early,zero4:+!early,ten:sum(timeline.slice(0,10),r=>r.pa),
    zero10:+!sum(timeline.slice(0,10),r=>r.pa),ov25:timeline[6].ov,ov31:timeline[12].ov,
    ov90:+prime.some(r=>r.ov>=90),never300:+!prime.some(r=>r.full),
    primePA:mean(prime,'pa'),primeWAR:mean(prime,'war')});
  }
  const good=annual.filter(r=>r.full);
  const early=a=>summarize(a,['ov','zero','pa']);
  const markets=Object.fromEntries(Object.entries(Object.groupBy(absences,r=>r.reason)).map(([k,g])=>
    [k,{n:g.length,...summarize(g,['ov','ask','canBuy'])}]));
  const tier=group=>({n:group.length,...summarize(group,['pot','peak','n300','ov90','zero4','earlyPA','never300'])});
  console.log(JSON.stringify({id,n,markets,summary:summarize(careers,Object.keys(careers[0]).slice(1)),
    earlyQuant:quant(careers,'early'),primeQuant:quant(careers,'primePA'),
    all:summarize(annual,Object.keys(annual[0])),above300:summarize(good,Object.keys(annual[0])),
    opsQuant:quant(good,'ops'),hrQuant:quant(good,'hr'),league:summarize(league,Object.keys(league[0])),
    potential90:tier(elite.filter(r=>r.pot>=90)),scoutedS:tier(elite.filter(r=>r.grade==='S')),
    youth:{n:youth.length,all:early(youth),high:early(youth.filter(r=>r.pot>=84)),
      others:early(youth.filter(r=>r.pot<84)),prime:summarize(peaks,['ov','pa','war','absent','full']),
      primeHigh:summarize(peaks.filter(r=>r.ceiling>=84),['ov','pa','war','absent','full'])}}))
 }
}
new Function('document','assert','n','first','mode',sources+'\nvar render=()=>{},dlg=()=>{};('+measure.toString()+')()')(
 {getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},assert,n,first,mode);
