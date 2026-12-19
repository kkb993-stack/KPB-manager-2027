'use strict';
// Correct two same-name joins in the class template. Save keys are retained
// by legacyDraft84. Never redirect a player's own first-team ledger.
{
 if(classes[2007]?.[47]?.join('/')==='이천웅/SP/성남서고/6/SK'&&!prospectIds84.d2007_47){
  prospectIds84.d2007_47=['이천웅','성남서고','61186']
 }
 if(classes[2003]?.[31]?.join('/')==='정현석/SP/대전고/4/LT'&&!prospectIds84.d2003_31){
  prospectIds84.d2003_31=['정현석','대전고','78745']
 }
 // KBO and the independent profile table agree for these domestic names.
 for(const [id,name,oldBirth,birth] of [['71638','오우진',1978,1979],['98639','엄병열',1975,1976]]){
  const record=people.find(z=>z[0]===id&&z[1]===name&&z[2]===oldBirth);
  if(record&&birth83[id]===oldBirth){record[2]=birth;birth83[id]=birth}
 }
 if(classes[2009]?.[57]?.join('/')==='류기훈/OF/제물포고/7/SK'&&!prospectIds84.d2009_57){
  prospectIds84.d2009_57=['류기훈','제물포고','63605'];birth83['63605']=1990
 }
 const old=classes[2004]?.[51],catcher=classes[2024]?.[70];
 if(old?.join('/')==='임성민/RF/대구고/6/LG/75648'){
  draftLinks84.push([2004,51,'임성민','대구고','75648',null,'LG 6R']);
  old.pop();old[1]='SP'
 }
 if(catcher?.join('/')==='이승현/C/경북고/8/HH/55712'){
  draftLinks84.push([2024,70,'이승현','경북고','55712','54706','한화 8R 71순위']);
  catcher.pop();prospectIds84.d2024_70=['이승현','경북고','54706'];birth83['54706']=2005
 }
 const inf=people.find(z=>z[0]==='55712'&&z[1]==='이승현');
 const row=inf?.[4]?.find(z=>z[0]===2025&&z[1]==='HH'&&z[2]==='C');
 if(row)row[2]='IF';
 if(classes[2002]?.[7]?.join('/')==='조순권/2B/유신고/0/HD')classes[2002][7][1]='SP';
 if(classes[2002]?.[56]?.join('/')==='이승엽/SP/부산고/6/BE')classes[2002][56][1]='OF'
}
