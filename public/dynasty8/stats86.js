'use strict';

// Inputs are season snapshots. Never classify an old season from today's club.
const relief86=['RP','SU','MR','LR','CL'];
const roleNames86={bat:'타자',sp:'선발',rp:'불펜'};
function type86(p,h){
 if(h.unknownPitchRole)return 'pitch';
 if(h.role==='SP')return 'sp';
 if(relief86.includes(h.role))return 'rp';
 if(h.pa!=null||h.ab!=null)return 'bat';
 if(h.g>0&&Number.isFinite(h.gs))return h.gs*2>=h.g?'sp':'rp';
 if(p.pos==='SP')return 'sp';
 return relief86.includes(p.pos)||h.ip!=null||h.outs!=null?'rp':'bat'
}
function team86(team,y){
 if(!team||!Object.hasOwn(CLUBS,team))return '—';
 return typeof short==='function'?short(team,y):clubName(team,y)
}
function statsHistory86(p,historical=false,split=false){
 const start=Math.min(S.startYear??S.y,S.career?.at(-1)?.y??S.y);
 const end=historical?start-1:S.y-(S.phase==='off'?1:0);
 const id=identityKey84(p),source=master.get(id),out=[];
 for(let y=end;y>=(historical?2000:end-2);y--){
  const game=p.history?.find(h=>h.y===y);
  if(game){if(!historical)out.push({p,h:game});continue}
  // Never fill a missing simulated year with a real-world outcome.
  if(y>=start||p.replay||p.draftYear||!source||typeof baseline==='undefined')continue;
  if(y<2000&&!historical){
   const old=earlierYears88(p).filter(x=>x.h.y===y);
   const main=old.find(x=>x.h.unknownPitchRole&&x.h.g>(old.find(x=>x.h.pa)?.h.pa||0))||old.find(x=>x.h.pa)||old[0];
   if(main)out.push(main);
   continue
  }
  const roles=source[4].filter(x=>x[0]===y).map(x=>[y,x[1],rosterRole86({id,pos:x[2],historical86:true},y,x[1],source[4]),x[3]]),pitch=x=>x[2]==='SP'||relief86.includes(x[2]);
  const b=baseline[y]?.['b'+id],a=baseline[y]?.['p'+id];
  if(!a&&!b)continue;
  const primary=!!a&&(!b||!b[5]||a[0]>b[5]||a[0]===b[5]&&roles.some(pitch));
  for(const isPitch of split&&a&&b&&b[5]>0?[primary,!primary]:[primary]){
  const matching=roles.filter(x=>pitch(x)===isPitch);
  const entry=matching.find(x=>x[2]==='RP'&&a?.[0]>=40&&a[5]+a[6]>=4)||matching.sort((a,b)=>b[3]-a[3])[0];
  const h={y,role:entry?.[2],team:entry?.[1]??roles[0]?.[1],unknownPitchRole:isPitch&&!entry};
  if(isPitch)[h.g,h.w,h.l,h.era,h.k,h.sv,h.hold]=a;
  else [h.g,h.avg,h.hr,h.h,h.rbi,h.pa]=b;
  if(typeof extraRecord87==='function')Object.assign(h,extraRecord87(id,y,isPitch));
  else if(typeof archiveLine86==='function')Object.assign(h,archiveLine86(id,y,isPitch));
  if(!isPitch&&!h.role&&typeof missingField87==='function')h.role=missingField87(id,y,h.team);
  if(isPitch&&typeof loggedPitchRole87==='function'){
   h.role=loggedPitchRole87(h);h.unknownPitchRole=!h.role
  }
  out.push({p,h,real:true})
  }
 }
 return out
}
const statLabels86={
 cs:'도루 실패',gdp:'병살타',oob90:'주루사',pko90:'견제사',np90:'투구 수',seen90:'본 투구',ppa90:'P/PA',pbf90:'P/BF',startMean90:'선발 평균',starts90:'선발',ph90:'대타',def90:'대수비',sb600:'SB/600',oppAvg:'피안타율',strikePct:'K%',
 opsPlus:'OPS+',fip:'FIP',babip:'BABIP',kbb:'K-BB%',qs:'QS',bf:'타자',
 g:'경기',gs:'선발',pa:'타석',ab:'타수',avg:'타율',obp:'출루율',slg:'장타율',ops:'OPS',h:'안타',
 hr:'홈런',rbi:'타점',r:'득점',sb:'도루',w:'승',l:'패',ip:'이닝',era:'ERA',whip:'WHIP',k:'탈삼진',bb:'볼넷',
 hbp:'사구',hold:'홀드',sv:'세이브',war:'WAR',iso:'ISO',kr:'K%',br:'BB%',bk:'BB/K',tb:'루타',
 k9:'K/9',b9:'BB/9',hr9:'HR/9',h9:'H/9',kb:'K/BB',er:'자책',ra:'실점',sac:'희생번트',roe:'실책 출루',hits:'피안타',homers:'피홈런',so:'삼진'
};
// Seven primary columns stay visible on compact screens. Wider tables add the totals.
const core86={
 bat:['avg','obp','slg','ops','h','hr','war','g','pa','rbi','r','sb'],
 sp:['era','w','l','ip','k','whip','war','g','gs','qs','er','bb'],
 rp:['era','ip','k','hold','sv','whip','war','g','w','l','bb']
};
const advanced86={
 bat:['pa','opsPlus','iso','babip','kr','br','war','ppa90','seen90','starts90','ph90','def90','bk','ab','tb','bb','so','sb','cs','gdp','oob90','pko90','hbp','sac','roe'],
 pitch:['fip','k9','b9','hr9','kb','kbb','war','np90','pbf90','startMean90','h9','bf','k','bb','hits','homers','hbp','ra','er']
};
function value86(h,key){
 const innings=h.outs!=null?h.outs/3:h.ip;
 const ratio=(n,d,m=1)=>Number.isFinite(n)&&d>0?n*m/d:null;
 if(h.g===0&&key!=='g')return null;
 switch(key){
  case 'ip':return innings;
  case 'ppa90':return ratio(h.seen90,h.pa);
  case 'pbf90':return ratio(h.np90,h.bf);
  case 'startMean90':return ratio(h.startNP90,h.gs);
  case 'cs':case 'gdp':case 'oob90':case 'pko90':return h.vs90?h[key]||0:h[key]??null;
  case 'starts90':case 'ph90':case 'def90':return h.vs90?h[key]||0:null;
  case 'era':case 'whip':return innings===0?null:h[key];
  case 'avg':case 'slg':return h.ab===0?null:h[key];
  case 'obp':case 'ops':return h.pa===0?null:h[key];
  case 'iso':return h.ab>0?h.slg-h.avg:null;
  case 'kr':return ratio(h.k,h.pa,100)??h.kr;
  case 'br':return ratio(h.bb,h.pa,100)??h.br;
  case 'bk':return ratio(h.bb,h.k);
  case 'babip':return ratio(h.h-h.hr,h.ab-h.k-h.hr+h.sf)??h.babip;
  case 'kbb':return ratio(h.k-h.bb,h.bf,100)??h.kbb;
  case 'kb':return ratio(h.k,h.bb)??h.kb;
  case 'k9':return ratio(h.k,innings,9);
  case 'b9':return ratio(h.bb,innings,9)??h.b9;
  case 'hr9':return ratio(h.hr,innings,9)??h.hr9;
  case 'h9':return ratio(h.h,innings,9)??h.h9;
  case 'hits':return h.h;
  case 'homers':return h.hr;
  case 'so':return h.k;
  default:return h[key]
 }
}
function statText86(h,k){
 const n=value86(h,k);
 if(!Number.isFinite(n))return '—';
 if(k==='ip'){
  const outs=h.outs??Math.round(n*3);
  return Math.floor(outs/3)+['','⅓','⅔'][outs%3]
 }
 if(['avg','obp','slg','ops','iso','babip','oppAvg'].includes(k))return n.toFixed(3).replace(/^0\./,'.');
 if(['era','whip','bk','kb','k9','b9','hr9','h9','fip','ppa90','pbf90'].includes(k))return n.toFixed(2);
 if(['kr','br','war','kbb','strikePct','sb600','startMean90'].includes(k))return n.toFixed(1);
 return String(n)
}
function statToggle86(on=false){
 return '<button type="button" class="s86toggle" data-do="saber86" data-key="" aria-pressed="'+on+'">'+(on?'기본 기록':'세이버 보기')+'</button>'
}
function glossary86(kind){
 const batting='P/PA는 타석당 본 투구 수입니다. OPS+는 리그 평균을 100으로 둔 출루율·장타율 지수입니다. 구장 보정은 없습니다. ISO는 장타율과 타율의 차이, BABIP는 홈런을 뺀 인플레이 타구의 타율입니다. K%와 BB%는 타석당 삼진·볼넷 비율이고 BB/K는 삼진당 볼넷입니다. SB/600은 600타석당 도루 환산치로 타석이 적으면 변동이 큽니다.';
 const pitching='P/BF는 상대 타자당 투구 수, 선발 평균은 선발 등판당 투구 수입니다. FIP는 홈런·볼넷·사구·탈삼진을 리그 ERA에 맞춰 환산한 값입니다. 낮을수록 좋습니다. K-BB%는 상대 타자당 탈삼진율에서 볼넷률을 뺀 값입니다. K/9·BB/9·HR/9·H/9는 9이닝당 탈삼진·볼넷·피홈런·피안타입니다. K/BB는 볼넷당 탈삼진입니다. QS는 6이닝 이상 3자책 이하 선발 등판입니다.';
 return '<details class="s86guide"><summary>세이버 지표 읽는 법</summary><p>'+
  (kind==='bat'?batting:kind==='all'?batting+' '+pitching:pitching)+' WAR는 게임 내 대체선수 대비 기여 승수 추정치입니다. 분모나 기록이 없으면 —로 표시합니다.</p></details>'
}
function sheet86(rows,kind,advanced,personal,order='war',dir=-1){
 if(!rows.length)return empty('해당 역할의 출전 기록이 없습니다.');
 const historical=typeof pastFields87!=='undefined'&&rows.every(x=>x.real);
 const fields=historical?pastFields87[advanced?(kind==='bat'?'extraBat':'extraArm'):kind]:advanced?advanced86[kind==='bat'?'bat':'pitch']:core86[kind];
 const label=personal?'시즌':'선수';
 const width=fields.length-7;
 function heading(k,text,i){
  const sorted=k===order&&!personal,sort=sorted?' aria-sort="'+(dir===1?'ascending':'descending')+'"':'';
  const control=personal?text:btn(text,'statOrder86',k,'plain');
  return '<div role="columnheader" class="'+(i>=7?'s86extra':'')+'"'+sort+'>'+control+'</div>'
 }
 const head=heading('name',label,-1)+fields.map((k,i)=>heading(k,statLabels86[k],i)).join('');
 const sorted=rows.slice().sort((a,b)=>{
  if(personal)return b.h.y-a.h.y;
  if(order==='name')return dir*a.p.name.localeCompare(b.p.name,'ko');
  const left=value86(a.h,order),right=value86(b.h,order);
  if(!Number.isFinite(left)||!Number.isFinite(right))return Number(Number.isFinite(right))-Number(Number.isFinite(left));
  return dir*(left-right)
 });
 const body=sorted.map(({p,h})=>{
  const team=h.archiveClub88||team86(h.team,h.y),role=h.g===0?'미출장':h.role||(h.pa!=null?'타자':'투수');
  const first=personal?'<b>'+esc(h.y)+'</b><small>'+esc(team+' · '+role)+'</small>':
   btn('<b>'+esc(p.name)+'</b><small>'+esc(team+' · '+role)+'</small>','profile',p.id,'plain');
  const cells=fields.map((k,i)=>{
   const text=statText86(h,k);
   return '<span role="cell" class="'+(i>=7?'s86extra ':'')+(k==='war'?'s86war ':'')+(text.length>5?'s86long':'')+'">'+text+'</span>'
  });
  return '<div class="s86row" role="row"><div class="s86name" role="rowheader">'+first+'</div>'+cells.join('')+'</div>'
 }).join('');
 return '<div class="s86expandBar"><button class="plain" data-do="expandStats86" aria-expanded="false">전체 열 보기 ↔</button></div><div class="s86sheet" role="table" aria-label="'+(roleNames86[kind]||'투수')+(advanced?' 세이버':' 시즌 기록')+
  '" data-kind="'+(advanced?'advanced':kind)+'" style="--extra86:'+width+'"><div class="s86row s86head" role="row">'+head+'</div>'+body+'</div>'
}
function seasonStats86(rows,league=false){
 const y=rows[0]?.h.y??year,team=league?'':rows[0]?.h.team||reviewTeam;
 const kind=rows.some(({p,h})=>type86(p,h)==='bat')?'bat':rows.some(({p,h})=>type86(p,h)==='sp')?'sp':'rp';
 return '<section class="panel flush s86 s86season" data-y="'+esc(y)+'" data-club="'+esc(team)+'">'+
  seasonBody86(rows,league,kind,false)+'</section>'
}
function seasonBody86(rows,league,kind,advanced,order='war',dir=-1){
 const list=rows.filter(({p,h})=>type86(p,h)===kind);
 const tabs=Object.entries(roleNames86).map(([key,name])=>'<button type="button" data-do="statRole86" data-key="'+key+
  '" aria-pressed="'+(kind===key)+'">'+name+'</button>').join('');
 return '<div class="s86bar"><h2>'+(league?'리그 기록':'시즌 기록')+' <small>'+list.length+'명</small></h2>'+
  '<div class="s86roles" role="group" aria-label="기록 역할">'+tabs+'</div>'+statToggle86(advanced)+'</div>'+
  (advanced?glossary86(kind):'')+sheet86(list,kind,advanced,false,order,dir)
}
function playerStats86(rows){
 if(!rows.length)return empty('게임 기록이 없습니다.');
 const groups=Object.keys(roleNames86).map(kind=>({kind,rows:rows.filter(({p,h})=>type86(p,h)===kind)})).filter(x=>x.rows.length);
 const sheets=advanced=>groups.map(x=>'<h4>'+roleNames86[x.kind]+'</h4>'+sheet86(x.rows,x.kind,advanced,true)).join('');
 return '<div class="s86 s86player"><div class="s86bar"><b>게임 기록 · 소속 구단</b>'+statToggle86()+'</div>'+
  '<div class="s86basic">'+sheets(false)+'</div><div class="s86advanced" hidden>'+glossary86(groups.length===1?groups[0].kind:'all')+sheets(true)+'</div></div>'
}
function miniHistory86(p){
 const rows=statsHistory86(p);
 if(!rows.length)return '<span class="mini86">최근 3년 기록 없음</span>';
 const label=rows.every(({h})=>type86(p,h)==='bat')?(rows.every(({h})=>h.ops!=null)?'OPS':'타율'):rows.every(({h})=>type86(p,h)!=='bat')?'ERA':'타율 / ERA';
 const source=rows.every(x=>x.real)?'실제':rows.every(x=>!x.real)?'게임':'';
 const line=rows.slice().reverse().map(({h,real})=>{
  const n=statText86(h,type86(p,h)==='bat'?label==='OPS'?'ops':'avg':'era');
  const type=real?'실제':'게임';
  return '<span title="'+esc(h.y)+'년 '+type+'">'+(source?'':type+' ')+esc(String(h.y).slice(-2))+' '+esc(h.archiveClub88||team86(h.team,h.y))+' <b>'+n+'</b>'+(!real&&h.g?' · WAR '+statText86(h,'war'):'')+'</span>'
 }).join('');
 return '<span class="mini86">'+source+' '+label+line+'</span>'
}
function compactHistory86(p){
 const rows=statsHistory86(p);
 const hasGame=rows.some(x=>!x.real&&x.h.g>0),hasReal=rows.some(x=>x.real),hasStats=hasGame||rows.some(({h})=>h.outs!=null||h.ab!=null);
 const earlier=hasGame?[]:(p.history||[]).filter(h=>h.g>0).slice(-3).reverse();
 if(!rows.length&&!earlier.length)return '<div class="s86 s86none">최근 3년 기록 없음</div>';
 const body=rows.map(({h,real})=>{
  const kind=type86(p,h),bat=kind==='bat',role=bat?'타자':kind==='sp'?'선발':kind==='pitch'?'투수':h.role||'불펜';
  const head='<div class="s86stamp"><b>'+esc(h.y)+'</b><span class="'+(real?'s86real':'s86game')+'">'+(real?'실제':'게임')+'</span>'+
   '<span>'+esc(h.archiveClub88||team86(h.team,h.y))+' · '+esc(role)+'</span><strong>WAR '+statText86(h,'war')+'</strong></div>';
  const cells=fields=>fields.map(k=>'<span><small>'+statLabels86[k]+'</small><b>'+statText86(h,k)+'</b></span>').join('');
  const detail=(bat?h.ab:h.outs)!=null&&kind!=='pitch';
  const basic=real&&!detail?(bat?['g','pa','avg','h','hr','rbi']:kind==='rp'?['g','era','k','hold','sv']:['g','era','w','l','k']):
   core86[kind].slice(0,6);
  const extra=advanced86[bat?'bat':'pitch'].slice(0,6);
  const metrics=h.g===0?'<small>미출장</small>':'<div class="s86metrics'+(real&&!detail?'':' s86basic')+'">'+cells(basic)+'</div>'+
   (real&&!detail?'':'<div class="s86metrics s86advanced" hidden>'+cells(extra)+'</div>');
  return '<div class="s86seasonLine">'+head+metrics+'</div>'
 }).join('');
 const past=earlier.length?'<h4>마지막 출전 시즌</h4>'+Object.keys(roleNames86).map(kind=>{
  const games=earlier.filter(h=>type86(p,h)===kind);
  return games.length?sheet86(games.map(h=>({p,h})),kind,true,true):''
 }).join(''):'';
 return '<section class="s86 s86history"><div class="s86bar"><h3>최근 3년 기록</h3>'+(hasStats||past?statToggle86():'')+'</div>'+
  (hasStats||past?'<div class="s86advanced" hidden>'+glossary86('all')+past+'</div>':'')+(body||'<small>최근 3년 기록 없음</small>')+
  (hasReal?'<small class="s86note">실제 기록은 원장에 WAR가 없어 —로 표시합니다.</small>':'')+'</section>'
}

document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-do]');
 if(button?.dataset.do==='expandStats86'){
  const sheet=button.parentElement.nextElementSibling;
  const wide=sheet.classList.toggle('s86wide');
  button.textContent=wide?'핵심 열로 접기':'전체 열 보기 ↔';
  button.setAttribute('aria-expanded',String(wide));
  sheet.scrollLeft=0;return
 }
 if(!button||button.disabled||!['statRole86','statOrder86','saber86'].includes(button.dataset.do))return;
 const root=button.closest('.s86');if(!root)return;
 const toggle=root.querySelector('.s86toggle'),active=toggle.getAttribute('aria-pressed')==='true';
 const action=button.dataset.do,advanced=action==='saber86'?!active:active;
 if(!root.classList.contains('s86season')){
  toggle.setAttribute('aria-pressed',String(advanced));toggle.textContent=advanced?'기본 기록':'세이버 보기';
  for(const x of root.querySelectorAll('.s86basic'))x.hidden=advanced;
  for(const x of root.querySelectorAll('.s86advanced'))x.hidden=!advanced;
  return
 }
 const {club,y}=root.dataset,rows=seasonRows(+y).filter(x=>!club||x.h.team===club);
 const key=button.dataset.key;
 const role=action==='statRole86'?key:root.querySelector('.s86roles [aria-pressed=true]').dataset.key;
 const order=action==='statOrder86'?key:'war';
 const current=button.parentElement.getAttribute('aria-sort');
 const dir=current?(current==='ascending'?-1:1):['name','era','whip','b9','h9','hr9','kr','fip'].includes(order)?1:-1;
 const expanded=root.querySelector('.s86sheet.s86wide'),x=expanded?.scrollLeft;
 root.innerHTML=seasonBody86(rows,!club,role,advanced,order,dir);
 if(expanded&&action==='statOrder86'){
  root.querySelector('[data-do=expandStats86]')?.click();
  const next=root.querySelector('.s86sheet');if(next)next.scrollLeft=x
 }
 const target=[...root.querySelectorAll('[data-do]')].find(b=>b.dataset.do===action&&b.dataset.key===key);
 target?.focus({preventScroll:true})
});

// Search only objects already in the career. Opening this view must not create
// an import market, run the next draft pick, or advance the simulation RNG.
function searchIndex86(){
 const rows=[],seen=new Set();
 function add(list,status,team){
  for(const p of list){
   if(seen.has(p))continue;
   seen.add(p);
   const retired=status==='은퇴',drafting=status==='지명 후보';
   const club=team||(retired?p.last?.team||p.oldTeam:p.oldTeam||p.last?.team);
   const season=retired?p.last?.y||S.y:S.y;
   const category=status==='자유계약'&&p.group?'FA':retired&&p.status==='abroad'?'해외':status;
   const roles=[...new Set([p.pos,p.last?.g?p.last.role:null].filter(Boolean))];
   const bio=biographic87(p);
   const words=[p.name,p.school,bio.school,bio.hand,bio.hand?.replace('언','투'),p.id,p.sourceId,category,club,club&&Object.hasOwn(CLUBS,club)&&clubName(club,season),
    ...roles,...roles.map(k=>posLabels[k]),p.age+'세'].filter(Boolean).join(' ').toLowerCase();
   const affiliation=club?team86(club,season):'';
   const label=team?affiliation:drafting?category:[category,affiliation].filter(Boolean).join(' · ');
   rows.push({p,status:category,club,label,roles,words})
  }
 }
 for(const team of ids())add(S.teams[team],'현역',team);
 add(S.free,'자유계약');add(S.foreignFree,'외국인');
 if(typeof page!=='undefined'&&page==='market'&&mode==='foreign')add(catalog,'외국인');
 add(draft().players,draft().done?'미지명':'지명 후보');add(draft().founders87||[],'창단 지명');add(S.retired,'은퇴');
 return rows
}
function searchFilter86(rows,{query='',status='',team='',position='',min='',max=''}){
 const tokens=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const lower=min===''?0:Number(min),upper=max===''?Infinity:Number(max);
 return rows.filter(row=>{
  const {p,roles}=row;
  if(status&&row.status!==status||team&&row.club!==team)return false;
  if((min!==''||max!=='')&&(!Number.isFinite(p.age)||p.age<lower||p.age>upper))return false;
  if(position){
   const match=position==='pitch'?P(p)||relief86.includes(p.pos):position==='bat'?!P(p)&&!relief86.includes(p.pos):
    position==='bullpen'?roles.some(k=>relief86.includes(k)):position==='OF'?roles.some(k=>['LF','CF','RF','OF'].includes(k)):
    position==='IF'?roles.some(k=>['1B','2B','3B','SS','IF'].includes(k)):roles.includes(position);
   if(!match)return false
  }
  return tokens.every(token=>/^\d{1,2}세?$/.test(token)?p.age===parseInt(token,10):row.words.includes(token))
 })
}
(()=>{
 const pageSize=24;
 let session;
 const fields={q86:'query',scope86:'status',club86:'team',position86:'position',min86:'min',max86:'max'};
 function open(){
  const f=session.filters;
  const scopes=[...new Set(session.rows.map(x=>x.status))].map(x=>[x,x]);
  const clubs=[...new Set([...ids(),...session.rows.map(x=>x.club)])].filter(t=>Object.hasOwn(CLUBS,t)).map(t=>[t,clubName(t,S.y)]);
  const names={...posLabels,SU:'셋업',MR:'중간계투',LR:'롱릴리프',CL:'마무리'};
  const positions=['SP','RP','SU','MR','LR','CL','C','IF','1B','2B','3B','SS','OF','LF','CF','RF','DH'].map(k=>[k,k+' · '+names[k]]);
  dlg('선수 검색','<div class="s86finder"><div class="s86filters">'+
   '<input id="q86" type="search" maxlength="80" autocomplete="off" aria-label="선수 검색" placeholder="이름 · 학교 · 구단 · 좌투 · ID" value="'+esc(f.query||'')+'">'+
   selectBox('scope86','선수 구분',[['','전체 선수'],...scopes],f.status)+
   selectBox('club86','현재 또는 직전 구단',[['','모든 구단'],...clubs],f.team)+
   selectBox('position86','등록 또는 최근 기용 위치',[['','전 포지션'],['bat','타자 전체'],['pitch','투수 전체'],['bullpen','불펜 전체'],...positions],f.position)+
   '<div class="s86ages"><input id="min86" type="number" inputmode="numeric" min="0" max="99" placeholder="최소" aria-label="최소 나이" value="'+esc(f.min||'')+'">~'+
   '<input id="max86" type="number" inputmode="numeric" min="0" max="99" placeholder="최대" aria-label="최대 나이" value="'+esc(f.max||'')+'">세</div></div>'+
   '<div class="s86count"><span id="count86" role="status"></span>'+btn('필터 초기화','resetFind86','','plain')+'</div>'+
   '<div id="results86"></div></div>');
  renderResults()
 }
 function renderResults(){
  const found=searchFilter86(session.rows,session.filters),pages=Math.max(1,Math.ceil(found.length/pageSize));
  session.page=clamp(session.page,0,pages-1);
  const start=session.page*pageSize;
  session.visible=found.slice(start,start+pageSize);
  $('count86').textContent=found.length.toLocaleString('ko-KR')+'명';
  $('results86').innerHTML=found.length?'<div class="s86findRow s86findHead"><span>선수 · 소속</span><span>나이</span><span>위치</span><span>현재</span><span>추천</span></div>'+
   session.visible.map(({p,label,roles},i)=>{
    const age=Number.isFinite(p.age)?p.age+(p.ageEstimated?'*':''):'—';
    const detail=[label,biographic87(p).hand,p.school||biographic87(p).school].filter(Boolean).join(' · ');
    return btn('<span><b>'+esc(p.name)+'</b><small>'+esc(detail)+'</small></span><span>'+age+'</span><span>'+esc(roles.join('/'))+
     '</span><strong>'+esc(p.ov)+'</strong>'+grade(scoutGrade85(p)),'findProfile86',i,'s86findRow')
   }).join('')+
   (pages>1?'<div class="s86pages">'+btn('이전','findPage86',-1,'',session.page===0)+'<b>'+(session.page+1)+' / '+pages+'</b>'+
    btn('다음','findPage86',1,'',session.page+1===pages)+'</div>':'')+
   '<small class="s86note">* 추정 나이 · 등록 위치 / 최근 기용 위치 · 미소속 선수는 직전 구단 기준</small>':empty('조건에 맞는 선수가 없습니다.')
 }
 function update(e){
  const key=fields[e.target.id];
  if(!key||!session||session.career!==S||!$('results86'))return;
  session.filters[key]=e.target.value;session.page=0;renderResults()
 }
 document.addEventListener('input',e=>{if(e.target.tagName==='INPUT')update(e)});
 document.addEventListener('change',e=>{if(e.target.tagName==='SELECT')update(e)});
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
  const action=b.dataset.do;
  if(action==='search86'){
   if(!S||S.pending||S.receiving||$('meter'))return;
   if(typeof timer85!=='undefined'&&timer85!=null){stopRelay85();if(page==='draft')render()}
   session={career:S,rows:searchIndex86(),filters:{},page:0};
   open();$('q86').focus({preventScroll:true});return
  }
  if(!session)return;
  if(session.career!==S||action==='close'){session=null;return}
  if(action==='findBack86'){
   open();modal.scrollTop=session.top;
   $('results86').querySelector('[data-key="'+session.index+'"]')?.focus({preventScroll:true});return
  }
  if(!$('results86'))return;
  if(action==='findPage86'){session.page+=Number(b.dataset.key);renderResults();modal.scrollTop=0}
  if(action==='resetFind86'){session.filters={};session.page=0;open()}
  if(action==='findProfile86'){
   const index=Number(b.dataset.key),p=session.visible[index]?.p;
   if(!p||lookup(p.id)!==p)return notify('선수 식별 정보를 확인할 수 없습니다.');
   session.top=modal.scrollTop;session.index=index;
   profile(p.id);
   modal.querySelector('.head')?.insertAdjacentHTML('afterend',btn('‹ 검색 결과','findBack86','','plain s86back'))
  }
 });
 document.addEventListener('cancel',e=>{if(e.target.id==='modal')session=null},true)
})();
