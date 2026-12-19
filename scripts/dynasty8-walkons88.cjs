'use strict';
// Input: Yagongso profile and Futures data as converted in dynasty8-farm87.cjs.
// Retain only the verified development-contract cohort. Other windows are
// inferred at runtime from a player's first observed season, never as draft picks.
const fs=require('node:fs'),assert=require('node:assert/strict');
const base='public/dynasty8/',read=f=>fs.readFileSync(base+f,'utf8');
const sources=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]).filter(x=>x!=='app.js');
const [yp,yb,ya]=['profile','bat','arm'].map(k=>JSON.parse(fs.readFileSync(process.argv[2]+k+'.json','utf8')).slice(1));
const club={'삼성':'SS','KIA':'HT','해태':'HT','롯데':'LT','LG':'LG','두산':'BE','한화':'HH','SK':'SK','히어로즈':'WO','넥센':'WO','키움':'WO','현대':'HD','KT':'KT','NC':'NC'};
function build(){
 // Direct KBO profiles and verified name changes. See docs/team/development88.md.
 const more={"50115":[2020,"LG","IF"],"51009":[2021,"KT","OF"],"51560":[2021,"LT","IF"],"51574":[2021,"LT","IF"],"51706":[2021,"HH","OF"],"52206":[2022,"BE","RP"],"52208":[2022,"BE","OF"],"52305":[2022,"WO","OF"],"52634":[2022,"HT","IF"],"52704":[2022,"HH","OF"],"52705":[2022,"HH","OF"],"52710":[2022,"HH","IF"],"52804":[2022,"SK","IF"],"52807":[2022,"SK","OF"],"53505":[2023,"LT","OF"],"53569":[2023,"LT","C"],"53587":[2023,"LT","IF"],"54112":[2024,"LG","OF"],"54307":[2024,"WO","OF"],"54401":[2024,"SS","RP"],"54408":[2024,"SS","IF"],"54506":[2024,"LT","C"],"54507":[2024,"LT","C"],"54705":[2024,"HH","RP"],"54913":[2024,"NC","RP"],"55221":[2025,"BE","RP"],"55226":[2025,"BE","IF"],"55300":[2025,"WO","RP"],"55301":[2025,"WO","RP"],"55420":[2025,"SS","RP"],"55425":[2025,"SS","IF"],"55509":[2025,"LT","C"],"55511":[2025,"LT","IF"],"55530":[2025,"LT","IF"],"55534":[2025,"LT","OF"],"55712":[2025,"HH","IF"],"56708":[2026,"HH","OF"],"56709":[2026,"HH","RP"],"62294":[2012,"BE","RP"],"63292":[2013,"BE","RP"],"64717":[2014,"HH","C"]};
 const drafted=new Set();
 for(const [y,list] of Object.entries(classes))for(const [i,row] of list.entries()){
  const k=row[5]||'d'+y+'_'+i;
  drafted.add(events83[k]?.[2]||k)
 }
 const seasons=new Map();
 for(const rows of [yb,ya])for(const r of rows){
  const id=String(+r[5]),y=+r[2],t=club[r[4]],key=id+'/'+y;
  if(t&&+r[7]>0)seasons.set(key,t)
 }
 const result=[],rejected=[];
 for(const z of yp){
  const id=String(+z[0]),y=+z[19],t=club[z[20]],p=master.get(id);
  if(!p||p[3]||drafted.has(id)||z[21]!=='육성선수'||id==='76290'||y<2001||y>2021)continue;
  if(more[id])continue;
  if(z[1]!==p[1]||+z[5]!==p[2]||!t||p[4].some(r=>r[0]<y)||!league(y).includes(t)){
   rejected.push([id,p[1],'mismatch']);continue
  }
  const ref=seasons.get(id+'/'+y);
  if(ref&&ref!==t&&!p[4].some(r=>r[0]===y&&r[1]===t)){rejected.push([id,p[1],'club']);continue}
  const role=({'내야수':'IF','포수':'C','투수':'RP','외야수':'OF'})[z[13]];
  result.push([id,y,t,role||null,ref===t?1:0])
 }
 for(const [id,[y,t,pos]] of Object.entries(more)){
  const person=master.get(id),extra=form26Data87.entries[id];
  assert(!drafted.has(id)&&league(y).includes(t));
  assert(person?!person[3]&&person[4].every(r=>r[0]>=y):!!extra);
  result.push([id,y,t,pos,seasons.get(id+'/'+y)===t?1:0])
 }
 assert.equal(result.length,new Set(result.map(x=>x[0])).size);
 console.log({n:result.length,checked:result.filter(r=>r[4]).length,rejected});
 return Object.fromEntries(result.map(([id,y,t,pos])=>[id,[y,t,pos]]))
}
const records=new Function('document','yp','yb','ya','club','assert',sources.map(read).join('\n')+'\nreturn ('+build.toString()+')()')(
 {getElementById:()=>({value:''}),addEventListener(){}},yp,yb,ya,club,assert);
const output="'use strict';\n// Real player ID, development contract year, team, profile position group.\nconst walkOnBook88="+JSON.stringify(records)+";\n";
if(process.argv.includes('--write'))fs.writeFileSync(base+'walkOnBook88.js',output);
