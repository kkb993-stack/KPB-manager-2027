'use strict';
// Count a terminal pitch sequence for each plate appearance. This is a
// workload model, not a claim to know every count in a historical game.
// Conditional frequencies by outcome from the 2023-26 pitch ledger.
const countDraw90=countHist90.map((row,k)=>{
 const min=k===1?4:k===2?3:1;
 const n=sum(row.slice(min),v=>v),cdf=[];let count=0;
 for(let i=min;i<row.length;i++)cdf.push([i,(count+=row[i])/n]);
 return cdf
});
function paceTrait90(x){
 if(x.replay||x.editor85&&!x.editor85.restored)return 0;
 const k=P(x)?'p':'b',id=importId87(x);
 let n=0,amount=0;
 for(let i=0;i<3;i++){
  const q=pitchPace90[S.y-i]?.[k][id];if(q==null)continue;
  const w=[1,.40,.18][i];amount+=w*q;n+=w
 }
 return amount/(100*Math.max(n,1))
}
function countGamePitch90(bat,arm,event,adj){
 const b=bat.h,p=arm.h;
 // A separate deterministic stream keeps the at-bat result independent
 // of the pitch count. No player's ID is used to select an outcome.
 let z=(S.salt|0)^Math.imul(b.pa,0x64b37a11)^Math.imul(p.bf,0x395a1719)^Math.imul(S.y+p.g,0x2c1b3c6d);
 z=Math.imul(z^z>>>16,0x21f0aaad);z=Math.imul(z^z>>>15,0x735a2d97);z=(z^z>>>15)>>>0;
 const r=(z&65535)/65536;
 const kind=event===6?1:event===7?2:event===8?3:event===10?4:event===4?5:0;
 const delta=adj+(bat.tempo90||0)+(arm.tempo90||0);
 const draw=countDraw90[kind];
 let n=draw[0][0],i=0;
 while(i<draw.length-1&&r>draw[i][1]){i++;n++}
 // Do not turn a normal walk into fewer than four pitches or a K into two.
 if((z>>>16)<Math.abs(delta)*65536)n=Math.max(draw[0][0],n+Math.sign(delta));
 b.seen90=(b.seen90||0)+n;
 p.np90=(p.np90||0)+n;
 arm.gamePitches90=(arm.gamePitches90||0)+n
}
function finishStart90(arm){
 const h=arm.h,n=arm.gamePitches90||0;
 h.startNP90=(h.startNP90||0)+n;
 h.long90=Math.max(h.long90||0,n);
 if(n>=100)h.hundred90=(h.hundred90||0)+1
}
// Limits apply after a completed PA. Coach mode also accounts for quality,
// stamina, workload and the historical tolerance for longer outings.
// Keep the cap independent of the season RNG and the player's identity.
function suggestedLimit90(q){
 if(!q?.x||S.loosePitch90)return 0;
 const index=(S.salt|0)+Math.imul(q.h.gs||0,1619)+Math.imul(q.h.bf||0,317);
 const noise=((index%15)+15)%15-7;
 const a=S.y<2009?114:S.y<=2013?109:S.y<=2017?106:S.y<=2021?100:S.plainPitch90?94:93;
 const extra=clamp((q.val-72)*.38+(q.stamina-6)*.65,-8,8);
 // Deep starts and sustained workloads inform the automatic cap only.
 const profile=S.plainPitch90?null:armUsage87(q.x);
 const depth=profile?clamp((profile.size-124)*.14+(profile.length-5.55)*5,-4,13)*profile.start*profile.trust:0;
 return Math.round(a+noise+(S.plainPitch90?extra:Math.min(S.y>=2022?11:15,extra+depth)))
}
function pitchChange90(arm,side,inn,outs){
 if(arm!==side.starter||!side.startLimit90)return false;
 let target=side.startLimit90;
 if(!side.manual90){
  const er=arm.h.er-side.earnedBefore;
  if(inn>=7&&er<=1)target+=6;
  if(inn>=3&&er>=4&&S.y>=2011)target-=Math.min(28,9*(er-3));
  if(outs===2)target+=4;
 }
 return arm.gamePitches90>=target
}
function pitchLimit90(p){
 if(p?.limit90?.y!==S.y||!own().includes(p))return 0;
 return [70,85,100,110].includes(p.limit90.n)?p.limit90.n:0
}
function paceControl90(p){
 if(!P(p)||!S.data90)return '';
 return selectBox('pitchCap90','이번 시즌 선발 등판 관리',[[0,'감독에게 맡기기'],[70,'70구 · 복귀 관리'],[85,'85구 · 투구 수 관리'],[100,'100구 안팎'],[110,'110구 안팎']],pitchLimit90(p))+
 muted('지정한 투구 수에 닿으면 타석이 끝난 뒤 교체를 요청합니다. 몸을 풀 수 있는 구원투수가 없으면 더 던질 수 있습니다. 감독은 상황에 따라 먼저 교체할 수 있습니다.')
}
function paceRecap90(h){
 if(!Number.isFinite(h?.np90)&&!Number.isFinite(h?.seen90))return '';
 if(h.seen90!=null&&h.pa>0)return '<p>본 투구 '+h.seen90.toLocaleString('ko-KR')+'구 · 타석당 '+(h.seen90/h.pa).toFixed(2)+'구</p>';
 if(!h.np90)return '';
 const mean=h.gs?'선발 평균 '+(h.startNP90/h.gs).toFixed(1)+'구 · 최다 '+h.long90+'구 · 100구 이상 '+(h.hundred90||0)+'회':'등판당 '+(h.np90/h.g).toFixed(1)+'구';
 return '<p>총 '+h.np90.toLocaleString('ko-KR')+'구 · 타자당 '+(h.np90/h.bf).toFixed(2)+'구<br>'+mean+'</p>'
}
