'use strict';
// 2012 NC and 2014 KT drafted before joining the top division. Their signed
// rookies remain in the draft record until the following winter.
{
 const c=classes[2012]?.find(x=>x[5]==='62927'&&x[0]==='김태우'&&x[2]==='단국대');
 if(c)c[4]='NC'
}
function founder87(y){return y===2012?'NC':y===2014?'KT':null}
// The first two SK expansion classes had three consecutive first picks.
for(const [y,i,n,id,t,from] of [[2002,16,'윤길현','72862','SK','HD'],[2002,17,'박창근','72813','SK','HD'],[2013,20,'윤강민','63936','NC','HH']]){
 const row=classes[y]?.[i];
 if(row?.[0]===n&&row[5]===id&&row[3]===1&&row[4]===from)row[4]=t
}
function snakeRound87(y,r){return r>0&&r%2===0&&(y===2001||y>=2007&&y<=2016)}
function foundingOrder87(rows,y){
 const club=y<=2002?'SK':y===2012||y===2013?'NC':y===2014||y===2015?'KT':null;
 const out=rows.filter(x=>x.round===0),one=rows.filter(x=>x.team===club&&x.round===1);
 const supplement=one.slice(1),after=club==='NC'?2:1;
 if(club==='SK')out.push(...one);
 for(let r=1;r<=Math.max(...rows.map(x=>x.round));r++){
  const round=rows.filter(x=>x.round===r&&!(club==='SK'?one:supplement).includes(x));
  if(snakeRound87(y,r))round.reverse();
  out.push(...round);
  if(club!=='SK'&&r===after)out.push(...supplement)
 }
 return out
}
// The save's serial number still includes priority picks. A separate field
// matches the public numbering of the national draft after local selections.
function pickInfo87(i){
 const d=draft(),row=d.queue[i];
 if(row&&d.open91)return {overall87:i+1,stage87:d.stages91?.[i]};
 if(!S.data87||!S.era||!row)return {};
 const [team,r]=row;
 const before=d.queue.slice(0,i),local=before.filter(q=>!q[1]).length;
 if(!r){
  const priority=(S.y===2012||S.y===2013)&&team==='NC'||(S.y===2014||S.y===2015)&&team==='KT'&&i<2;
  return {stage87:priority?'우선 지명':'1차 지명'}
 }
 const special=r===1&&((S.y===2012||S.y===2013)&&team==='NC'||(S.y===2014||S.y===2015)&&team==='KT')&&before.some(([t,j])=>j===1&&team===t);
 return {overall87:i-local+1,stage87:special?'특별 지명':undefined}
}
function turnLabel87(i){
 const z=pickInfo87(i),r=draft().queue[i]?.[1];
 if(!r&&z.stage87)return z.stage87;
 return (z.stage87||roundName(r))+' · '+displayPick87(i)
}
function selectionLabel87(x){
 return (x.stage87||roundName(x.round))+(x.stage87&&!x.overall87?'':' · '+(x.overall87||x.no)+'순위')
}
function displayPick87(i){
 const z=pickInfo87(i);
 return z.overall87?'전체 '+z.overall87+'순위':z.stage87||'전체 '+(i+1)+'순위'
}
function enrollFounders87(t){
 const list=S.draft?.founders87;
 if(!list?.length||founder87(S.y-1)!==t)return;
 const used=new Set(all().map(identityKey84));
 let n=0;
 for(const p of list){
  if(p.oldTeam!==t||p.draftYear!==S.y-1||used.has(identityKey84(p)))continue;
  p.age++;p.ov=advanceRating(p);p.stay=0;
  S.teams[t].push(p);used.add(identityKey84(p));n++
 }
 delete S.draft.founders87;
 log(short(t)+' 1군 합류 · 전년도 지명 신인 '+n+'명 등록')
}
