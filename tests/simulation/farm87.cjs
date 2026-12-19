'use strict';
// node tests/simulation/farm87.cjs [samples per year] [seed offset]
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 assert(farmKeys87.size>=353);
 const seen=new Set();
 for(const key of farmKeys87){
  const [year,i]=key.slice(1).split('_'),[name,pos,school]=classes[year][i];
  const id=events83[key]?.[2]||key;assert(!seen.has(id));seen.add(id);
  S={y:+year,data87:true};
  const p=identify83({id:key,name,school,pos,classYear:+year});
  assert.equal(identityKey84(p),id);
  assert(p.age>=17&&p.age<=25||key==='d2008_40'&&p.name==='심세준'&&p.age===26||key==='d2015_49'&&id==='65548'&&p.name==='석지형'&&p.age===28);
  S={y:+year+2};const old={id:key,name,school,pos,draftYear:+year,age:21,history:[{}]};
  const before=JSON.stringify(old);identify83(old);assert.equal(JSON.stringify(old),before)
 }
 assert.equal(people.filter(([id,,b])=>!birth83[id]&&!bio82[id]?.[0]&&!b).length,0);
 const n=(m)=>Object.values(m).reduce((v,q)=>v+q.length/4,0);
 console.log('Futures',n(farmBat87),n(farmArm87),'draft profiles',seen.size);
 let total=0,match=0,report=[];
 for(let year=2001;year<=2026;year++){
  const lg=farmLeague87(year);
  let b=0,a=0,pa=0,ab=0,h=0,hr=0,ip=0,k=0,e=0,ob=0,oa=0;
  for(let j=1;j<=count;j++){
   seed=offset+j;yr=year;sel='HH';eraChoice=2;initial(true);doAuto();assert(playYear());
   for(const t of ids())for(const p of S.teams[t]){
    const s=p.last,f=s?.farm86;if(!f)continue;
    total++;if(farmProfile87(p,year))match++;
    assert(f.g<=lg.g&&f.g>=0);assert(Number.isFinite(farmDevelopment87(p,s)));
    if(P(p)){
     assert(f.ip>=0&&f.k>=0&&f.era>=0&&f.ip<=Math.round(lg.g*1.48));
     ip+=f.ip;k+=f.k;e+=f.ip*f.era;oa+=p.ov;a++
    }else{
     assert(f.hr<=f.h&&f.h<=f.ab&&f.ab<=f.pa&&f.avg<=1&&f.avg>=0);
     pa+=f.pa;ab+=f.ab;h+=f.h;hr+=f.hr;ob+=p.ov;b++
    }
   }
  }
  assert(a*b>0);
  const metrics=[ob/b,oa/a,pa/b/lg.pa,ip/a/lg.ip,h/ab-lg.avg,hr/pa-lg.hr,e/ip-lg.era,9*k/ip-lg.k9];
  report.push(metrics);
  console.log(year,...metrics.map(n=>+n.toFixed(4)))
 }
 console.log(total,match,report[0].map((_,i)=>+(report.reduce((s,r)=>s+r[i],0)/report.length).toFixed(4)))
}
new Function('document','assert','count','offset',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+(process.argv[2]||4),+(process.argv[3]||0));
