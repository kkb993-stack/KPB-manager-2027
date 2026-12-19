'use strict';
// Matched player-seasons, opening years only. Keep missing players and low
// playing time in the coverage report, not in a rate comparison with no sample.
const fs=require('node:fs'),assert=require('node:assert/strict');
const [root='public/dynasty8',count='4',offset='0',range='2001-2025',mode='report']=process.argv.slice(2);
const read=name=>fs.readFileSync(root+'/'+name,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
assert.equal(files.pop(),'app.js');
function run(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const [start,stop]=range.split('-').map(Number);
 const rows=[];
 const mean=a=>a.length?sum(a,x=>x)/a.length:0;
 for(let y=start;y<=stop;y++){
  const records=Object.entries(baseline[y]).filter(([k,r])=>k[0]==='b'?r[5]>=300:r[4]>=90||r[5]+r[6]>=19).map(([k,v])=>({id:k.slice(1),y,bat:k[0]==='b',v,m:[],u:0}));
  for(let n=1;n<=Number(count);n++){
   seed=n+Number(offset)+y*5000;yr=y;sel='HH';eraChoice=2;initial();doAuto();playYear();
   const byId=new Map(Object.values(S.teams).flat().map(p=>[identityKey84(p),p]));
   for(let a of records){
    const p=byId.get(a.id),h=p?.last;
    if(!h||a.bat===P(p))continue;
    a.u++;a.name=p.name;a.pos=p.pos;a.foreign=!!p.foreign;
    if((a.bat?h.pa<170:h.ip<34))continue;
    a.m.push(a.bat?[h.avg,h.hr*500/h.pa,h.pa,h.ops,h.war,h.hr,h.sb,h.bb,p.ov]:[h.era,h.k,h.g,h.ip,h.war,h.w,h.sv,h.hold,p.ov])
   }
  }
  for(let a of records){
   const p=master.get(a.id),v=a.v;
   const expected=a.bat?[v[1],v[2]*500/v[5],v[5],null,null,v[2]]:[v[3],v[4],v[0],null,null,v[1],v[5],v[6]];
   const m=a.m.length?a.m[0].map((_,i)=>mean(a.m.map(r=>r[i]))):null;
   rows.push({y,id:a.id,name:a.name||p?.[1],kind:a.bat?'B':v[5]+v[6]>=19?'R':'P',pos:a.pos,foreign:!!p?.[3],expected,m,n:a.m.length,roster:a.u})
  }
 }
 const round=n=>Number(n.toFixed(4));
 const report={count:+count,offset:+offset,range};
 const score=(z,i)=>{
  const a=z.map(r=>r.expected[i]),b=z.map(r=>r.m[i]),x=mean(a),y=mean(b);
  const sd=(r,v)=>Math.sqrt(mean(r.map(q=>(q-v)**2)));
  return [x,y,mean(a.map((v,j)=>Math.abs(b[j]-v))),sd(a,x),sd(b,y),mean(a.map((v,j)=>(v-x)*(b[j]-y)))/(sd(a,x)*sd(b,y)||1)].map(round)
 };
 for(let kind of ['B','P','R']){
  const all=rows.filter(x=>x.kind===kind),z=all.filter(x=>x.n>=+count/2);
  const sample=(i,f)=>z.slice().sort((a,b)=>f*(b.m[i]-b.expected[i]-a.m[i]+a.expected[i])).slice(0,7).map(x=>[x.name,x.y,round(x.expected[i]),round(x.m[i])]);
  const top=z.filter(x=>kind==='B'?x.expected[5]>=25:x.expected[0]<3.25);
  const fields=kind==='B'?{avg:0,power500:1,pa:2,hr:5}:kind==='P'?{era:0,k:1,g:2,w:5}:{era:0,k:1,g:2,sv:6,hold:7};
  const calc=m=>Object.fromEntries(Object.entries(fields).map(([k,i])=>[k,score(m,i)]));
  report[kind]={rows:all.length,roster:all.filter(x=>x.roster>=+count/2).length,sufficient:z.length,top:top.length,main:calc(z),stars:calc(top),low:sample(kind==='B'?1:0,-1),high:sample(kind==='B'?1:0,1)};
 }
 console.log(JSON.stringify(report));
 if(mode==='rows')console.log(JSON.stringify(rows))
}
new Function('document','assert','count','offset','range','mode',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+run.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,count,offset,range,mode);
