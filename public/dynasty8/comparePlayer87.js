'use strict';
// Allow a GM to inspect the same year only after the league has closed it.
// The simulation never reads this view or replaces its own history.
function finishedReference87(p,h){
 if(!h?.g||!Number.isInteger(h.y)||p.replay||!S.career?.some(z=>z.y===h.y)||h.y>S.y||h.y===S.y&&S.phase!=='result')return;
 const y=h.y,arm=pitStat(h),id=importId87(p),key=(arm?'p':'b')+id;
 const source=master.get(id);
 if(!/^\d{5}$/.test(id)||y<2001||y>2026)return;
 const known=source?.[1]||form26Data87.entries[id]?.[0];
 const asiaName=id==='55348'&&p.asia&&p.name==='라클란 웰스'&&known==='웰스';
 if(known!==p.name&&!p.sourceId&&!(p.foreign&&id!==p.id)&&!asiaName&&!earlierName87(id,p.name))return;
 if(y===2026){
  const d=form26Data87,r=d.comparison?.[key];
  if(!r)return;
  const team=d.team[id];
  if(arm){
   const [era,whip,w,l,k,sv,hold]=r,[ip,g]=d.pitchers[id];
   return {y,team,ip,g,era,whip,w,l,k,sv,hold,gs:roleEvidence26_87(id)?.gs}
  }
  const [avg,obp,slg,hits,hr]=r,[pa,g]=d.hitters[id];
  if(!pa)return;
  return {...runningHistory90(id,y),y,team,pa,g,avg,obp,slg,ops:obp!=null&&slg!=null?obp+slg:null,h:hits,hr}
 }
 const row=baseline[y]?.[key];
 if(!row||!arm&&!row[5])return;
 const extra=extraRecord87(id,y,arm),actual={...extra,y};
 const teams=new Set(source?.[4]?.filter(z=>z[0]===y).map(z=>z[1]));
 if(!actual.team&&teams.size===1)actual.team=[...teams][0];
 if(arm)[actual.g,actual.w,actual.l,actual.era,actual.k,actual.sv,actual.hold]=row;
 else [actual.g,actual.avg,actual.hr,actual.h,actual.rbi,actual.pa]=row;
 return actual
}
function duelTable87(p,h,real){
 const kind=type86(p,h);
 const fields=kind==='bat'?['avg','obp','slg','ops','h','hr','pa','g',...(h.vs90?['sb','cs','gdp','oob90','pko90']:[])]:
  kind==='sp'?['era','w','l','ip','k','whip','g','gs']:['era','ip','k','hold','sv','whip','g'];
 const list=fields.map(k=>{
  const a=value86(h,k),b=value86(real,k);
  if(!Number.isFinite(b))return '';
  const scale=['avg','obp','slg','ops'].includes(k)?3:['era','whip'].includes(k)?2:0;
  const delta=!Number.isFinite(a)?0:k==='ip'?Math.round((a-b)*3):+(a.toFixed(scale)-b.toFixed(scale)).toFixed(scale);
  const value=k==='ip'?statText86({outs:Math.abs(delta)},'ip'):Math.abs(delta).toFixed(scale).replace(scale===3?/^0\./:/^$/,'.');
  const diff=!Number.isFinite(a)?'—':(delta>0?'+':delta<0?'−':'')+value;
  return '<div><span>'+esc(statLabels86[k])+'</span><b>'+statText86(h,k)+'</b><span>'+statText86(real,k)+'</span><small>'+diff+'</small></div>'
 }).join('');
 const club=t=>Object.hasOwn(CLUBS,t)?esc(short(t,h.y)):'시즌 합계';
 return '<div class="compare87"><div><b>'+h.y+'</b><b>게임</b><b>KBO</b><b>차이</b></div>'+
 '<div><span>소속</span><b>'+club(h.team)+'</b><span>'+club(real.team)+'</span><small></small></div>'+list+'</div>'
}
function comparePlayer87(p){
 if(p.replay||!p.history?.length)return '';
 const years=p.history.slice().reverse().map(h=>[h,finishedReference87(p,h)]).filter(pair=>pair[1]);
 if(!years.length)return '';
 const rows=years.map(([h,real],i)=>'<div class="compareSeason87"'+(i?' hidden':'')+'>'+duelTable87(p,h,real)+'</div>').join('');
 const select=years.length>1?'<select class="compareSelect87" aria-label="비교할 시즌">'+years.map(([h])=>'<option>'+h.y+'년</option>').join('')+'</select>':'';
 return '<details class="pastBook87 duel87 gap"><summary>실제 시즌과 비교 <span>'+years[0][0].y+'년</span></summary>'+
  select+rows+'<p class="subline">끝난 정규시즌만 비교합니다. 차이는 게임 기록에서 KBO 기록을 뺀 값입니다. WAR는 게임 자체 계산이라 제외했습니다.</p></details>'
}
document.addEventListener('change',e=>{
 const select=e.target;
 if(!select?.classList?.contains('compareSelect87'))return;
 const wrap=select.closest('.duel87');
 wrap.querySelectorAll('.compareSeason87').forEach((el,i)=>{el.hidden=i!==select.selectedIndex});
 wrap.querySelector('summary span').textContent=select.value
})
