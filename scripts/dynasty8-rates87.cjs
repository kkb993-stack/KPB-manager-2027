'use strict';
// Usage: node scripts/dynasty8-rates87.cjs <read-only SQLite> [--write]
// Produces rate indices alone. No database or source rows are shipped with the game.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const {DatabaseSync}=require('node:sqlite');
const db=new DatabaseSync(process.argv[2],{readOnly:true});
db.exec('PRAGMA trusted_schema=OFF;PRAGMA query_only=ON;');
const records=table=>db.prepare('SELECT * FROM '+table).all();
const base=vm.runInNewContext(read('baseline.js')+';baseline');
const marks={},samples=[],bats={},arms={},eras={};
const add=(k,n=1)=>marks[k]=(marks[k]||0)+n;
const total=(list,k)=>list.reduce((s,r)=>s+(r[k]??0),0);
const sample=(k,r)=>{add(k);if(samples.filter(z=>z.k===k).length<3)samples.push({k,r})};
const table=(t,y)=>records('kbo_'+t+'_'+y);
const at=(a,k)=>{const groups=Object.groupBy(a,k);return v=>groups[v]?.length===1?groups[v][0]:null};
const same=(a,b)=>a?.팀명===b?.팀명&&a?.선수명===b?.선수명;
const tag=p=>[p.팀명,p.선수명,p.G].join('/');
const alphabet='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
const pair=v=>{if(v==null||!Number.isFinite(v))return '..';const i=Math.round(v);assert(i>=0&&i<4096);return alphabet[i>>6]+alphabet[i&63]};
const single=v=>v==null||!Number.isFinite(v)?'.':alphabet[Math.max(0,Math.min(63,Math.round(v)))];
const byId=a=>at(a,x=>String(x.Player_ID));
for(let y=2000;y<=2025;y++){
 const prev=base[y],hit=table('hitting_basic1',y),bat=table('hitting_basic2',y),pitch=table('pitching_basic1',y),arm=table('pitching_basic2',y);
 const getB=byId(hit),getB2=byId(bat),getP=byId(pitch),getP2=byId(arm);
 const getRun=at(y===2000?[]:table('runner_basic',y),tag);
 const getStart=at(y===2000?[]:table('fielding_basic',y).filter(r=>r.POS==='투수'),tag);
 const lineB=at(hit,tag),lineP=at(pitch,tag);
 const rateB=[],rateP=[];
 const team=total(hit,'PA'),ab=total(hit,'AB'),obp=(total(hit,'H')+total(bat,'BB')+total(bat,'HBP'))/(ab+total(bat,'BB')+total(bat,'HBP')+total(hit,'SF')),slg=total(hit,'TB')/ab;
 const ip=pitch.reduce((s,r)=>{const [n,d]=String(r.IP).split(' ');return s+(n.includes('/')?+n[0]/3:+n)+(d?+d[0]/3:0)},0);
 const lg={obp,slg,era:total(pitch,'ER')*9/ip,k:total(pitch,'SO')/team,bb:total(bat,'BB')/team,ab:ab/team,hr:total(hit,'HR')/team,avg:total(hit,'H')/ab,
  sb:y===2000?null:total(table('runner_basic',y),'SB')/team,whip:(total(pitch,'H')+total(pitch,'BB'))/ip};
 eras[y]=Object.fromEntries(Object.entries(lg).map(([k,v])=>[k,v==null?null:+v.toFixed(5)]));
 for(const key of Object.keys(prev).sort()){
  const id=key.slice(1),a=prev[key],b=key[0]==='b',r=(b?getB:getP)(id),s=(b?getB2:getP2)(id);
  const expected=b?[r?.G,r?.AVG,r?.HR,r?.H,r?.RBI,r?.PA]:[r?.G,r?.W,r?.L,r?.ERA,r?.SO,r?.SV,r?.HLD];
  if(!r||!s||!same(r,s)||a.some((v,i)=>v!==expected[i]&&!(v==null&&expected[i]==null))){
   sample(b?'unmatchedB':'unmatchedP',[key,y,a,expected,r?.선수명,s?.선수명]);
   if(b)rateB.push('.'.repeat(11));else rateP.push('.'.repeat(8));continue
  }
  add(b?'matchedB':'matchedP');
  if(b){
   const f=getRun(tag(r)),runner=f&&lineB(tag(r))===r&&f.SB+f.CS===f.SBA;
   const d=r.AB+s.BB+s.HBP+r.SF;
   const obp=d>0?(r.H+s.BB+s.HBP)/d:null;
   const ball=r.AB-s.SO-r.HR+r.SF;
   const babip=ball>0?(r.H-r.HR)/ball:null;
   if(s.OBP!=null&&Math.abs(s.OBP-obp)>.00051)sample('obpDiff',[y,id,s.OBP,obp]);
   if(r.AB&&s.SLG!=null&&Math.abs(s.SLG-r.TB/r.AB)>.00051)sample('slgDiff',[y,id,s.SLG,r.TB/r.AB]);
   const known=obp!=null&&s.OBP!=null&&Math.abs(s.OBP-obp)<.00051;
   if(known)add('obp');
   if(babip!=null)add('babip');
   if(r.PA)add('rateB');
   if(runner&&r.PA)add('running');
   // tenths of percent, SB/600 PA, success rate in 2% steps.
   const speed=runner&&r.PA?600*f.SB/r.PA:null;
   rateB.push(pair(known?1000*obp:null)+pair(r.PA?1000*s.BB/r.PA:null)+pair(r.PA?1000*s.SO/r.PA:null)+pair(babip==null?null:1000*babip)+pair(speed)+single(runner&&f.SBA?50*f.SB/f.SBA:null))
  }else{
   const f=getStart(tag(r)),known=f&&lineP(tag(r))===r&&f.GS<=r.G&&String(f.IP).trim()===String(r.IP).trim();
   if(known)add('start');if(s.TBF)add('rateP');
   if(known&&f.GS>0&&s.QS<=f.GS)add('qsRate');
   rateP.push(pair(s.TBF?1000*(r.SO-r.BB)/s.TBF+1000:null)+pair(s.AVG==null?null:s.AVG*1000)+single(known&&r.G?50*f.GS/r.G:null)+single(known&&f.GS>0&&s.QS<=f.GS?50*s.QS/f.GS:null)+pair(s.TBF?1000*r.SO/s.TBF:null));
  }
 }
 bats[y]=rateB.join('');arms[y]=rateP.join('');
 eras[y].order=Object.keys(prev).sort().join('/').split('').reduce((s,c)=>(Math.imul(31,s)+c.charCodeAt(0))>>>0,0)
}
db.close();
console.log(JSON.stringify({marks,samples,reference:[eras[2001],eras[2006],eras[2025]]}));
if(process.argv.includes('--write')){
 const put=(name,data)=>fs.writeFileSync(dir+name+'.js',"'use strict';\n// Generated rate indices. See scripts/dynasty8-rates87.cjs.\nconst "+name+"="+JSON.stringify(data,null,1)+";\n");
 put('batRates87',bats);put('armRates87',arms);put('leagueRates87',eras)
}
