'use strict';
// Use historical workload as a weak prior. A demoted first-team regular
// can get a full workload here even if his real farm stay was brief.
function farmLeague87(y){
 const data=typeof farmRecent87!=='undefined'?farmRecent87:{};
 const last=Math.min(y,2026);
 return farmPriors87[y]||{...farmPriors87[2021],...data[last]}
}
function farmProfile87(p,y){
 if(p.replay||p.editor85&&!p.editor85.restored||y<2000||y>2022)return;
 const arm=P(p),rows=(arm?farmArm87:farmBat87)[identityKey84(p)];
 if(!rows)return;
 const digits='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
 let a=0,b=0,size=0,total=0;
 for(let i=0;i<rows.length;i+=4){
  const year=2000+digits.indexOf(rows[i]),dx=year-y;
  if(Math.abs(dx)>1||year<(p.draftYear||0))continue;
  const w=!dx?1:.28;
  a+=w*(digits.indexOf(rows[i+1])-32)/(arm?6:240);
  b+=w*(digits.indexOf(rows[i+2])-32)/(arm?6:530);
  size+=w*digits.indexOf(rows[i+3])*(arm?2.5:7.5);total+=w
 }
 if(!total)return;
 return {a:a/Math.max(1,total),b:b/Math.max(1,total),size:size/total,trust:Math.min(1,total)}
}
function farmLine87(p,roll,t){
 const lg=farmLeague87(S.y),arm=P(p),prior=farmProfile87(p,S.y);
 const limit=S.data88&&farmGames88[S.y]?.[t]||lg.g;
 const target=arm?lg.ip:lg.pa*.962,load=roll('load'),starter=p.pos==='SP';
 const opportunity=clamp(1+(p.ov-58)*.015,.7,1.26);
 const use=target*(.18+1.73*load**1.18)*opportunity*(arm?(starter?1.43:.81):1);
 const size=prior?use+(prior.size-use)*prior.trust*.3:use;
 const quality=clamp(p.ov-(arm?61.3:60.9),-19,22)*(prior?.6:1)+(roll('form')-.5)*17;
 const shift=prior?.a||0,skill=prior?.b||0;
 if(arm){
  const ip=clamp(Math.round(size),2,Math.round(limit*(starter?1.48:.85)));
  const k9=clamp(lg.k9+quality*.127+skill+(roll('miss')-.5)*2.7,1,16);
  const era=clamp(lg.era-quality*.133+shift+(roll('allow')-.5)*2.8,.3,14);
  const g=clamp(Math.round(ip/(starter?4.8:1.28)),1,Math.ceil(limit*.72));
  const er=Math.floor(ip*era/9+roll('round'));
  return {g,ip,er,k:Math.round(ip*k9/9),era:+(9*er/ip).toFixed(2)}
 }
 const pa=clamp(Math.round(size),5,Math.floor(limit*4.6));
 const g=clamp(Math.ceil(pa/(2.3+roll('order')*1.8)),1,limit);
 const ab=Math.round(pa*lg.ab),avg=clamp(lg.avg+quality*.0037+shift+(roll('contact')-.5)*.069,.095,.47);
 const h=Math.round(ab*avg);
 const hr=clamp(lg.hr-.00055+quality*.001+skill+(roll('slug')-.5)*.033,0,.12);
 return {g,pa,ab,h,avg:h/ab,hr:Math.min(h,Math.floor(pa*hr+roll('round')))}
}
function farmDevelopment87(p,h){
 const f=h.farm86,lg=farmLeague87(h.y);
 if(!f||p.age>27)return 0;
 if(f.ip)return clamp((lg.era-f.era)*.35+(9*f.k/f.ip-lg.k9)*.27,-1,1)*f.ip/(f.ip+25);
 if(f.pa)return clamp((f.avg-lg.avg)*11+(f.hr/f.pa-lg.hr)*15,-1,1)*f.pa/(f.pa+110);
 return 0
}
