'use strict';
// All sides use 0 = L, 1 = R, 2 = unknown (switch until the matchup).
// Components are hits/AB, BB/PA, HR/H and SO/PA, in that order.
// Pooled differences (left opposition minus right) from 2023-26.
// The priors retain handedness but no specific player's future record.
const sidePrior90={
 p:[[.0004,-.0085,-.0486,-.0061],[.0155,.0136,-.0252,-.0179]],
 b:[[-.003,-.0064,-.0146,.0085],[.0092,.0157,.0067,-.0012],[-.0124,.0038,-.0102,-.0136]]
};
function sideInfo90(p){
 const arm=P(p),kind=arm?'p':'b';
 const id=p.replay?null:importId87(p);
 const h=id&&biographic87(p).hand;
 const label=h?.[arm?0:2];
 const hand=label==='좌'?0:label==='우'?1:2;
 const flip=!arm&&label==='양';
 const base=sidePrior90[kind][hand<2||flip?hand:3];
 if(!base)return {hand};
 const prior=base.slice();
 const checked=id&&(!p.editor85||p.editor85.restored);
 const end=Math.min(2026,S.y);
 const sides=[Array(11).fill(0),Array(11).fill(0)];
 const mix=Array.from({length:10},()=>Array(8).fill(0));
 const lgMix=Array.from({length:10},()=>Array(8).fill(0));
 let n=0;
 for(let y=end;y>=Math.max(S.y-2,2023)&&checked;y--){
  const lg=relayYears90[y],a=lg?.[kind+'Data'][id];if(!a)continue;
  const w=[1,.54,.28][S.y-y];
  // Do not apply a different registered batting side to this profile.
  if(!arm&&((y===2026&&handChange87[id])||handedness87.get(id))?.[2]!==label)continue;
  for(let j=0;j<2;j++)for(let k=0;k<11;k++)sides[j][k]+=w*a[j+1][k];
  for(const r of a[0]){
   n+=w*r[1];
   for(let k=1;k<8;k++)mix[r[0]][k]+=w*r[k]
  }
  // Weight league baselines by the player's exposure in each year.
  const scale=w*sum(a[0],r=>r[1])/sum(lg.mix,r=>r[1]);
  for(const r of lg.mix)for(let k=1;k<8;k++)lgMix[r[0]][k]+=scale*r[k]
 }
 const [L,R]=sides,rate=[2,6,5,7],den=[1,0,2,0];
 const gap=prior.map((v,j)=>{
  const d=den[j],r=rate[j];
  if(!L[d]||!R[d])return v;
  const amount=L[d]*R[d]/(L[d]+R[d]);
  const confidence=amount/(amount+[92,90,53,74][j]);
  const diff=L[r]/L[d]-R[r]/R[d],limit=[.08,.055,.13,.09][j];
  return clamp(v+(diff-v)*confidence,-limit,limit)
 });
 // Centre against an ordinary blend of opponents instead of moving every PA.
 const expected=arm?.496:.272;
 const left=(L[0]+210*expected)/(L[0]+R[0]+210);
 const profile={hand,flip,left,gap};
 if(n<20)return profile;
 // Pitch type shares are measured on all valid pitches. Success rates refer
 // only to plate appearances ending on that pitch. No fabricated BIP data.
 if(arm){
  profile.mix=mix.map((r,i)=>(r[1]-lgMix[i][1])/(n+175));
 }else{
  const a=sum(mix,r=>r[5]),b=sum(mix,r=>r[3]);
  if(a>=20&&b){
   const avg=sum(mix,r=>r[6])/a,so=sum(mix,r=>r[4])/b;
   const gAvg=sum(lgMix,r=>r[6])/sum(lgMix,r=>r[5]),gSO=sum(lgMix,r=>r[4])/sum(lgMix,r=>r[3]);
   profile.contact=mix.map((r,i)=>{
    const g=lgMix[i];if(!g[5])return 0;
    return clamp((r[6]-r[5]*(avg+g[6]/g[5]-gAvg))/(r[5]+105),-.072,.072)
   });
   profile.miss=mix.map((r,i)=>{
    const g=lgMix[i];if(!g[3])return 0;
    return clamp((r[4]-r[3]*(so+g[4]/g[3]-gSO))/(r[3]+80),-.08,.08)
   })
  }
 }
 return profile
}
function versus90(bat,arm){
 const b=bat.info90,p=arm.info90;
 const ph=p?.hand??2,bh=b?.flip&&ph<2?1-ph:b?.hand??2;
 const result={ph,bh,h:0,w:0,r:0,k:0};
 if(S.sideOff90)return result;
 if(ph<2&&bh<2&&b.gap&&p.gap){
  const l=(1-ph-b.left)*.74,r=(1-bh-p.left)*.66;
  result.h=l*b.gap[0]+r*p.gap[0];
  result.w=l*b.gap[1]+r*p.gap[1];
  result.r=l*b.gap[2]+r*p.gap[2];
  result.k=l*b.gap[3]+r*p.gap[3]
 }
 if(b?.contact&&p?.mix&&!S.mixOff90){
  let h=0,k=0;
  for(let i=0;i<p.mix.length;i++){
   h+=p.mix[i]*b.contact[i];
   k+=p.mix[i]*b.miss[i]
  }
  result.h+=clamp(h,-.012,.012);
  result.k+=clamp(k,-.018,.018)
 }
 return result
}
// The same PA is charged exactly once to both season lines, including mid-game
// replacements. An unknown hand never becomes a left/right observation.
function recordSide90(h,side,event){
 const row=(h.vs90??={})[side]??=Array(11).fill(0);
 row[0]++;
 if(event===6||event>=8){row[event]++;return}
 row[1]++;
 if(event===7)row[7]++;
 else if(event>0){
  row[2]++;if(event>1)row[event+1]++
 }
}
