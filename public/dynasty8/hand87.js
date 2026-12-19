'use strict';
// A lookup only. Do not change eligibility, ratings, or a saved player's school.
function schoolIndex87(groups){
 const map=new Map();
 for(const [label,list] of Object.entries(groups))for(const id of list.split(' '))map.set(id,label);
 return map
}
const handedness87=schoolIndex87(handGroups87),highSchool87=schoolIndex87(academyGroups87);
function biographic87(p){
 if(!p||p.replay)return {};
 const id=importId87(p),hand=(S.y>=2026&&handChange87[id])||handedness87.get(id);
 const school=highSchool87.get(id);
 return {hand,school}
}
function schoolText87(p){
 const {school}=biographic87(p);
 const current=p.school||'';
 if(!school||current.includes(school)||school.includes(current)&&current)return current;
 if(current.endsWith('대')&&!current.includes('-'))return school+' · '+current;
 return current||school||''
}
function traitsLine87(p,drafting){
 const {hand}=biographic87(p);
 const line=[hand,!drafting&&schoolText87(p)].filter(Boolean).join(' · ');
 return line?'<p class="subline bioLine87">'+esc(line)+'</p>':''
}
