'use strict';
// Historical draft labels are retained across later name changes.
// See docs/team/picksMiddle87.md for the source and exceptions for each pick.
{
 const occupied=new Set([...Object.values(classes).flat().map(row=>row[5]),
  ...Object.values(prospectIds84).map(e=>e[2]),
  ...['team','entries','hitters','pitchers'].flatMap(k=>Object.keys(form26Data87[k]))
 ].map(String));
 const ledger=new Map(people.map(z=>[z[0],z]));
 const debuts={'78366':[2008,'WO'],'78413':[2008,'SS'],'79764':[2010,'HH']};
 for(const [y,i,name,pos,school,round,club,id,birth,laterName,verifiedSchool] of [
  [2007,24,'위대한','SP','부산고',3,'SK',null,1987],
  [2007,27,'성민규','OF','네브래스카대',4,'HT','77670',1982],
  [2007,28,'조성원','C','광주일고',4,'HD','78335',1988],
  [2007,31,'김경택','SP','북일고',4,'HH',null,1988],
  [2007,42,'김상준','OF','안산공고',5,'SS','77423',1988],
  [2007,52,'장동웅','C','천안북일',7,'HH','61047',1988,null,'천안북일고'],
  [2007,58,'정윤혁','IF','대구고',8,'SS',null,1988],
  [2007,59,'전준수','OF','광주일고',9,'HT','61600',1988],
  [2008,28,'민성기','SP','중앙고',3,'HD','78366',1989,'민태호'],
  [2008,40,'심세준','SP','경찰청',5,'LT',null,1982],
  [2008,46,'김동현','IF','한양대',5,'SS','78413',1986,'김주현'],
  [2008,58,'이상원','IF','동성고',7,'HT','64067',1989],
  [2008,59,'이종선','IF','단국대',7,'HD','78304',1985],
  [2009,24,'장민제','SP','광주일고',3,'HH','79764',1990,'장민재'],
  [2009,33,'배상현','IF','덕수고',4,'BE','79246',1990,'배건하'],
  [2009,59,'김진솔','OF','경남고',8,'LT','63008',1990],
  [2009,60,'곽동성','SP','대불대',8,'WO',null,1985],
  [2009,61,'안우주','SP','화순고',8,'LG','63665',1989],
  [2009,65,'위대한','IF','연세대',9,'WO',null,1984],
  [2009,67,'이성훈','SP','상원고',9,'SS',null,1989],
  [2010,54,'강백산','OF','광주일고',7,'BE','65309',1991],
  [2010,55,'김문홍','IF','디지털문예대',7,'SK','60897',1987],
  [2010,59,'김경도','IF','덕수고',8,'HH','64728',1991],
  [2010,62,'김건효','IF','장충고',8,'BE','64905',1991],
  [2010,66,'최유진','OF','서울고',9,'HT',null,1991],
  [2010,67,'유재상','C','강릉영동대',9,'HH','63110',1989],
  [2010,69,'안상민','OF','경남고',9,'LT','64059',1991],
  [2011,19,'오태선','SP','인천고',3,'SS','61458',1992,null,'김해고'],
  [2011,28,'백세웅','IF','광주일고',4,'LT','61567',1992,'백재엽']
 ]){
  const key='d'+y+'_'+i,row=classes[y]?.[i],z=ledger.get(id);
  if(!row||row[0]!==name||row[1]!==pos||row[2]!==school||row[3]!==round||
     row[4]!==club||row[5]||prospectIds84[key]||entryPaths87.has(key)||
     farmKeys87.has(key)||id&&occupied.has(id)||birth83[key]!=null||
     id&&birth83[id]!=null&&birth83[id]!==birth)continue;
  const first=debuts[id];
  if(first){
   if(z?.[1]!==laterName||z[2]!==birth||z[3]||
      z[4]?.[0]?.[0]!==first[0]||z[4][0][1]!==first[1])continue
  }else if(z)continue;
  if(verifiedSchool)row[2]=verifiedSchool;
  if(id){
   prospectIds84[key]=[name,row[2],id];
   occupied.add(id)
  }
  birth83[id||key]=birth;
  farmKeys87.add(key);
  // Sung played both positions at Sangwon High. Prefer his professional role.
  if(key==='d2007_27')entryPaths87.set(key,{
   y,i,name,school,listed:pos,paths:['RP','OF'],first:'OF',source:id
  })
 }
 // The 2010 draft list confirms the school, but no identity number or birth year.
 const shortSchool=classes[2010]?.[74];
 if(shortSchool?.join('/')==='김민곤/SP/구미전공/10/SS'&&!prospectIds84.d2010_74)
  shortSchool[2]='구미전자공고'
}
