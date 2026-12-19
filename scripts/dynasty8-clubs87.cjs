'use strict';
// node scripts/dynasty8-clubs87.cjs path/to/dashboard.db [--write]
const fs=require('node:fs'),assert=require('node:assert/strict');
const db=new(require('node:sqlite').DatabaseSync)(process.argv[2],{readOnly:true});
db.exec('PRAGMA trusted_schema=OFF;PRAGMA query_only=ON;');
const codes={롯데:'LT',KIA:'HT',삼성:'SS',두산:'BE',LG:'LG',한화:'HH',현대:'HD',SK:'SK',우리:'WO',히어로즈:'WO',넥센:'WO',NC:'NC',KT:'KT',키움:'WO',SSG:'SK'};
const score=JSON.parse(fs.readFileSync('public/dynasty8/scoring87.js','utf8').match(/const scores87=(.*);/)[1]);
// 2026 official team summaries, consulted Dec 19 UTC. See docs/team/clubStats87.md.
const latest={"KT":[144,90,49,5047,1441,825,121,649,4.14],"삼성":[144,83,58,4940,1350,806,140,669,4.31],"한화":[144,57,83,5074,1383,821,176,835,5.26],"롯데":[144,64,77,5044,1373,679,113,742,4.72],"KIA":[144,79,63,4962,1347,769,174,664,4.27],"NC":[144,64,78,4915,1326,719,134,772,4.79],"두산":[144,73,66,4934,1318,688,114,630,3.86],"LG":[144,78,65,4834,1278,723,136,726,4.81],"SSG":[144,65,74,4935,1276,706,143,797,5.16],"키움":[144,50,90,4863,1185,565,115,817,5.3]};
const records={};let total=0;
for(let y=2001;y<=2026;y++){
 const lines=y===2026?Object.entries(latest).map(([n,a])=>[n,...a]):db.prepare(
  'SELECT b.팀명, b.G, p.W, p.L, b.AB, b.H, b.R AS RF, b.HR, p.R AS RA, p.ERA, p.G AS GP '+
  'FROM kbo_team_hitting_전체_'+y+' b JOIN kbo_team_pitching_전체_'+y+' p ON b.팀명=p.팀명'
 ).all().map(z=>{assert.equal(z.G,z.GP);return Object.values(z).slice(0,10)});
 const clubs=records[y]={};
 assert.equal(lines.length,y<2013?8:y<2015?9:10);
 const sum=i=>lines.reduce((v,q)=>v+q[i],0);
 assert.equal(sum(2),sum(3));assert.equal(sum(6),sum(8));assert.equal(sum(6),score[y-2001][1]);
 for(const [team,g,w,l,ab,h,rf,hr,ra,era] of lines){
  const t=codes[team];assert(t&&!clubs[t]);
  assert(w+l<=g&&ab>h&&Number.isFinite(era)&&era>0);
  clubs[t]=[w,l,g-w-l,Math.round(1000*h/ab),hr,Math.round(100*era),rf-ra,rf];total++
 }
}
db.close();
const output="'use strict';\n// W, L, D, AVG x1000, HR, ERA x100, run differential, runs.\nconst clubFigures87={\n"+Object.entries(records).map(([y,c])=>y+':'+JSON.stringify(c)).join(',\n')+'\n};\n';
if(process.argv.includes('--write'))fs.writeFileSync('public/dynasty8/clubFigures87.js',output);
console.log({total,bytes:output.length});
