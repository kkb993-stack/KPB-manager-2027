'use strict';

// 결산 시점에만 알 수 있는 결정만 보관한다. 경기 기록은 선수 이력에 한 번만 남긴다.
function capture84(r){
 const team=new Map(own().map(p=>[p.id,p]));
 const plans=(r.picks||[]).map(({id})=>{
  const plan=team.get(id)?.plan;
  const course=team.get(id)?.course86;
  const item={id,role:plan?.role,until:plan?.until};
  if(plan?.level==='pick'&&plan.targetPA!=null&&!P(team.get(id)))item.targetPA=plan.targetPA;
  if(course?.y===r.y&&typeof courses86!=='undefined')item.course=courses86[course.k]?.[0];
  return item
 });
 const rookies=(draft().history||[]).filter(x=>x.team===r.team).map(x=>({
  id:x.id,name:x.name,round:x.round,no:x.no,overall87:x.overall87,stage87:x.stage87,pos:x.pos,grade:x.grade,
  ai:x.ai===true?true:draft().legacy?undefined:false,strategy:x.strategy
 }));
 const contracts=[];
 for(const p of team.values()){
  const d=p.deal;
  if(d?.y!==r.y||!d.group||d.foreign||p.foreign||p.signedYear!==r.y)continue;
  contracts.push({id:p.id,name:p.name,y:d.y,group:d.group,from:d.from,years:d.years,plus87:d.plus87||0,
   price:d.price,bonus:d.bonus||0,option:d.option||0,earned:!!d.earned,fee:d.fee,comp:d.comp,compId:d.compId})
 }
 r.decisions84={plans,rookies,contracts}
}

function frontReport84(r){
 const years=new Map(S.career.filter(x=>x.y<=r.y).map(x=>[x.y,x]));
 years.set(r.y,r);
 const players=new Map();
 for(const p of all()){
  // 구버전에서 중복된 키를 이름으로 추측해 연결하지 않는다.
  if(p.id)players.set(p.id,players.has(p.id)?null:p)
 }
 const finite=Number.isFinite,amount=n=>finite(n)?fmt(n)+'억':'미상';
 const position=k=>Object.hasOwn(posLabels,k)?posLabels[k]:k;
 const club=(k,y)=>Object.hasOwn(CLUBS,k)?(k==='WO'&&y<2010?clubName(k,y):short(k,y)):'소속 미상';
 const range=(start,end)=>start===end?end+'년':start+'~'+end+'년';
 const war=n=>finite(n)?fmt(one(n)):'–';
 const items=parts=>parts.filter(Boolean).join(' · ');
 const stat=(h,full=false)=>{
  if(!h||!finite(h.g))return '기록 없음';
  if(!h.g){
   const f=h.farm86;
   if(f)return '2군 '+(f.ip!=null?f.ip+'이닝 · ERA '+f.era.toFixed(2):f.pa+'타석 · 타율 '+f.avg.toFixed(3));
   return '미출장'
  }
  return items([position(h.role),full&&h.g+'경기',full&&finite(h.gs)&&'선발 '+h.gs+'회',volume(h)])
 };
 function volume(h){
  return items([finite(h.pa)&&h.pa+'타석',finite(h.outs)&&ipText(h.outs)+'이닝'])
 }
 function career(id,start,end){
  const history=players.get(id)?.history||[],rows=[];
  for(let y=start;y<=end;y++){
   const h=history.find(x=>x.y===y);
   rows.push({y,h,ours:!!h?.team&&h.team===years.get(y)?.team})
  }
  return rows
 }
 function totals(rows){
  const h=rows.filter(x=>x.ours).map(x=>x.h);
  const total=k=>h.some(x=>finite(x[k]))?sum(h,x=>finite(x[k])?x[k]:0):undefined;
  return {pa:total('pa'),outs:total('outs'),war:total('war'),played:h.some(x=>x.g>0)}
 }
 function recordRows(rows){
  return rows.map(({y,h,ours})=>'<div class="rv84year"><b>'+y+'</b><span>'+
   esc(items([h&&club(h.team,y),h&&!ours&&years.get(y)?.team&&'타 구단',stat(h,true)]))+
   '</span><b>'+(finite(h?.war)?'WAR '+war(h.war):'')+'</b></div>').join('')
 }
 function group(name,detail,value,body){
  return '<details class="rv84group"><summary><span><b>'+esc(name)+'</b><small>'+esc(detail)+
   '</small></span><strong><small>WAR</small> '+war(value)+'</strong></summary>'+body+'</details>'
 }
 function member(x,description,line,value,body){
  const link=players.get(x.id)?'<button class="rv84profile" data-do="profile" data-key="'+esc(x.id)+'" aria-label="'+esc(x.name)+' 현재 선수 프로필">현재 선수 프로필</button>':'';
  return '<details class="rv84member"><summary><span><b>'+esc(x.name)+'</b> <em>'+esc(description)+
   '</em></span><strong>WAR '+war(value)+'</strong><small>'+esc(line)+'</small></summary>'+
   '<div class="rv84body">'+body+link+'</div></details>'
 }
 function cohort(record){
  const start=record.y,ago=r.y-start;
  // 구버전 added의 동라운드 순서는 WAR 순이다. 전체 순번이나 지명 방식을 역산하지 않는다.
  const list=record.decisions84?.rookies??(record.added||[]).filter(x=>/^\d+R$/.test(x.kind))
   .map(x=>({...x,round:parseInt(x.kind,10)})).sort((a,b)=>a.round-b.round);
  if(!list.length)return '';
  const ids=new Set(),played=new Set(),current=new Set(),wars=[];
  let incomplete=false;
  const body=list.map(x=>{
   const rows=career(x.id,start,r.y),now=rows.at(-1),total=totals(rows);
   const value=total.war??(ago?undefined:x.war);
   if(!rows.some(row=>finite(row.h?.g)))incomplete=true;
   if(!ids.has(x.id)&&finite(value))wars.push(value);
   ids.add(x.id);
   if(total.played)played.add(x.id);
   if(now.ours&&now.h.g>0)current.add(x.id);
   const mode=x.strategy==='recorded'?'실제 지명':priorities.find(pair=>pair[0]===x.strategy)?.[1];
   const description=items([finite(x.round)&&(x.stage87||roundName(x.round)),x.ai?'부단장 위임 · '+(mode||'지명'):x.ai===false?'직접 지명':'',
    x.pos&&position(x.pos),['S','A','B','C','D'].includes(x.grade)&&'당시 평가 '+x.grade]);
   const season=items([now.h&&!now.ours&&club(now.h.team,r.y),stat(now.h),ago&&finite(now.h?.war)&&'WAR '+war(now.h.war)]);
   const summary=items([r.y+'년 '+season,ago&&volume(total)&&'누적 '+volume(total),
    ago&&!finite(total.war)&&finite(x.war)&&'지명 시즌 WAR '+war(x.war)]);
   return member(x,description,summary,value,
    '<p>'+esc(items([finite(x.no)&&(!x.stage87||x.overall87)&&'전체 '+(x.overall87||x.no)+'순위',range(start,r.y)+' 우리 팀',volume(total),'WAR '+war(value)]))+'</p>'+recordRows(rows))
  }).join('');
  const note=items(['누적 출전 '+played.size+'/'+ids.size+'명',ago&&'올해 '+current.size+'명']);
  const notice=incomplete?'<p class="rv84missing">선수 이력이 누락된 경우 확인된 기록만 집계합니다.</p>':'';
  return group(start+' 지명'+(ago?' · '+ago+'년 전':''),note,wars.length?sum(wars,x=>x):undefined,notice+body)
 }
 function planRow(x){
  const plan=r.decisions84?.plans?.find(p=>p.id===x.id);
  const row=career(x.id,r.y,r.y)[0],h=row.ours?row.h:null;
  const style=x.level==='pick'?'단장 픽':x.level==='suggest'?'단장 추천':'기용 방침';
  const played=(h?.g??x.g)>0;
  const actual=played?items([position(h?.role||x.role),(h?.g??x.g)+'경기',volume(h||{})||x.volume]):
   (h?.g??x.g)===0?(h?stat(h):'미출장'):'기록 없음';
  const target=plan?.targetPA==null?'':plan.targetPA?plan.targetPA+'타석 목표':'풀타임 주전';
  const request=plan?.role?items([position(plan.role)+' 요청',target])+' → ':'';
  const roles=played?Object.entries(h?.roleGames||{}).filter(([k,n])=>k!=='SP'||n!==h.gs)
   .map(([k,n])=>position(k)+' '+n+'경기'):[];
  const details=items([plan?.until&&plan.until+'년까지',...roles,played&&finite(h?.gs)&&'선발 '+h.gs+'회',
   played&&x.cost>0&&'적응 감점 '+x.cost]);
  const outcome=players.get(x.id)?.campReview86?.[r.y]?.outcome;
  const course=plan?.course?plan.course+' · '+(outcome||'다음 겨울 평가'):'';
  return member(x,style,items([request+actual,course]),x.war,details?'<p>'+esc(details)+'</p>':'')
 }
 function deals(record){
  if(record.decisions84)return (record.decisions84.contracts||[]).filter(d=>d.y===record.y);
  const list=[];
  for(const x of record.added||[]){
   if(!['잔류','영입'].includes(x.kind))continue;
   const d=players.get(x.id)?.deal;
   if(d?.y===record.y&&d.group&&!d.foreign)list.push({...d,id:x.id,name:x.name})
  }
  return list
 }
 function contracts(list,prior){
  if(!list.length)return '';
  const values=[];
  const body=list.map(d=>{
   const internal=d.from===years.get(d.y)?.team;
   const rows=career(d.id,d.y,r.y),last=rows.at(-1),h=last.ours?last.h:null;
   const value=h?.war??(!prior?r.added?.find(x=>x.id===d.id)?.war:undefined);
   if(finite(value))values.push(value);
   const label=items([prior&&d.y+'년',!d.from?'FA':internal?'내부 잔류':'외부 영입',d.group==='일반'?'일반 FA':d.group+'등급']);
   const terms=items([d.years&&span87(d),finite(d.price)&&'연봉 '+amount(d.price),
    d.fee?'보상 '+amount(d.fee)+(d.comp?' + '+d.comp:''):d.fee===0&&'보상 없음',h?stat(h):'우리 팀 기록 없음']);
   const money=items([d.from&&'원소속 '+club(d.from,d.y),finite(d.years)&&finite(d.price)&&'보장 '+amount(guaranteed86(d)),
    d.bonus&&'계약금 '+amount(d.bonus)+' 포함',d.option?'옵션 '+amount(d.option)+(d.earned?' 지급':' 미지급'):'옵션 없음']);
   return member(d,label,terms,value,'<p>'+esc(money)+'</p>'+recordRows(rows))
  }).join('');
  const price=list.every(x=>finite(x.price))?amount(sum(list,d=>d.price)):'';
  return group(prior?'이전 FA 계약':'FA 계약',items([list.length+'명',price&&'연봉 합계 '+price]),values.length?sum(values,x=>x):undefined,body)
 }
 function midseason(){
  const x=r.swap86;if(!x?.inId||!x.outId)return '';
  const line=(id,name,half,payment)=>{
   const h=career(id,r.y,r.y)[0]?.h;
   return member({id,name},half,items([stat(h),cashUSD86(payment)]),h?.war,'')
  };
  return '<h3>외국인 선수 교체</h3>'+line(x.outId,x.out,'전반기',x.fee)+line(x.inId,x.in,'후반기',x.cost)
 }
 const picks=r.picks||[],current=deals(r),previous=[];
 for(const rec of years.values())if(rec.y<r.y){
  for(const d of deals(rec))if(contractRunning87(d,r.y))previous.push(d)
 }
 const other=(r.added||[]).filter(x=>!/^\d+R$/.test(x.kind)&&!current.some(d=>d.id===x.id));
 const otherRows=other.map(x=>member(x,x.kind,'',x.war,recordRows(career(x.id,r.y,r.y)))).join('');
 const otherWAR=other.every(x=>finite(x.war))?sum(other,x=>x.war):undefined;
 const classes=[0,1,2,3].map(n=>years.get(r.y-n)).filter(Boolean).map(cohort).join('');
 const market=typeof faReview87==='function'?faReview87(r,players):'';
 return '<section class="panel rv84"><div class="rv84head"><h2>단장 성적표</h2><span>'+r.y+' 정규시즌</span></div>'+
  '<h3>기용 방침</h3>'+(picks.length?picks.map(planRow).join(''):muted('감독에게 맡김'))+
  midseason()+'<h3>계약과 영입</h3>'+(market+contracts(current,false)+contracts(previous,true)+
   (other.length?group('기타 영입·재계약',other.length+'명',otherWAR,otherRows):'')||muted('기록된 계약 없음'))+
  '<h3>지명 연도별 성과</h3>'+(classes?'<p class="rv84note">우리 팀 누적 WAR · 지명 연도부터 '+r.y+'년까지</p>'+
   (r.decisions84?.rookies?.length===0?'<p class="rv84note">'+r.y+'년 지명 없음</p>':'')+classes:muted('최근 4개 시즌의 지명 기록 없음'))+
  '</section>'
}
