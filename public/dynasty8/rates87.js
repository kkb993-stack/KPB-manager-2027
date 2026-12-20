'use strict';
// Index the observed rates by the exact same season, player ID and discipline.
// Missing inputs stay missing. A ledger reordering requires rebuilding the index.
const rateBook87=new Map();
function yearBook87(y){
 if(rateBook87.has(y))return rateBook87.get(y);
 const lg=leagueRates87[y],table=new Map();
 if(!lg||!baseline[y])return table;
 const keys=Object.keys(baseline[y]).sort();
 const order=keys.join('/').split('').reduce((s,c)=>(Math.imul(31,s)+c.charCodeAt(0))>>>0,0);
 if(order!==lg.order)return table;
 const alphabet='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
 const raw={b:batRates87[y],p:armRates87[y]},offset={b:0,p:0};
 for(const key of keys){
  const type=key[0],book=raw[type],i=offset[type];
  if(!book)continue;
  const row={};
  const read=(k,j,units=1,bias=0,single=false)=>{
   const x=alphabet.indexOf(book[i+j]),z=single?0:alphabet.indexOf(book[i+j+1]);
   if(x>=0&&z>=0)row[k]=((single?x:64*x+z)-bias)/units
  };
  if(type==='b'){
   read('obp',0,1000);read('br',2,10);read('kr',4,10);read('babip',6,1000);
   read('sb600',8);read('stealSuccess',10,50,0,true);offset.b+=11
  }else{
   read('kbb',0,10,1000);read('oppAvg',2,1000);read('startShare',4,50,0,true);
   read('qsShare',5,50,0,true);read('strikePct',6,10);offset.p+=8
  }
  table.set(key,row)
 }
 if(raw.b.length!==offset.b||raw.p.length!==offset.p)return new Map();
 rateBook87.set(y,table);return table
}
function extraRecord87(id,y,pitch){
 const data=typeof ledgerLine87==='function'?ledgerLine87(id,y,pitch):{};
 const more=yearBook87(y).get((pitch?'p':'b')+id);
 const h={...(!pitch&&typeof runningHistory90==='function'?runningHistory90(id,y):{}),...data,...more,...(typeof archiveLine86==='function'?archiveLine86(id,y,pitch):{})};
 const lg=leagueRates87[y];
 if(!pitch&&h.obp!=null&&h.slg!=null&&lg){
  h.ops=Math.round((h.obp+h.slg)*1000)/1000;
  h.opsPlus=Math.round(100*(h.obp/lg.obp+h.slg/lg.slg-1))
 }
 return h
}
function loggedPitchRole87(h){
 if(h.startShare!=null)return h.startShare>=.5?'SP':['RP','CL','SU','LR','MR'].includes(h.role)?h.role:'RP';
 if(h.g>0&&h.sv+h.hold>=Math.ceil(h.g*.25))return 'RP';
 return h.role
}
function openingRole87(p,y){
 if(!baseline[y]||S.y!==y+1)return p.pos;
 const id=identityKey84(p),a=baseline[y]['p'+id],b=baseline[y]['b'+id];
 if(!a||!P(p)&&b?.[5]>=a[0])return p.pos;
 const {startShare}=extraRecord87(id,y,true);
 return loggedPitchRole87({role:P(p)?p.pos:'RP',startShare,g:a[0],sv:a[5],hold:a[6]})
}
