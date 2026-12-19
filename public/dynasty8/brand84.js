'use strict';
// Club palette and the game's own crown. Badge artwork follows the season.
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
// Season-specific small-size drawings for the archive and for disconnected play.
// All copy below is fixed club lettering, never interpolated player or save data.
function badgeArt85(team,y){
 const w='#fff',k='#121219',n='#09112c',r='#da002c',silver='#cfd3dc',gold='#e6b969';
 const path=(d,fill,stroke='none',sw=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const dot=(x,z,a,fill,edge='none',sw=1)=>'<circle cx="'+x+'" cy="'+z+'" r="'+a+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
 const circle=(a,...colors)=>dot(50,50,a,...colors);
 const type=(label,base,size,len,ink,edge='none',sw=0,angle=0,font='Arial',x=50)=>
  '<text transform="rotate('+angle+' 50 50)" x="'+x+'" y="'+base+'" text-anchor="middle" textLength="'+len+'" lengthAdjust="spacingAndGlyphs" fill="'+ink+'" stroke="'+edge+'" stroke-width="'+sw+'" paint-order="stroke" style="font:'+(font.startsWith('italic ')?'italic ':'')+'900 '+size+'px '+font.replace('italic ','')+',sans-serif;letter-spacing:-.04em">'+label+'</text>';
 // Position a whole curved inscription in one text run, with no global SVG IDs.
 function arc(label,color,span,low=false,size=7,rad=39){
  const x=[],z=[],turn=[],dir=low?-1:1;
  for(let i=0;i<label.length;i++){
   const a=span*(i/(label.length-1)-.5),v=a*Math.PI/180;
   x.push((50+rad*Math.sin(v)).toFixed(1));
   z.push((50-dir*rad*Math.cos(v)).toFixed(1));
   turn.push(Math.round(dir*a))
  }
  return '<text x="'+x.join(' ')+'" y="'+z.join(' ')+'" rotate="'+turn.join(' ')+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="900" text-anchor="middle" dominant-baseline="central" fill="'+color+'">'+label+'</text>'
 }
 const panel=(top,bottom,bg,trim=w,letter=w)=>circle(45,bg,trim,2)+
  (top?arc(top,letter,Math.min(140,top.length*8)):'')+(bottom?arc(bottom,letter,Math.min(143,bottom.length*7),true,6.3):'');
 const ball=(ink='#d2d5da')=>circle(31,w)+
  '<path d="M29 28Q51 35 64 24 M33 76Q52 64 71 72" stroke="'+ink+'" stroke-width="3.5" stroke-dasharray="1.5 2.4" fill="none"/>';
 const seams=(ink,angle=0)=>'<g transform="rotate('+angle+' 50 50)" fill="none" stroke="'+ink+'">'+
  '<path d="M24 30Q50 49 76 30M24 70Q50 51 76 70" stroke-width=".6"/>'+
  '<path d="M25 29Q50 48 75 29M25 71Q50 52 75 71" stroke-width="4" stroke-dasharray="1.25 2.2"/></g>';
 const script=(label,base,size,len,ink,edge,angle=-8,font='Georgia')=>
  type(label,base+1,size,len,edge,w,7,angle,'italic '+font)+type(label,base,size,len,ink,edge,4,angle,'italic '+font);
 switch(team){
  case 'SS':{
   const blue=y<2008?'#073689':'#0067b5';
   if(y<2008)return circle(47,w)+path('M10 31A44 44 0 0 1 90 31','none','#acacad',3.1)+
    path('M19 35A34.5 34.5 0 1 0 81 35','none','#00865d',3)+
    arc('SAMSUNG LIONS PRO-BASEBALL TEAM',blue,212,true,7.3,42)+
    path('M32 47Q27 45 23 37L30 33L31 29L40 23Q48 7 67 21Q53 14 46 26Q57 14 73 29Q61 21 54 28Q76 24 76 43Q77 55 58 61Q45 66 49 78Q37 62 55 55Q71 47 56 33Q64 48 49 52Q36 56 40 68Q29 54 45 47Q59 41 50 34Q53 44 40 46L34 51L32 45Q45 44 40 38Q34 35 30 41Z',blue)+
    path('M33 32L38 29L36 33Z',w);
   return panel('SAMSUNG','BASEBALL CLUB','#d7d9dc','#b2b6be',blue)+ball()+
    path('M5 78Q50 63 91 57Q55 65 27 85Z',blue,silver,2)+script('Lions',64,44,90,blue,silver,-12);
  }
  case 'HD':{
   const green='#009655',sun='#ffb800',edge='#00342a';
   return circle(44,w,sun,1.7)+circle(32,green)+arc('HYUNDAI UNICORNS',green,125,false,7.4,38)+arc('BASEBALL CLUB',green,95,true,7.5,38)+
    path('M3 34H12Q7 47 10 61Q12 72 21 67Q23 64 19 65C15 64 19 59 24 62C33 68 19 83 7 73Q-1 66 3 50L5 36ZM14 34H23L21 37V59Q16 59 15 64V36Z',sun,edge,1.8)+
    type('nicorns',58,30,71,edge,edge,4.2,0,'Arial',61)+type('nicorns',58,30,71,sun,sun,1.1,0,'Arial',61);
  }
  case 'BE':{
   if(y<1999)return panel('OB BEARS','BASEBALL CLUB',n,r)+type('OB',55,32,52,w)+type('BEARS',72,16,53,w);
   if(y<2010){
    const blue='#00285b';
    return circle(44,w,blue,2)+circle(35,'#c1cce0')+arc('DOOSAN PROFESSIONAL BASEBALL CLUB',blue,197,false,4.7)+
     path('M21 52Q23 36 34 39Q29 33 34 30Q37 26 40 31Q51 26 61 30Q66 24 69 30Q73 34 66 38Q78 40 85 58L20 68Z',blue)+
     path('M39 30Q38 15 51 16Q65 15 64 30L67 33H37Z',blue,gold)+type('D',27,10,8,gold)+
     dot(51,41,8,w)+path('M47 39Q51 36 55 39L51 43Z',blue)+dot(44,35,1.4,w)+dot(57,35,1.4,w)+
     path('M13 60Q5 61 5 54L7 50Q1 47 6 41Q0 34 7 31Q5 16 14 15Q25 15 19 30Q34 42 22 55Z',blue,silver)+
     path('M7 31Q29 31 20 43M6 41Q30 38 21 51M6 50Q24 46 20 57','none',silver)+
     type('DOOSAN',58,9,46,w,'none',0,0,'italic Arial',55)+script('BEARS',82,33,90,'#ffcf00',blue,-10,'Arial')
   }
   if(y<2025){
    const bears='M3 39H17L20 42V48L18 50L20 52V58L17 61H3V57H5V43H3ZM10 43V48H15V43ZM10 52V57H15V52Z '+
     'M23 39H37V46H33V43H29V48H34V52H29V57H33V54H37V61H23V57H25V43H23Z '+
     'M39 61V57H41L46 39H53L58 57H60V61H51V57H53L52 54H47L46 57H48V61ZM48 50H51L49.5 44Z '+
     'M62 39H76L79 42V50L76 53L79 57H80V61H74L70 53H68V57H70V61H62V57H64V43H62ZM68 43V49H74V43Z '+
     'M82 42L85 39H94L97 42V46H92V43H87V48H94L97 51V58L94 61H85L82 58V54H87V57H92V52H85L82 49Z';
    return circle(41,'#101027',w,1.3)+circle(32,'#e70019')+circle(30,w)+seams('#c4c6ce',84)+
     type('DOOSAN',34,9,37,k,k,.45,0,'italic Arial')+'<g fill-rule="evenodd"><g transform="translate(.4 2)">'+
     path(bears,n,n,2.5)+'</g>'+path(bears,w,'#ed0014',1.5)+'</g>'+type('SEOUL',74,8,28,n,n,.5)
   }
   return path('M50 4L96 50L50 96L4 50Z',n,w,2)+circle(37,w,n,3)+ball(r)+
    path('M26 16L69 10L74 24L30 30ZM28 77L69 71L72 83L33 89Z',r,n,2)+type('DOOSAN',22,7,31,w,'none',0,-8)+
    type('SEOUL',84,7,26,w,'none',0,-8)+script('Bears',63,36,86,n,w,-7)
  }
  case 'LG':{
   if(y<2006)return circle(46,'#e4000b',w,1)+circle(33,'#210000')+arc('LG TWINS BASEBALL CLUB',w,168,false,7,38)+
    arc('LG트윈스프로야구단','#1f1010',104,true,6.5)+dot(12,62,1.7,k)+dot(88,62,1.7,k)+
    type('LG',54,35,49,'#e4000b',w,2,0,'italic Georgia')+type('트윈스',68,12,41,w,'none',0,0,'italic Arial');
   if(y<2017)return path('M3 35Q50-17 97 35L50 91Z','#bd0041',silver,3)+path('M13 46Q50 3 87 46L50 82Z','#090909')+
    arc('LG TWINS BASEBALL CLUB',w,116,false,6,35)+type('LG',38,13,16,w)+
    path('M19 70Q39 58 84 56Q53 61 32 73Z',w,k)+type('WINS',58,21,63,w,k,2,-8,'italic Arial',59)+
    path('M11 55C-1 52 0 39 17 40Q45 42 37 32Q48 42 27 44L18 66L10 69L20 44Q2 42 11 55Z',w,k,1.2);
   return path('M4 30Q50-16 96 30L50 86Z',w,w,3)+path('M6 31Q22 11 50 11M34 64L50 86L50 67','#c50036','#c50036',5)+
    path('M50 11Q78 11 94 31M66 64L50 86V67',k,k,5)+path('M17 25L50 15L83 25L50 73Z',w)+
    type('LG',33,15,20,'#656565')+type('TWINS',59,30,94,'#c70036',w,3)+path('M22 63H78L70 73H30Z','#656565')+type('SEOUL',71,7,25,w)
  }
  case 'LT':{
   const ink='#05274e',red='#e60031';
   if(y<2003)return path('M87 13Q57 6 34 24Q21 10 10 17Q-6 32 20 49Q12 75 39 82Q57 89 77 74L80 54Q102 51 96 39L81 43L83 35L57 38L52 34Q61 26 84 28Z',k,'#ddd',3)+
    path('M14 26Q27 32 27 20M10 41Q7 26 25 35M30 22Q39 44 57 44M19 49Q36 60 60 57L57 67Q40 72 36 55M80 44V54M47 40L67 38L65 48L56 49','none',silver,2.5);
   if(y<2009)return circle(44,'#cecece','#ab0049',1.6)+circle(28,w,'#ab0049',1.4)+
    path('M22 51H78A28 28 0 0 1 22 51Z','#7cc8ea')+seams('#ab0049',90)+seams('#ab0049')+
    '<g transform="rotate(-47 50 50)">'+arc('BUSAN',k,81,false,10,36)+arc('LOTTE GIANTS',k,131,true,9,36)+'</g>'+
    path('M52 42Q56 36 57 25Q75 13 87 5L82 17L71 27L62 47L64 56L76 55Q78 68 65 70L61 62L54 59Q42 62 34 68L22 72L6 88L26 54Q28 52 40 50L36 43L32 39L42 38Z',w,k,1.3)+
    path('M76 12L88 4L84 14L78 19L80 13L75 17L78 11L73 15ZM6 89L17 68L17 75L21 72L19 78L25 73L19 83Z',k,silver,.5)+
    path('M35 42L29 38L38 40ZM55 55L60 56L62 59L60 63L56 61L56 58L53 57Z','#ffdd23',k,.9)+dot(41,40,.8,k);
   if(y<2018)return circle(41,'#121212',w,2)+path('M9 50A41 41 0 0 1 91 50Z','#ee521c')+circle(30,'#00a8db')+
    path('M21 54H79A29 29 0 0 1 21 54Z',w)+arc('BUSAN',w,60,false,6,35)+arc('LOTTE GIANTS',w,117,true,6,35)+
    path('M33 38Q48 14 58 19Q65 7 92 3L76 11Q71 32 55 33L41 37Z',w,k,1.4)+path('M24 37L32 41L39 34M57 41L64 44L70 38','none',w,2)+
    path('M4 72L14 78Q34 68 78 68L91 60Q32 58 4 72Z','#ec4c0a',k,3)+script('Giants',61,27,82,k,'#ed5719',-3);
   if(y<2023)return panel('LOTTE','BUSAN 1982',ink)+ball()+path('M5 64L19 72Q44 63 85 63L96 58Z',red,ink,2)+script('Giants',58,38,91,red,ink,-2);
   return panel('LOTTE GIANTS','EST.1982 BUSAN',ink,'#2793c4')+circle(31,w)+type('LOTTE',38,9,32,red)+
    type('GIANTS',63,29,89,red,w,7,0,'italic Arial')+type('GIANTS',62,29,89,w,red,2.7,0,'italic Arial')
  }
  case 'HT':{
   if(y<2001)return panel('HAITAI TIGERS BASEBALL CLUB','',k,gold)+circle(30,'#f0a42b')+path('M21 40Q36 1 76 30L80 46L34 36Z',r,k,3)+
    type('H',33,18,14,k)+path('M20 47L40 53L27 58L43 60L47 66L56 57L74 53L65 46L77 39L74 65L33 72Z',k)+script('Tigers',78,30,82,r,k);
   if(y<2010){
    const word=(dx,dy,ink,edge,sw)=>'<text x="10 24 39 56 72 89" y="57 60 62 62 60 57" rotate="14 8 2 -3 -9 -14" transform="translate('+dx+' '+dy+') scale(1 1.02)" fill="'+ink+'" stroke="'+edge+'" stroke-width="'+sw+'" text-anchor="middle" font-family="Georgia,serif" font-size="21" font-weight="900" paint-order="stroke">TIGERS</text>';
    return circle(34,'#1d191b',silver,1.3)+circle(22.5,'#1d4686',silver)+type('K',63,39,33,'#afbed1')+
     arc('KIA',w,66,false,10,28)+arc('PRO-BASEBALL CLUB',w,99,true,5,28)+
     word(.8,1.3,k,k,2.4)+word(0,0,w,'#bb1831',2.2)
   }
   if(y<2017){
    const ruby='#dc001d';
    return '<g transform="rotate(-8 51 52)">'+dot(50,50,33,n,w,1.1)+dot(50,47,26,ruby)+dot(50,46,24,w)+
     '<g transform="translate(15 11) scale(.7)">'+seams('#d2d5da',-50)+'</g>'+arc('PRO BASEBALL CLUB',w,135,true,4.4,29)+
     type('KIA',35,7,13,ruby,'none',0,8,'Arial',60)+
     path('M3 26L47 28L40 36L31 35L21 54L34 41L94 40L94 55L15 61L4 64L17 37L10 37L8 43Z',n,n,1.1)+
     path('M4 27L43 29L37 34H28L17 57L7 59L19 34L8 33L7 38Z',ruby,w,.9)+
     type('igers',53,26,69,n,n,5.8,0,'italic Arial',60)+type('igers',52,26,69,ruby,w,1.1,0,'italic Arial',60)+'</g>'
   }
   if(y<2021){
    const ruby='#be0c22';
    return path('M21 10H79V67L50 90L21 67Z',w,w,1.8)+path('M22 11H78V25H75V14H67L62 25H38L33 14H25V25H22Z',ruby)+
     type('KIA',23,9,18,w)+path('M2 27H98L96 31L96 53Q49 42 3 53V31Z',w,w,1.2)+
     '<text x="11 24 36 54 70 89" y="49 46 45 44 45 48" fill="'+ruby+'" stroke="'+ruby+'" stroke-width="1" font-weight="900" font-size="21" text-anchor="middle" font-family="Arial,sans-serif">TIGERS</text>'+
     path('M22 51Q50 45 78 51V63L57 74L55 69H45L43 74L22 63Z',ruby)+type('BASEBALL CLUB',57,5,39,w)+
     path('M22 65L50 81L78 65V67L50 88L22 67Z','#0e3174')
   }
   return path('M23 13H77V71L50 88L23 71Z','#03131c',w,3)+path('M23 66L50 80L77 66L77 72L50 89L23 72Z','#03131c',w,2)+
    path('M39 21V26L51 21V26L61 21V26M39 24L44 21','none',w,1.7)+
    path('M1 30H99L93 38V60L51 55L7 60V38Z',w,w,1.4)+type('TIGERS',52,24,89,'#dc0026',w,2)+type('BASEBALL CLUB',65,6,37,w)
  }
  case 'HH':{
   if(y<2007){
    // The old Korean lettering is wider and more geometric than a system font.
    const title='M6 61H10L11 63H14V65H3V63H7ZM15 62H18V66H21V68H18V73H15ZM5 73H8V76H19V78H5Z '+
     'M26 61H30L31 63H34V65H23V63H27ZM35 62H38V68H41V70H38V78H35ZM27 71H30V74H34V76H22V74H27Z '+
     'M56 62H59V78H56ZM62 62H78V67H75V64H62ZM61 67H80V69H61ZM62 70H78V75H65V76H78V78H62V73H75V72H62Z '+
     'M89 62H92L98 73H95L90 64L85 73H82ZM81 76H98V78H81Z';
    return path('M54 35Q46 14 28 25C10 39 30 64 49 46C64 54 78 58 79 48Q79 43 74 40Q77 33 66 30Q62 23 55 25Q65 31 54 35Z','#f50014',w,1.25)+
     path('M26 41C22 37 26 33 30 34L54 36Q64 37 66 31Q74 43 44 39Q71 49 73 41Q80 56 48 45Q25 34 26 41Z',w)+path('M31 34L39 35L34 37Z','#ed0014')+
     path(title,k,w,2.3)+dot(8,69,4.2,w,w,2)+dot(28,69,4.2,w,w,2)+dot(48,69,6.5,w,w,2)+
     path(title,k)+dot(8,69,4.3,k)+dot(28,69,4.3,k)+dot(48,69,6.7,k)+dot(8,69,2,w)+dot(28,69,2,w)+dot(48,69,3.6,w)
   }
   if(y<2025){
    const orange='#f45b23',coal='#262326';
    const eagle='M4 50Q0 45 7 44Q9 40 35 41Q40 41 47 38Q45 44 37 44H26L25 47H36L34 50H24L22 55H32L30 58H14L17 49Q11 46 5 47Z';
    return circle(30,coal,orange,2)+circle(20,w)+
     '<g transform="scale(.62) translate(30.65 30.65)">'+seams('#ee8e6b',15)+'</g>'+
     arc('Hanwha Eagles',w,102,false,5.3,25)+arc('Pro-Baseball Club',w,116,true,5.1,25)+
     path(eagle,coal,coal,5)+type('agles',59,22,65,coal,coal,5,0,'italic Arial',63)+
     path(eagle,orange,w,1.4)+path('M6 45L14 43L11 45Z',w)+type('agles',58,22,65,orange,w,1.4,0,'italic Arial',63);
   }
   return panel('Hanwha','Baseball Club','#f95300')+ball('#ffa175')+script('Eagles',63,36,88,n,w,-14)
  }
  case 'SK':{
   if(y<2020){
    const old=y<2006,blue='#143363',edge=old?'#a2aebe':k;
    return panel('SK WYVERNS','BASEBALL CLUB',old?blue:'#ef0025')+ball()+(old?
     path('M14 36C16 18 39 22 42 42L45 59C48 55 49 53 49 49C40 17 72 22 58 49L62 63Q78 50 76 32L70 34Q68 30 78 24Q84 20 83 33Q83 58 58 75L51 59L35 77Q36 34 26 31Q19 31 24 46Q14 45 14 36ZM54 42Q58 29 55 31Q52 32 54 42Z',blue,edge,1.7):
     path('M19 39Q33 25 64 21Q41 28 32 39Q40 46 39 62L48 45L44 40L57 39L58 57L69 39L65 37L85 34L55 77Q49 76 49 61L39 78Q31 77 31 62Q31 46 19 39Z','#ff7300',edge,3)+
     path('M25 38Q32 30 49 26Q40 30 29 38Q37 47 35 67Q35 43 25 38M57 63L75 38H72Z','#ffda95'))
   }
   if(y===2020)return path('M18 14H82V58L50 90L18 58Z','#302527','#ff7900',2)+type('SK',28,14,17,'#ed071b')+
    type('WYVERNS',56,28,94,w,'#282127',5)+type('WYVERNS',56,28,94,w,'#ff7400',2)+type('BASEBALL CLUB',64,5,30,w)+
    path('M39 77Q50 65 61 77L50 89Z',w);
   if(y<2024)return path('M6 48H24V37H76V48H94V74H6Z','#d10b25',w,2)+
    path('M36 24Q49 6 64 24Q85 30 61 34L55 41H44L38 34Q14 31 36 24Z','#cc1328',gold,2)+
    path('M29 30Q39 25 72 27M37 24Q53 18 62 24','none',w,1.8)+type('SSG',48,12,25,w)+type('LANDERS',69,24,84,w)+arc('BASEBALL CLUB',r,77,true,5,34);
   return path('M2 30Q50 12 93 38L83 61L90 69L77 69L71 81L68 70L4 78L15 36Z','#cc0026',w,2)+
    type('SSG',37,10,19,w,'none',0,-6,'Arial',32)+type('Landers',58,29,84,w,'#9c0026',2,-6,'italic Arial')+
    path('M7 69L72 60L76 55L78 59L94 57L79 63L76 71L74 64Z','#ffbd1e',w,1.4)+dot(72,27,6,w,r)
  }
  case 'WO':{
   const wine='#790026';
   if(y<2019){
    const label=y<2009?'WOORI':y<2010?'':'NEXEN',edge=y<2010?'#872047':wine;
    return panel(label,y<2010?'HEROES BASEBALL CLUB':'SEOUL HEROES BASEBALL CLUB','#323035',silver)+ball(wine)+
     path('M7 69Q38 63 96 60L90 67L8 76Z',w,edge,3)+type('Heroes',62,34,88,edge,edge,8,-6,'italic Georgia')+
     type('Heroes',61,34,88,w,y>=2016?'#b8ada3':'#caa24d',2,-6,'italic Georgia')
   }
   return panel('KIWOOM HEROES','SEOUL HEROES BASEBALL CLUB',wine)+ball(wine)+type('KIWOOM',61,24,90,w,wine,7,-8,'italic Arial')+
    type('KIWOOM',61,24,90,w,'#d00061',2,-8,'italic Arial')
  }
  case 'NC':{
   const ink='#153966',tan='#c8996c';
   return panel('CHANGWON','EST. 2011','#e0bb93',ink,ink)+ball(tan)+type('nc',39,14,20,ink,'none',0,0,'italic Arial')+
    script('Dinos',67,36,90,ink,tan,-7,'Arial')
  }
  case 'KT':return path('M4 34L21 33L14 23L28 21L19 13Q46 3 66 21L88 23L82 34H96L89 49L96 65H83L88 77L67 82L50 94L30 82L13 77L18 65H4L12 49Z',k,silver,3)+
   path('M24 22Q37 17 59 26L71 32L63 34L60 42L52 37L49 41L37 25Z',r,w,2)+type('kt wiz',60,23,79,w)+type('SUWON',71,8,34,w)+
   path('M34 82Q50 69 66 82L50 94Z',w)+path('M41 80L47 90M59 80L53 90','none',r,1.5);
  case 'SB':return panel('SSANGBANGWOOL','BASEBALL CLUB',k,gold)+script('Raiders',61,30,86,gold,k);
  default:return circle(44,n,gold,3)+type('KBO',62,32,72,w)
 }
}
function crest84(t,y,big=false){
 const img=typeof badgeImage87==='function'?badgeImage87(t,y):'';
 return '<span class="crest84'+(big?' crestBig':'')+'" aria-hidden="true">'+img+'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" stroke-linejoin="round">'+badgeArt85(t,y)+'</svg></span>'
}
