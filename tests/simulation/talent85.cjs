// node tests/simulation/talent85.cjs <game dir> <panel|track|long|rules> [runs] [first seed] [player id]
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [dir='public/dynasty8',mode='panel',count='5',first='1',id='76232']=process.argv.slice(2);
assert(['panel','track','long','rules'].includes(mode));
assert(Number.isInteger(+count)&&+count>0&&Number.isInteger(+first)&&+first>0);
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
if(mode==='rules')for(let f of ['talentData85.js','talent85.js'])if(!files.includes(f))files.push(f);
const js=files.map(read).join('\n');
console.log(JSON.stringify({dir,mode,count,first,id,files,version:require('node:crypto').createHash('sha256').update(js).digest('hex')}));
function run(){
 save=()=>{};
 const output=o=>console.log(JSON.stringify(o)),round=n=>+n.toFixed(4);
 const mean=(a,k)=>round(sum(a,p=>p[k])/a.length);
 const aggregate=a=>Object.fromEntries(Object.keys(a[0]).map(k=>[k,mean(a,k)]));
 const key=p=>p.sourceId||p.id;
 const stats=(a,prefix)=>({
   [prefix+'N']:a.length,[prefix+'95']:a.filter(p=>p.pot>=95).length,
   [prefix+'99']:a.filter(p=>p.pot===99).length,[prefix+'90']:a.filter(p=>p.pot>=90).length,
   [prefix+'Avg']:a.length?mean(a,'pot'):0
 });
 function initialize(y,t,seed){
  let u=seed;
  Math.random=()=>(u=(Math.imul(u,1664525)+1013904223)>>>0)/4294967296;
  yr=y;sel=t;initial()
 }
 function check(){
  let a=Object.values(S.teams).flat();
  assert.equal(sum(a,p=>p.last.gs||0),games(S.y)*ids().length);
  assert.equal(sum(a,p=>P(p)?0:S.data90?p.last.starts90||0:p.last.g),9*games(S.y)*ids().length);
  assert.equal(sum(a,p=>P(p)?p.last.hr:-p.last.hr),0);
  for(const p of a){
   assert(Number.isInteger(p.pot)&&p.pot>=p.ov&&p.pot<=99,p.name+' '+p.ov+'/'+p.pot);
   assert(Number.isFinite(p.last.war));
   const t=p.talent85;
   if(t)assert(t.roll===p.pot&&t.roll>=t.low&&t.roll<=t.high,'changed potential '+p.id)
  }
  return a
 }
 if(mode==='rules')return rules();
 const panel=[],tracks=[];
 for(let seed=first;seed<first+n;seed++){
  if(mode==='track'){
   const y=['71564','51817'].includes(id)?2001:2006;
   initialize(y,y===2001?'SK':'LT',seed);
   const candidate=candidates().find(p=>key(p)===id);
   assert(candidate,'candidate '+id);
   const p=take(candidate.id,({'71564':'1B','51817':'OF'})[id]||candidate.pos);
   let pot=p.pot,ov=p.ov,rows=[];
   for(let i=0;i<13;i++){
    if(i)rollover();
    doAuto();assert(playYear());check();
    assert.equal(all().filter(q=>key(q)===id).length,1);
    let h=p.last?.y===S.y?p.last:{};
    if(id==='76232')assert(p.pos==='C'&&!P(p));
    rows.push({ov:p.ov,pa:h.pa||0,c:h.roleGames?.C||0,gs:h.gs||0,ip:h.ip||0,
     hr:h.hr||0,bb:h.bb||0,war:h.war||0,absent:+!h.team,injury:h.injury||0})
   }
   const peak=rows.slice(6);
   tracks.push({pot,ov,finalPot:p.pot,maxOV:Math.max(...rows.map(r=>r.ov)),earlyPA:sum(rows.slice(0,4),r=>r.pa),
    neverC:+!rows.some(r=>r.c),never300:+!rows.some(r=>r.pa>=300),never80IP:+!rows.some(r=>r.ip>=80),...Object.fromEntries(Object.entries(aggregate(peak)).map(([k,v])=>['prime_'+k,v]))})
   continue
  }
  // 2027 is available via continuation only.
  for(let y=2001;y<=(mode==='panel'?2026:2027);y++){
   if(mode==='panel'||y===2001)initialize(y,'SS',seed);else rollover();
   const roster=all().filter(p=>!p.foreign&&!p.draftYear&&p.status!=='retired');
   const picks=all().filter(p=>p.draftYear===y&&!p.undrafted).concat(draft().players);
   if(typeof seedTalent85==='function'){
    assert(picks.every(p=>p.talent85&&p.talent85.roll===p.pot),'incomplete class '+y);
    for(let p of picks){
     let row=ceilingData85[key(p)];
     if(row&&row[0]===p.name)assert.equal(p.talent85.tier,row[1],key(p)+' '+p.name)
    }
   }
   doAuto();assert(playYear());
   let a=check(),b=a.filter(p=>!P(p)),arms=a.filter(P),foreign=a.filter(p=>p.foreign);
   let total=k=>sum(b,p=>p.last[k]);
   const top=a.filter(p=>p.pot>=95);
   const tierCounts=Object.fromEntries([10,9,8,7,6].map(i=>['tier'+i,picks.filter(p=>p.talent85?.tier===-i).length]));
   panel.push({y,...stats(roster,'roster'),...stats(picks,'pick'),...stats(foreign,'intl'),...stats(a,'active'),
    ...tierCounts,fixedPicks:picks.filter(p=>p.talent85?.tier>0).length,rolls:picks.filter(p=>p.talent85).length,
    ov95:a.filter(p=>p.ov>=95).length,ov99:a.filter(p=>p.ov===99).length,topWAR:sum(top,p=>p.last.war),
    hr30:b.filter(p=>p.last.hr>=30).length,avg:total('h')/total('ab'),bbRate:total('bb')/total('pa'),hrRate:total('hr')/total('pa'),
    era:27*sum(arms,p=>p.last.er)/sum(arms,p=>p.last.outs)})
  }
 }
 if(mode==='track'){
  output({n:tracks.length,means:aggregate(tracks),quant:Object.fromEntries(['pot','maxOV','earlyPA','prime_pa','prime_c','prime_war'].map(k=>
   [k,[.1,.5,.9].map(q=>tracks.map(p=>p[k]).sort((a,b)=>a-b)[Math.floor(q*(n-1))])]))})
 }else{
  for(let a of Object.values(Object.groupBy(panel,r=>r.y)))output(aggregate(a));
  output({n:panel.length,means:aggregate(panel)})
 }
 function rules(){
  assert.equal(typeof seedTalent85,'function');
  const data=typeof ceilingData85==='undefined'?{}:ceilingData85;
  S={salt:5,y:2006,startYear:2006};
  const make=(id='unlisted',name='표본')=>({id,name,ov:53,pot:80,history:[]});
  const first=seedTalent85(make(),'draft',4),copy=JSON.parse(JSON.stringify(first));
  S.salt=92;
  assert.deepEqual(seedTalent85(first,'draft',1),copy,'repeated call');
  assert.equal(shiftTalent85(first,7),copy.pot);
  assert.equal(shiftTalent85(first,-5),copy.pot);
  const seen=new Set(),ranges={};
  for(let seed=1;seed<=5000;seed++){
   S.salt=seed;
   const p=seedTalent85(make(),'draft',1);
   assert.deepEqual(p,seedTalent85(make(),'draft',1));
   seen.add(p.pot);
   const {tier,low,high,roll}=p.talent85;
   ranges[tier]=(ranges[tier]||0)+1;
   assert(tier<0&&low<=roll&&roll<=high&&roll===p.pot);
   assert(roll>=p.ov&&roll>=talentRanges85[tier][0]&&roll<=talentRanges85[tier][1])
  }
  assert(seen.size>20&&Object.keys(ranges).length===5);
  assert.equal(seedTalent85({...make(),ov:96,pot:99},'roster').pot,96);
  assert.equal(seedTalent85({...make(),pot:99},'foreign').pot,94);
  const old={...make(),pot:97,history:[{y:2005}]};
  assert.deepEqual(seedTalent85(old,'roster'),{...make(),pot:97,history:[{y:2005}]});
  for(let [id,[name,tier]] of Object.entries(data)){
   assert(Number.isInteger(tier)&&(tier>=40&&tier<=99||tier>=-10&&tier<=-6),id);
   assert.equal(master.get(id)?.[1],name,'identity '+id);
   const p=seedTalent85({...make('legacy',name),sourceId:id},'draft',9);
   assert.equal(p.talent85.tier,tier,id);
   if(tier>0)assert.equal(p.pot,Math.max(p.ov,tier));
   assert.equal(seedTalent85(make(id,name+'다른사람'),'roster').talent85,undefined);
   assert.equal(seedTalent85({...make(id,name),sourceId:'other'},'roster').talent85,undefined);
   assert.equal(seedTalent85({...make(id,name),replay:true},'roster').talent85,undefined)
  }
  output({ranges,distinct:seen.size,curated:Object.keys(data).length})
 }
}
new Function('document','assert','mode','n','first','id',js+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {getElementById:id=>({value:'',checked:['autoD','autoF'].includes(id)}),addEventListener(){}},assert,mode,+count,+first,id);
