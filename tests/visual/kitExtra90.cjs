'use strict';
// Run with Node 24 from the repository root. Does not launch a career or fetch URLs.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync('public/dynasty8/'+name,'utf8');
const order=Array.from(read('index.html').matchAll(/<script\b[^>]*\bsrc="(?:\.\/)?([^"?]+)[^"]*"/ig),m=>m[1]);
const files=['kit.js','kit90.js','kitExtra90.js','locker88.js'];
for(const [i,file] of files.entries()){
 assert.equal(order.filter(name=>name===file).length,1,file);
 if(i)assert(order.indexOf(file)>order.indexOf(files[i-1]),file)
}
const resolve=extra=>new Function('esc','teamWord',read('kit.js')+'\n'+read('kit90.js')+'\n'+(extra?read('kitExtra90.js'):'')+'\nreturn {kitArchive90,kitSource90,uniformDesign85}')(s=>String(s).replaceAll('&','&amp;'),String);
const old=resolve(false);
const {kitArchive90,kitSource90,uniformDesign85}=resolve(true);
const clubs={SS:[2001,2026],BE:[2001,2026],LT:[2001,2026],SK:[2001,2026],LG:[2001,2026],HT:[2001,2026],HH:[2001,2026],HD:[2001,2007],WO:[2008,2026],NC:[2013,2026],KT:[2015,2026]};
const counts={legacy:0,added:0,links:0,styles:0},unique=new Set();
for(const [club,[from,to]] of Object.entries(clubs)){
 for(let year=2000;year<=2027;year++)for(const side of ['홈','원정']){
  const id=[club,year,side].join(' ');
  const rows=kitArchive90[club].filter(([a,b,s])=>year>=a&&year<=b&&(!s||s===side));
  const html=kitSource90(club,year,side),oldHTML=old.kitSource90(club,year,side);
  const active=year>=from&&year<=to;
  if(active&&year<=2025){
   assert.equal(rows.length,1,id);
   const row=rows[0];
   assert.equal(new URL(row[4]).protocol,'https:',id);
   assert(html.includes(row[4].replaceAll('&','&amp;'))&&html.includes(side+' 참고 자료')&&html.includes(row[3]),id);
   assert(html.includes('rel="noopener noreferrer"'),id);
   if(oldHTML){assert.equal(html,oldHTML,id);counts.legacy++}
   else{unique.add(row[4]);counts.added++}
  }else assert.equal(html,null,id);
  if(!active)continue;
  const away=side==='원정',d=uniformDesign85(club,year,away);
  assert.equal(Boolean(d.omitName),club==='SK'&&!away&&year>=2015&&year<=2018,id);
  if(club==='SS'&&year>=2008){
   assert.equal(Boolean(d.pin),year<=2015&&!away,id);
   assert.equal(d.collar.some(([,v])=>v==='#ca2c3e'),year>=2016&&year<=2023,id)
  }
  if(club==='NC')assert.equal(Boolean(d.yokePiping),year<=2018,id);
  if(club==='WO'&&year===2009){
   assert.equal(d.art,'heroes09',id);assert.equal(d.badges[2],'heroes09',id);
   assert.equal(d.cuffs.length+d.collar.length,0,id);assert.equal(d.front,false,id)
  }
  if(club==='WO'&&year>=2012&&year<2019){
   assert.equal(Boolean(d.panel),year>=2013&&year<=2015,id);
   assert.equal(Boolean(d.piping),year<=2014,id)
  }
  counts.styles++
 }
}
counts.links=unique.size;
assert.deepEqual(counts,{legacy:225,added:223,links:53,styles:468});
console.log(counts);