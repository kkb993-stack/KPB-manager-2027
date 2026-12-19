'use strict';
// New draft choices only. Source IDs are linked by split87 and farmBio87.
// A later college entry does not change the draft club, year or save key.
{
 for(const [y,i,name,school,round,club,source,birth,listed,other,first] of [
  [2001,58,'곽국희','성남고',7,'SK','71809',1982,'OF','RP','OF'],
  [2001,67,'문왕식','효천고',8,'LT','75553',1982,'OF','RP','RP'],
  [2001,69,'임성민','마산상고',8,'HT','75648',1982,'SP','OF','OF'],
  [2001,91,'박정규','한서고',11,'HT','71664',1981,'SP','DH','SP'],
  [2002,94,'최무영','춘천고',11,'SS','72450',1982,'SP','OF','SP'],
  [2003,31,'정현석','대전고',4,'LT','78745',1984,'SP','OF','OF'],
  [2003,44,'이유섭','휘문고',5,'HD','73350',1984,'IF','RP','IF'],
  [2003,66,'이인철','배명고',8,'HT','77621',1984,'IF','RP','RP'],
  [2004,33,'남찬섭','중앙고',4,'BE','74240',1985,'SP','IF','IF'],
  [2004,41,'구명환','경북고',5,'BE','74244',1986,'SP','OF','SP'],
  [2006,28,'박성남','동성고',3,'BE','76257',1987,'IF','RP','RP'],
  [2007,47,'이천웅','성남서고',6,'SK','61186',1988,'SP','OF','OF'],
  [2008,44,'임경남','송원대',5,'HD','d2008_44',1987,'SP','IF','SP'],
  [2009,57,'류기훈','제물포고',7,'SK','63605',1990,'OF','RP','RP']
 ]){
  const key='d'+y+'_'+i,row=classes[y]?.[i],linked=prospectIds84[key];
  if(!row||row[0]!==name||row[1]!==listed||row[2]!==school||row[3]!==round||
     row[4]!==club||row[5]||entryPaths87.has(key)||birth83[source]!==birth)continue;
  // Lim has no confirmed KBO identifier. Require the reviewed local draft key.
  if(source===key){
   if(linked||typeof farmKeys87==='undefined'||!farmKeys87.has(key))continue
  }else if(linked?.[0]!==name||linked[1]!==school||linked[2]!==source||linked[3])continue;
  const paths=listed==='SP'?[listed,other]:[other,listed];
  entryPaths87.set(key,{y,i,name,school,listed,paths,first,source})
 }
}
