'use strict';

// Real-season roles only. The key uses the club in the season row, not the
// player's current club. Do not carry a correction into an unlisted season.
const roleLedger86=new Map();
{
 const add=(id,team,year,...roles)=>{
  for(const [i,role] of roles.entries())if(role)roleLedger86.set(id+'/'+team+'/'+(year+i),role)
 };
 // 8.5 used one position per display name. Keep each entry inside the
 // observed years of this particular player. A gap leaves the raw role alone.
 add(52415,'SS',2022,'SS','SS','SS','SS'); // 이재현
 add(52430,'SS',2022,'3B','3B','3B','3B'); // 김영웅
 add(54400,'SS',2024,'1B','1B'); // 디아즈
 add(54944,'NC',2024,'1B','1B'); // 데이비슨 (롯데 투수 55536과 구분)
 add(53827,'SK',2023,'LF','LF','LF'); // 에레디아
 add(54529,'LT',2024,'RF','LF'); // 레이예스
 add(55703,'HH',2025,'CF'); // 리베라토
 add(55208,'BE',2025,'RF'); // 케이브
 add(55734,'HH',2025,'CF'); // 플로리얼
 add(54730,'HH',2024,'OF'); // 페라자
 add(69102,'LG',2021,'1B','3B','3B','3B','3B'); // 문보경
 add(53764,'HH',2023,'CF','2B','LF'); // 문현빈
 add(52605,'HT',2022,'3B','3B','3B','3B'); // 김도영
 add(51907,'NC',2021,'SS','SS','SS','SS','SS'); // 김주원
 add(67304,'WO',2021,'SS','2B','2B','2B'); // 김혜성
 add(67893,'SK',2021,'SS','SS','SS','SS','SS'); // 박성한
 add(50458,'SS',2021,'SS','2B','2B','CF','CF'); // 김지찬
 add(62907,'NC',2021,'2B','2B','2B','2B','2B'); // 박민우
 add(66108,'LG',2021,'CF','RF','RF','RF','RF'); // 홍창기
 add(74540,'SS',2021,'C','C','C','C','C'); // 강민호
 add(68912,'NC',2023,'C','C','C'); // 김형준
 add(66162,'LG',2021,'IF',null,'IF','IF','IF'); // 김주성
 add(52001,'KT',2024,'RF','RF'); // 안현민
 add(50854,'SK',2021,'CF','CF','CF','CF','CF'); // 최지훈
 add(52591,'LT',2022,'RF','RF','CF','RF'); // 윤동희
 add(51344,'WO',2021,'SS','SS','SS'); // 김휘집
 add(51344,'NC',2024,'SS','3B');
 add(51551,'LT',2021,'1B',null,null,'1B','1B'); // 나승엽
 add(68525,'LT',2021,'3B','3B','3B','3B'); // 한동희
 add(67341,'WO',2021,'CF','CF','CF'); // 이정후
 add(65357,'WO',2021,'3B','3B','3B','3B','3B'); // 송성문
 add(68341,'WO',2021,'SP','SP','SP'); // 안우진

 // Primary defensive position, including players listed as generic infielders.
 add(50167,'WO',2023,'CF','RF','CF'); // 이주형 (2001년생)
 add(76267,'WO',2024,'1B','1B'); // 최주환
 add(55392,'WO',2025,'SS'); // 어준서
 add(64340,'WO',2025,'LF'); // 임지열
 add(78135,'WO',2023,'RF','RF','LF'); // 이형종
 add(64984,'WO',2024,'SS','2B'); // 김태진
 add(78756,'WO',2025,'IF'); // 오선진, 2루·유격·3루
 add(69332,'WO',2023,'OF','RF','RF'); // 주성원
 add(50357,'WO',2025,'RF'); // 박주홍
 add(62234,'SS',2023,'IF','2B','2B'); // 류지혁
 add(62404,'SS',2024,'LF','LF'); // 구자욱
 add(67449,'SS',2025,'RF'); // 김성윤
 add(68463,'SS',2024,'OF','OF'); // 윤정빈
 add(66409,'SS',2024,'RF','RF'); // 이성규
 add(78603,'HT',2023,'2B','2B','2B'); // 김선빈
 add(62947,'HT',2022,'RF','RF','RF','RF'); // 나성범
 add(72443,'HT',2024,'DH','DH'); // 최형우
 add(69636,'HT',2025,'1B'); // 오선우
 add(55645,'HT',2025,'1B'); // 위즈덤
 add(63260,'HT',2024,'1B'); // 이우성
 add(52630,'HT',2024,'LF'); // 소크라테스
 add(54795,'HH',2024,'2B'); // 황영묵
 add(65703,'HH',2024,'SS'); // 이도윤
 add(66704,'HH',2024,'RF'); // 김태연
 add(54729,'HH',2025,'SP'); // 황준서, 12 starts in 23 appearances
 add(75730,'HH',2013,'RP'); // 윤근영, 8 starts in 49 appearances
 add(79240,'KT',2025,'3B'); // 허경민
 add(79402,'KT',2025,'2B'); // 김상수
 add(51003,'KT',2025,'SS'); // 권동진
 add(76313,'KT',2025,'1B'); // 황재균
 add(65060,'KT',2024,'RP'); // 주권, 1 start in 48 appearances
 add(68205,'LT',2025,'SS'); // 전민재
 add(50500,'LT',2024,'CF'); // 황성빈
 add(51868,'SK',2025,'1B'); // 고명준
 add(54812,'SK',2025,'2B'); // 정준재
 add(62895,'SK',2024,'RF'); // 한유섬
 add(68119,'LG',2025,'RF'); // 문성주
 add(69100,'LG',2024,'SS'); // 구본혁
 add(66209,'BE',2024,'LF'); // 조수행
 add(64153,'BE',2021,'1B','1B','1B','1B','1B'); // 양석환
 add(67246,'BE',2024,'RP'); // 김명신, no starts in 35 appearances
 add(63123,'BE',2025,'1B'); // 강승호
 add(79215,'NC',2023,'RF',null,'RF'); // 박건우

 // Position-player seasons stored with pitcher labels (and vice versa).
 // Only the exact years with matching batting or pitching records are listed.
 add(71202,'BE',2001,'C',null,null,null,'C'); // 이대현, pitching record starts in 2006
 add(73632,'HT',2003,'C'); // 임준혁
 add(70738,'HH',2004,'OF'); // 이상현
 add(99152,'LG',2007,'RP','OF','OF'); // 김광삼
 add(79130,'WO',2017,'RF'); // 강지광, 넥센 수비와 SK의 투수 전향 방침을 분리
 add(65040,'KT',2022,'1B'); // 김태훈, KT 1루 수비와 삼성 동명이인 투수 분리
 add(60630,'HT',2011,'C'); // 김태훈
 add(78536,'LT',2013,'1B','1B',null,'1B','1B'); // 김대우
 add(77869,'SK',2015,'OF','OF'); // 김기현
 add(62926,'NC',2016,'C'); // 박세웅
 add(64793,'SS',2018,'C','C','C','C'); // 김민수
 add(78517,'KT',2018,'LF','RP',null,null,null,'RP'); // 하준호
 add(69860,'SK',2019,'C'); // 김성민 (1993년생)
 add(50848,'SK',2020,'IF'); // 김성민 (2001년생)
 add(68211,'BE',2020,'C'); // 이승민
 add(69813,'SK',2021,'RP','OF','OF','OF','OF'); // 하재훈
 add(50901,'NC',2025,'IF'); // 안인산
}
// The preceding season and the next opening roster are different snapshots.
// Only changes already announced by that winter are eligible here.
const winterRoles86=new Map([
 ['73632/HT/2003','RP'], // 임준혁
 ['99152/LG/2007','OF'], // 김광삼
 ['99152/LG/2009','SP'], // 김광삼
 ['79130/WO/2017','RP'], // 강지광
 ['78536/LT/2017','RP'], // 김대우
 ['78517/KT/2018','RP'], // 하준호
 ['69813/SK/2021','OF']  // 하재훈
]);
function rosterRole86(p,y,t,a){
 const pos=p.pos;
 if(!t||!Number.isInteger(y)||!Array.isArray(a)||p.draftYear||p.replay||p.editor85||p.plan||p.history?.length)return pos;
 const key=p.id+'/'+t+'/'+y;
 const role=roleLedger86.get(key);
 if(!a.some(q=>q[0]===y&&q[1]===t&&q[2]===pos))return pos;
 if(!role)return typeof defenseRole87==='function'?defenseRole87(p,y,t):pos;
 return p.historical86?role:(winterRoles86.get(key)??role)
}
