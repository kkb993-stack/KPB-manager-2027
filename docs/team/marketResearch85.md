# 8.5 선수 지명과 겨울 시장 고증

기준은 [8.4 공개 커밋 c6d590a](https://github.com/kkb993-stack/KPB-manager-2027/commit/c6d590a) 사본이다. Node 22.16.0에서 index.html 순서대로 app.js 직전까지 불러왔다. 저장을 끄고 신규 시작을 검사했다. 이 문서는 8.4 진단이며 제품 코드는 수정하지 않았다.

## 지명 순위와 실제 활약

첫 열은 지명 연도와 0부터 시작하는 배열 인덱스다. 지명 순번은 KBO가 기록한 해당 단계의 순번이다. [2006 신인 2차 지명은 2005년 8월 31일](https://www.khan.co.kr/article/200508311807031), [2001 신인 2차 지명은 2000년 6월 15일](https://www.imaeil.com/page/view/2000061600145240574)에 열렸다. 원장의 구단·학교·ID를 대조했다. 성적은 정규시즌 기준이며 선수의 성장 경로를 평가할 때 쓰는 사후 비교 자료다.

| 게임 행 | KBO 선수 ID | 지명 사실 | 실제 기록 |
|---|---|---|---|
| d2006_7 | [나승현 76529](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=76529) | 광주일고 롯데 2차 1R 1순위 | 2006년 51경기 54⅓이닝 16세이브 ERA 3.48. 통산 134경기 ERA 4.78 |
| d2006_8 | [류현진 76715](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76715) | 동산고 한화 2차 1R 2순위 | 2006년 30경기 201⅔이닝 18승 6패 1세이브 204탈삼진 ERA 2.23 |
| d2006_65 | [양의지 76232](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76232) | 진흥고 두산 2차 8R 59순위 | 2007년 3경기 1타석, 2010년 20홈런. 2020년 NC에서 .328 33홈런 124타점 |
| d2001_9 | [이대호 71564](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71564) | 경남고 롯데 2차 1R 4순위 | 2010년 .364 44홈런 133타점. 통산 2,199안타 374홈런 |
| d2002_55 | [최형우 72443](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=72443) | 전주고 삼성 2차 6R 48순위 | 2016년 .376 31홈런 144타점 |
| d2002_96 | [장원삼 76355](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=76355) | 용마고 현대 2차 11R 89순위 | 2012년 삼성 17승 ERA 3.55. 통산 121승 |
| d2004_47 | [김진성 75867](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=75867) | 성남서고 SK 2차 6R 42순위 | 2023년 LG 80경기 21홀드 ERA 2.18 |
| d2008_51 | [김선빈 78603](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=78603) | 화순고 KIA 2차 6R 43순위 | 2017년 .370 176안타 |
| d2012_86 | [한유섬 62895](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=62895) | 경성대 SK 9R 85순위 | 2018년 41홈런 115타점 |

이대호만 events83을 통해 로컬 지명 ID와 프로 원장이 연결된다. [투수에서 야수로 전향한 이력](https://isplus.com/article/view/isp201111130037)을 고려해 선택한 경로별로 검사한다. 나머지 8명은 직접 키가 일치했다. 같은 해 상위 지명 투수 둘도 데뷔 시즌 역할이 달랐다. 양의지처럼 초기에 출전이 적은 선수의 장기 성장과 신인 즉시전력을 나눠 살펴야 한다. 이 표는 포텐 수치나 성적을 고정하는 규칙이 아니다.

## 2026년 신규 시장

[FA 자격 30명과 계약 유보 14명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11753), [승인 21명과 영입 한도](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11762), [승인자별 등급과 포지션](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=514301)을 대조했다. 열 구단 각각 시드 1 신규 시작에서 원소속 구단과 등급 누락은 없었다. 괄호 안은 게임 원장 ID다.

| 원소속 | A | B | C |
|---|---|---|---|
| LG | — | 박해민(62415) | 김현수(76290) |
| 한화 | — | 김범수(65769) | 손아섭(77532) |
| 삼성 | 김태훈(62360) | 이승현(60146) | 강민호(74540) |
| NC | 최원준(66606) | — | — |
| KT | 강백호(68050) | 장성우(78548) | 황재균(76313) |
| 롯데 | — | 김상수(76430) | — |
| KIA | 조상우(63342), 박찬호(64646) | 이준영(65665) | 양현종(77637), 한승택(63722), 최형우(72443) |
| 두산 | 최원준(67263) | 이영하(66291), 조수행(66209) | — |
| SSG·키움 | — | — | — |
| 합계 | 6 | 8 | 7 |

[NC 최원준](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66606)은 외야수, [두산 최원준](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67263)은 투수다. [삼성 이승현](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=60146)은 우완이며 [롯데 김상수의 ID](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76430)는 현재 김태혁으로 표시된다. SSG·키움 내부 FA 0명은 정상이다. [미신청자 9명](https://www.yna.co.kr/amp/view/AKR20251108033251007)은 승인 명단에 넣지 않는다. 외부 FA 한도는 공식 3명이며 게임 기본은 2명, 연도별 모드에서는 3명이다.

## 과다·누락 재현

각 시작 연도마다 삼성으로 시드 1~20을 초기화해 initial 직후 S.approved를 집계했다. 난수는 (1664525 × 이전값 + 1013904223) mod 2³²를 2³²로 나눴다. 장기 진행 후 시장과 구분한다.

| 시즌 | 실제 승인 근거 | 게임 최소·평균·최대 |
|---|---|---|
| 2001 | [홍현우의 해태 → LG 이적](https://weekly.donga.com/sports/article/all/11/64696/1) 등 | 0·0·0 |
| 2006 | [14명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=1592) | 0·0·0 |
| 2022 | [14명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8218) | 13·19.9·26 |
| 2024 | [19명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=9887) | 18·23.7·29 |
| 2026 | 21명 | 21·21·21 |

engine.js의 historicFA는 2025·26년 신규 시작에만 적용된다. 나머지는 fromDB가 2000년부터 존재하는 1군 기록 연도 수를 서비스 연수로 삼고 autoFA가 확률로 신청자를 뽑는다. 2006년 시작의 일반 자유계약 후보 1명은 FA 승인자가 아니다. desk.js의 내부 FA 필터는 원소속만 비교한다. 구단 필터와 검색이 겹치면 내부 명단이 비어 보일 수 있다. 승인자, 방출·미계약자, 외국인 우선교섭 대상을 별도 집계해야 한다.

## 적용 시기별 규정

- [KBO 외국인 제도 변경](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=2)과 [연혁](https://www.yna.co.kr/amp/view/AKR20131210097500007)에 따르면 2001~02년은 보유 3명·한 경기 출장 2명이다. 게임은 2명만 보유한다. 2003~13년 일반 구단 2·2, [2013년 NC 3·3](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=4551)이다.
- [2014년부터](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=5357) 2019년까지 일반 구단 3·2이며 전원을 투수 또는 야수로 채울 수 없다. 신생 NC 2014, KT 2015~16은 4·3이다. forLimit와 legal은 등록 수와 포지션을 제한하지만 경기별 출전 인원을 분리해 확인해야 한다. [2020년부터 3·3](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7651)이다.
- [2026 아시아쿼터](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11879)는 일반 3명과 별도로 포지션 무관 1명, 모두 출장 가능하다. 신규 총비용 20만 달러·월 2만 달러, 재계약 연 10만 달러씩 증액 가능하다. 게임은 월 한도·국적·직전 리그 자격의 동적 확인 없이 지정된 후보군을 쓴다. [일반 3명 총액 400만 달러](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8542)는 옵션 실지급액 등을 포함하며 게임은 제안액 중심이다.
- 2026년 시작 S.foreignFree 43명 중 웰스를 제외한 42명에게 원소속 우선교섭이 붙는다. 키움은 6명, LG·KT·롯데는 5명씩이다. 전년도에 한 번이라도 뛴 대체·교체 선수까지 불러온 결과다. [실제 보류 명단 568명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11778)은 미계약 FA와 보류 제외자 등을 제외한다. 이 총원을 외국인 보류 대상 수로 사용할 수 없다.
- [현역 등록일 기준](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7921)은 통상 145일이다. [2022시즌 종료부터](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7651) 첫 자격은 고졸 8년, 4년제 대졸 7년이고 재자격 4년이다. 게임은 대학명과 출장량으로 추정한다.
- [2021년 이후 등급·보상](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7923)은 신규 FA의 최근 3년 구단·리그 순위와 연령, 재취득 횟수를 본다. 원소속 구단이 받는 보상은 A 직전 연봉 200%와 20인 외 1명 또는 300%, B 100%와 25인 외 1명 또는 200%, C 150%다. 게임 계수는 일치하나 legal은 선수 보상 가능 시에도 현금만 지급하는 최대액을 미리 차감한다. 2006년은 실제 18인 보호와 별도 인상 기준이 있었으나 게임은 2021년 이전에 일반 20인 규칙을 적용한다.
- [2026년 경쟁균형세](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=12273)는 143억 9,723만 원이다. 외인·신인 제외 연봉 상위 40명, 연평균 계약금·옵션 실지급액을 반영하고 한 구단 등록 7시즌 이상 선수 1명의 50%를 제외한다. 게임은 금액이 일치하지만 stay·연봉으로 단순화한다. budget8의 운영비와 경쟁균형세 기준액은 별개의 값이다.

공식 명단과 개인별 지명·성적을 확인했으며 외국인별 실제 보류권, 전 시대 FA 예외와 경기별 출장 제한의 실기 검증은 남아 있다.
