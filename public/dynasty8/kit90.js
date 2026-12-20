'use strict';
// Regular-season Tigers cuts. Coordinates are original vector stitches, not
// scans, logos, fonts or photographs. Historical sources in docs/team/kit90.md.
function tigersCut90(make,year,away){
 const white='#fdfdfd',black='#1b1822',navy='#151c31';
 const red=year<2010?'#b0192c':year<2012?'#ca1822':year<2017?'#ae1526':'#ba0e27';
 if(year<2010){
  const gray=away&&year<=2004,tee=away&&!gray;
  const road=year<2004?'#e1e1e4':year===2004?'#aaa9b2':'#d21c2d';
  return make(gray?'kiaRoad':'kiaSlab',red,road,{
   dark:tee,ink:tee?black:red,edge:black,number:tee?white:red,rearName:tee?white:black,
   thread:'#c92234',piping:!tee,yokePiping:!tee,pullover:tee,
   cuffs:tee?[[174,6,black]]:gray&&year<2004?[[175,4,red]]:[],
   curve:true,digits:'tigers',mesh90:year===2004&&away
  })
 }
 if(year<2017){
  const tee=year<2012,line=away?navy:red;
  return make('oldTigers',red,red,{
   pullover:tee,collar:tee?[[16,away?red:white],[5,line]]:[],
   cuffs:tee?[[172,5,line],[179,2.4,away?white:navy]]:[[172,4,line]],
   edge:navy,rearName:away?white:navy,raglan:tee?null:line,curve:true,digits:'tigers'
  })
 }
 if(year<2021)return make('tigers',red,red,{
  wedge90:!away,edge:navy,curve:true,digits:'tigers'
 });
 return make('tigers','#141720','#16171e',{
  edge:'#dd172e',curve:true,chevron:true,digits:'tigers',
  partners:[year>=2023?'금호타이어':'','KIA'],rearName:away?white:'#151720'
 })
}
function tigerLetters90(g,d,sew,label){
 const {year,away,ink,edge}=d;
 const white='#fffeff',black='#1a1621';
 if(d.art==='kiaRoad'){
  g.save();g.translate(8,17);
  // Three separated letters with the center panel on the button placket.
  sew([chestLetters85.K, 'M102 0H118V52H102Z', 'M181 52L196 0H206L223 52H209L201 20L194 52Z'],
   ink,[[black,7],[white,3]]);
  label('TIGERS',195,-10,14,63,ink,'Georgia');
  g.restore();
  return
 }
 if(year<2010){
  label('KIA',191,-2,20,47,away?white:ink);
  // Slab serifs and a gentle rise in the middle of the word.
  const parts=[
   'M0 11L44 6V23H35V17L29 18V55L35 54V64L11 66V56H16V20L9 21V27L0 28Z',
   'M48 6L72 4V13H67V49H72V59L48 61V51H53V15H48Z',
   'M77 13L85 4L105 3L113 11V21H101V15L99 13H91L89 16V47L91 49H100V39H96V29H113V58H103L102 55L97 58H85L77 50Z',
   'M118 3H154V20H145V13H134V25H144V35H134V48L146 49V42H155V59L118 58V49H122V12H118Z',
   'M160 4L191 6L198 14V30L192 36L199 52L203 53V62L183 60V51H186L180 39H176V50H179V60L160 59V50H164V13H160ZM176 15V29H184L186 27V18L184 16Z',
   'M204 15L211 8L232 10L240 19V27L228 26V22L226 20L218 19L216 21V27L219 29L233 32L240 40V59L233 67L211 64L204 56V47L216 48V52L218 55L226 56L228 54V45L226 43L211 40L204 32Z'
  ];
  g.translate(2,4);g.scale(.98,1);
  sew(parts,ink,away?[[white,5]]:[[black,6],[white,3.1]]);
  return
 }
 // Modern crest-shaped arc changes both the upper and lower edges.
 if(year<2021)label('KIA',195,-3,21,42,ink);
 g.translate(1,8);
 sew([
  'M-2 10Q22 6 49 4L45 15L31 16V68L17 72V18L6 19Z',
  'M50 4L66 2V61L50 64Z',
  'M72 7L77 2L111 1V16H98V12H86V47H98V36H93V25H111V57L78 60L72 55Z',
  'M117 1L154 2V13L131 12V23H150V34H131V46L154 47V59L117 57Z',
  'M159 2L193 5L201 12V32L195 39L204 65L188 62L180 41L173 40V61L159 59ZM173 14V28L186 29V15Z',
  'M206 12L211 7L241 11L235 22L220 19V28L239 40V68L234 72L208 66V50L221 52V56L226 57V47L206 35Z'
 ],ink,[[edge,year<2021?3.6:4.3]])
}
function tigerSleeve90(g,d,flip,side){
 const {year,away,ink}=d, left=flip^side;
 g.save();g.translate(81,150);g.rotate(.49);if(flip)g.scale(-1,1);
 function text(s,c,size,w,y=4){
  g.fillStyle=c;g.textAlign='center';g.font='900 '+size+'px Arial,sans-serif';g.fillText(s,0,y,w)
 }
 if(left){
  if(year<2010)text(year===2004&&away?'Optima':year===2009?'포르테':'KIA',away&&year>=2005?'#fff':'#bc1629',15,55);
  else if(year<2017)text(year===2012?'K5':'KIA',ink,24,49,7);
  else if(year<2021)text('금호타이어',ink,13,72);
  else{
   const reverse=away&&year>=2026;
   g.fillStyle=reverse?'#fff':'#134292';g.fillRect(-34,5,68,22);
   text('현대차증권',reverse?'#194591':'#fff',13,61,21)
  }
 }else if(year<2017){
  if(year===2009){text('포르테','#ba1422',11,42,-23);g.translate(0,5)}
  if(year>=2010){
   for(const [r,c] of [[26,'#f3f4ef'],[24,'#20253b'],[19,'#e0a63c']]){
    g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fillStyle=c;g.fill()
   }
  }
  // Miniature tiger stripes and white muzzle, no embedded badge asset.
  g.fillStyle='#fac342';g.fill(new Path2D('M-19 -15L-9 -13Q0 -18 9 -13L19 -15L16 -5L18 4L8 14L0 17L-8 14L-18 4L-16 -5Z'));
  g.fillStyle='#191e30';g.fill(new Path2D('M-5 -15H5L0 -4Z M-17 -8L-6 -2L-17 -4Z M17 -8L6 -2L17 -4Z M-13 1L-4 2L-5 5Z M13 1L4 2L5 5Z M-5 7H5L0 12Z'));
  g.fillStyle='#fff';g.fill(new Path2D('M-12 5L-1 11L0 17L-9 14Z M12 5L1 11L0 17L9 14Z'))
 }else if(year<2021)text('TIGERS',ink,12,52);
 else if(year>=2023){
  g.fillStyle='#111a2b';g.strokeStyle='#fff';g.lineWidth=2;
  const small=new Path2D('M-13 -24H13V0L0 8L-13 0Z');
  g.fill(small);g.stroke(small);
  text('KIA','#fff',6,17,-16);
  g.fillStyle='#fff';g.fillRect(-21,-14,42,12);text('TIGERS','#cc1629',10,37,-5);
  const reverse=away&&year>=2026;
  g.fillStyle=reverse?'#fff':'#234392';g.fillRect(-31,11,62,18);
  text(year>=2026?'MEDIHEAL':'현대카드',reverse?'#194591':'#fff',11,56,24)
 }
 g.restore()
}
// Cut narrower than the standard varsity set. Preserve the hem of the
// 2021 diagonal and use a straight, footless leading 1.
function tigerNumber90(g,d,digits,x,y,size,color,standard){
 const modern=d.year>=2017;
 const width=modern?56:55;
 const paths=modern?{
  1:'M7 11L24 0H34V66L19 73V18L7 25Z',
  2:'M1 10L11 0H36L46 10V34L16 52V59H32V52H46V72H1V44L31 26V13H16V23H1Z',
  6:'M2 10L12 0H37L46 9V19H32V13H17V28H37L46 37V63L37 72H12L2 62ZM17 41V59H31V41Z'
 }:{
  1:'M1 14L19 0H32V72H17V18L1 30Z',
  2:'M1 23Q0 0 23 0Q47 0 46 22Q46 35 32 47L17 60H46V72H1V62Q2 53 19 39Q32 28 32 22Q32 12 23 12Q14 12 14 23Z',
  3:'M2 21Q2 0 23 0Q45 0 45 21Q45 31 36 35Q47 40 47 52Q47 72 23 72Q2 72 1 51H14Q15 61 24 61Q33 61 33 51Q33 41 18 41V30Q31 30 31 20Q31 11 23 11Q16 11 15 21Z',
  5:'M4 0H44V12H16L15 26Q45 17 46 47Q47 72 23 72Q3 72 1 52H15Q16 61 24 61Q33 61 33 48Q33 34 24 34Q17 34 15 39H1Z',
  6:'M45 19H32Q31 12 24 12Q14 12 14 30Q46 15 46 48Q46 72 23 72Q0 72 0 43V31Q0 0 23 0Q43 0 45 19ZM13 48Q13 61 23 61Q32 61 32 48Q32 36 23 36Q13 36 13 48Z',
  7:'M0 0H46V12Q23 43 23 72H8Q9 40 30 13H0Z',
  9:'M0 24Q0 0 23 0Q46 0 46 29V41Q46 72 23 72Q4 72 1 54H15Q17 61 23 61Q33 61 33 42Q0 57 0 24ZM14 24Q14 36 23 36Q33 36 33 24Q33 11 23 11Q14 11 14 24Z',
  0:'M1 26Q1 0 23 0Q45 0 45 26V46Q45 72 23 72Q1 72 1 46ZM15 24V48Q15 61 23 61Q31 61 31 48V24Q31 11 23 11Q15 11 15 24Z',
  8:'M3 20Q3 0 23 0Q43 0 43 20Q43 30 35 35Q46 41 46 52Q46 72 23 72Q0 72 0 52Q0 41 11 35Q3 30 3 20ZM16 20Q16 29 23 29Q30 29 30 20Q30 11 23 11Q16 11 16 20ZM14 51Q14 61 23 61Q32 61 32 51Q32 41 23 41Q14 41 14 51Z'
 };
 g.save();g.translate(x,y);g.scale(size/72*(modern?.94:.80),size/72);
 g.translate(-23-(digits.length-1)*width/2,-36);
 for(const digit of digits){
  const p=new Path2D(paths[digit]||standard[digit]);
  g.save();g.translate(.8,1.6);g.strokeStyle='#11182b55';g.lineWidth=5;g.stroke(p);g.restore();
  g.strokeStyle=d.edge;g.lineWidth=3.8;g.lineJoin='round';g.stroke(p);
  g.fillStyle=color;g.fill(p,'evenodd');
  g.save();g.clip(p,'evenodd');g.setLineDash([1.2,.95]);g.lineWidth=1.1;g.strokeStyle='#ffffff69';g.stroke(p);g.restore();
  g.translate(width,0)
 }
 g.restore()
}
// LG wore grey on the road from August 2011. The season view uses the
// second half kit. The 2004 regular cut was a vest over an undershirt.
function twinsCut90(make,year,away){
 const black='#111218',white='#fdfdfd';
 const gray=away&&year>=2011&&year<=2018,dark=away&&!gray;
 const vest=year===2004,tee=year===2001;
 const contrast=dark?white:black;
 const ink=year===2006||year===2007?'#ce1764':year<2017?'#ba1032':'#c91c2f';
 return make(year<2006?'seoulPocket':year<2017?'oldTwins':'twins',ink,gray?'#c5c6cc':'#101016',{
  ink,edge:contrast,pin:away?0:year<2008?21:20,pinInk:'#11121baf',
  pullover:tee,collar:tee?[[18,contrast],[9,dark?black:white]]:[],
  shoulder90:vest?null:contrast,vest,sleeve:vest?dark?'#20222b':black:null,
  number:contrast,curve:true,front:false,dark,
  maker:year>=2022?'speed':year>=2010?'diamond90':null,digits:'plain',
  badges:year<2008?['LG','','','']:['','','LG','']
 })
}
function twinsSleeve90(g,d,flip,side){
 if(d.vest)return;
 const left=flip^side;
 if(d.year<2008&&left){
  if(d.year===2006||d.year===2007){
   g.save();g.translate(85,153);g.rotate(.49);if(flip)g.scale(-1,1);
   g.fillStyle='#11151d';g.fillRect(-20,-19,40,38);g.fillStyle='#fff';
   g.font='900 16px sans-serif';g.textAlign='center';g.fillText('LG',0,-2,30);g.fillText('화학',0,15,31);g.restore()
  }
  return
 }
 if(d.year===2018&&d.away&&left){
  g.save();g.translate(79,156);g.rotate(.49);if(flip)g.scale(-1,1);
  g.fillStyle='#fcfcff';g.fillRect(-27,-13,54,26);
  g.fillStyle='#bf184a';g.font='900 15px sans-serif';g.textAlign='center';g.fillText('U+',0,5,36);g.restore();return
 }
 if(d.year>=2008&&left&&d.year!==2022)return;
 g.save();g.translate(79,156);g.rotate(.49);if(flip)g.scale(-1,1);
 const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
 const tag=(s,y,w,size,c)=>{g.textAlign='center';g.fillStyle=c;g.font='900 '+size+'px sans-serif';g.fillText(s,0,y,w)};
 const paper='#fbfbff';
 if(d.year<2008||d.year===2011&&d.away){
  circle(0,0,22,paper);circle(0,0,20,d.year<2006?'#b9143c':'#dc175e');
  tag(d.year<2008?'LG':'U+',6,34,17,paper)
 }else if(d.year>=2026||d.year===2022){
  g.fillStyle=paper;g.fillRect(-31,-20,62,40);g.strokeStyle='#4c527125';g.strokeRect(-31,-20,62,40);
  if(d.year>=2026){
   tag('통화앱',-3,47,13,'#22232a');tag('ixi-O',14,50,18,'#d22b63')
  }else tag(left?'U+ 프로야구':'U+ 5G',5,55,left?13:17,'#b7194c')
 }
 g.restore()
}

function twinsLetters90(g,d,sew,label){
 const {year,ink,edge,away}=d;
 const white='#fff';
 if(year<2006){
  // The first two cuts have a small two-line chest mark offset from center.
  g.save();g.translate(137,1);g.transform(.87,0,-.15,1,0,0);
  sew([
   'M14 20Q-4 13 11 3Q20 -2 26 4Q11 3 16 11Q21 16 33 13Q45 -4 57 3Q69 15 39 20L28 41H48L57 31L52 50H2L10 44L27 21ZM43 14Q58 11 53 7Q50 6 43 14Z',
   'M111 10L107 20Q84 1 74 27Q66 47 82 43L87 32H80L84 25H110L104 31L94 51H85L86 48Q47 59 60 28Q74 -6 111 10Z'
  ],ink,[[edge,3.6]]);
  label('트윈스',57,79,25,111,edge,'sans-serif');g.restore();return
 }
 // Cursive initial, underlined uppercase letters and the 2008 chest patch.
 if(year>=2008)label('LG',205,-2,25,51,away&&!d.dark?'#45454d':'#898991');
 g.translate(9,11);g.scale(.94,.92);g.transform(1,-.07,-.12,1,0,8);
 sew([
  'M23 43Q-8 40 6 22Q18 6 67 8Q88 10 81 -3Q105 11 77 18L63 18L43 74L50 79L18 82L26 74L48 18Q20 17 16 29Q13 35 23 43Z',
  'M69 27L86 25L88 51L101 25H114L117 49L130 23H143L115 63L106 65L101 44L89 66L78 68Z',
  'M147 22H161L155 56L159 60L136 61L142 54Z',
  'M165 21H180L194 43L197 19H207L201 58H191L176 36L172 59H160Z',
  'M243 20L238 31Q224 24 221 30Q218 33 229 37Q247 42 237 54Q232 61 206 56L209 45Q225 54 228 49Q228 45 217 42Q205 37 211 26Q217 15 243 20Z',
  'M53 85Q112 65 238 62L234 67Q123 75 88 94Z'
 ],ink,[[edge,4.5],[away&&d.dark?'#141419':white,1.8]])
}
// Reference pages open only after a click. Descriptions name the source
// season, since a single kit design may span several years.
const kitArchive90={
 HT:[
  [2001,2003,'원정','2001 복각 · 회색 단추형','https://www.mt.co.kr/sports/2024/06/25/202406251734777292O'],
  [2005,2009,'원정','2009 실착 · 빨강 풀오버','https://www.osen.co.kr/article/G0905310141'],
  [2001,2009,'홈','2009 실착 · 붉은 단추선','https://www.yna.co.kr/view/AKR20091016203400007'],
  [2010,2011,'','2010 구단 발표 · V넥','https://www.yna.co.kr/view/AKR20100202053800007'],
  [2012,2016,'','2012 구단 발표 · 어깨선','https://www.xportsnews.com/article/218548'],
  [2017,2020,'','2017 구단 발표 · 새 가슴 글자','https://www.yna.co.kr/view/AKR20170110066100007'],
  [2021,2025,'','2021 구단 발표 · 붉은 옆판','https://tigers.co.kr/contents/press/986555']
 ],
 BE:[
  [2001,2001,'','2001 한국시리즈 실착','https://v.daum.net/v/2JDZMVLZ2z'],
  [2002,2009,'홈','2008 실착 · 앞번호','https://www.sportsworldi.com/newsView/20080625003648'],
  [2002,2009,'원정','2009 실착 · 앞번호','https://sports.news.nate.com/view/20091014n18897'],
  [2010,2024,'','2010 새 유니폼 발표','https://www.chosun.com/site/data/html_dir/2010/01/04/2010010401280.html?outputType=amp'],
  [2025,2025,'','2025 새 유니폼 발표','https://www.yna.co.kr/view/AKR20250113070500007']
 ],
 LT:[
  [2001,2002,'','2001 신인 기념품','https://www.starnewskorea.com/sports/2022/09/20/2022092010570552762'],
  [2003,2008,'홈','KBO 야구박물관 소장품','https://koreabaseballmuseum.com/Archives/Type/view/19196'],
  [2004,2008,'원정','2008 실착 · 주황색 G','https://osen.co.kr/article/G0807310284'],
  [2009,2017,'','2009 구단 발표','https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0900&key=20090109.99002112333']
 ],
 SS:[[2001,2007,'','2002~03 실착 · 풀오버','https://www.sportschosun.com/baseball/2017-10-03/201710040100011130000847']],
 SK:[[2001,2005,'','초창기 경기 사진','https://www.sportschosun.com/baseball/2021-01-27/202101280100184370011517']],
 LG:[
  [2001,2001,'','1990년형 복각 · V넥','https://www.segye.com/newsView/20090714002821'],
  [2002,2003,'원정','클래식 복각 · 단추형','https://www.spotvnews.co.kr/news/articleView.html?idxno=80022'],
  [2005,2005,'원정','2005 기념 상의 · 뒷면','https://www.koreabaseballmuseum.com/Archives/Type/view/2888'],
  [2006,2007,'홈','2006 실착 · 분홍색 글자','https://www.osen.co.kr/article/G0607020095'],
  [2008,2010,'','2008 구단 발표 · 가슴 표기','https://www.joynews24.com/view/317162'],
  [2011,2016,'홈','2008 구단 발표 · 가슴 표기','https://www.joynews24.com/view/317162'],
  [2011,2016,'원정','2011 하반기 · 회색','https://www.yna.co.kr/view/AKR20110728170000007'],
  [2017,2018,'','2017 구단 발표','https://www.lg.co.kr/media/release/6927'],
  [2019,2025,'홈','2017 실착 · 어깨 두 줄','https://www.osen.co.kr/article/G1110625357'],
  [2019,2025,'원정','2019 검은색 원정 복귀','https://www.yna.co.kr/view/AKR20190224018300007']
 ],
 HH:[
  [2015,2022,'','2015 구단 발표','https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01679366609234768'],
  [2025,2025,'','2025 새 유니폼 발표','https://v.daum.net/v/20241112204851186']
 ],
 KT:[[2020,2023,'','2020 구단 발표','https://www.fnnews.com/news/202003121258453297']]
};
function kitSource90(team,y,venue){
 const match=kitArchive90[team]?.find(([first,last,side])=>y>=first&&y<=last&&(!side||side===venue));
 if(!match)return null;
 return '<a class="source90" href="'+esc(match[4])+'" target="_blank" rel="noopener noreferrer">'+venue+' 참고 자료 ↗</a><small>'+esc(match[3])+'</small>'
}

