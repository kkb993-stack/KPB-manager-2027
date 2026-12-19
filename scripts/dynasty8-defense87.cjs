#!/usr/bin/env node
'use strict';
// Build only game position estimates from local inputs. No raw fielding totals
// are emitted. Verify by default; --write replaces the generated index only.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const root=path.resolve(__dirname,'../public/dynasty8');
const target=path.join(root,'defenseData87.js');
const source=process.argv.slice(2).find(a=>!a.startsWith('--'))||path.resolve(__dirname,'../audit-82/vic87.db');
const db=new DatabaseSync(source,{readOnly:true});
const sql=q=>db.prepare(q).all();
const js=['history','identity83','identity84','intake84','class85','identity87','roles86','baseline']
 .map(f=>fs.readFileSync(path.join(root,f+'.js'),'utf8')).join('\n');
const {people,baseline,roleLedger86,winterRoles86}=new Function(js+'\nreturn {people,baseline,roleLedger86,winterRoles86}')();
const club={LG:'LG',SK:'SK',롯데:'LT',KIA:'HT',한화:'HH',삼성:'SS',두산:'BE',현대:'HD',
 우리:'WO',히어로즈:'WO',넥센:'WO',NC:'NC',KT:'KT',키움:'WO',SSG:'SK'};
const positions={포수:'C',유격수:'SS',중견수:'CF','1루수':'1B','2루수':'2B','3루수':'3B',좌익수:'LF',우익수:'RF'};
const byID=new Map(people.map(p=>[p[0],p]));
const key=r=>r.팀명+'/'+r.선수명;
function group(rows,key){
 const output=new Map();
 for(const row of rows){
  const k=key(row);
  if(!output.has(k))output.set(k,[]);
  output.get(k).push(row)
 }
 return output
}
function outs(s){
 const parts=/^(?:(\d+)(?: ([12])\/3)?|([12])\/3)$/.exec(s);
 assert(parts,'Invalid innings '+s);
 return 3*Number(parts[1]||0)+Number(parts[2]||parts[3]||0)
}
const counts={},years={},changedByTeam={};
const mark=k=>counts[k]=(counts[k]||0)+1;
const verbose=process.argv.includes('--explain');
for(let y=2001;y<=2025;y++){
 const read=t=>sql('SELECT * FROM kbo_'+t+'_'+y);
 const batting=read('hitting_basic1'),pitching=read('pitching_basic1'),fielding=read('fielding_basic');
 assert([...batting,...pitching,...fielding].every(r=>r._year===y&&club[r.팀명]));
 const bm=group(batting,key),pm=group(pitching,key),ids=group(batting,r=>r.Player_ID);
 const gm=group(people.flatMap(([id,name,,,rows])=>rows.filter(q=>q[0]===y).map(q=>[id,name,q[1]])),r=>r[2]+'/'+r[1]);
 const fm=group(fielding.filter(r=>r.POS!=='투수'),key);
 const records=[];
 for(const [k,fields] of fm){
  mark('groups');
  const candidates=bm.get(k);
  if(!candidates){mark('noHitter');continue}
  if(candidates.length!==1){mark('ambiguous');continue}
  const [b]=candidates,id=b.Player_ID,t=club[b.팀명],person=byID.get(id);
  const rows=person?.[4].filter(q=>q[0]===y);
  const base=baseline[y]?.['b'+id],ref=id+'/'+t+'/'+y;
  if(!/^\d{5}$/.test(id)||ids.get(id)?.length!==1||person?.[1]!==b.선수명||
    !base||[b.G,b.HR,b.H,b.RBI,b.PA].some((x,i)=>x!==base[[0,2,3,4,5][i]])){
   mark('unverified');continue
  }
  if(pm.get(k)?.some(r=>r.Player_ID!==id)||gm.get(t+'/'+b.선수명)?.some(r=>r[0]!==id)){
   mark('ambiguous');continue
  }
  if(rows.length!==1||rows[0][1]!==t){mark('missingOrMultiple');continue}
  const previous=rows[0][2];
  if(['SP','RP','CL'].includes(previous)||baseline[y]['p'+id]||winterRoles86.has(ref)){
   mark('pitchOrWinter');continue
  }
  const sorted=fields.map(r=>({role:positions[r.POS],games:r.G,starts:r.GS,outs:outs(r.IP)}))
   .sort((a,b)=>b.outs-a.outs||b.starts-a.starts||b.games-a.games);
  const total=sorted.reduce((s,v)=>s+v.outs,0),starts=sorted.reduce((s,v)=>s+v.starts,0);
  if(new Set(sorted.map(r=>r.role)).size!==sorted.length||starts>b.G||
     sorted.some(r=>!r.role||r.games>b.G||r.starts>r.games||r.outs>r.games*45)){
   mark('inconsistent');continue
  }
  const [top,next]=sorted;
  const fixed=roleLedger86.get(ref);
  if(fixed&&fixed!==top.role){mark('manual');continue}
  // Ignore brief substitutions, ties and players with little defensive
  // exposure compared with regular batting opportunities (possible DH).
  if(top.outs<216||top.games<8||b.PA>=200&&total<b.G*9||previous==='DH'&&starts<b.G*.4){
   mark('small');continue
  }
  const previousRole=fixed||previous;
  // A margin below one complete game is too small to replace an existing
  // primary. Both positions may still have enough independent backup use.
  const close=next&&top.outs-next.outs<27&&top.role!==previousRole;
  if(close&&next.role!==previousRole){mark('close');continue}
  const primary=close?next:top;
  mark('supported');
  const changed=previousRole!==primary.role;
  const alternates=sorted.filter(r=>r!==primary&&r.games>=8&&r.outs>=162&&r.outs>=total*.08&&
   (r.role!=='C'||r.starts>=10));
  if(!changed&&!alternates.length)continue;
  if(changed){
   mark('changed');
   changedByTeam[t]=(changedByTeam[t]||0)+1
  }
  if(alternates.length)mark('backup');
  const roles=[primary,...alternates].map(r=>r.role).join(',');
  records.push(id+t+roles);
  if(verbose&&y>=2024)console.log(y,t,id,b.선수명,previousRole,roles)
 }
 assert.equal(new Set(records.map(s=>s.slice(0,5))).size,records.length);
 years[y]=records.sort().join(' ');
 mark('years')
}
db.close();
const output="'use strict';\n// Generated by scripts/dynasty8-defense87.cjs. Each entry is player ID, club and estimated roles.\nconst defensiveIndex87="+JSON.stringify(years,null,1)+';\n';
console.log(JSON.stringify({counts,changedByTeam,bytes:Buffer.byteLength(output)}));
if(process.argv.includes('--write'))fs.writeFileSync(target,output);
else assert(fs.readFileSync(target,'utf8').replace(/\r\n/g,'\n')===output,'Unexpected game roles. Review sources and rebuild with --write.');
