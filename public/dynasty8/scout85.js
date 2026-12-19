'use strict';
// Public evaluations use only the entry class, tools, club and current game record.
// Neither the editor tier nor the true ceiling is available to these functions.
function boardGrade85(score){return score>=89?'S':score>=81?'A':score>=72?'B':score>=63?'C':'D'}
function scout85(p,round,slot){
 const draw=(label,n)=>stable(p,'scout85/'+S.salt+'/'+label)%n;
 const r=round??8;
 const reputation=r<=1?86:r<=3?79:r<=5?74:r<=7?69:64;
 // Entry reputation is a design estimate, not the player's future MLB/KBO record.
 let base=reputation+clamp(Math.round((p.ov-57)*.35),-4,5)+draw('A',9)+draw('B',9)-8;
 if(!p.replay){
  if(p.id==='76529'&&p.name==='나승현')base=93+draw('consensus',4);
  if(p.id==='76715'&&p.name==='류현진')base=88+draw('consensus',5);
  if(p.id==='76232'&&p.name==='양의지')base=64+draw('consensus',6)
 }
 p.marketScout85=clamp(base,49,97);
 p.scout=entryOpinion85(p,S.team);p.grade=boardGrade85(p.scout);
 p.entryRound85=r;
 return p
}
function entryOpinion85(p,t){
 const center=p.marketScout85;
 if(center==null)return p.scout??p.ov;
 const span=clamp(Math.round((p.uncertainty||8)*.6),3,7);
 return clamp(center+stable(p,'area85/'+S.salt+'/'+t)%(2*span+1)-span,45,98)
}
function publicRating85(p,t=S.team){
 const opening=entryOpinion85(p,t);
 if(!p.draftYear&&p.classYear&&!p.foreign)return opening;
 const years=p.draftYear?Math.max(0,S.y-p.draftYear):10;
 const observed=p.ov+clamp((27-p.age)*1.6,0,16)+clamp((p.last?.war??0)*.55,-2,3);
 const weight=clamp(1-years*.26-(p.history?.length||0)*.08,0,1);
 return clamp(Math.round(weight*opening+(1-weight)*observed),40,99)
}
function scoutGrade85(p){return boardGrade85(publicRating85(p))}
function scoutRole85(p,grade=scoutGrade85(p)){
 const i='SABCD'.indexOf(grade);
 const lines=p.pos==='SP'?['1선발감','상위 선발감','선발 로테이션 후보','대체 선발 후보','장기 육성형']:
  P(p)?['리그 대표 마무리감','필승조 후보','주요 불펜감','추격조 후보','장기 육성형']:
  p.pos==='C'?['리그 대표 포수감','주전 안방마님감','주전 경쟁 후보','백업 포수 후보','장기 육성형']:
  ['MVP 후보급','주전 핵심 타자감','주전 경쟁 후보','백업 야수 후보','장기 육성형'];
 return lines[i]||'추가 관찰'
}
function scoutReport85(p){
 const rookie=p.classYear&&!p.draftYear&&!p.foreign;
 const young=p.age<=23&&(!p.draftYear||S.y-p.draftYear<3);
 const confidence=rookie?(p.uncertainty>8?'추가 관찰 필요':'관찰 신뢰도 보통'):p.history?.length>=3?'실전 기록 중심':young?'성장 관찰 중':'현재 기량 중심';
 const g=scoutGrade85(p);
 const role=young||rookie?scoutRole85(p,g):P(p)?(p.ov>=86?'에이스급':p.ov>=76?'주축 투수':'뎁스 보강'):(p.ov>=86?'리그 대표 타자':p.ov>=76?'주전급 타자':'뎁스 보강');
 let note='';
 if(rookie){
  const notes=['실전 경험이 더 필요합니다.','즉시 전력보다는 육성 계획이 중요합니다.','기량의 기복을 더 살펴야 합니다.'];
  note=p.ov>=69?'개막 엔트리 경쟁이 가능한 즉시 전력입니다.':notes[stable(p,'note'+S.salt)%notes.length];
  if(!p.replay&&p.id==='76232')note='포수 수비를 더 지켜볼 필요가 있습니다. 타격은 시간을 두고 평가할 선수입니다.';
  if(!p.replay&&p.id==='76529')note='빠른 공이 돋보입니다. 짧은 이닝 승부에 바로 투입할 만합니다.';
  if(!p.replay&&p.id==='76715')note='제구와 경기 운영이 좋은 좌완입니다. 선발로 꾸준히 기회를 줄 만합니다.'
 }
 return '<div class="opinion85">'+grade(g)+'<div><b>'+role+'</b><small>우리 구단 스카우트 · '+confidence+'</small></div>'+
 (note?'<p>'+note+'</p>':'')+'</div>'
}
function earlyTools85(p){
 if(p.replay)return;
 const id=identityKey84(p);
 if(id==='76529'&&p.name==='나승현')p.ov=71+stable(p,'ready'+S.salt)%5;
 if(id==='76715'&&p.name==='류현진')p.ov=74+stable(p,'ready'+S.salt)%5;
 if(id==='76232'&&p.name==='양의지')p.ov=clamp(p.ov+3,51,58);
 if(['77637','77829','75620','74513','68341','76355','52701','51648','79229','61101'].includes(id)&&P(p))p.pos='SP'
}
// The development profile emerges through game experience. Never expose it at draft time.
function matureTools85(p,t){
 if(p.replay||p.marketScout85==null)return;
 const id=identityKey84(p),elapsed=p.draftYear?Math.max(0,S.y-p.draftYear):0;
 if(!p.draftYear&&!['76715','76529'].includes(id))return;
 const profile=({
  '76232':{contact:7,eye:5,slug:4,field:7,speed:-5,durability:86},
  '72443':{contact:7,eye:6,slug:6,field:-2,speed:-4,durability:92},
  '71752':{contact:7,eye:8,slug:5,speed:-5,durability:88},
  '75125':{contact:-1,eye:6,slug:10,field:4,durability:84},
  '75847':{contact:3,eye:6,slug:8,field:5,durability:86},
  '67341':{contact:10,eye:7,slug:1,field:6,speed:5,durability:89},
  '77532':{contact:9,eye:5,slug:1,speed:4,durability:92},
  '74540':{contact:3,eye:3,slug:6,field:5,durability:90},
  '76290':{contact:8,eye:6,slug:3,field:2,durability:91},
  '76715':{stuff:8,control:10,breaking:9,stamina:13,movement:8,durability:92},
  '76529':{stuff:7,control:-4,breaking:0,stamina:-6,movement:0,durability:77},
  '77829':{stuff:9,control:5,breaking:9,stamina:11,movement:7,durability:85},
  '77637':{stuff:7,control:6,breaking:7,stamina:13,movement:6,durability:95},
  '75421':{stuff:10,control:8,movement:9,breaking:5,stamina:-5,durability:92}
 })[id];
 if(!profile)return;
 const fraction=['76715','76529'].includes(id)?1:clamp(elapsed/4,0,1);
 for(const [key,v] of Object.entries(profile))t[key]=Math.round(t[key]*(1-fraction)+v*fraction)
}
function shortRole85(p){
 const index='SABCD'.indexOf(scoutGrade85(p));
 return (p.pos==='SP'?['에이스','선발','로테이션','대체','육성']:P(p)?['마무리','필승조','불펜','추격조','육성']:['MVP','핵심','주전','백업','육성'])[index]||'관찰'
}
function restoreScouts85(){
 const d=draft();
 if(d.done||d.legacy)return;
 for(const p of d.players){
  if(p.marketScout85!=null||p.draftYear||p.history?.length)continue;
  const year=p.replay?p.classYear:S.y,rows=classes[year]||[];
  const row=rows.find((r,i)=>p.replay?r[0]===p.name&&r[2]===p.school:
    r[5]&&r[5]===identityKey84(p)||('d'+year+'_'+i)===p.id&&(p.name===r[0]||p.school===r[2]));
  const round=row?.[3]??(p.local?0:8);
  // A replay player keeps the ceiling drawn in the previous version.
  if(!p.replay&&row&&!p.editor85){earlyTools85(p);seedTalent85(p,'draft',round)}
  scout85(p,round)
 }
}
