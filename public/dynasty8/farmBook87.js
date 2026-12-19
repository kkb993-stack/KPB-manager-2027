'use strict';
// Closed-season Futures only. Retired and traded players keep the club
// from their simulated season. Do not require a first-team appearance.
function farmRows87(y,t){
 const a=[];
 for(const p of all())for(const h of p.history||[]){
  const f=h.farm86;
  if(h.y!==y||t&&h.team!==t||!f||!(f.pa||f.ip))continue;
  a.push({id:p.id,name:p.name,team:short(h.team,y),g:f.g,first:h.g||0,
   ...f.ip!=null?{ip:f.ip,era:f.era,er:f.er,k:f.k,k9:9*f.k/f.ip}:{pa:f.pa,h:f.h,avg:f.avg,hr:f.hr,ab:f.ab}})
 }
 return a
}
function farmBook87(y,t=''){
 if(!S.career.some(c=>c.y===y))return '';
 const rows=farmRows87(y,t);
 if(!rows.length)return '';
 const called=rows.filter(q=>q.first).length;
 return '<details class="panel farmBook87 s86" data-season="'+y+'" data-club="'+esc(t)+'">'+
 '<summary><b>2군 시즌 기록</b><span>'+rows.length+'명 · 1군 출전 '+called+'명</span></summary><div class="farmBoard87"></div></details>'
}
function farmBoard87(box,arm=false,key=arm?'ip':'pa',dir=-1){
 const y=+box.dataset.season,t=box.dataset.club;
 const rows=farmRows87(y,t).filter(q=>(q.ip!=null)===arm);
 const fields=arm?{ip:'이닝',era:'ERA',k:'삼진',k9:'K/9'}:{pa:'타석',avg:'타율',h:'안타',hr:'홈런'};
 const valid=Object.hasOwn(fields,key)||key==='first';if(!valid)return;
 const total=k=>sum(rows,q=>q[k]);
 const avg=arm?sum(rows,q=>q.er!=null?9*q.er:q.era*q.ip)/total('ip'):total('h')/total('ab');
 const val=(v,n=0)=>Number.isFinite(v)?v.toFixed(n).replace(/^0\./,'.'):'—';
 const line=arm?'ERA '+val(avg,2)+' · K/9 '+val(9*total('k')/total('ip'),2):
  '타율 '+val(avg,3)+' · 100타석당 홈런 '+val(100*total('hr')/total('pa'),2);
 const result=rows.slice().sort((a,b)=>dir*(a[key]-b[key])||b[arm?'ip':'pa']-a[arm?'ip':'pa']||a.name.localeCompare(b.name,'ko'));
 const nav=(kind,label)=>'<button data-farm-role="'+kind+'" aria-pressed="'+(+arm===kind)+'">'+label+'</button>';
 const header=Object.entries({...fields,first:'1군 G'}).map(([k,label])=>'<th scope="col"'+(key===k?' aria-sort="'+(dir>0?'ascending':'descending')+'"':'')+'><button data-farm-sort="'+k+'">'+label+'</button></th>').join('');
 const body=result.map(q=>'<tr><th scope="row">'+btn('<b>'+esc(q.name)+'</b><small>'+esc(q.team)+' · '+q.g+'G</small>','profile',q.id,'plain')+'</th>'+
  Object.keys(fields).map(k=>'<td>'+val(q[k],k==='avg'?3:['k9','era'].includes(k)?2:0)+'</td>').join('')+
  '<td>'+(q.first||'—')+'</td></tr>').join('');
 const board=box.querySelector('.farmBoard87');
 Object.assign(board.dataset,{arm:+arm,key,dir});
 board.innerHTML='<div class="s86bar"><div class="s86roles">'+nav(0,'타자')+nav(1,'투수')+'</div><span>'+rows.length+'명</span></div>'+
  (rows.length?'<p class="subline">'+(t?esc(short(t,y)):'리그')+' 2군 · '+line+'</p>'+
  '<table aria-label="2군 '+(arm?'투구':'타격')+' 기록"><thead><tr><th scope="col">선수</th>'+header+'</tr></thead><tbody>'+body+'</tbody></table>'+
  '<p class="subline">게임에서 치른 2군 기록입니다. 1군 G는 같은 시즌의 1군 경기 수입니다.'+(arm&&rows.some(q=>q.er==null)?' 이전 시즌 자책점은 표시 ERA와 이닝으로 추정했습니다.':'')+'</p>':empty('2군 출전 기록이 없습니다.'))
}
document.addEventListener('toggle',e=>{
 const b=e.target;
 if(b.open&&b.classList?.contains('farmBook87')&&!b.querySelector('table'))farmBoard87(b)
},true);
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-farm-sort],[data-farm-role]');if(!c)return;
 const b=c.closest('.farmBook87'),state=b.querySelector('.farmBoard87').dataset;
 const k=c.dataset.farmSort;
 if(k)farmBoard87(b,!!+state.arm,k,k===state.key?-state.dir:k==='era'?1:-1);
 else farmBoard87(b,!!+c.dataset.farmRole);
 b.querySelector(k?'[data-farm-sort="'+k+'"]':'[data-farm-role="'+c.dataset.farmRole+'"]').focus({preventScroll:true})
});
