'use strict';
const cashUSD86=usd=>(Number.isFinite(+usd)?+usd:0)+'만 달러 · '+Number((usd*.13).toFixed(2))+'억 원';
function gameEntry86(p,t,role){
 const h={role,penalty:cost82(p,role),team:t,y:S.y,ov:p.ov,war:0,g:0,k:0,h:0,bb:0,hbp:0,hr:0,squad86:1,
  ...(P(p)?{w:0,l:0,hold:0,sv:0,er:0,ra:0,outs:0,ip:0,gs:0}:{rbi:0,pa:0,ab:0,tb:0,sb:0,r:0,sac:0,roe:0})};
 p.last=h;p.history.push(h);
 return entry86(p,t)
}
function linkSeason86(){
 if(!S.marketMoves&&!S.mid86)return;
 const people=new Map(all().map(p=>[p.id,p]));
 for(const m of S.marketMoves||[]){
  m.p=people.get(m.p.id)||m.p;
  if(m.comp)m.comp=people.get(m.comp.id)||m.comp
 }
 if(!S.mid86)return;
 for(let p of people.values())if(p.history?.at(-1)?.y===S.y)p.last=p.history.at(-1);
 for(const c of S.mid86.clubs)for(const e of [...c.p,...c.b,...c.cover86||[]])if(!S.teams[c.st.id]?.some(p=>p.id===e.id&&p.last?.y===S.y))throw Error('시즌 엔트리가 일치하지 않습니다')
}
function openSeason86(){
 if(S.mid86){
  linkSeason86();
  const roster=new Map(Object.values(S.teams).flat().map(p=>[p.id,p]));
  const unpack=({id,...data})=>({...data,x:roster.get(id),h:roster.get(id).last});
  let clubs=S.mid86.clubs.map(c=>({...c,b:c.b.map(unpack),p:c.p.map(unpack),cover86:c.cover86?.map(unpack)}));
  return {clubs,schedule:S.mid86.schedule}
 }
 const clubs=ids().map(prep),schedule=[],n=clubs.length;
 const environment=leagueEnvironment86(clubs);
 for(const c of clubs)c.environment86=environment;
 if(typeof prepareRates87==='function')prepareRates87(clubs);
 for(const c of clubs)simulateFarm86(c.st.id,new Set([...c.b,...c.p].map(e=>e.x)));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=0;k<games(S.y)/(n-1);k++)schedule.push((k+i+j)%2?[i,j]:[j,i]);
 for(let i=schedule.length-1;i>0;i--){let j=rand(0,i);[schedule[i],schedule[j]]=[schedule[j],schedule[i]]}
 return {clubs,schedule}
}
function poorImports86(){
 let candidates=[];
 // A minor-league assignment is not a slump. A replacement inherits only the
 // departing player's registration slot, never an unrelated starter's position.
 for(const p of own().filter(p=>p.foreign&&!p.asia&&p.last?.squad86===1)){
  let h=p.last,ip=h.outs/3,era=9*h.er/(ip||1),ops=obp87(h)+h.tb/(h.ab||1);
  let poor=P(p)?ip<18?1:(era-5.4)/2:h.pa<90?1:(.68-ops)*6;
  if(poor<0)continue;
  let line=P(p)?ipText(h.outs)+'이닝 · ERA '+(ip?era.toFixed(2):'—')+' · '+h.k+'K':h.pa+'타석 · OPS '+(h.pa?ops.toFixed(3):'—')+' · '+h.hr+'홈런';
  candidates.push({p,poor,line})
 }
 return candidates.sort((a,b)=>b.poor-a.poor)
}
function breakDecision86(clubs,schedule){
 let bad=poorImports86();if(!bad.length)return false;
 let ledger=importLedger85(),pool=foreigners();
 for(let {p,line} of bad){
  const old=Math.ceil(dollars(p)/2),left=ledger.left+dollars(p)-old;
  let offers=[];
  for(let q of pool){
   if(q.asia||!q.foreign||q.retention||q.noReturn===S.team||P(q)!==P(p)||wellsConflict83(q)||q.id===p.id)continue;
   if(S.teams[S.team].some(a=>a!==p&&a.name===q.name)||ids().some(t=>S.teams[t].some(a=>identityKey84(a)===identityKey84(q))))continue;
   const price=Math.ceil(Math.min(dollars(q),S.y>=2019?100:350)/2);
   if(price>left)continue;
   offers.push({q,price});
   if(offers.length>=3)break
  }
  if(!offers.length)continue;
  const pack=({x,h,...data})=>({id:x.id,...data});
  S.mid86={id:p.id,line,old,left,offers,schedule,clubs:clubs.map(c=>({...c,b:c.b.map(pack),p:c.p.map(pack),cover86:c.cover86?.map(pack)}))};
  save();return true
 }
 return false
}
function runCalendar86(clubs,schedule,interrupt){
 const resumed=!!S.mid86;
 if(resumed){
  const m=S.mid86,club=clubs.find(c=>c.st.id===S.team),old=own().find(x=>x.id===m.id);
  const o=m.offers.find(x=>x.q.id===m.choice);
  if(o&&old&&o.price<=m.left&&!wellsConflict83(o.q)){
   const p=S.foreignFree.find(x=>x.id===o.q.id)||o.q;
   let a=P(old)?club.p:club.b,i=a.findIndex(b=>b.x===old);
   const role=old.last.role;
   S.swap86={y:S.y,team:S.team,fee:m.old,credit:old.renewals||0,out:old.name,in:p.name,outId:old.id,inId:p.id,cost:o.price};
   releasePlayer(old,S.team);old.passed82=S.y;old.noReturn=S.team;
   contract(p,S.team,o.price,1);assignNumbers();
   const q=gameEntry86(p,S.team,role);
   if(S.data90)replacementRates90(q,club);
   if(i!==-1)a[i]=q;
   log('전반기 교체 · '+old.name+' → '+p.name+' / '+cashUSD86(o.price))
  }else log('전반기 면담 · '+(old?.name||'외국인 선수')+' 후반기 신임');
  delete S.mid86
 }
 const me=clubs.find(c=>c.st.id===S.team).st;
 for(let i=0;i<schedule.length;i++){
  let [a,b]=schedule[i];match(clubs[a],clubs[b],S.y>=2025?11:12);
  if(!resumed&&interrupt&&me.w+me.l+me.d>=Math.ceil(games(S.y)/2)){
   interrupt=false;
   if(breakDecision86(clubs,schedule.slice(i+1)))return true
  }
 }
 delete S.interrupt86;return false
}
function showBreak86(){
 const m=S.mid86;if(!m)return;
 const p=own().find(x=>x.id===m.id),s=m.clubs.find(c=>c.st.id===S.team).st;
 const club=m.clubs.find(c=>c.st.id===S.team);
 const bench=(P(p)?club.p:club.b).findIndex(e=>e.id===m.id)>=(P(p)?13:9);
 show('<div class="dlg"><div class="label">ALL-STAR BREAK　/　'+S.y+'</div><h2 class="gap">외국인 선수 교체 보고</h2><p>'+nm(S.team)+' · '+s.w+'승 '+s.l+'패 '+s.d+'무</p>'+
 '<div class="brief gap"><strong>'+esc(p.name)+' · '+posLabels[p.last.role]+' · 현재 '+p.ov+'</strong><p>'+m.line+'</p>'+muted('전반기 지급 '+cashUSD86(m.old))+'</div>'+
 '<p class="subline">단장님, 전반기 부진 또는 출장 부족으로 대체 후보를 뽑았습니다. 시즌 중 교체 기회는 한 번입니다.</p>'+
 btn('후반기에도 '+esc(p.name)+' 신임','continue86','','full faint gap')+
 '<h3 class="gap">잔여 시즌 계약 · 최대 '+cashUSD86(m.left)+'</h3>'+
 m.offers.map(({q,price})=>{
  const r=p.last.role,cost=cost82(q,r);
  const usage=bench?'1군 백업 · 주전 미보장':posLabels[r]+' 기용 · '+(cost?'적응 감점 −'+cost:'적응 감점 없음');
  return '<div class="line"><div><strong>'+esc(q.name)+'</strong> '+pos(q)+' · 현재 '+q.ov+'<br>'+muted(usage)+'<br>'+muted(cashUSD86(price))+'</div>'+btn('교체 영입','continue86',q.id,'smallBtn primary')+'</div>'
 }).join('')+
 muted('일반 외국인만 동일 투타 구분으로 교체합니다. 전·후반기 계약금은 연간 금액의 절반으로 계산합니다.')+'</div>')
}
function continueSeason86(id){
 const m=S.mid86;
 if(!m||S.phase!=='off'||id&&!m.offers.some(o=>o.q.id===id))return;
 if(id&&!confirm('기존 선수를 방출하고 대체 선수와 계약할까요?'))return;
 m.choice=id;play()
}
