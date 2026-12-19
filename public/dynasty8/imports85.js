'use strict';
// Six KBO imports previously classified as domestic in the 2000–25 ledger.
// Check identity, first recorded club and year rather than inferring from spelling.
// Sources and the incomplete biographical record are in docs/team/import85.md.
const imports85=[
 ['99548','기론',2000,'LT'],['98233','우즈',2000,'BE'],['70503','우드',2000,'LT'],
 ['71443','갈베스',2001,'SS'],['71721','차베스',2001,'HH'],['77199','옥스프링',2007,'LG']
];
for(const [key,name,year,team] of imports85){
 const row=people.find(r=>r[0]===key&&r[1]===name);
 if(row?.[4].some(r=>r[0]===year&&r[1]===team)){
  row[3]=1;
  if(key==='71721'&&!row[2])row[2]=1972
 }
}
