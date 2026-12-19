'use strict';
// Original club marks, not registered logotypes. The season chooses the historical identity.
const clubs84={
 SS:['대구','S','#105dcb','#7dbbff','oval'],
 BE:['서울','B','#12274b','#eb8093','bear'],
 LG:['서울','LG','#b31855','#ff82b9','twins'],
 LT:['부산','G','#ba2235','#ff8e91','wing'],
 HT:['광주','K','#cc222e','#ff737d','claw'],
 HH:['대전','E','#d64a09','#ff995b','eagle'],
 HD:['수원','U','#09725d','#61dfbc','point'],
 WO:['서울','H','#861640','#fa82a9','shield'],
 SK:['인천','SSG','#ac1830','#ff8090','orbit'],
 NC:['창원','NC','#124476','#f2c17b','point'],
 KT:['수원','kt','#20232c','#ff7b86','bolt'],
 SB:['전주','R','#866020','#e9c98c','point']
};
function club84(t,y){
 let [city,letters,color,hi,motif]=clubs84[t]||clubs84.SS;
 if(t==='SK'&&y<2021){letters='SK';motif='wing';color='#b7142b';hi='#ff9066'}
 if(t==='WO'&&y<2014)city='서울';
 return {city,letters,color,hi,motif}
}
function mark84(){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 48" fill="none" aria-hidden="true"><path d="M3 7h9L22 17 29 1l6 16L51 7l-8 27-16 11L11 34Z" fill="#ffca46"/><path d="M14 29h27M16 33l11 7 11-7" fill="none" stroke="#131b27" stroke-width="3"/><path d="M20 22l8-7 7 7-7 5Z" fill="#131b27"/><path d="M27 17v7" stroke="#ffca46" stroke-width="1.8"/></svg>'
}
function crest84(t,y,big=false){
 const {letters,color,hi,motif}=club84(t,y);
 const shapes={
  oval:'<ellipse cx="32" cy="32" rx="29" ry="21" transform="rotate(-22 32 32)"/><path d="M2 42Q19 56 62 24Q31 54 8 49Z" fill="#b4dcff" stroke="none"/>',
  bear:'<path d="M7 21Q2 7 17 7L23 11Q34 8 40 11Q51 1 58 12L56 23V43L32 58 7 43Z"/><path d="M13 43L32 52 52 42 32 57Z" fill="#f43d60" stroke="none"/>',
  twins:'<path d="M7 10H59L49 50 27 57 3 49Z"/><path d="M16 12l-5 30M21 12l-5 30" stroke="#ff75b5" stroke-width="2"/>',
  wing:'<path d="M2 16L20 17 36 6 57 14 55 40 36 56 15 46 13 36 1 29 15 30 15 26Z"/><path d="M19 46l17 5L51 42 36 55Z" fill="#ffcc75" stroke="none"/>',
  claw:'<path d="M7 13L24 9 29 14 32 7 55 12 58 36 34 57 14 47Z"/><path d="M12 24L2 19 15 40 1 32 20 49M48 15l10-3-7 18" fill="#26374a" stroke="none"/>',
  eagle:'<path d="M3 10L58 14 50 20 62 20 48 35 57 35 31 56 11 37Z"/><path d="M6 15L22 21M10 23L21 28M12 31L21 35" stroke="#ffcf8b" stroke-width="3"/>',
  point:'<path d="M32 4L59 18V44L32 59 5 44 5 18Z"/><path d="M10 21L32 9 54 21M12 43L32 54 52 43" stroke="#efcf93" fill="none" stroke-width="2"/>',
  shield:'<path d="M8 10L32 5 56 10 53 43 32 58 11 43Z"/><path d="M12 14L32 10 52 14M18 44L32 53 46 44" stroke="#f7bdcd" fill="none" stroke-width="2"/>',
  orbit:'<path d="M3 18L50 9 61 25 51 45 15 53 3 41Z"/><path d="M3 43Q26 61 61 20Q28 66 3 47Z" stroke="none" fill="#ffe2a4"/>',
  bolt:'<path d="M10 11H56L52 47 10 54 5 41Z"/><path d="M42 5L30 23 39 21 22 57 53 24 44 25 57 5Z" fill="#ec2941" stroke="none"/>'
 };
 const size=letters.length===1?37:letters.length===2?28:20;
 return '<span class="crest84'+(big?' crestBig':'')+'" aria-hidden="true"><svg viewBox="0 0 64 64"><g fill="'+color+'" stroke="'+hi+'" stroke-width="2.1" stroke-linejoin="round">'+shapes[motif]+'</g><text x="32" y="33" text-anchor="middle" dy=".34em" fill="white" transform="translate(5 0) skewX(-9)" style="font:900 '+size+'px Arial,sans-serif;letter-spacing:-1.5px">'+letters+'</text></svg></span>'
}
