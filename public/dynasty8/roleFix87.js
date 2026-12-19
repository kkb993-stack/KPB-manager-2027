'use strict';
// Draftee identity and amateur role are separate from later career records.
const entryPaths87=new Map();
// These draftees retain local save keys. Their official profiles are
// connected separately in futuresIds87, after the amateur role is checked.
{
 if(classes[2012]?.[72]?.join('/')==='송상훈/SP/신일고/8/LG')entryPaths87.set('d2012_72',{
  y:2012,i:72,name:'송상훈',school:'신일고',listed:'SP',paths:['SP','OF'],first:'OF'
 });
 if(classes[2021]?.[71]?.join('/')==='김세민/C/청담고/7/SS')entryPaths87.set('d2021_71',{
  y:2021,i:71,name:'김세민',school:'청담고',listed:'C',paths:['SP','C'],first:'C',source:'51409'
 });
 if(classes[2025]?.[105]?.join('/')==='최우혁/SP/라온고/11/BE')entryPaths87.set('d2025_105',{
  y:2025,i:105,name:'최우혁',school:'라온고',listed:'SP',paths:['SP','OF'],first:'SP',source:'55219'
 });
 const nc=classes[2025]?.[56],lg=classes[2025]?.[19];
 if(nc?.join('/')==='이세민/IF/대구상원고/6/NC')nc[1]='SP';
 if(lg?.join('/')==='추세현/IF/경기상고/2/LG')entryPaths87.set('d2025_19',{
  y:2025,i:19,name:'추세현',school:'경기상고',listed:'IF',paths:['SP','IF'],first:'SP',source:'55163'
 })
}
{
 // Last two fields are the alternative training track and the observed
 // first-season role. Keep the draft listing when the two differ.
 for(const [y,i,id,name,school,round,team,old,listed,other,first] of [
  [2002,39,'72461','노병오','청주기공',4,'SS','IF','IF','RP','RP'],
  [2002,85,'72546','문규현','군산상고',10,'LT','SP','SP','SS','SS'],
  [2005,32,'75258','금민철','동산고',4,'BE','OF','OF','RP','RP'],
  [2008,14,'77466','최원제','장충고',1,'SS','OF','RP','OF','RP'],
  [2013,92,'61962','김정후','단국대',10,'SK','RP','OF'],
  [2015,24,'65062','김재윤','전ARI',1,'KT','C','C','RP','RP'],
  [2015,75,'65707','주현상','동아대',7,'HH','RP','3B'],
  [2016,9,'66928','박준영','경기고',0,'NC','SS','RP','SS','RP'],
  [2019,1,'69238','김대한','휘문고',0,'BE','SP','SP','OF','OF'],
  [2025,69,'55122','김종운','창원공고',7,'LG','C','RP','C','RP']
 ]){
  const row=classes[y]?.[i],z=people.find(x=>x[0]===id);
  if(!row||row[0]!==name||row[1]!==old||row[2]!==school||row[3]!==round||
    row[4]!==team||row[5]!==id||z?.[1]!==name)continue;
  row[1]=listed;
  if(other){
   const paths=listed==='SP'||listed==='RP'?[listed,other]:[other,listed];
   entryPaths87.set(id,{y,i,name,school,listed,paths,first})
  }
 }
}
// Called once for a fresh class after scouting. Do not rescore prospects or
// rebuild a signed player's development path when restoring a save.
function entryChoice87(p,y,i){
 const e=entryPaths87.get(p.id);
 if(!e||!S.data87||e.y!==y||e.i!==i||p.classYear!==y||p.name!==e.name||
    p.school!==e.school||p.pos!==e.listed||p.sourceId&&p.sourceId!==p.id&&p.sourceId!==e.source||
    p.paths83||p.draftYear||p.history?.length||p.replay||p.editor85||p.plan)return;
 p.paths83=e.paths.slice();
 p.openingChoice87=e.first
}
