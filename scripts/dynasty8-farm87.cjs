'use strict';
// node scripts/dynasty8-farm87.cjs <Yagongso profile.xlsx> <bat.xlsx> <pitch.xlsx> [--write]
// One shared edition only. Requires bsdtar (tar.exe on Windows). Read-only, no network.
const assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process'),fs=require('node:fs');
function sheet(path,index=1){
 const part=name=>execFileSync(process.platform==='win32'?'tar.exe':'bsdtar',['-xOf',path,'xl/'+name+'.xml'],{encoding:'utf8',maxBuffer:128*1024*1024});
 const raw=part('worksheets/sheet'+index),strings=Array.from(part('sharedStrings').matchAll(/<si>([\s\S]*?)<\/si>/g),m=>m[1].replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim());
 let rows=[];
 for(const [,line] of raw.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)){
  let row=[];
  for(const [,key,col,body] of line.matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){
   const value=body?.match(/<v>([^<]*)<\/v>/)?.[1];if(value==null)continue;
   let n=0;for(let c of key)n=n*26+c.charCodeAt(0)-64;
   row[n-1]=col.includes('t="s"')?strings[+value]:value
  }
  if(row.length)rows.push(row)
 }
 return rows
}

const root='public/dynasty8/',read=file=>fs.readFileSync(root+file,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]).filter(x=>!['app.js','farmBio87.js','farmPriors87.js'].includes(x));
const {classes,people,events83,birth83,bio82}=vm.runInNewContext('const farmKeys87=new Set();\n'+files.map(read).join('\n')+'\n;({classes,people,events83,birth83,bio82})',{document:{addEventListener(){}}});
const paths=process.argv.slice(2,5);
const [profiles,bats,arms]=['5375ea90b5c068209d2e0a2752c3f84172cad098375003bbd701a2b9eb56ad1b','a00efea9de3721eda4f0328361bcb8e83ba7be7e4b9bc36a48faefb9f89ef084','7c264da519d77c69c00b65b67fad5cf5fbc46867d4183dd7173d03ee6eff9c91'].map((hash,i)=>{
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(paths[i])).digest('hex'),hash);
 return sheet(paths[i]).slice(1)
});
assert.deepEqual([profiles.length,bats.length,arms.length],[5236,10123,7535]);
const byId=new Map(),duplicate=new Set();
for(const z of profiles){
 const id=String(+z[0]);
 if(byId.has(id))duplicate.add(id);
 byId.set(id,z)
}
for(const id of duplicate)byId.delete(id);
const clubs={'삼성':'SS','KIA':'HT','해태':'HT','롯데':'LT','LG':'LG','두산':'BE','한화':'HH','SK':'SK','히어로즈':'WO','넥센':'WO','키움':'WO','현대':'HD','KT':'KT','NC':'NC'};
const used=new Set(Object.values(classes).flat().map(x=>x[5]).filter(Boolean).concat(Object.values(events83).map(x=>x[2])));
const major=new Map(people.map(z=>[z[0],z]));
const ages=[],links=[],ambiguous=[],examined=new Set(),sourceId=new Map();
for(const [id,name,b,f,r] of people){
 const profile=byId.get(id);
 if(!profile||name!==profile[1])continue;
 sourceId.set(id,id);
 const dob=+profile[5];
 if(!birth83[id]&&!bio82[id]?.[0]&&dob&&r[0][0]-dob>=17&&r.at(-1)[0]-dob<=46)ages.push([id,name,r[0][0],r[0][1],dob,b||0])
}
const priorNames={'67259':'문대원','68036':'최건','69204':'전창민','69508':'신용수'};
const schools={'진흥고':'광주진흥고','선린인고':'선린인터넷고','구미전공':'구미전자공고','제주관고':'제주관광산업고','제주산대':'제주산업대','광주일고':'광주제일고','상원고':'대구상원고','동성고':'광주동성고','포철고':'포항제철고','용마고':'마산용마고','군산상업고':'군산상고','재능대':'인천재능대','부경고-동아대':'동아대','(세계사이버대)':'세계사이버대','강릉영동대':'영동대'};
const canonical=s=>schools[normalize(s)]||normalize(s);
const normalize=s=>String(s||'').trim().replace(/광주광역시/,'광주').replace(/대학교$/,'대').replace(/고등학교$/,'고');
for(let y=2001;y<=2020;y++)for(const [i,[name,role,school,r,t,key]] of classes[y].entries()){
 const local='d'+y+'_'+i;
 if(key||events83[local])continue;
 const found=profiles.filter(z=>z[1]===name&&+z[19]===y&&clubs[z[20]]===t);
 if(found.length!==1)continue;
 const z=found[0],id=String(+z[0]),dob=+z[5],schoolOK=[z[16],z[17]].some(v=>v&&canonical(v)===canonical(school));
 const roundOK=r===0?/^(1차|신생팀 우선지명|해외파 특별지명)$/.test(z[21]):+z[22]===r;
 const existing=major.get(id);
 const collision=existing&&(existing[2]!==dob||existing[1]!==name&&priorNames[id]!==name||existing[4][0][0]<y);
 if(collision||duplicate.has(id)||!/^\d{4,5}$/.test(id)||used.has(id)||examined.has(id)||!schoolOK||!roundOK||!dob||y-dob<17||y-dob>25||birth83[id]&&birth83[id]!==dob){
  ambiguous.push([local,name,school,r,t,id,z[16],z[17],z[21],+z[22],dob,major.has(id),used.has(id)]);
  continue
 }
 examined.add(id);sourceId.set(id,id.length===4?local:id);
 links.push([y,i,name,school,r,t,id.length===4?null:id,dob])
}
// Some early profiles omit the draft cells. Require exact school and
// name, first recorded Futures club + age + matching position, and a
// unique class, profile and registration. Exclude ambiguous repeat picks.
const firstFarm=new Map();
for(const z of [...bats,...arms]){
 const id=String(+z[5]);
 if(byId.get(id)?.[2]!==z[0]||+z[10]<=0)continue;
 const current=firstFarm.get(id),y=+z[2],t=clubs[z[4]];
 if(!current||current.y>y)firstFarm.set(id,{y,t});
 else if(current.y===y&&t!==current.t)current.t=null
}
const roleNames={'투수':'SP','외야수':'OF','내야수':'IF','포수':'C'};
const reviewed=new Map(Object.entries({
 d2001_58:'71809',d2001_67:'75553',d2001_69:'75648',d2002_7:'76360',d2002_56:'76231',d2002_94:'72450',
 d2003_66:'77621',d2004_33:'74240',d2004_41:'74244',d2006_28:'76257'
}));
const secondary=[];
for(let y=2001;y<=2020;y++)for(const [i,[name,role,school,r,t,key]] of classes[y].entries()){
 const local='d'+y+'_'+i;
 if(key||events83[local]||links.some(z=>z[0]===y&&z[1]===i))continue;
 const match=profiles.filter(z=>z[1]===name&&[z[16],z[17]].some(s=>s&&canonical(s)===canonical(school)));
 if(match.length!==1)continue;
 const z=match[0],id=String(+z[0]),dob=+z[5],age=y-dob,first=firstFarm.get(id);
 if(z[19]||!first||first.t!==t||first.y<y||first.y>y+5||used.has(id)||examined.has(id)||duplicate.has(id)||
   !/^\d{5}$/.test(id)||birth83[id]&&birth83[id]!==dob||!dob||age<17||age>25||major.has(id)&&(reviewed.get(local)!==id||major.get(id)[1]!==name))continue;
 if(reviewed.get(local)!==id&&role!==roleNames[z[13]]||(/고$/.test(school)?age>21:age<19))continue;
 if(Object.values(classes).flat().filter(q=>q[0]===name&&canonical(q[2])===canonical(school)).length!==1)continue;
 examined.add(id);sourceId.set(id,id);
 links.push([y,i,name,school,r,t,id,dob]);
 secondary.push([local,name,id,first.y])
}
console.log('secondary',secondary.length);
if(process.argv.includes('--report'))console.log(JSON.stringify(secondary));
console.log(JSON.stringify({ages:ages.length,links:links.length,localOnly:links.filter(a=>!a[6]).length,ambiguous:ambiguous.length}));
if(process.argv.includes('--report'))console.log(JSON.stringify(ambiguous));
for(const [year,rows] of Object.entries(classes))for(const [i,row] of rows.entries()){
 const key='d'+year+'_'+i,id=events83[row[5]||key]?.[2]||row[5];
 const z=byId.get(id);
 if(z&&z[1]===row[0]&&(!birth83[id]||birth83[id]===+z[5]))sourceId.set(id,id)
}
const write=(file,s)=>{
 if(process.argv.includes('--write'))fs.writeFileSync(root+file,s.trim()+'\n');
 console.log(file,Buffer.byteLength(s))
};
const fmt=a=>a.map(z=>JSON.stringify(z)).join(',\n');
write('farmBio87.js',`'use strict';
// Derived by scripts/dynasty8-farm87.cjs. Preserve historical class keys.
const farmKeys87=new Set();
{
 const occupied=new Set([...Object.values(classes).flat().map(row=>row[5]),...Object.values(prospectIds84).map(e=>e[2]),'51817','71851','71564','71565','77463']);
 const records=new Map(people.map(z=>[z[0],z]));
 for(const [id,name,y,t,birth,b] of [
${fmt(ages)}
 ]){
  const z=records.get(id);
  if(!z||z[1]!==name||z[4][0][0]!==y||z[4][0][1]!==t||(z[2]||0)!==b||birth83[id])continue;
  birth83[id]=birth;z[2]=birth
 }
 for(const [y,i,name,school,r,t,id,birth] of [
${fmt(links)}
 ]){
  const key='d'+y+'_'+i,row=classes[y]?.[i];
  if(!row||row[0]!==name||row[2]!==school||row[3]!==r||row[4]!==t||row[5]||
     prospectIds84[key]||id&&occupied.has(id)||birth83[id||key]&&birth83[id||key]!==birth)continue;
  if(id){prospectIds84[key]=[name,school,id];occupied.add(id)}
  birth83[id||key]=birth;farmKeys87.add(key)
 }
}
function earlierName87(id,name){
 return ({'67259':'문대원','68036':'최건','69204':'전창민','69508':'신용수','54394':'송진형','78366':'민성기','79764':'장민제','62537':'윤여운','78413':'김동현'})[id]===name&&!!name
}`);
const league={},letters='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
const enc=x=>letters[Math.max(0,Math.min(63,Math.round(x)))];
for(const arm of [false,true]){
 const rows=new Map(),data={};
 for(const z of arm?arms:bats){
  const y=+z[2];if(y<2000||y>2021||z[3]&&+z[3]!==0)continue;
  const id=String(+z[5]),key=id+'/'+y;
  const line=arm?[+z[23],+z[23],+z[36],+z[34]]:[+z[11],+z[12],+z[14],+z[17]];
  assert(line.every(n=>Number.isFinite(n)&&n>=0));
  if(rows.has(key)){
   const prev=rows.get(key);
   if(key==='69055/2020'){assert.deepEqual(line,prev.line);continue}
   assert.equal(key,'67363/2021');assert.equal(z[0],prev.z[0]);
   line.forEach((v,i)=>line[i]+=prev.line[i])
  }
  rows.set(key,{id,y,line,z})
 }
 let linked=0;
 for(let y=2000;y<=2021;y++){
  const sample=[...rows.values()].filter(q=>q.y===y),sum=i=>sample.reduce((s,q)=>s+q.line[i],0);
  const total=sum(0),avg=sum(2)/sum(1)*(arm?9:1),rate=sum(3)/total*(arm?9:1);
  const workload=total/sample.filter(q=>q.line[0]>0).length;
  const m=league[y]??={};
  const trim=x=>+x.toFixed(5);
  Object.assign(m,arm?{ip:trim(workload),era:trim(avg),k9:trim(rate)}:
   {pa:trim(workload),avg:trim(avg),hr:trim(rate),ab:trim(sum(1)/total),g:Math.max(...sample.map(q=>+q.z[7]))});
  for(const {id,z,line:[size,denom,a,b]} of sample){
   const p=byId.get(id),pid=sourceId.get(id);
   if(!pid||!p||p[2]!==z[0]||!size||!denom||y-+p[5]<16||y-+p[5]>46)continue;
   const delta=(a*(arm?9:1)-avg*denom)/(denom+(arm?22:85));
   const delta2=(b*(arm?9:1)-rate*size)/(size+(arm?18:110));
   data[pid]=(data[pid]||'')+enc(y-2000)+enc(32+delta*(arm?6:240))+enc(32+delta2*(arm?6:530))+enc(size/(arm?2.5:7.5));
   linked++
  }
 }
 console.log({arm,unique:rows.size,linked,players:Object.keys(data).length});
 const content=Object.keys(data).map(k=>JSON.stringify(k)+':'+JSON.stringify(data[k])).join(',\n');
 write(arm?'farmArm87.js':'farmBat87.js',`'use strict';
// Seasonal rate deviations after regression to the Futures league mean.
const ${arm?'farmArm87':'farmBat87'}={
${content}
};`)
}
write('farmPriors87.js',`'use strict';
// Season totals weighted by AB, PA and innings respectively.
const farmPriors87=${JSON.stringify(league,null,1)};`);
// Optional verified 2026 snapshot of player metadata. Only basic
// handedness and a single school for domestic alumni lookup are used.
if(process.argv.includes('--players')){
 const file=process.argv[process.argv.indexOf('--players')+1];
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),'2dc0bbd18621c816d816723219db00457c799301739519769687e2cf89f58a73');
 const latest=JSON.parse(fs.readFileSync(file,'utf8'));
 const hand={},academy={},changes={};
 for(const [id,pid] of sourceId){
  const z=byId.get(id);
  if(!z||birth83[id]&&birth83[id]!==+z[5])continue;
  if(z[10]&&z[12])hand[pid]=z[10]+(+z[11]?'언':'투')+z[12]+'타';
  const m=major.get(id);
  if(m&&!m[3]&&m[1]===z[1]&&z[16]&&/^[가-힣]{2,10}고$/.test(z[16]))academy[pid]=z[16]
 }
 for(const [id,z] of Object.entries(latest)){
  const f=z.position?.match(/\(([좌우][투언][좌우양]타)\)/)?.[1];
  if(!f||!z.name||String(z.playerId)!==id)continue;
  if(birth83[id]&&z.birth&&birth83[id]!==+z.birth.slice(0,4))continue;
  if(hand[id]&&hand[id]!==f)changes[id]=f;
  else hand[id]=f;
  const high=z.career?.split('-').find(x=>/^[가-힣]{2,10}고$/.test(x));
  if(high&&!academy[id])academy[id]=high
 }
 hand['51817']='좌투좌타';academy['51817']='부산고';
 const group=d=>{
  const out={};for(const [id,q] of Object.entries(d))(out[q]??=[]).push(id);
  return Object.entries(out).map(([s,a])=>JSON.stringify(s)+':'+JSON.stringify(a.join(' '))).join(',\n')
 };
 console.log({hands:Object.keys(hand).length,changes:Object.keys(changes).length,schools:Object.keys(academy).length});
 write('handData87.js',`'use strict';
// Derived from the two dated editions listed in docs/team/farm87.md.
const handGroups87={
${group(hand)}
};
const handChange87=${JSON.stringify(changes)};
const academyGroups87={
${group(academy)}
};`)
}
