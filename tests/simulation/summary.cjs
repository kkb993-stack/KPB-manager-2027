// Feed the JSONL output from run.cjs here via stdin or pass a path.
const fs=require("node:fs");
const files=process.argv.length>2?process.argv.slice(2):[0];
const runs=files.flatMap(file=>fs.readFileSync(file,"utf8").trim().split("\n").map(s=>JSON.parse(s)));
const sum=(rows,key)=>rows.reduce((v,p)=>v+(p[key]||0),0);
const round=x=>Math.round(x*100)/100;
const mean=(r,k)=>round(sum(r,k)/r.length);
const pct=(r,f)=>round(100*r.filter(f).length/r.length);
const quant=(r,k,q)=>r.map(p=>p[k]).sort((a,b)=>a-b)[Math.floor((r.length-1)*q)];
const stats=r=>Object.fromEntries(["g","pa","hr","bb","war","ov","delta","gs","ip"].map(k=>[k,mean(r,k)]));
const rows=(r)=>({n:r.length,...stats(r),...(r.every(p=>p.pa!=null)&&sum(r,"pa")?
  {hr600:round(600*sum(r,"hr")/sum(r,"pa")),bb600:round(600*sum(r,"bb")/sum(r,"pa"))}:{}),
  injured:pct(r,p=>p.injury>0),inj:mean(r,"injury")});
const by=(r,k)=>Object.fromEntries(Object.entries(Object.groupBy(r,k)).map(([v,g])=>[v,rows(g)]));
for(const [y,g] of Object.entries(Object.groupBy(runs,x=>x.y))){
  for(const {rows} of g)for(const club of Object.values(Object.groupBy(rows,p=>p.team))){
    for(let p of club) p.hasC=club.some(x=>x.pos==="C");
  }
  const a=g.flatMap(x=>x.rows), m=a.filter(p=>p.team===g[0].t);
  const b=a.filter(p=>p.pa!=null), s=b.filter(p=>p.assigned), arms=a.filter(p=>p.gs!=null);
  const detail={};
  for(const [id,r] of Object.entries(Object.groupBy(m.filter(p=>p.assigned ||
    ["이승엽","추신수","최정","한유섬","채태인","이대호"].includes(p.name)),p=>p.id))){
    if(r.length<20)continue;
    let p=r[0];
    detail[p.name+" "+id]={...rows(r),pos:p.pos,roles:Object.fromEntries(Object.entries(Object.groupBy(r,p=>p.role)).map(([k,v])=>[k,v.length])),
      age:p.age,dur:p.dur,eye:p.eye,slug:p.slug,
      paCut:pct(r,p=>p.pa>=Math.round(3.1*(y==2001?133:144))),
      q10_50_90:Object.fromEntries(["pa","hr","bb","war"].map(k=>[k,[.1,.5,.9].map(q=>quant(r,k,q))])),
      hr30:pct(r,p=>p.hr>=30),bb80:pct(r,p=>p.bb>=80)};
  }
  const c=s.filter(p=>p.role==="C"), sp=arms.filter(p=>p.assigned&&p.role==="SP");
  let result={n:g.length,teams:g.flatMap(x=>x.standings).length,
    league:{cMismatch:pct(c,p=>p.pos!=="C"),cNaturalAvailable:pct(c,p=>p.pos!=="C"&&p.hasC),
    spMismatch:pct(sp,p=>p.pos!=="SP"),defPenalty:pct(s,p=>p.penalty>0),qualified:round(b.filter(p=>p.pa>=Math.round(3.1*(y==2001?133:144))).length/g.length),
    hr30:round(b.filter(p=>p.hr>=30).length/g.length),bb80:round(b.filter(p=>p.bb>=80).length/g.length),
    hrPct:round(100*sum(b,"hr")/sum(b,"pa")),bbPct:round(100*sum(b,"bb")/sum(b,"pa")),
    maxPa:mean(g.map(x=>({v:Math.max(...x.rows.map(p=>p.pa||0))})),"v"),
    starters:rows(s),pitchers:rows(sp),relievers:rows(arms.filter(p=>p.assigned&&p.role!=="SP")),
    health:by(s,p=>p.dur<=20?"0..20":p.dur>=80?"80..100":"21..79"),
    growth:by(a,p=>p.age<26?"young":p.age<32?"mid":p.age<35?"late":"old"),
    youth:by(a.filter(p=>p.age<26),p=>p.g?"played":"idle"),
    warByPos:by(s,p=>p.role)},detail};
  console.log(JSON.stringify({y,...result}));
}
