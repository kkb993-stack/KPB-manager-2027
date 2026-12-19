'use strict';
// The joining key is the verified real player ID. These rows are read only.
// No synthetic WAR, starters, holds or defensive positions are filled in.
const preHistory88=new Map();
function historicalClubs88(tag){
 return ({삼성:'SS',해태:'HT',빙그레:'HH',OB:'BE',MBC:'LG',청보:'HD',태평양:'HD',롯데:'LT',LG:'LG',쌍방울:'SB',한화:'HH',현대:'HD',두산:'BE'})[tag]
}
function olderRows88(id){
 const path=veteranData88[id];if(!path)return [];
 if(preHistory88.has(id))return preHistory88.get(id);
 const alpha='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',rows=[];
 const ratio=(n,d)=>d>0?n/d:null;
 for(let i=0;i<path.length;i+=24){
  const y=1982+alpha.indexOf(path[i]),club=alpha.indexOf(path[i+1]);
  const tag=archiveClubs88[club%32],arm=club>=32;
  const pair=j=>path[j]==='.'?null:64*alpha.indexOf(path[j])+alpha.indexOf(path[j+1]);
  const a=Array.from({length:11},(_,j)=>pair(i+2+j*2));
  const h={y,team:historicalClubs88(tag),archiveClub88:tag};
  if(arm){
   [h.g,h.w,h.l,h.sv,h.outs,h.h,h.hr,h.bb,h.k,h.er,h.bf]=a;
   h.unknownPitchRole=true;h.ip=h.outs/3;
   h.era=ratio(h.er*27,h.outs);h.whip=ratio(3*(h.h+h.bb),h.outs);
   h.strikePct=ratio(100*h.k,h.bf)
  }else{
   [h.g,h.pa,h.ab,h.h,h.hr,h.rbi,h.tb,h.bb,h.hbp,h.k,h.sf]=a;
   h.avg=ratio(h.h,h.ab);h.slg=ratio(h.tb,h.ab);
   h.obp=ratio(h.h+h.bb+h.hbp,h.ab+h.bb+h.hbp+h.sf);
   if(h.slg!=null&&h.obp!=null)h.ops=h.obp+h.slg
  }
  rows.unshift(Object.freeze(h))
 }
 preHistory88.set(id,Object.freeze(rows));
 return rows
}
function earlierYears88(p){
 if(!p||p.classYear||p.draftYear||p.replay)return [];
 const id=identityKey84(p),origin=master.get(id);
 if(!origin||origin[1]!==p.name&&!(typeof earlierName87==='function'&&earlierName87(id,p.name)))return [];
 return olderRows88(id).map(h=>({p,h,real:true}))
}
const years88={
 1998:[38180,33540,8745,891,13359,3163,6094,3967,26830],
 1999:[41508,36160,9995,1274,15951,3796,6650,5200,28219]
};
function veteranPrior88(id,arm,y){
 if(!years88[y]||!veteranData88[id])return;
 const h=olderRows88(id).find(h=>h.y===y&&!!h.unknownPitchRole===arm);
 if(!h)return;
 const [pa,ab,hits,hr,tb,bb,k,er,outs]=years88[y];
 if(arm){
  if(h.ip<2||!h.bf)return;
  return {g:h.g,size:h.ip,eye:h.bb/h.bf-bb/pa,strike:h.k/h.bf-k/pa,
   hitPower:9*h.hr/h.ip-27*hr/outs,er:clamp(h.era-27*er/outs,-5,7),close:h.sv/Math.max(h.g,12)}
 }
 if(h.pa>=8&&h.ab)return {g:h.g,size:h.pa,contact:h.avg-hits/ab,eye:h.bb/h.pa-bb/pa,
  strike:h.k/h.pa-k/pa,hitPower:h.hr/h.pa-hr/pa,iso:h.slg-h.avg-(tb-hits)/ab,onField:h.ab}
}
