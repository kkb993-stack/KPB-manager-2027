'use strict';
// node tests/simulation/pay89.cjs [root] [careers] [seed offset] [both|new|career]
const fs=require('node:fs'),assert=require('node:assert/strict');
const [root='public/dynasty8',n='2',offset='91',mode='both']=process.argv.slice(2);
const read=f=>fs.readFileSync(root+'/'+f,'utf8');
const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(){
 save=()=>{};
 let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const fields='n pay fa guarantee maxSalary base salaryRate top10 top30 budget cash debt over openOver low subfloor faMean market gap'.split(' ');
 for(const series of ['new','career']){
  if(mode!=='both'&&mode!==series)continue;
  const rows={};
  for(let i=0;i<n;i++){
   for(let y=2001;y<=2026;y++){
    if(series==='new'||y===2001){yr=y;sel=['SS','HH','BE','LG','SK','LT','HT'][i%7];seed=offset+i;eraChoice=2;initial(true)}
    else rollover();
    const open=finances();
    const totalFA=S.free.filter(p=>p.group).length;
    doAuto();assert(draft().done);
    assert(playYear());assert.equal(S.y,y);
    const players=Object.values(S.teams).flat().filter(p=>!p.foreign);
    const a=players.filter(p=>p.draftYear!==y).sort((p,q)=>q.salary-p.salary);
    const fa=a.filter(p=>p.deal?.group&&p.deal.y+p.deal.years>y);
    const newFA=fa.filter(p=>p.deal.y===y);
    const rest=a.filter(p=>!fa.includes(p)),s=(r)=>sum(r,p=>p.salary);
    const f=ids().map(t=>finances(t));
    const wage=target[y][0]/10000,pay=s(a);
    const metrics=[
     a.length,pay/a.length,fa.length,s(fa)/ids().length,a[0].salary,
     s(rest)/rest.length,pay/a.length/(target[y][1]/10000),
     s(a.slice(0,10*ids().length))/pay,s(a.slice(0,30*ids().length))/pay,
     avg(f.map(x=>x.max)),avg(f.map(x=>x.cash)),f.filter(x=>x.cash<-.01).length,
     f.filter(x=>x.over>0).length,+(open.cash<-.01),players.filter(p=>p.salary<=wage+.0001).length,
     players.filter(p=>p.salary<e(wage)).length,newFA.length?s(newFA)/newFA.length:0,totalFA,
     ids().filter(t=>S.teams[t].filter(x=>x.foreign&&!x.asia).length<forLimit(t)).length
    ];
    assert.equal(fields.length,metrics.length);
    const items=rows[y]??=Array(metrics.length).fill(0);
    metrics.forEach((v,j)=>{assert(Number.isFinite(v),fields[j]+' '+y);items[j]+=v/n})
   }
  }
  const result=Object.fromEntries(Object.entries(rows).map(([y,a])=>[y,a.map(v=>+v.toFixed(4))]));
  console.log(JSON.stringify({series,n,offset,fields,result}))
 }
 function e(wage){return wage-.0001}
}
const target={"2001":[1500,4835],"2002":[1500,5748],"2003":[1500,6550],"2004":[1800,7129],"2005":[2000,7177],"2006":[2000,8058],"2007":[2000,8472],"2008":[2000,7972],"2009":[2000,8417],"2010":[2400,8687],"2011":[2400,8704],"2012":[2400,9441],"2013":[2400,9496],"2014":[2400,10638],"2015":[2700,11247],"2016":[2700,12656],"2017":[2700,13883],"2018":[2700,15026],"2019":[2700,15065],"2020":[2700,14448],"2021":[3000,12273],"2022":[3000,15259],"2023":[3000,14648],"2024":[3000,15495],"2025":[3000,16071],"2026":[3000,17536]};
new Function('document','assert','n','offset','mode','target',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+n,+offset,mode,target);
