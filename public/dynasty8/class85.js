'use strict';
// Sources and legacy keys: docs/team/identity85.md. Run after intake84, before engine.
// The position at selection can differ from a later professional role.
const classBirth85 = {};
{
  const db = new Map(people.map(p => [p[0],p]));
  const match = (row,expected) => row?.length === expected.length &&
    expected.every((value,i) => row[i] === value);
  const matchesPlayer = (id,name,birth) => {
    const p = db.get(id);
    return p?.[1] === name && !p[3] && (!p[2] || p[2] === birth);
  };
  const knownBirth = (id,birth) => {
    classBirth85[id] = birth;
    if (db.has(id)) db.get(id)[2] = birth;
  };

  // Never insert before existing rows. Saves and draft history address unsigned players by index.
  // [original selection, birth year, optional name on the current KBO profile]
  const append = (year,length,tail,additions) => {
    const list = classes[year];
    if (list?.length !== length || !match(list[length-1],tail)) return;
    // A changed base must not cause only part of a class to be appended at new indices.
    for (const [[name,,school,,,id],birth,currentName] of additions) {
      if (id && !matchesPlayer(id,currentName || name,birth)) return;
      if (list.some(row => (id && row[5] === id) || (row[0] === name && row[2] === school))) return;
    }
    for (const [row,birth] of additions) {
      knownBirth(row[5] || 'd'+year+'_'+list.length,birth);
      list.push(row);
    }
  };

  append(2004,67,['서홍준','SP','강릉고',9,'SS'],[
    [['박권수','SP','안산공고',0,'SK','74840'],1985]
  ]);

  // KBO notice 1819. Three concatenated school names and eleven missing selections.
  for (const [i,before,school,birth] of [
    [0,['김상걸','SP','경주고대구고',0,'SS'],'경주고',1988],
    [1,['이용찬','RP','장충고서울고',0,'BE','77211'],'장충고',1989],
    [2,['오준형','RP','광주일고-인하대광주진흥고',0,'HT','77641'],'인하대',1984]
  ]) {
    const row = classes[2007][i];
    if (!match(row,before) || (row[5] && !matchesPlayer(row[5],row[0],birth))) continue;
    row[2] = school;
    knownBirth(row[5] || 'd2007_'+i,birth);
  }
  append(2007,62,['이종훈','SP','대구고',9,'SS'],[
    [['김동명','C','대구고',0,'SS','77462'],1988,'김동욱'],
    [['임태훈','SP','서울고',0,'BE','77251'],1988],
    [['나현수','SP','야탑고',0,'SK'],1988],
    [['김광현','SP','안산공고',0,'SK','77829'],1988],
    [['최진호','SP','인하대',0,'HH','77759'],1984],
    [['장필준','SP','북일고',0,'HH','77927'],1988],
    [['이상화','SP','경남고',0,'LT','77563'],1988],
    [['이재곤','SP','경남고',0,'LT','77566'],1988],
    [['봉중근','SP','신일고',0,'LG','77147'],1980],
    [['김유선','SP','덕수정보고',0,'LG'],1988],
    [['정영일','SP','광주진흥고',0,'HT','62056'],1988]
  ]);

  append(2009,68,['이성훈','SP','상원고',9,'SS'],[
    [['성영훈','SP','덕수고',0,'BE','79222'],1990],
    [['정성철','SP','광주제일고',0,'HT','79621'],1990],
    [['오병일','SP','부산고',0,'LT','79540'],1990,'오수호'],
    [['오지환','SS','경기고',0,'LG','79109'],1990],
    [['김상수','SS','경북고',0,'SS','79402'],1990]
  ]);

  // The old name and school identify old saves. New drafts use the name at the event.
  // Nam, Chang and Jeong share an identity with their later selections.
  for (const [year,i,before,id,currentName,birth,atDraft] of [
    [2001,14,['장기영','SP','경남고',1,'HD'],'71347','장민석',1982],
    [2004,10,['오재영','SP','청원고',1,'HD'],'74359','오주원',1985],
    [2005,1,['이왕기','SP','부산고',0,'LT'],'75539','이재율',1986],
    [2006,1,['남윤성','SP','신일고',0,'BE'],'67840','남윤성',1987,'남윤희'],
    [2009,2,['강리호','SP','장충고',0,'WO'],'79358','강윤구',1990,'강윤구']
  ]) {
    const row = classes[year][i];
    if (!match(row,before) || !matchesPlayer(id,currentName,birth)) continue;
    if (classes[year].some(r=>r[5]===id)) continue;
    draftLinks84.push([year,i,row[0],row[2],null,id,'class85']);
    if (atDraft) row[0] = atDraft;
    row[5] = id;
    knownBirth(id,birth);
  }

  const kim = classes[2015][2];
  if (match(kim,['김영한','OF','설악고',0,'SS'])) kim[1] = 'SP';
  if (match(classes[2019][3],['박수현','IF','마산용마고',0,'NC'])) knownBirth('d2019_3',2000);

  // Profile exists outside the historical first-team ledger. Keep the local save key.
  // NC withdrew its 2021 first pick. Kim Yu-seong remains a 2023 Doosan draftee.
  for (const [year,i,before,id,birth] of [
    [2021,4,['신범준','SP','장안고',0,'KT'],'51057',2002],
    [2022,0,['박성재','C','마산용마고',0,'NC'],'52980',2003]
  ]) {
    const key = 'd'+year+'_'+i;
    if (!match(classes[year][i],before) || prospectIds84[key] || db.has(id)) continue;
    prospectIds84[key] = [before[0],before[2],id];
    knownBirth(id,birth);
  }
  Object.assign(birth83,classBirth85);
}
function legacyClass85(p){
 const revisions={
  2006:{d2006_1:[1,'남윤성','신일고']},
  2007:{d2007_0:[0,'김상걸','경주고대구고'],77211:[1,'이용찬','장충고서울고'],77641:[2,'오준형','광주일고-인하대광주진흥고']},
  2009:{d2009_2:[2,'강리호','장충고']},
  2015:{d2015_2:[2,'김영한','설악고']}
 };
 const check=revisions[S.y]?.[p.id];
 if(!check||p.name!==check[1]||p.school!==check[2])return;
 const row=classes[S.y][check[0]];
 if(row[5]&&row[5]!==identityKey84(p))return;
 return row
}
