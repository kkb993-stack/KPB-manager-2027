'use strict';

// Join the immutable contract announcement to one season on the receiving club.
// Old compensation records have only a name. Never infer identity from that name.
function faPeople87(){
 const map=new Map();
 for(const p of all())if(p.id)map.set(p.id,map.has(p.id)?null:p);
 return map
}
function faClub87(team,y){
 return Object.hasOwn(CLUBS,team)?short(team,y):'구단 미상'
}
function faLine87(deal,comp,y,people,complete){
 const id=comp?deal.compId:deal.id,name=(comp?deal.comp:deal.name)||'이름 미기록';
 const team=comp?deal.from:deal.t,club=faClub87(team,y);
 const p=id&&people.get(id);
 const action=complete?'profile':'signer87';
 const link=p?'<button type="button" class="faName87" data-do="'+action+'" data-key="'+esc(id)+'" aria-label="'+
  esc(name)+(complete?' 선수 프로필':' 선수 정보')+'">'+esc(name)+'</button>':esc(name);
 if(!complete)return {link};
 const seasons=team&&p?(p.history||[]).filter(x=>x.y===y&&x.team===team):[];
 const h=seasons.length===1?seasons[0]:null;
 const war=Number.isFinite(h?.war)?h.war:null;
 let line=!id?'선수 ID 미기록':!p?'선수 확인 불가':'시즌 기록 없음';
 if(h?.g===0){
  const farm=h.farm86;
  const extra=Number.isFinite(farm?.pa)?farm.pa+'타석':Number.isFinite(farm?.ip)?farm.ip+'이닝':'';
  line='1군 미출장'+(extra?' · 2군 '+extra:'')
 }
 if(h?.g>0){
  const volume=Number.isFinite(h.outs)?ipText(h.outs)+'이닝':Number.isFinite(h.pa)?h.pa+'타석':'';
  line=[h.g+'경기',volume].filter(Boolean).join(' · ')
 }
 const stat='<b class="faWar87">WAR '+(war===null?'—':fmt(war))+'</b>';
 return {team,club,link,line,stat,war}
}
function faReview87(r,people){
 if(!Array.isArray(r.deals86))return '';
 const deals=r.deals86.filter(d=>d.t===r.team||d.from===r.team);
 if(!deals?.length)return '';
 const outgoing=d=>d.from===r.team&&d.t!==r.team;
 const order=d=>outgoing(d)?0:d.from===r.team?2:1;
 const lines=[];
 function member(row,role){
  lines.push(row);
  return '<div class="faPlayer87'+(row.team===r.team?' faHome87':'')+'">'+
   '<span class="faRole87">'+role+'</span><strong>'+row.link+'</strong>'+
   '<span class="faClub87">'+esc(row.club)+'</span>'+row.stat+'<span class="faUse87">'+esc(row.line)+'</span></div>'
 }
 const rows=deals.sort((a,b)=>order(a)-order(b)).map(d=>{
  const away=outgoing(d),stay=d.from===d.t;
  const main=faLine87(d,false,r.y,people,true);
  const other=d.comp||d.compId?faLine87(d,true,r.y,people,true):null;
  const choice=({pick:'직접 지명',auto:'부단장 위임',cash:'현금 선택'})[d.compMode87];
  const cost=Number.isFinite(d.fee)?feeText89(d.fee)+'억':'금액 미기록';
  const fee=stay?'':d.fee===0&&!other?'보상 없음':(away?'받은 보상 ':'지급 보상 ')+cost+(other?' + 선수':'');
  const terms=[Number.isFinite(d.years)&&d.years+'년',Number.isFinite(d.total)&&'최대 '+fmt(d.total)+'억'].filter(Boolean).join(' ');
  const kind=away?'내부 FA 유출':stay?'내부 FA 잔류':'외부 FA 영입';
  return '<article class="faDeal87"><div class="faHead87"><b>'+kind+'</b><span>'+esc(terms)+'</span></div>'+
   member(main,stay?'잔류':away?'이적':'영입')+
   (other?member(other,away?'보상 영입':'보상 이적'):'')+
   (fee?'<div class="faFee87">'+esc([fee,choice].filter(Boolean).join(' · '))+'</div>':'')+'</article>'
 }).join('');
 function total(home){
  const a=lines.filter(x=>(x.team===r.team)===home);
  if(!a.length)return '';
  const known=a.filter(x=>x.war!==null),partial=a.length!==known.length;
  const label=home?'우리 팀':'타 구단';
  return '<div><span>'+label+' '+a.length+'명</span><strong>WAR '+(known.length?fmt(one(sum(known,x=>x.war))):'—')+'</strong>'+
   (partial?'<small>'+(a.length-known.length)+'명 기록 미확인</small>':'')+'</div>'
 }
 return '<section class="faReview87"><div class="faTitle87"><h4>FA와 보상선수 성적</h4>'+
  btn('계약 발표 보기','faLedger87','','plain')+'</div><div class="faTotals87">'+total(true)+total(false)+'</div>'+
  '<p>'+esc(r.y)+'년 소속팀별 정규시즌 WAR'+(lines.some(row=>row.war===null)?' · 확인된 기록만 합산':'')+'</p>'+
  '<div class="faDeals87">'+rows+'</div></section>'
}

// The contract on a player may have been replaced since this transaction.
// Resolve each side from the dated announcement, even after retirement.
function compensationProfile87(p){
 if(!p?.id)return '';
 const entries=[];
 for(const r of S.career||[])for(const d of Array.isArray(r.deals86)?r.deals86:[]){
  if(d.compId&&d.compId!==d.id&&(d.compId===p.id||d.id===p.id))entries.push({d,y:r.y})
 }
 if(!entries.length)return '';
 const people=faPeople87();
 if(people.get(p.id)!==p)return '';
 return entries.map(({d,y})=>{
  const received=d.compId===p.id;
  const peer=faLine87(d,!received,y,people,true);
  const route=faClub87(d.from,y)+' → '+faClub87(d.t,y);
  const cash=Number.isFinite(d.fee)?' · '+feeText89(d.fee)+'억':'';
  return '<section class="faRelated87"><b>'+esc(y+' FA 이적 · '+route)+'</b>'+
   '<span>'+esc(faClub87(d.from,y)+' 보상'+cash+' + 선수')+'</span>'+
   '<div><span>'+(received?'이적 FA':'보상선수')+'</span>'+peer.link+peer.stat+'</div></section>'
 }).join('')
}

// Keep the mandatory opening action in place. Until the season starts the
// preview is read-only, including for a newly acquired compensation player.
(()=>{
 let previous;
 function back(){
  const card=modal.querySelector('.faPreview87');
  if(!card||!previous)return;
  card.remove();
  const {panel,button,top}=previous;previous=null;
  panel.hidden=false;
  panel.querySelector('.ceremonyScroll86').scrollTop=top;
  button.focus({preventScroll:true})
 }
 document.addEventListener('cancel',e=>{
  if(e.target===modal&&modal.querySelector('.faPreview87')){e.preventDefault();back()}
 },true);
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');if(!b||b.disabled||!S)return;
  const action=b.dataset.do;
  if(action==='faLedger87'||action==='faReturn87'){
   const ledger=action==='faLedger87';
   const target=document.querySelector(ledger?'#main .marketRecap86':'#main .faReview87');
   if(target){
    if(ledger)target.open=true;
    target.querySelector(ledger?'summary':'[data-do=faLedger87]').focus({preventScroll:true});
    target.scrollIntoView({block:'start'})
   }
   return
  }
  if(action==='returnMarket87'){back();return}
  if(action!=='signer87'||!S.winterWrap86)return;
  const panel=b.closest('.dealsShow86'),p=faPeople87().get(b.dataset.key);
  if(!p||!panel||panel.hidden)return;
  const team=ids().find(t=>S.teams[t].includes(p));
  const bio=[faClub87(team,S.y),posLabels[p.pos]||p.pos,Number.isFinite(p.age)&&p.age+'세'].filter(Boolean).join(' · ');
  previous={panel,button:b,top:panel.querySelector('.ceremonyScroll86').scrollTop};
  panel.hidden=true;
  modal.insertAdjacentHTML('beforeend','<section class="ceremony86 faPreview87"><div class="faBio87">'+
   ceremonyCrest86(team,S.y)+'<div><h2>'+esc(p.name)+'</h2><p>'+esc(bio)+'</p></div></div>'+
   '<div class="ceremonyScroll86"><p>현재 '+esc(p.ov)+' · 추천 '+esc(scoutGrade85(p))+'</p>'+
   compactHistory86(p)+'</div><footer>'+btn('계약 발표로 돌아가기','returnMarket87','','primary full')+'</footer></section>');
  modal.querySelector('[data-do=returnMarket87]').focus({preventScroll:true})
 })
})();
