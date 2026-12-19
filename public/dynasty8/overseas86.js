'use strict';
// The game models a successful international bid, not individual games in MLB or NPB.
function exportBid86(p,t){
 const h=p.last;
 if(!h||h.y!==S.y-1||p.foreign||p.replay||p.status==='abroad'||p.locked===S.y||p.years>1||
   p.service<(p.faCount||p.post89?4:7)||p.age>34||p.age<23||p.returned86>=S.y-3)return;
 let great=P(p)?(h.ip>=games(h.y)*.95&&h.era<=3.15&&h.war>=5||h.ip>=55&&h.era<=1.95&&h.war>=2.5&&h.sv>=28):
   h.pa>=games(h.y)*3.1&&h.ops>=.94&&h.war>=5.5;
 if(!great||S.teams[t].filter(x=>P(x)===P(p)).length<=(P(p)?11:15))return;
 const eligible=p.service>=(!S.data89&&S.y<2023&&!p.faCount?9:faNeeds(p));
 const roll=k=>stable(p,'overseas/'+S.y+'/'+S.salt+k)%100;
 if(roll('chance')>=clamp(13+Math.max(0,h.war-5)*4-(p.age>31?7:0),6,35))return;
 const mlb=roll('destination')<(p.age<=30?68:31);
 const years=mlb?3+roll('years')%3:2+roll('years')%2;
 const offer=Math.round((mlb?525:113)*years*scale8()*clamp(h.war/6,.45,1.7));
 const fee=eligible?0:Math.round(offer*(mlb?.17:.10));
 return {id:p.id,t,name:p.name,league:mlb?'MLB':'NPB',years,offer,fee,y:S.y,method:eligible?'해외 FA':'포스팅',war:h.war}
}
function dispatch86(b,freeAgent=false){
 const p=freeAgent?S.free.find(q=>q.id===b.id&&q.oldTeam===b.t&&q.group):S.teams[b.t]?.find(q=>q.id===b.id);
 if(!p||p.foreign||b.y!==S.y||p.status==='abroad'||S.retired.some(q=>q.id===b.id))return false;
 if(freeAgent)S.free=S.free.filter(q=>q!==p);
 else S.teams[b.t]=S.teams[b.t].filter(q=>q!==p);
 delete p.plan;delete p.squad86;delete p.debt;delete p.deal;
 p.oldTeam=b.t;p.status='abroad';p.abroad=b.league;p.exitYear=S.y;p.processed=true;
 p.expat86={...b,back:S.y+b.years};p.years=0;p.service=0;p.partial=0;clearService89(p);if(!S.data89||freeAgent||b.method==='해외 FA')p.faCount=(p.faCount||0)+1;p.group=null;
 S.retired.push(p);(S.exits86??=[]).unshift({...b});
 if(b.fee){
  // Only the owner's approved share is available for payroll.
  const allowance=one(Math.min(12*scale8(),.13*b.fee*.20));
  (S.reinvest86??={})[b.t]=allowance
 }
 log(p.name+' · '+short(b.t)+' → '+b.league+' '+(b.prior88?'':b.years+'년 ')+b.method);return true
}
function international86(){
 S.reinvest86={};delete S.posting86;
 const back=[];
 for(let p of S.retired.filter(q=>q.status==='abroad'&&q.expat86)){
  const x=p.expat86;
  p.age++;if(p.age>=32)p.ov=clamp(p.ov-2,40,p.pot);
  if(x.back<=S.y)back.push(p)
 }
 for(const t of ids()){
  const a=S.teams[t].map(p=>exportBid86(p,t)).filter(Boolean).sort((a,b)=>b.war-a.war);
  const b=a[0];if(!b)continue;
  if(t===S.team&&b.method==='포스팅'){
   S.posting86=b;log(b.name+' · 해외 포스팅 승인 요청')
  }else if(b.method==='해외 FA'||stable(b,'post'+S.y+S.salt)%10<8)dispatch86(b)
 }
 for(const p of back){
  const x=p.expat86,destination=x.returnTeam88||x.t;
  const t=destination==='HD'&&S.teams.WO?'WO':destination;
  S.retired=S.retired.filter(q=>q!==p);delete p.processed;delete p.abroad;delete p.expat86;
  p.oldTeam=t;p.returned86=S.y;if(S.data89)p.post89=true;p.service=0;p.partial=0;p.ineligible=true;
  p.salary=salary(p.ov);p.ask=p.salary;p.marketYear=S.y;p.status='free';p.origin='해외 복귀';
  if(S.teams[t]&&(x.method==='포스팅'||x.returnTeam88)){
   if(x.returnTeam88&&p.id==='90687'&&S.y===2011){p.salary=.7;p.pos='RP'}
   if(x.returnTeam88&&p.id==='75421'&&S.y===2020)p.pos='RP';
   p.years=1;p.status='signed';p.signedYear=S.y;p.stay=0;
   delete p.ask;S.teams[t].push(p);log(p.name+' · '+x.league+'에서 '+short(t)+' 복귀')
  }else{
   p.stay=0;p.jersey=null;S.free.push(p);log(p.name+' · '+x.league+' 계약 만료 / 자유계약 복귀')
  }
 }
}
function considerPosting86(approve){
 let bid=S.posting86;if(!bid)return;
 if(approve)dispatch86(bid);else log(bid.name+' · 포스팅 유보, 구단 잔류');
 delete S.posting86;assignNumbers();save();close();render()
}
function frontOffice86(){
 const q=S.posting86,news=(S.exits86||[]).filter(b=>b.y===S.y);
 if(!q&&!news.length)return '';
 return '<section class="board84 international86">'+title('해외 진출')+(q?'<p>포스팅 요청 · '+esc(q.name)+'　'+esc(q.league)+'</p>'+btn('구단 승인 심사','posting86','','faint full'):'')+
 news.map(b=>'<div class="line"><b>'+esc(b.name)+'</b><span>'+short(b.t)+' → '+esc(b.league)+'</span>'+badge(b.method)+'</div>').join('')+'</section>'
}
function postingRoom86(){
 const b=S.posting86;if(!b)return;
 const p=own().find(x=>x.id===b.id);if(!p)return;
 const role=lineup82(S.team).roles.get(p)||p.pos;
 const depth=own().filter(x=>x!==p&&natural82(x,role)&&x.squad86!=='farm').sort(byOV)[0];
 dlg('포스팅 승인 요청','<div class="brief"><strong>'+esc(b.name)+' · '+esc(b.league)+'</strong><p>직전 시즌 WAR '+fmt(b.war)+' · 통산 인정 7시즌 이상</p><p>'+b.years+'년 총 '+cashUSD86(b.offer)+'</p></div>'+
 '<p class="gap">'+posLabels[role]+' 공백 · 현재 '+p.ov+' → '+(depth?'대체 후보 '+esc(depth.name)+' '+depth.ov:'같은 포지션 후보 없음')+'</p>'+
 '<p>승인 시 연봉 '+wageDisplay89(p.salary)+'억 원 절감 · 사치세는 재산정됩니다.</p>'+
 '<p class="subline">구단 이적료 '+cashUSD86(b.fee)+' 중 '+fmt(one(Math.min(12*scale8(),.13*b.fee*.20)))+'억 원을 올해 국내 예산에 반영합니다. 가상 계약 종료 후 '+(b.y+b.years)+'년 원소속 구단으로 복귀합니다.</p>'+
 '<div class="two gap">'+btn('잔류 요청','stay86')+btn('해외 진출 승인','grant86','','primary')+'</div>')
}
function foreignCareer86(p){
 const a=(S.exits86||[]).filter(b=>b.id===p.id);
 if(!a.length)return '';
 return '<div class="brief gap"><strong>해외 계약 이력</strong>'+a.map(b=>'<p>'+b.y+'년 '+short(b.t,b.y)+' → '+esc(b.league)+' · '+esc(b.method)+'<br>'+(b.prior88?'실제 진출 기록'+(b.id==='75421'&&S.y>=2020?' · 2019년 삼성 계약, 2020년 1군 복귀':''):b.years+'년 '+cashUSD86(b.offer))+'</p>').join('')+'</div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled||!S||S.phase!=='off')return;
 switch(b.dataset.do){
 case 'posting86':postingRoom86();break;
 case 'stay86':considerPosting86(false);break;
 case 'grant86':considerPosting86(true);break
 }
});
