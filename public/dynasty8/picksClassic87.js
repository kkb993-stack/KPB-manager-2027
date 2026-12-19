'use strict';
// 2004–06 draft labels, independent of later registrations and save keys.
// See docs/team/picksClassic87.md for evidence and conflicts.
{
 const occupied=new Set([...Object.values(classes).flat().map(row=>row[5]),
  ...Object.values(prospectIds84).map(e=>e[2]),...people.map(z=>z[0]),
  ...['team','entries','hitters','pitchers'].flatMap(k=>Object.keys(form26Data87[k]))
 ].map(String));
 for(const [y,i,name,pos,school,round,team,id,birth,schoolAtPick,nameAtPick] of [
  [2004,54,'김웅비','SP','경기고',7,'SK','78690',1985],
  [2005,19,'김현중','C','성남고',2,'SS','75419',1986],
  [2005,52,'김기남','C','원광대',6,'HD','75326',1982],
  [2005,55,'박병일','IF','상원고',7,'SS','75465',1985,'대구상원고'],
  [2006,50,'김남영','OF','천안북일',6,'SK','76833',1987,'천안북일고'],
  [2006,56,'김성환','IF','경희대',7,'HH',null,1982],
  [2006,66,'현철민','C','덕수정보',8,'SS','76443',1987,'덕수정보고','현승민']
 ]){
  const key='d'+y+'_'+i,row=classes[y]?.[i];
  if(!row||row[0]!==name||row[1]!==pos||row[2]!==school||row[3]!==round||
     row[4]!==team||row[5]||prospectIds84[key]||entryPaths87.has(key)||
     farmKeys87.has(key)||birth83[key]!=null||id&&occupied.has(id)||
     id&&birth83[id]!=null&&birth83[id]!==birth)continue;
  if(schoolAtPick)row[2]=schoolAtPick;
  if(nameAtPick)row[0]=nameAtPick;
  if(id){
   prospectIds84[key]=[row[0],row[2],id];
   occupied.add(id)
  }
  birth83[id||key]=birth;
  farmKeys87.add(key);
  if(key==='d2005_55')entryPaths87.set(key,{
   y,i,name,school:row[2],listed:pos,paths:['RP','IF'],first:'IF',source:id
  })
 }
 // No verified registration number or birth year for these draft slots.
 for(const [y,i,expected,column,value] of [
  [2004,39,'김용국/OF/청주기공/5/HH',2,'청주기계공고'],
  [2004,62,'이동훈/IF/경남상고/9/LT',1,'3B'],
  [2006,71,'김창호/OF/진흥고/9/SS',2,'광주진흥고']
 ]){
  const row=classes[y]?.[i],key='d'+y+'_'+i;
  if(row?.join('/')===expected&&!prospectIds84[key]&&!farmKeys87.has(key)&&
     !entryPaths87.has(key)&&birth83[key]==null)row[column]=value
 }
}
