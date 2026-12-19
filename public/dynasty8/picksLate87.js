'use strict';
// Manually confirmed 2012–2020 picks. See docs/team/picksLate87.md.
// Keep the local key and the original draft slot, also for late signings.
{
 const records=new Map(people.map(z=>[String(z[0]),z]));
 const taken=new Set([
  ...Object.values(classes).flat().map(row=>row[5]).filter(Boolean),
  ...Object.values(prospectIds84).map(e=>e[2]),
  ...Object.keys(form26Data87.team),...Object.keys(form26Data87.entries),
  ...Object.keys(form26Data87.hitters),...Object.keys(form26Data87.pitchers)
 ].map(String));
 for(const [key,name,role,school,round,club,id,birth,schoolAtPick,nameAtPick] of [
  ["d2012_31","김지훈","SP","울산공고",3,"SS","62430",1993],
  ["d2012_62","길나온","IF","북일고",7,"WO","62304",1993,null,"길민세"],
  ["d2012_64","김경탁","OF","선린인고",7,"HT","62657",1993,"선린인터넷고"],
  ["d2012_72","송상훈","SP","신일고",8,"LG",null,1993],
  ["d2012_75","신동규","OF","탐라대",8,"BE","62258",1989],
  ["d2012_83","윤여운","C","성균관대",9,"LT","62537",1990],
  ["d2012_84","장우람","SP","건국대",9,"BE","62255",1988],
  ["d2012_85","노승현","SP","영남대",9,"SS","62464",1989],
  ["d2012_88","윤승렬","IF","북일고",10,"HH","62770",1993,null,"윤승열"],
  ["d2013_21","김정수","IF","원광대",1,"NC","63102",1990],
  ["d2013_89","계정웅","IF","신일고",10,"BE","67206",1994],
  ["d2013_93","라준성","IF","고려대",10,"SS","63494",1990],
  ["d2014_31","박상옥","SP","연세대",2,"HT","64613",1991],
  ["d2014_93","최형록","IF","전MIN",8,"BE","64244",1989],
  ["d2014_98","정우석","IF","경남고",9,"HH","64743",1995],
  ["d2015_16","안태경","SP","전TEX",1,"LT","65591",1990],
  ["d2015_49","석지형","SP","일본경제고",4,"LT","65548",1987,"일본경제대"],
  ["d2015_51","정규식","C","오사카학원대",4,"LG","64092",1990],
  ["d2015_108","남지훈","SP","유신고",10,"SK","67890",1996],
  ["d2015_113","배진호","IF","고려대",10,"SS","65414",1992],
  ["d2016_51","염진우","SP","문예대",5,"HH","66703",1993,"디지털문예대"],
  ["d2016_84","양구렬","IF","중앙대",8,"BE","66243",1994,null,"양구열"],
  ["d2017_40","한승훈","SP","경희대",4,"KT","67049",1994],
  ["d2017_58","최종현","C","국제대",5,"SS","67412",1994,"제주국제대"],
  ["d2017_86","김대현","IF","장충고",8,"WO","51006",1998],
  ["d2017_100","이성욱","SP","건국대",10,"KT","67096",1993],
  ["d2018_87","이재승","SP","베명고",8,"WO","68301",1999,"배명고"],
  ["d2019_36","최시혁","SP","북일고",3,"NC","69984",2000,null,"최재익"],
  ["d2020_86","김대한","SP","동성고",8,"WO","50395",2000,"광주동성고","김동은"]
 ]){
  const [y,i]=key.slice(1).split('_'),row=classes[y]?.[i];
  if(!row||row[0]!==name||row[1]!==role||row[2]!==school||row[3]!==round||
     row[4]!==club||row[5]||prospectIds84[key]||birth83[key]!=null||farmKeys87.has(key))continue;
  if(id){
   if(taken.has(id)||birth83[id]!=null&&birth83[id]!==birth)continue;
   const p=records.get(id);
   if(id==='62537'){
    // Yoon Yeo-woon was later registered as Yoon Soo-kang.
    if(key!=='d2012_83'||p?.[1]!=='윤수강'||p[2]!==birth||
       p[4]?.[0]?.[0]!==2012||p[4][0][1]!=='LT')continue;
   }else if(p)continue;
   if(schoolAtPick)row[2]=schoolAtPick;
   if(nameAtPick)row[0]=nameAtPick;
   prospectIds84[key]=[row[0],row[2],id];
   taken.add(id);
  }
  // Song Sang-hoon signed in Japan. His local draft key has no KBO ID.
  birth83[id||key]=birth;
  farmKeys87.add(key);
 }
}
