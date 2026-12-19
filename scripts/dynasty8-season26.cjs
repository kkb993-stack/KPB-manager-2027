'use strict';
// Read local snapshots of web/public/data/{meta,hitters,pitchers,standings,players}.json.
// The game uses rate deviations for plate appearances, no scraped pages or photos.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const base=process.argv[2],read=k=>JSON.parse(fs.readFileSync(path.join(base,k+'.json'),'utf8'));
const bat=read('hitters'),arm=read('pitchers'),people=read('players'),teams=read('standings');
assert.equal(read('meta').season,2026);
const club={삼성:'SS',두산:'BE',LG:'LG',롯데:'LT',KIA:'HT',한화:'HH',SSG:'SK',키움:'WO',NC:'NC',KT:'KT'};
const outs=x=>{
 const m=x.trim().match(/^(?:(\d+)(?: |$))?(?:([12])\/3)?$/);
 assert(m&&x.trim().length,x);return 3*Number(m[1]||0)+Number(m[2]||0)
};
const sum=(a,k)=>a.reduce((s,x)=>s+Number(x[k]),0),t=k=>sum(bat,k),p=k=>sum(arm,k);
const pa=t('PA'),ab=t('AB'),ip=arm.reduce((s,x)=>s+outs(x.IP),0)/3;
assert.equal(pa,p('TBF'));assert.equal(pa,56732);assert.equal(bat.length,364);assert.equal(arm.length,296);
assert.equal(teams.length,10);assert(teams.every(x=>x.경기==='144'));
assert.equal(sum(teams,'승'),p('W'));assert.equal(p('W'),p('L'));
for(const k of ['R','H','HR','BB','SO','HBP'])assert.equal(t(k),p(k),k);
const lg={avg:t('H')/ab,obp:(t('H')+t('BB')+t('HBP'))/(ab+t('BB')+t('HBP')+t('SF')),
 slg:t('TB')/ab,bb:t('BB')/pa,ab:ab/pa,hr:t('HR')/pa,k:t('SO')/pa,era:9*p('ER')/ip,whip:(p('H')+p('BB'))/ip,
 hbp:t('HBP')/pa,double:t('2B')/t('H'),triple:t('3B')/t('H')};
const round=x=>Number.isFinite(x)?+x.toFixed(5):null;
const ratios=a=>a.map(round);
const fipBase=lg.era-(13*p('HR')+3*(p('BB')+p('HBP'))-2*p('SO'))/ip;
const hitters={},pitchers={},team={},jerseys={},entries={},comparison={},taken=new Set();
const previous=new Set([...require('node:vm').runInNewContext(fs.readFileSync('public/dynasty8/history.js','utf8')+';people.map(p=>p[0])')]);
const seasons=new Set();
for(const [rows,pitch] of [[bat,false],[arm,true]]){
 for(const x of rows){
  const id=x.playerId,profile=people[id],t=club[x.팀명];
  assert(t&&profile&&profile.playerId===id&&profile.name===x.선수명,id);
  assert(!team[id]||team[id]===t,id);team[id]=t;
  const g=+x.G,s=+x.SO,bb=+x.BB,h=+x.H,hr=+x.HR;
  if(!seasons.has(id)&&/^(0|[1-9]\d?)$/.test(profile.backNo)){
   const key=t+'-'+profile.backNo;assert(!taken.has(key));taken.add(key);jerseys[id]=+profile.backNo
  }
  seasons.add(id);
  if(pitch){
   assert(!pitchers[id]);const innings=outs(x.IP)/3,bf=+x.TBF;
   assert(bf>=0&&+x.ER<=+x.R);
   if(innings&&x.ERA!=='-')assert(Math.abs(9*x.ER/innings-x.ERA)<.0051,id);
   // Roles are estimates. Do not manufacture a games-started count from QS.
   const load=innings/g,gs=Math.max(+x.QS/g,Math.min(1,Math.max(0,(load-1.35)/3.5)));
   const fip=innings?(13*hr+3*(bb+Number(x.HBP))-2*s)/innings+fipBase-lg.era:null;
   comparison['p'+id]=ratios([innings?+x.ER*9/innings:null,innings?(h+bb)/innings:null,+x.W,+x.L,s,+x.SV,+x.HLD]);
   pitchers[id]=ratios([innings,g,Number(x.AVG)-lg.avg,bb/bf-lg.bb,s/bf-lg.k,9*hr/innings-lg.hr*9*(3+lg.whip),9*x.ER/innings-lg.era,fip,+x.SV/Math.max(12,g),+x.HLD/Math.max(12,g),gs]);
  }else{
   const a=+x.AB,n=+x.PA;
   assert(!hitters[id]);assert.equal(h+Number(x['2B'])+2*Number(x['3B'])+3*hr,+x.TB,id);
   if(a)assert(Math.abs(h/a-x.AVG)<.00051,id);
   const denom=a+bb+Number(x.HBP)+Number(x.SF);
   comparison['b'+id]=ratios([a?h/a:null,denom?(h+bb+Number(x.HBP))/denom:null,a?Number(x.TB)/a:null,h,hr]);
   hitters[id]=ratios([n,g,h/a-lg.avg,bb/n-lg.bb,s/n-lg.k,hr/n-lg.hr,x['2B']/h,x['3B']/h])
  }
  if(!previous.has(id)){
   const birth=parseInt(profile.birth);
   assert(birth>1975&&birth<2011);
   const pos=({내야수:'IF',외야수:'OF',포수:'C'})[profile.position.split('(')[0]]||
    (pitch&&pitchers[id][10]>=.5?'SP':'RP');
   entries[id]=[profile.name,birth,pos]
  }
 }
}
assert.equal(seasons.size,591);
const data={lg:Object.fromEntries(Object.entries(lg).map(([k,v])=>[k,round(v)])),hitters,pitchers,team,jerseys,entries,comparison};
console.log({matched:seasons.size,jerseys:taken.size,newToBook:Object.keys(entries).length,lg:data.lg});
if(process.argv.includes('--write'))fs.writeFileSync('public/dynasty8/form26Data87.js',"'use strict';\n// Derived 2026 season indices. See scripts/dynasty8-season26.cjs.\nconst form26Data87="+JSON.stringify(data)+";\n");
