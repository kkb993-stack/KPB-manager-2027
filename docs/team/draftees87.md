# 8.7 지명 선수 51건 추가 신원 검증

2026년 12월 19일 UTC에 8.6 공개본 `a66b5581136b22f2456a6a630703cbb00c30a883`을 기준으로 조사했다. [LOPES-HUFS의 KBO 선수 명부](https://github.com/LOPES-HUFS/Data_Wrangling_for_KBO/blob/master/data/player_list.csv)의 Git blob은 `dfa0fd3e5f62e559752d092a5e70702224a7a544`다. 명부에서 고른 51개 후보 행은 서로 다른 KBO ID 50개에 대응한다. KBO 공식 프로필·선수 조회와 구단 자료 및 지명 당시 보도를 직접 찾아 47개 행을 연결했다. 김성민 두 행은 제시된 ID를 배제했고, 두 행은 확인을 보류했다. 원본 CSV와 후보 파일은 배포물에서 제외했다. KBO 자동 수집은 하지 않았다.

## 적용 범위와 보존

- `draftees87.js`는 지명 연도·배열 인덱스·이름·이전 포지션·학교·라운드·지명 구단을 확인한다. 행에 이미 ID가 있거나 원장·다른 지명 이벤트에서 같은 ID를 쓰거나 기존 생년과 충돌하면 해당 수정 전체를 건너뛴다. 구단 약어는 당시 팀을 키로 표현한 것이다. BE는 두산, HT는 KIA, WO는 넥센·키움, LT는 롯데다.
- 원천 명부와 KBO의 이름·생년월일을 대조하고 학교와 지명팀·라운드를 확인했다. 지명란이 빈 사례는 선수별 소속과 구단 자료·당시 보도 등 확인한 범위를 아래에 따로 표시했다. 공식 프로필의 타자·투수 탭 이름과 실제 포지션 표기가 다를 수 있어 포지션 항목을 읽었다.
- `classes` 배열 순서와 여섯 번째 칸의 기존 값은 그대로다. `prospectIds84`의 로컬 키는 기존 `d연도_인덱스`이며, 확인한 KBO ID만 `sourceId`로 연결한다. `birth83`에는 출생 연도만 보완한다. 나이는 게임 연도에서 생년을 뺀 값이다. 해당 지명 연도를 선택하거나 그 연도로 진입할 때 작동한다. 신인 재등장 경로는 원래 신원 연결을 건너뛴다.
- 과거 지명과 계약, 입단, 첫 1군 출전은 별개의 사실이다. 확인한 47명에 대해 1군 기록이나 실제 계약을 임의로 생성하지 않는다. 2008년 김현우는 롯데 지명 뒤 건국대로 진학했다. 박진두·정현욱·김준우도 공식 페이지의 입단란으로 지명 연도를 바꾸지 않았다.
- 기존 저장은 원래 복원 경로로 이름·학교·로컬 키가 일치할 때 신원·생년을 보완한다. 지명 이력, 관심 명단, 계약, 수상과 경기 기록을 새 키로 옮기지 않는다. 정해 둔 포지션도 변경하지 않는다.

## 확인한 47행

KBO ID의 링크는 선수별 공식 프로필 또는 선수 조회다. 송정훈과 2008년 김현우는 KBO 선수 조회의 이름·팀·생일·학교와 원천 명부의 ID를 대조했다. 2003년 최건호는 [KBO 은퇴 선수 정보](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=73650)에서도 덕수정보고 및 생일이 일치한다.

| 원래 게임 키 | 선수 | KBO ID | 대조한 생일 | 지명표 구단·라운드·학교 | 별도 확인 |
| --- | --- | --- | --- | --- | --- |
| `d2002_58` | 송정훈 | [72853](https://www.koreabaseball.com/Player/Search.aspx?searchWord=%EC%A0%95%ED%9B%88) | 1982-03-11 | SK 7R · 경북고 | SK 외야수 1982-03-11, 등번호 53 |
| `d2003_34` | 최건호 | [73650](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=73650) | 1984-08-12 | HT 4R · 덕수정보 | 공식 프로필 투수, 지명란 공란 · [KIA 입단 기사](https://www.donga.com/news/article/all/20190518/95579501/1) |
| `d2003_45` | 이상민 | [76460](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76460) | 1983-09-05 | SS 5R · 공주고 | 삼성 구단 2003년 2차 5순번, 당시 미입단 · [구단 지명표](https://www.samsunglions.com/history/stat_6_3.asp) |
| `d2004_42` | 김동건 | [74368](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=74368) | 1984-08-08 | HD 5R · 영흥고 | 투수, 지명란 공란 · [현대 등록](https://www.koreabaseball.com/Player/Search.aspx?searchWord=%EA%B9%80%EB%8F%99) |
| `d2005_57` | 전준호 | [75853](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=75853) | 1986-07-23 | SK 7R · 진흥고 | 2005 SK 7R 51순위 투수 |
| `d2006_43` | 김준무 | [76667](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76667) | 1987-07-28 | HT 5R · 서울고 | 내야수, 지명란 공란 · [KIA 계약](https://www.joynews24.com/view/172097) |
| `d2007_22` | 박세진 | [77559](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=77559) | 1988-04-09 | LT 3R · 충암고 | 투수, 지명란 공란 · [롯데 계약](https://isplus.com/article/view/isp200609110024) |
| `d2007_25` | 권영준 | [77264](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77264) | 1988-04-24 | BE 3R · 중앙고 | 내야수, 지명란 공란 · [두산 지명표](https://www.yna.co.kr/view/AKR20060816124300007) |
| `d2007_41` | 이정민 | [77268](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77268) | 1988-08-25 | BE 5R · 춘천고 | 2007 두산 5R 39순위 |
| `d2007_53` | 조영민 | [77256](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=77256) | 1985-10-31 | BE 7R · 홍익대 | 투수, 지명란 공란 · [두산 지명표](https://www.yna.co.kr/view/AKR20060816124300007) |
| `d2008_29` | 조성우 | [78767](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=78767) | 1989-01-30 | HH 3R · 야탑고 | 2008 한화 3R 23순위 |
| `d2008_30` | 김건필 | [78440](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=78440) | 1988-06-19 | SS 3R · 대구고 | 2008 삼성 3R 24순위 |
| `d2008_55` | 김현우 | [62569](https://www.koreabaseball.com/Player/Search.aspx?searchWord=%EA%B9%80%ED%98%84%EC%9A%B0) | 1989-08-22 | LT 7R · 장충고 | 2008 롯데 7R 49순위 뒤 대학 진학 · [고교 유격수 이력](https://m.inews24.com/v/568551) |
| `d2009_28` | 민경수 | [79557](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=79557) | 1986-03-20 | LT 4R · 동아대 | 2009 롯데 4R 31순위 |
| `d2010_30` | 김상훈 | [60265](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=60265) | 1990-03-16 | BE 4R · 경북고 | 2010 두산 4R 26순위 |
| `d2010_36` | 김재우 | [60466](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=60466) | 1987-07-04 | SS 5R · 인하대 | 2010 삼성 5R 37순위 |
| `d2010_44` | 안성필 | [60412](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=60412) | 1987-07-29 | SS 6R · 영남대 | 2010 삼성 6R 44순위 |
| `d2011_43` | 김준희 | [61402](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=61402) | 1988-08-18 | SS 6R · 경희대 | 내야수, 지명란 공란 · [삼성 지명표](https://www.samsunglions.com/history/stat_6_3.asp) |
| `d2011_72` | 박건우 | [61763](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61763) | 1992-07-01 | HH 10R · 세광고 | 2011 한화 10R 78순위 |
| `d2012_40` | 이동훈 | [62432](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62432) | 1992-06-27 | SS 4R · 상원고 | 2012 삼성 4R 35순위 |
| `d2013_12` | 김강래 | [63797](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=63797) | 1994-12-09 | HH 2R · 강릉고 | 2013 한화 2R 17순위 |
| `d2013_50` | 이상호 | [63334](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=63334) | 1994-02-25 | WO 6R · 경기고 | 2013 넥센 6R 57순위 외야수 · [당시 지명표](https://www.seoul.co.kr/news/sport/2012/08/20/20120820800113) |
| `d2013_87` | 김승현 | [63794](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=63794) | 1994-03-11 | HH 10R · 청주고 | 2013 한화 10R 92순위 |
| `d2014_46` | 김성윤 | [64023](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64023) | 1991-06-15 | KT 3R · 동의대 | 2014 KT 3R 35순위 |
| `d2014_91` | 박진두 | [64697](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64697) | 1996-03-28 | HT 8R · 광주진흥고 | 2014 KIA 8R 81순위, 입단란 2016 KIA |
| `d2014_101` | 최원준 | [64669](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64669) | 1990-09-20 | HT 9R · 성균관대 | 2014 KIA 9R 90순위 |
| `d2015_28` | 허웅 | [65896](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=65896) | 1996-05-26 | SK 2R · 경북고 | 2015 SK 2R 20순위 |
| `d2015_96` | 이정현 | [65622](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65622) | 1992-04-25 | HT 9R · 홍익대 | 2015 KIA 9R 85순위 |
| `d2015_107` | 이정호 | [65902](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=65902) | 1992-06-22 | NC 10R · 경희대 | 2015 NC 10R 101순위 |
| `d2016_28` | 안정훈 | [66367](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=66367) | 1997-05-15 | WO 2R · 동산고 | 2016 넥센 2R 12순위 |
| `d2016_77` | 김준현 | [66943](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66943) | 1997-02-22 | NC 7R · 공주고 | 2016 NC 7R 68순위 |
| `d2016_92` | 이승우 | [66631](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66631) | 1997-07-01 | HT 9R · 휘문고 | 2016 KIA 9R 83순위 |
| `d2016_96` | 김태영 | [66114](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=66114) | 1997-07-04 | LG 9R · 군산상고 | 2016 LG 9R 87순위 |
| `d2016_109` | 최승민 | [66403](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=66403) | 1991-01-07 | SS 10R · 영남대 | 2016 삼성 10R 91순위 내야수 · [유격수 계약](https://www.sportschosun.com/baseball/2015-09-15/201509150100176530012307) |
| `d2017_42` | 박성민 | [67554](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67554) | 1998-01-31 | LT 4R · 울산공고 | 2017 롯데 4R 33순위 |
| `d2017_74` | 박진수 | [67716](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67716) | 1998-05-06 | HH 7R · 동성고 | 2017 한화 7R 65순위 |
| `d2017_80` | 김민섭 | [67094](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67094) | 1994-07-23 | KT 8R · 홍익대 | 2017 KT 8R 71순위 |
| `d2017_81` | 김광수 | [67118](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67118) | 1998-09-16 | LG 8R · 세광고 | 2017 LG 8R 72순위 |
| `d2017_102` | 송창현 | [67564](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=67564) | 1997-07-07 | LT 10R · 동산고 | 2017 롯데 10R 93순위 |
| `d2017_108` | 정성훈 | [67422](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67422) | 1998-05-07 | SS 10R · 성남고 | 2017 삼성 10R 99순위 |
| `d2018_21` | 김태우 | [68454](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=68454) | 1999-09-15 | SS 2R · 경북고 | 2018 삼성 2R 12순위 |
| `d2018_73` | 김민기 | [68707](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=68707) | 1999-06-12 | HH 7R · 덕수고 | 2018 한화 7R 64순위 |
| `d2019_51` | 오상민 | [69430](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69430) | 2000-03-29 | SS 5R · 경북고 | 2019 삼성 5R 42순위 |
| `d2019_61` | 김준우 | [69404](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=69404) | 1999-05-31 | SS 6R · 경북고 | 2019 삼성 6R 52순위, 울산 2026 입단과 구별 |
| `d2019_68` | 정현욱 | [69208](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69208) | 1999-10-27 | BE 6R · 율곡고 | 2019 두산 6R 59순위, 입단란 2020 두산 |
| `d2019_77` | 김현우 | [69518](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69518) | 2000-04-07 | LT 7R · 마산용마고 | 2019 롯데 7R 68순위 |
| `d2019_93` | 정현민 | [69305](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69305) | 1999-09-14 | WO 9R · 율곡고 | 2019 넥센 9R 84순위 |

## 새 지명 후보의 포지션

| 선수 | 기존 | 반영 | 근거 |
| --- | --- | --- | --- |
| 2005 전준호 | IF | SP | 진흥고 출신 SK 지명 투수다. SP는 게임의 신인 투수 분류이며 실제 선발 횟수를 추정하지 않는다. |
| 2008 김현우 | IF | SS | [당시 고교 유격수 이력과 대학 진학](https://m.inews24.com/v/568551)을 확인했다. |
| 2011 김준희 | IF | SS | [삼성 신인 지명 자료](https://www.samsunglions.com/history/stat_6_3.asp)에 경희대 유격수로 기재됐다. |
| 2013 이상호 | 2B | OF | [동시대 지명표](https://www.seoul.co.kr/news/sport/2012/08/20/20120820800113)와 KBO가 외야수로 일치한다. |
| 2016 최승민 | CF | SS | [삼성의 내야수 지명](https://www.samsunglions.com/stat/stat_6_3.asp)과 [신인 계약 당시 유격수 보도](https://www.sportschosun.com/baseball/2015-09-15/201509150100176530012307)를 확인했다. |

2007년 두산 조영민은 KBO의 투수 표기와 [당시 지명표의 내야수 표기](https://www.yna.co.kr/view/AKR20060816124300007)가 엇갈린다. 학교·생일·팀으로 신원을 연결하고 기존 SP는 유지했다. 실제 지명 당시 포지션은 미확정이다.

## 연결하지 않은 4행

- `d2014_114` 휘문고 SK와 `d2020_78` 진흥고 두산에 동시에 제안된 [김성민 66627](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=66627)은 1997년 8월 18일생 덕수고 출신 2016년 KIA 육성 내야수다. 두 행 모두 다른 이력이며 66627을 부여하지 않았다. 2020년 경기고 SK 김성민 50848과도 구분했다. 이후 [야구공작소의 전체 명부](https://yagongso.com/kbo-전-선수-프로필-정보를-공유합니다/)에서 2000년 8월 27일생 광주진흥고 좌투수의 2020년 두산 2차 7라운드 지명을 확인해 50294를 연결했다.
- `d2003_69` 삼성 김형준 60469 후보는 [삼성의 2003 지명 자료](https://www.samsunglions.com/history/stat_6_3.asp)에 대구상고 투수로 나오며 [별도 프로필](https://www.yagoonara.com/players/5214)과 명부의 생일은 1984년 5월 11일로 일치한다. 지명 직후 입단 기록이 없고 KBO 공식 ID 페이지에서 해당 이력을 직접 확인하지 못해 보류했다.
- `d2004_58` 롯데 김태우 74536 후보는 중앙고와 구단은 일치하지만 [보조 자료](https://www.yagoonara.com/players/6321)는 1985년 3월 8일, 원천 명부는 3월 9일로 생일이 다르다. 이후 야구공작소 명부의 동일 학교·포지션·등록번호·생년, 2004·2005년 롯데 2군 41·33경기를 추가 대조해 선수와 생년을 연결했다. 일자는 미확정으로 유지한다. 별개인 2018년 삼성 김태우는 경북고 출신 68454다.

## 재현과 결과

Node 22.16.0에서 격리 VM으로 실행했다. 실사용 저장과 브라우저 저장소에는 접근하지 않았다.

```text
node tests/simulation/draftees87.cjs
node tests/simulation/draftees87.cjs audit-82/86/public/dynasty8
node tests/simulation/identity87.cjs audit-82/86/public/dynasty8
node scripts/dynasty8-audit.cjs --full
```

- 현재본과 8.6 복사본에서 각각 2002–2025년 24개 시작 연도를 사용했다. 시드는 87000 + 연도다. 지명 대기와 일괄 지명 이후 저장을 연도별로 각각 만들어 총 48개씩 두 번 복원했다. 신규 후보 역할과 달리 2005년 전준호의 이전 저장상 직접 선택 CF, 관심 명단, 지명·계약·기록·수상 이력은 유지됐다.
- 47명과 `arrival26_87.js`의 별도 25명을 합쳐 ID 72개가 겹치지 않았다. 2026년 시작에서 후자 25명은 각각 한 번만 존재했다. 입력 불일치·기존 연결·생년 충돌 등 열 가지 보호 조건을 별도 검사했다.
- 기존 `identity87.cjs`의 2001–2025년 13,526개 원장 행, 2,374개 후보, 8.6 복원 사례 22개가 통과했다. 기존 감사의 대표 경고는 0건이었다. 이 검증은 51개 후보와 지정 대조군에 대한 것이며 모든 미연결 선수를 확인한 결과는 아니다.
