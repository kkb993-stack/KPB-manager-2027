'use strict';
// Maximum contract length is not a guarantee of employment at that salary.
// Announced extension spans only. WAR conditions are the game's own rules.
const plusYears87={"2026/62360":1,"2026/77637":1,"2025/78168":1,"2025/77263":1,"2025/73211":1,"2025/63543":2,"2025/77211":1,"2024/65060":2,"2024/61643":2,"2024/64153":2,"2024/77564":1,"2024/79608":2,"2024/64610":1,"2024/79764":1,"2023/62363":1,"2023/62907":3,"2023/76232":2,"2023/60263":1,"2023/62556":1,"2023/78756":1,"2022/76290":2,"2021/77211":1,"2021/79240":3,"2021/76430":1,"2021/76802":1,"2021/73117":1,"2021/75566":1,"2020/71837":1,"2020/76650":1,"2020/74465":1,"2020/73136":1,"2020/73750":1,"2020/79608":2,"2019/74163":1,"2019/74729":1,"2019/75342":1,"2018/70410":1,"2018/73248":1,"2018/72546":1,"2018/77463":1,"2018/75808":1,"2016/72214":1,"2016/71845":1,"2016/71857":1,"2016/70756":1,"2016/70646":1,"2015/73209":1,"2015/72216":1,"2015/99563":1,"2015/70553":1,"2011/72133":1,"2008/94228":1,"2008/98144":1,"2006/96362":2};
function extensionLength87(p,years){
 if(!S.data87||!p.group||p.foreign||years<=1)return 0;
 const key=openingFAKey87(p);
 if(key&&benchmark86(p))return Math.min(years-1,plusYears87[key]||0);
 const r=stable(p,'extend/'+S.salt+'/'+S.y)%100;
 return r<(p.age>=34?29:10)?(years>=4&&r<6?2:1):0
}
function span87(x){
 return (x.plus87?(x.years-x.plus87)+'+'+x.plus87:x.years)+'년'
}
function extensionControl87(x){
 if(!S.data87)return '';
 return '<label class="field gap">계약 보장 방식<select id="plus87">'+extensionOptions87(x.years,x.plus87)+'</select></label>'+
 '<p class="subline" id="clause87"></p>'
}
function extensionOptions87(n,plus){
 return Array.from({length:Math.min(n,4)},(_,i)=>'<option value="'+i+'"'+(i===plus?' selected':'')+'>'+
  (i?span87({years:n,plus87:i})+' · 마지막 '+i+'년 조건부':n+'년 전액 보장')+'</option>').join('')
}
function extensionInputs87(x,wanted){
 const select=$('plus87');if(!select||!$('clause87'))return;
 const plus=Math.min(x.years-1,Number(wanted??select.value)||0);
 if(select.dataset.max!==String(x.years)||wanted!=null){
  select.innerHTML=extensionOptions87(x.years,plus);
  select.dataset.max=String(x.years)
 }
 if(plus)x.plus87=plus;
 $('clause87').textContent=plus?'보장 마지막 해 WAR 1.5 이상이면 같은 연봉으로 '+plus+'년 연장합니다. 미달 시 연장 없이 계약이 끝나며 FA 자격은 등록 기간을 따릅니다.':'계약 기간 전체의 연봉을 보장합니다.'
}
function extensionNote87(d){
 if(!d.plus87)return '';
 if(d.resolved87)return d.extended87?' · '+d.plus87+'년 연장 확정':' · 연장 조건 미달';
 return ' · '+(d.y+d.years-d.plus87-1)+'년 WAR 1.5 이상 시 '+d.plus87+'년 연장'
}
function extensionWinter87(p,t){
 const d=p.deal;
 if(!d?.plus87||d.resolved87||p.years!==1||S.y!==d.y+d.years-d.plus87)return;
 d.resolved87=S.y;
 d.extended87=!!(p.last?.y===S.y-1&&p.last.war>=1.5);
 if(d.extended87)p.years+=d.plus87;
 const note={id:p.id,y:S.y,t,extended:d.extended87,deal:d.y,years:d.plus87,war:p.last?.war||0};
 (S.extensions87??=[]).push(note);
 if(t===S.team)log(p.name+' · WAR '+fmt(note.war)+(d.extended87?' / '+d.plus87+'년 연장':' / 계약 연장 조건 미달'))
}
function contractRunning87(d,y){
 if(d.y+d.years<=y)return false;
 if(!d.plus87||d.y+d.years-d.plus87>y)return true;
 return !!S.extensions87?.some(q=>q.id===d.id&&q.deal===d.y&&q.y<=y&&q.extended)
}
