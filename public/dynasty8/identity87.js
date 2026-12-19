'use strict';
// Keep saved dYEAR_row keys. The first two draftees played that year.
// The remaining six are namesakes with their own KBO registrations.
for(const [year,index,name,school,round,team,id,birth,bat] of [
 [2001,39,'이대현','청원정보',4,'BE','71202',1982],
 [2002,71,'이태호','경동고',8,'SS','72448',1983,'RF'],
 [2011,70,'최진호','중앙고',9,'SK','61896',1992],
 [2019,20,'이정훈','경남고',2,'KT','69035',2000],
 [2019,79,'김민수','경남고',7,'HT','69627',2000],
 [2022,92,'장재혁','경북고',9,'SS','52417',2002],
 [2022,105,'김민수','연세대',10,'WO','52303',1998],
 [2023,83,'서동욱','신일고',9,'NC','53999',2004]
]){
 const row=classes[year]?.[index],key='d'+year+'_'+index;
 if(!row||row[0]!==name||row[2]!==school||row[3]!==round||row[4]!==team||row[5]||prospectIds84[key])continue;
 const z=people.find(p=>p[0]===id);
 if(z&&(z[1]!==name||z[2]&&z[2]!==birth))continue;
 if(birth83[id]&&birth83[id]!==birth)continue;
 prospectIds84[key]=bat?[name,school,id,bat]:[name,school,id];
 birth83[id]=birth;
 if(z&&!z[2])z[2]=birth
}

// Only the Shinil graduate lacks a confirmed ID. Keep his local key.
function distinctOpening87(year,id,name){
 if(year!==2001||id!=='98128'||name!=='김경태')return false;
 const row=classes[2001][77];
 return row?.[0]===name&&row[2]==='신일고'&&row[3]===9&&row[4]==='HT'&&!row[5]
}

// Historical roles only. Never overwrite a saved conversion or a user edit.
for(const [id,name,year,club,oldRole,role] of [
 ['67504','김민수',2017,'LT','C','IF'],
 ['67504','김민수',2024,'LG','C','IF'],
 ['67504','김민수',2025,'LG','C','IF'],
 ['69500','김민수',2022,'LT','3B','OF'],
 ['53569','서동욱',2023,'LT','B','C']
]){
 const z=people.find(p=>p[0]===id&&p[1]===name);
 const row=z?.[4].find(r=>r[0]===year&&r[1]===club&&r[2]===oldRole);
 if(row)row[2]=role
}
for(const [year,index,id,school,oldRole,role] of [
 [2017,22,'67504','제물포고','C','IF'],
 [2019,97,'69500','경성대','3B','OF']
]){
 const row=classes[year]?.[index];
 if(row?.[5]===id&&row[0]==='김민수'&&row[2]===school&&row[4]==='LT'&&row[1]===oldRole)row[1]=role
}
