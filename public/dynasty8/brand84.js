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
 if(t==='SK'&&y<2021){letters='SK';motif='wing';color=y<2006?'#1948a2':'#b7142b';hi=y<2006?'#78c8ff':'#ff9066'}
 if(t==='WO')color=y<2010?'#6b1143':y<2019?'#881039':'#81032e';
 return {city,letters,color,hi,motif}
}
function mark84(){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 48" fill="none" aria-hidden="true"><path d="M3 7h9L22 17 29 1l6 16L51 7l-8 27-16 11L11 34Z" fill="#ffca46"/><path d="M14 29h27M16 33l11 7 11-7" fill="none" stroke="#131b27" stroke-width="3"/><path d="M20 22l8-7 7 7-7 5Z" fill="#131b27"/><path d="M27 17v7" stroke="#ffca46" stroke-width="1.8"/></svg>'
}
// Redrawn small-format crests. Shape and type are constructed here for the game.
function badgeArt85(team,y){
 const w='#fff',n='#101d37',r='#ce1534',silver='#ccd5e0',gold='#e6b969';
 const path=(d,fill,stroke='none',sw=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const oval=(rx,ry,c,stroke='none',sw=2)=>'<ellipse cx="50" cy="50" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const type=(label,base,size,length,ink,edge='none',width=0,angle=0,font='Arial')=>
  '<text transform="rotate('+angle+' 50 50)" x="50" y="'+base+'" text-anchor="middle" textLength="'+length+'" lengthAdjust="spacingAndGlyphs" fill="'+ink+'" stroke="'+edge+'" stroke-width="'+width+'" paint-order="stroke" style="font:italic 1000 '+size+'px '+font+',sans-serif;letter-spacing:-.04em">'+label+'</text>';
 const word=(label,base,size,length,ink,edge,angle=-7,font='Arial')=>type(label,base+2,size,length,edge,w,12,angle,font)+type(label,base,size,length,ink,edge,5,angle,font);
 const star=(x,a,c)=>'<path transform="translate('+x+' '+a+')" fill="'+c+'" d="M0-7 2-2 7-2 3 1 4 6 0 3-4 6-3 1-7-2-2-2Z"/>';
 const ring=(color,trim)=>oval(46,46,color,w,3)+oval(41,41,'none',trim,2);
 switch(team){
  case 'SS':{
   const blue=y<2016?'#064493':'#064ab1';
   return (y<2016?'<g transform="rotate(-19 50 50)">'+oval(49,32,blue,w,3)+oval(44,27,'none','#66c0ec',2)+'</g>':
    path('M7 77Q48 66 95 68L77 79Q41 74 7 84Z',blue,w,3))+
    type('SAMSUNG',32,13,54,w,blue,6,-7)+word('Lions',66,43,88,y<2016?w:blue,y<2016?blue:w,-7,'Georgia')+
    (y<2016?'':type('Lions',66,43,88,blue,blue,1.7,-7,'Georgia'))
  }
  case 'BE':return ring(n,r)+type('DOOSAN',29,13,53,w)+path('M2 40Q50 24 98 40L96 70Q50 57 4 70Z',w,n,2)+
    type('BEARS',60,29,88,r,n,1.6)+type('BASEBALL',80,11,54,w);
  case 'LG':return path('M8 17 50 5 92 17 90 66 50 94 10 66Z',n,silver,4)+path('M14 21 50 10 86 21 83 62 50 86 17 62Z','#b30849',w,2)+
    path('M31 65H69L50 83Z',n)+type('LG',34,24,31,w,n,2)+word('TWINS',64,34,87,w,n,0)+type('SEOUL',76,9,27,w);
  case 'LT':{
   const ink=y>=2023?'#051c36':'#071c45',red=y>=2023?'#ec0625':'#e54d19';
   return ring(ink,red)+oval(33,33,w)+path('M22 45V30H27V37H31V25H36V39H41V27H44L47 13 50 28V39H55V27H63V34H69V24H75V42Z',ink)+
    path('M21 65Q42 77 83 52Q62 84 21 65Z',red)+word('Giants',65,35,86,red,ink,-9,'Georgia')+type('LOTTE',87,10,40,w)
  }
  case 'HT':return path('M7 22 50 7 93 22 84 72 50 93 16 72Z','#c51032',w,3)+
    path('M11 33 50 18 89 33 83 69 50 88 17 69Z',n)+path('M28 67 36 69 42 79ZM46 70H54L50 84ZM59 79 64 69 72 67Z',r)+
    type('KIA',33,21,49,w,r,5)+word('TIGERS',64,35,88,w,n,0);
  case 'HH':{
   const orange=y>=2025?'#ff5300':'#f26914';
   return path('M3 18 50 31 97 18 87 34 99 31 80 53 90 54 50 92 10 54 20 53 1 31 13 34Z',orange,w,3)+
    path('M15 33 50 43 85 33 77 58 50 84 23 58Z',n)+type('Hanwha',34,14,54,w,orange,5)+
    word('Eagles',65,36,86,w,n,-5,'Georgia')+path('M30 73 68 66 45 79 50 73Z',orange)
  }
  case 'HD':return ring('#005846',gold)+oval(32,32,'#0b3046')+
    path('M25 55Q35 45 32 20L43 27 62 4 54 29Q68 32 70 47L60 51 51 41 44 55Z',w,gold,2)+
    path('M21 50Q41 42 37 20L22 29 31 28Z',gold)+word('Unicorns',68,29,88,w,'#00624c',-6,'Georgia')+type('HYUNDAI',84,9,41,w);
  case 'SK':{
   if(y>=2021)return ring('#c71031',w)+path('M23 41Q46 19 78 27L68 32Q81 34 86 38L49 36 39 43 32 41 55 29Z',w)+
    star(44,19,w)+type('LANDERS',62,23,87,w,'#970925',2,-7)+type('SSG',79,15,31,w);
   const blue=y<2006,color=blue?'#123d99':'#c30b2e',trim=blue?'#5eb5ed':'#fb7a1e';
   return path('M4 19 41 34 69 6 65 22 90 17 76 31 97 31 77 68 46 90 22 69Z',color,w,3)+
    path('M7 27 44 41 70 19 62 35 90 30 63 56 44 80 21 48Z',trim)+type('SK',34,21,32,w,color,4)+
    word('Wyverns',65,33,89,w,color,-7,'Georgia')
  }
  case 'WO':{
   const wine=y<2010?'#6b1143':y<2019?'#881039':'#81032e';
   return path('M6 25Q50 13 94 25L88 63Q74 82 50 90Q26 82 12 63Z',wine,w,3)+
    path('M19 62 50 79 81 62 50 85Z',silver)+type(y===2008?'WOORI':y===2009?'SEOUL':y<2019?'NEXEN':'KIWOOM',36,16,58,w)+
    word('Heroes',66,38,88,w,wine,-4,'Georgia')
  }
  case 'NC':return path('M5 37 19 16 50 5 81 16 95 37 86 72 50 94 14 72Z','#173b68',gold,4)+
    path('M8 50Q16 13 50 13Q84 13 92 50L81 41 78 70 50 88 22 70 19 41Z',n,gold,2)+
    type('NC',38,23,39,gold)+word('Dinos',66,34,84,w,'#11325a',-5,'Georgia')+star(50,77,gold);
  case 'KT':return path('M9 29 29 28 36 13 56 21 78 8 72 27 96 26 81 51 91 60 66 73 49 96 36 77 14 73Z','#15161c',silver,3)+
    path('M27 26 35 7 50 16 68 4 64 21 86 17 72 39 26 40Z',r)+type('kt',37,27,32,w,'#13151e',3)+
    word('wiz',72,45,81,w,'#13151e',-8)+path('M26 79 71 69 55 83 55 77Z',r);
  default:return ring(n,gold)+type('KBO',62,32,72,w)
 }
}
function crest84(t,y,big=false){
 return '<span class="crest84'+(big?' crestBig':'')+'" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" stroke-linejoin="round">'+badgeArt85(t,y)+'</svg></span>'
}
