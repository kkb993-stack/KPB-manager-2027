'use strict';
// Rate inputs come from regular season counts. Conversion from per-PA rates
// to runners-at-risk is estimated. Do not use later OOB/PKO as measured zeros.
function runningEnv90(y){
 if(!S.data90||S.basePathOld90)return {};
 const [gdp,sb,cs,oob,pko]=(runBook90[y]||runBook90[2026]).total;
 const [pa]=scores87[y-2001]||scores87.at(-1);
 const era=y<=2007?1.2:y<=2013?1.14:y<2019?1.09:y===2026?.99:1;
 return {
  dp90:gdp/pa*(y>=2019?10.17:y>=2014?10.6:10.91),
  sprinter90:sb/pa/.013*era,
  pct90:sb/(sb+cs),
  extraOut90:(oob?oob/pa:.009)*(y>=2019?11.12:10.02),
  pickoff90:(pko?pko/pa:.0015)*2.49,
  rush90:y<2008?.24:y<2014?.29:.32,
  move90:y<2019?.235:.19
 }
}
function pressure90(e){
 const p=e.x;
 if(!p||P(p)||p.replay||p.editor85&&!p.editor85.restored)return;
 const id=importId87(p),y=S.y;
 const a=runBook90[y],row=a?.players[id];
 if(!row)return;
 const pa=observed87(id,false,y)?.size;
 if(!pa)return;
 const [gdp,sb,cs]=row,[doubling,steals,caught]=a.total;
 const n=scores87[y-2001][0],r=doubling/n;
 // A full year's GDP count informs ground-ball risk. It cannot force a DP.
 e.dp90=clamp((gdp+210*r)/((pa+210)*r),.31,2.12);
 if(sb==null)return;
 const avg=(steals+caught)/n;
 const weight=pa/(pa+86);
 const intent=clamp(7.65*(sb+cs)/pa/avg,.2,51);
 e.legs+=weight*(intent-e.legs);
 e.take87=(sb+10*(e.take87??steals/(steals+caught)))/(sb+cs+10)
}
function attempt90(runner,env){
 const base=runner.legs*.009*(env.sprinter90||env.run||1);
 return env.sprinter90?Math.min(.76,base):base
}
function safe90(runner,env){
 const p=runner.take87??(.62+runner.legs*.014);
 return env.pct90?clamp(p*.75+env.pct90*.25-.012,.29,.95):p
}
// A runner who would stop can be thrown out trying for the extra base.
// With two outs, all other runs must already have crossed the plate.
function stretch90(env,bases,outs,next,j){
 if(outs>=3||j===2||next>=3||next===1&&bases[2])return false;
 return Math.random()<env.extraOut90*1.37
}
function runningHistory90(id,y){
 const line=runBook90[y]?.players[id];
 if(!line)return {};
 const [gdp,sb,cs,oob90,pko90]=line;
 return {gdp,sb,cs,oob90,pko90}
}
