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
 // Historical seals need individually centred capitals around the ball.
 const ring90=(label,color,span,low,size,radius,stretch=.67,weight=900)=>{
  const widths=[...label].map(c=>c===' '?0.63:'Ili'.includes(c)?0.52:c==='W'||c==='M'?1.16:1);
  const step=span/widths.reduce((a,b)=>a+b,0);
  let a=-span/2,chars='';
  for(let i=0;i<label.length;i++){
   const width=widths[i],angle=(low?-1:1)*(a+step*width/2);
   a+=step*width;
   if(label[i]!==' ')chars+='<text transform="rotate('+angle.toFixed(1)+' 50 50)" x="50" y="'+(50+(low?radius:-radius))+'" textLength="'+(size*width*stretch).toFixed(1)+'" lengthAdjust="spacingAndGlyphs">'+label[i]+'</text>'
  }
  return '<g aria-label="'+label+'" fill="'+color+'" font-family="Arial,sans-serif" font-weight="'+weight+'" font-size="'+size+'" text-anchor="middle" dominant-baseline="central">'+chars+'</g>'
 };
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
    path('M19 37A33.6 33.6 0 1 0 81 37','none','#00865d',2.5)+
    ring90('SAMSUNG LIONS PRO - BASEBALL TEAM',blue,225,true,9.4,41.2,.49)+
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
   if(y<2003){
    const shell='#18171f',rim='#dbdbe2';
    const body='M85 16Q57 9 31 26Q16 14 8 26C0 38 10 47 21 51Q17 74 39 80Q61 85 75 73L77 56Q88 57 90 52Q94 52 94 49Q100 46 96 42Q93 39 89 43L79 44L80 36L52 40L44 36Q53 27 84 30Z';
    return path(body,shell,'#0a0a0b',7)+path(body,shell,rim,2.75)+
     path('M31 26Q38 34 52 40L80 36L75 73M21 51Q37 58 58 58L57 65Q44 70 40 56M79 44L89 43Q96 44 89 46L83 48L90 48','none',rim,2.35)+
     path('M12 26Q25 34 24 20L27 22Q23 35 12 26M11 44Q8 24 26 34Q11 31 11 44M31 25L32 34L28 23M52 41L61 41L60 47L50 48M78 48L88 48L85 50H77Z',rim)+
     path('M31 27Q39 38 54 42L52 47L60 47L58 57Q42 58 22 50M78 44L91 42M78 50L87 48','none',rim,1.7)+
    path('M54 47L55 41L79 38L75 71L77 40L60 43L59 47Z',shell)+
    path('M58 58L59 47L52 48L53 40L80 36L75 73M77 55L89 52Q94 51 90 49L83 48','none',rim,2.1)
   }
   if(y<2009){
    const trim='#a40048';
    return circle(43,'#c5c5c5',trim,1.5)+circle(27,w,trim,1.5)+
     path('M24 55H76A26.5 26.5 0 0 1 24 55Z','#74bce8')+
     '<g stroke="'+trim+'" fill="none"><path d="M49 24C37 45 60 54 51 76M24 49C47 60 51 43 76 50" stroke-width="1.2"/><path d="M49 24C37 45 60 54 51 76M24 49C47 60 51 43 76 50" stroke-dasharray="1 1.85" stroke-width="4"/></g>'+
     '<g transform="rotate(-47 50 50)">'+ring90('BUSAN',k,94,false,10.8,35.6,.84)+ring90('LOTTE GIANTS',k,159,true,11.2,35.4,.71)+'</g>'+
     path('M47 41Q51 36 52 24Q73 12 87 5Q87 15 66 29L58 49L61 54L71 54Q72 67 59 68L56 60L49 58Q41 64 32 66Q16 87 7 87L27 53Q37 53 42 48L32 37L40 39Z',w,k,1.3)+
     path('M75 11L87 5Q86 15 77 19L81 14L74 17L81 12L76 14L81 10L73 13ZM7 87L15 73L14 79L19 75L16 80L23 75L21 80Q12 88 7 87Z',k)+
     path('M37 42L32 37L40 39L38 40ZM53 57L58 59L60 63L55 61L53 61ZM57 54L62 56L62 59L59 59Z','#ffdd23',k,.8)+dot(42,40,.85,k)
   }
   if(y<2018){
    const coal='#211d1c',orange='#ef521c';
    const band='M2 69Q34 63 71 62Q83 61 81 57L86 53Q96 65 77 66Q21 66 13 77L7 72Z';
    const word='M29 45C25 28 1 49 8 59Q11 63 23 56C22 65 12 72 6 68M15 51L29 49M33 49Q21 64 38 55M48 48C44 42 34 55 39 58Q44 60 50 47Q43 61 54 55L59 47L53 58C61 48 68 44 64 51Q55 65 72 54M77 42Q61 66 80 54M68 49L80 47M87 48C84 44 76 48 82 52C91 58 77 61 77 54M36 43L35 44';
    const strokes=(ink,sw)=>path(word,'none',ink,sw);
    return '<g transform="translate(0 3)">'+dot(54,51,40,coal,coal,1.2)+path('M14 51A40 40 0 0 1 94 51Z',orange)+dot(54,51,31,'#00adda')+
     path('M24 55H84A30.3 30.3 0 0 1 24 55Z',w)+
     '<g transform="translate(4 1)"><g transform="rotate(-26 50 50)">'+ring90('BUSAN',w,53,false,6.7,35,.79)+'</g>'+'<g transform="rotate(-11 50 50)">'+ring90('LOTTE GIANTS',w,105,true,5.7,35.8,.76)+'</g>'+'</g>'+
     path('M41 65L37 76M69 65L73 76','none',orange,1)+'<path d="M41 65L37 76M69 65L73 76" stroke="'+orange+'" stroke-width="3.9" stroke-dasharray=".85 2"/>'+
     type('SINCE 1982',74,3.6,20,k,'none',0,0,'italic Arial',55)+
     path('M45 32L61 19L70 20L67 12L73 14L75 17Q78 16 80 8L99 3Q97 11 87 14L79 23L84 25Q83 32 76 33L75 27L63 27Q55 33 45 32Z',w,coal,1)+
     path('M45 32L51 27L50 30L55 28L53 31L58 29Q51 35 45 32M93 5L99 3L96 7L97 5L93 7L96 5Z',coal)+path('M67 12L71 14L70 15ZM75 25L77 28M77 24L79 27',gold,'#de9d00',.9)+
     path('M39 44Q37 36 33 37C28 32 41 28 39 44Q45 33 46 39Q44 39 39 44M68 43C62 36 59 42 60 38Q61 35 68 43M68 43C62 29 74 30 71 35Q62 29 68 43',w)+
     '<g stroke-linecap="round" transform="translate(1 -3.4) rotate(-3 50 50)">'+path(band,coal,w,5.7)+strokes(w,9.4)+path(band,coal,coal,4.6)+strokes(coal,8.5)+path(band,coal,orange,3)+strokes(orange,6.2)+path(band,k,k,1)+strokes(k,3.5)+'</g></g>'
   }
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
    return path('M54 33C50 14 22 17 22 35C22 50 41 57 51 44C67 52 77 56 79 47Q80 43 74 40Q78 32 66 29Q63 22 55 24Q65 30 54 33Z','#f3000d',w,1.6)+
     path('M26 38C22 33 26 31 30 31L54 34Q65 36 66 29Q74 41 44 36Q71 46 73 39Q79 54 48 42Q25 31 26 38Z',w)+path('M31 32L39 33L34 35Z','#ed0014')+
     path(title,k,w,2.7)+dot(8,69,4.2,w,w,2)+dot(28,69,4.2,w,w,2)+dot(48,69,6.5,w,w,2)+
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
    const field=old?circle(44,blue,silver,2)+circle(31.5,w)+
     '<g transform="translate(50 50) rotate(39)" fill="none" stroke="#bdc1cb" stroke-width=".58">'+
     [0,180].map(r=>'<path transform="rotate('+r+')" d="'+Array.from({length:13},(_,i)=>{const y=i*3.3-19.8;return 'M'+(7+y*y*.021).toFixed(1)+' '+(y-1.25).toFixed(1)+'l2.4 1.3 2.4 -1.3'}).join('')+'"/>').join('')+'</g>'+
     ring90('SK WYVERNS',w,70,false,8.2,37.5,.5)+ring90('BASEBALL CLUB',w,85,true,8.3,37.5,.48):
     panel('SK WYVERNS','BASEBALL CLUB','#ef0025')+ball();
    return field+(old?
     path('M12 34C15 20 39 23 42 42L44 56L50 50C44 18 73 21 59 47L63 59Q76 47 75 32L70 34Q65 29 78 25Q84 20 83 33Q82 55 58 75L52 58L34 77Q36 33 25 30Q17 30 23 45Q12 44 12 34ZM55 43Q61 30 57 32Q54 33 55 43Z',blue,edge,1.7):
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
   if(y===2008){
    // Woori naming ended during 2008. Follow clubName for season-level labels.
    const ruby='#7b192a',ochre='#f0cd48',steel='#756b6b',ink='#251d20';
    const shield=path('M50 3L93 46L50 90L7 46Z',ruby,w,1.7)+path('M50 6L90 46L50 86L10 46Z','none',ochre,1.5)+
     path('M45 11L50 6L55 11L50 16ZM10 46L15 41L20 46L15 51ZM90 46L85 41L80 46L85 51Z',ochre)+
     path('M24 55L32 45L25 44L35 33H31L46 17L57 20L58 23L68 28L65 39L69 50L75 55Z',ink,ochre,1.3)+
     path('M27 53L40 39L31 41L39 31L35 32L46 18L55 20L56 24L49 29L59 31L58 37L48 36L55 38L42 53Z','#9a2934')+
     path('M53 28L58 24L66 29L64 37L60 37L61 31ZM44 53L57 39H64L66 48L53 46Z',steel)+
     path('M54 28L58 24L65 28L59 26ZM46 53L53 46L67 48L68 49L53 47Z',w);
    return shield+
     path('M2 54H98V79L80 76L78 93Q50 90 22 93L20 76L2 79Z',ruby,w,1.2)+
     path('M4 56H96V76Q51 69 4 76Z',ruby,steel,1.6)+
      '<g aria-label="WOORI">'+type('W',72,20,21,w,ochre,1.7,0,'Arial',17)+
      path('M29 72C23 60 36 54 44 62C52 54 64 60 59 71H52C57 61 44 61 47 70H41C45 61 31 61 36 71Z',w,ochre,.8)+
      type('RI',72,19,31,w,ochre,1.7,0,'Arial',76)+'</g>'+
     path('M22 76Q50 73 78 76L76 91Q50 88 24 91Z',ruby,ochre,1.2)+type('HEROES',87,12,47,w);
   }
   if(y<2019){
    const tire='#292629',edge=y===2009?'#f6da1d':y<2016?'#c5ac24':'#b7acaa';
    const h='M5 57L8 56L12 34Q15 21 31 20Q23 22 21 35L20 40L31 39L33 31L41 30L34 60Q32 68 22 72L27 45L19 46L17 57L20 56L19 61L4 63ZM38 60L96 55L90 60L35 65Z';
    const text=(stroke,sw)=>path(h,w,stroke,sw)+type('eroes',55,25,55,w,stroke,sw,-5,'italic Georgia',65);
    const stitching='<g transform="rotate(-7 50 50)" fill="none" stroke="'+wine+'" stroke-width=".87">'+
     [0,180].map(r=>'<path transform="rotate('+r+' 50 50)" d="'+Array.from({length:13},(_,i)=>{const x=i*2.4-14.4;return 'M'+(x+50).toFixed(1)+' '+(30-x*x*.002).toFixed(1)+'l1 1.7 -.45 1.8'}).join('')+'"/>').join('')+'</g>';
    // KBO's 2009 guide, pp. 1 and 162. No sponsor on the white ring.
    if(y===2009)return circle(36,w,wine,1.9)+circle(24,'#bcbec0',wine,.8)+stitching+
     '<g transform="rotate(-5 50 50)">'+ring90('The Heroes Baseball Club in Seoul',k,113,true,3.5,29.6,.5,500)+'</g>'+
     text(w,6.5)+text(wine,5)+text('#8b827a',2)+text(edge,.64);
    return circle(36,'#5d5c5f')+'<circle cx="50" cy="50" r="34.5" fill="none" stroke="#929194" stroke-width="3" stroke-dasharray="1 1.15"/>'+
     circle(32.8,tire)+circle(23.4,w)+
     stitching+
     ring90('NEXEN',w,64,false,5.1,28,1.1)+ring90('SEOUL HEROES BASEBALL CLUB',w,127,true,3.7,28.4,.62)+
     text(wine,5)+text(edge,1.3)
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
