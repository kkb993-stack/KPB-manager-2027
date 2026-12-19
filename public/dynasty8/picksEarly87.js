'use strict';
// Individually checked 2001–2003 picks. See docs/team/picksEarly87.md.
// Keep the draft key. Four-digit source numbers are not KBO player IDs.
{
 const occupied=new Set([
  ...people.map(p=>p[0]),...Object.values(classes).flat().map(r=>r[5]).filter(Boolean),
  ...Object.values(prospectIds84).map(v=>v[2]),
  ...Object.keys(form26Data87.team),...Object.keys(form26Data87.entries),
  ...Object.keys(form26Data87.pitchers),...Object.keys(form26Data87.hitters)
 ].map(String));
 for(const [key,name,role,school,round,club,id,birth,schoolAtPick,roleAtPick] of [
  ["d2001_38","이윤호","IF","속초상고",4,"LG","75164",1982],
  ["d2001_73","박재민","IF","청주기공",8,"SS","75414",1982,"청주기계공고"],
  ["d2002_2","김지완","1B","인천고-건국대",0,"SK","72840",1979,null,"SP"],
  ["d2002_18","곽철병","SP","경주고-경남대",2,"SK","72846",1979],
  ["d2002_30","이시몬","SP","인천고",3,"LG",null,1983],
  ["d2002_52","박상중","SP","제주관대",6,"HT","72642",1982,"제주관광대"],
  ["d2002_74","유희상","IF","경남고",9,"SK",null,1983],
  ["d2002_98","남궁훈","SP","덕수정보",12,"HT","76955",1984,"덕수정보고"],
  ["d2002_103","송선목","SP","부천고",12,"HD","72353",1983],
  ["d2003_36","김한상","OF","덕수정보",4,"HD","78019",1984,"덕수정보고"],
  ["d2003_47","박민철","C","인창고",6,"LT",null,1984],
  ["d2003_51","김동훈","IF","덕수정보",6,"HH","77704",1984,"덕수정보고"],
  ["d2003_52","최창우","IF","경남상고",6,"HD",null,1984],
  ["d2003_61","곽동현","C","대구상고",7,"SS","77412",1984],
  ["d2003_69","김형준","SP","대구상고",8,"SS","60469",1984]
 ]){
  const [year,index]=key.slice(1).split('_'),row=classes[year]?.[index];
  if(!row||row[0]!==name||row[1]!==role||row[2]!==school||row[3]!==round||
     row[4]!==club||row[5]||prospectIds84[key]||birth83[key]!=null||farmKeys87.has(key))continue;
  if(id){
   if(occupied.has(id)||(birth83[id]!=null&&birth83[id]!==birth))continue;
   if(schoolAtPick)row[2]=schoolAtPick;
   if(roleAtPick)row[1]=roleAtPick;
   prospectIds84[key]=[name,row[2],id];
   occupied.add(id);
  }
  birth83[id||key]=birth;
  farmKeys87.add(key);
 }
}
