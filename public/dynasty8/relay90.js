'use strict';
const pitchNames90=['직구','슬라이더','체인지업','커브','커터','포크','투심·싱커','스위퍼','너클볼','슬러브'];
function versusTable90(rows,arm,title){
 const rate=(n,d)=>d?(n/d).toFixed(3).replace(/^0\./,'.'):'–';
 const side=['좌','우','미상'];
 const lines=[];
 for(let i=0;i<3;i++){
  if(!rows[i]?.[0])continue;
  const [pa,ab,h,d,t,hr,w,k,hbp,sf]=rows[i];
  const obp=(h+w+hbp)/(ab+w+hbp+sf||1),slg=(h+d+2*t+3*hr)/(ab||1);
  const name=side[i]+(i===2?'':arm?'타':'투');
  lines.push('<tr><th scope="row">'+name+'</th><td>'+pa+'</td><td>'+rate(h,ab)+'</td><td>'+rate(obp+slg,ab?1:0)+'</td><td>'+hr+'</td><td>'+w+'</td><td>'+k+'</td></tr>')
 }
 if(!lines.length)return '';
 return '<table class="matchTable90"><caption>'+title+'</caption><thead><tr><th>상대</th><th>타석</th><th>'+(arm?'피안타율':'타율')+'</th><th>'+(arm?'피OPS':'OPS')+'</th><th>'+(arm?'피홈런':'홈런')+'</th><th>볼넷</th><th>'+(arm?'탈삼진':'삼진')+'</th></tr></thead><tbody>'+lines.join('')+'</tbody></table>'
}
function mixPlot90(mix,arm,year){
 const pitches=sum(mix,r=>r[1]);if(!pitches)return '';
 const ff=mix.find(r=>!r[0]);
 const a=ff&&relayYears90[year].mix.find(r=>!r[0]);
 const avg=(h,ab)=>ab?(h/ab).toFixed(3).replace(/^0\./,'.'):'–';
 const unit=arm?'구속':'타율';
 const rows=mix.map(([i,n,v,pa,k,ab,h,hr])=>{
  const pct=100*n/pitches;
  const line=pct<.05?'&lt;0.1%':pct.toFixed(1)+'%';
  return '<tr><th scope="row"><i style="--pitch:'+i+'"></i>'+pitchNames90[i]+'</th><td>'+n+'</td><td><span>'+line+'</span><b aria-hidden="true" style="width:'+pct.toFixed(3)+'%"></b></td><td>'+(arm?(v/10).toFixed(1):avg(h,ab))+'</td><td>'+(arm?k:ab)+'</td><td>'+hr+'</td></tr>'
 }).join('');
 const context=arm&&ff?'<span>직구 '+(ff[2]/10).toFixed(1)+' <small>km/h</small></span><span>리그 '+(a[2]/10).toFixed(1)+'</span>':'';
 return '<div class="pitchHead90"><strong>'+(arm?'구종 구성':'상대 구종')+'</strong><span>'+pitches.toLocaleString('ko-KR')+'구</span></div>'+
  (context?'<div class="pitchSpeed90">'+context+'</div>':'')+
  '<table class="pitchGrid90"><thead><tr><th>실제 구종</th><th>구수</th><th>비율</th><th>'+unit+'</th><th>'+(arm?'탈삼진':'타수')+'</th><th>'+(arm?'피홈런':'홈런')+'</th></tr></thead><tbody>'+rows+'</tbody></table>'+
  '<p>구종과 구속이 확인된 투구만 집계했습니다. '+(arm?'구속은 평균 km/h입니다. 탈삼진과 피홈런은':'타율·타수·홈런은')+' 타석을 끝낸 공을 기준으로 합니다.</p>'
}
function gameUsage90(h){
 if(!h||!(h.starts90||h.ph90||h.def90))return '';
 return '<p>선발 '+(h.starts90||0)+' · 대타 '+(h.ph90||0)+' · 대수비 '+(h.def90||0)+'</p>'
}
function relayProfile90(p){
 if(!p)return '';
 const id=importId87(p),arm=P(p),history=p.history||[];
 const past=Math.min(S.startYear||S.y,S.y);
 const groups=[];
 for(const h of history){
  if(!h.vs90||!S.career?.some(s=>s.y===h.y)||h.y>S.y||h.y===S.y&&S.phase!=='result')continue;
  const isArm=!!pitStat(h);
  const ref=finishedReference87(p,h);
  groups.push({y:h.y,h,isArm,ref:ref&&relayYears90[h.y]?.[isArm?'pData':'bData'][id],team:ref?.team})
 }
 if(!p.replay&&!p.draftYear)for(let y=2023;y<=2026&&y<past;y++){
  const data=relayYears90[y][arm?'pData':'bData'][id];
  if(!data)continue;
  const src=master.get(id);
  if(!src&&!p.foreign&&!p.sourceId&&!form26Data87.entries[id])continue;
  if(src&&src[1]!==p.name&&!p.sourceId&&!p.foreign&&!earlierName87(id,p.name))continue;
  const team=y===2026?form26Data87.team[id]:src?.[4]?.find(r=>r[0]===y)?.[1];
  groups.push({y,isArm:arm,ref:data,team})
 }
 if(!groups.length)return '';
 groups.sort((a,b)=>b.y-a.y);
 const teamText=(t,y)=>t&&CLUBS[t]?' · '+esc(team86(t,y)):'';
 const options=groups.map(({y,h,team},i)=>'<option value="'+i+'">'+y+teamText(h?.team||team,y)+(h?'':' · 실제')+'</option>').join('');
 const select=groups.length>1?'<select class="selectRelay90" aria-label="좌우 상대 기록 연도">'+options+'</select>':'';
 const hasRef=groups.some(x=>x.ref);
 const pages=groups.map(({y,h,ref,isArm,team},i)=>{
  const game=h?versusTable90(h.vs90,isArm,y+' 게임'+teamText(h.team,y))+gameUsage90(h)+paceRecap90(h):'';
  const real=ref?versusTable90(ref.slice(1),isArm,y+' 실제'+teamText(team,y))+mixPlot90(ref[0],isArm,y):'';
  return '<div class="relayPage90"'+(i?' hidden':'')+'>'+game+real+'</div>'
 }).join('');
 const note=hasRef?'<p>실제 기록은 2023~26년 중계 집계입니다. 누락된 타석 방향은 등록 투타로 보완하고, 불분명한 양타자 기록은 미상으로 남겼습니다.</p><small>가공 자료 · <a href="https://huggingface.co/datasets/slothman3878/kbo_playbyplay" target="_blank" rel="noopener noreferrer">slothman3878 / kbo_playbyplay</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></small>':'';
 return '<details class="relay90"><summary>좌우 상대 기록'+(hasRef?' · 구종 분석':'')+'<span>'+groups[0].y+'</span></summary>'+select+pages+note+'</details>'
}
document.addEventListener('change',e=>{
 const select=e.target;if(!select.matches?.('.selectRelay90'))return;
 const root=select.closest('.relay90');
 root.querySelectorAll('.relayPage90').forEach((box,i)=>box.hidden=i!==select.selectedIndex);
 root.querySelector('summary span').textContent=select.selectedOptions[0].text.slice(0,4)
});
