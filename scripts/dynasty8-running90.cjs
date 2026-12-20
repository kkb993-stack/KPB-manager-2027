'use strict';
// Node 22.16+. Args: official-stat mirror SQLite, 2026 hitters.json,
// output directory, optional 2026 official runner rows with playerId.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const [source,batFile,dest,runnerFile]=process.argv.slice(2);
const db=new(require('node:sqlite').DatabaseSync)(source,{readOnly:true}),sql=s=>db.prepare(s).all();
const book={},unresolved=[];
let count=0,connected=0;
for(let y=2001;y<=2026;y++){
 const final=y===2026;
 const bat=final?JSON.parse(fs.readFileSync(batFile,'utf8')):sql('select a.*,b.GDP from kbo_hitting_basic1_'+y+' a inner join kbo_hitting_basic2_'+y+' b on a.Player_ID=b.Player_ID');
 const running=final?(runnerFile?JSON.parse(fs.readFileSync(runnerFile,'utf8')):[]):sql('select * from kbo_runner_basic_'+y);
 const players={},total=[0,0,0,0,0],seen=new Set();
 for(const a of bat){
  const id=a.Player_ID||a.playerId;
  assert(id&&!players[id]&&Number.isInteger(+a.GDP));
  players[id]=[+a.GDP];total[0]+=+a.GDP
 }
 for(const a of running){
  count++;
  const rows=bat.filter(b=>b.선수명===a.선수명&&b.팀명===a.팀명&&+b.G===+a.G&&(!a.playerId||String(a.playerId)===b.playerId));
  const line=[+a.SB,+a.CS,...(y>=2014?[+a.OOB,+a.PKO]:[])];
  assert(line.every(v=>Number.isInteger(v)&&v>=0));assert.equal(line[0]+line[1],+a.SBA);
  line.forEach((v,i)=>total[i+1]+=v);
  if(rows.length!==1){unresolved.push([y,a.선수명,a.팀명,a.G,line]);continue}
  const id=rows[0].Player_ID||rows[0].playerId;
  assert(!seen.has(id));seen.add(id);
  players[id].push(...line);connected++
 }
 if(y<2014)total[3]=total[4]=null;
 if(final){
  const official=[1045,904,309,377,60];
  if(running.length)assert.deepEqual(total,official);
  else total.splice(0,5,...official)
 }
 book[y]={total,players}
}
db.close();
console.log({count,connected,unresolved});
const items=Object.entries(book);
for(const [file,start,end] of [['runningEarly90',0,10],['runningMid90',10,18],['runningLate90',18,26]]){
 const prefix=start?'Object.assign(runBook90,':'const runBook90=';
 const txt="'use strict';\n// GDP, SB, CS, outs on bases and pickoffs. Missing fields are not zeros. docs/team/running90.md\n"+
  prefix+JSON.stringify(Object.fromEntries(items.slice(start,end)))+(start?')':'')+';\n';
 console.log(file,txt.length);
 fs.writeFileSync(path.join(dest,file+'.js'),txt)
}
