# 8.6 과거 1군 기록 보완

2026년 12월 19일에 KBO 공식 선수별 연도 기록을 열람했다. 8.5 원장의 KBO 정규시즌 기록에서 선수 63명의 378개 시즌을 골라 부족한 지표를 보완했다. 타자는 31명 202건, 투수는 32명 176건이다. 전체 리그 기록의 완전성을 뜻하지 않는다.

## 범위와 신원

- 기존 `baseline[연도]`의 `b선수ID`와 `p선수ID`를 기준으로 삼았다. 아래 표에 있는 원장 키에서 첫 글자를 제외한 숫자가 게임 원본 인물 ID이자 KBO ID다. 시즌별로 해당 선수의 주된 역할만 보완했다. 같은 시즌에 투수가 잠깐 타석에 선 경우 등은 포함하지 않았다.
- 2000–2025년 중 류현진·나승현·양의지·추신수·이승엽·이대호의 해당 역할 원장 62행을 모두 확인했다. 2006년 류현진은 201⅔이닝, 볼넷 52개, WHIP 1.05다. 나승현은 54⅓이닝, 볼넷 30개, WHIP 1.56이다. 양의지는 2007년 1타수 무안타로 OPS가 0이며 2006년 행은 없다.
- `modernFA85`의 2025년 FA 20명은 2022–2024년 58건, 2026년 FA 21명은 2023–2025년 62건을 확인했다. 김성욱의 2022년, 심우준과 조상우의 2023년은 1군 원장에 행이 없어 공란으로 유지했다. 과거 세 시즌보다 오래된 기록을 대신 넣지 않는다.
- 2001년 지명 관련 세 선수의 KBO 타격 기록은 이대호 2001년, 채태인 2007년, 추신수 2021년부터다. 해외 리그에서 뛰던 기간의 기록을 KBO 기록으로 넣지 않았다. 지명 이벤트나 입단 이력을 바꾸지 않는다.
- 투수 고우석 `73629`와 `67119`, 타자 최원준 `66606`과 투수 최원준 `67263`, 두산 데뷔 타자 김현수 `76290`과 롯데 데뷔 투수 김현수 `69516`을 각각 분리했다. 2002년 삼성 지명 김현수의 내부 키 `ss02kim`에는 어떤 기록도 채우지 않는다.
- 게임의 투수 김상수 `76430`은 [KBO 현행 페이지에 김태혁으로 표시](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76430)된다. 1988년생, 2006년 삼성 입단, 2023–2025년 롯데 투구 이력과 ID를 확인했다. 과거 게임 표기와 ID를 유지했다.

## 산식과 시간 경계

`archiveLine86(id, y, isPitch)`는 통계 객체를 새로 만들어 돌려준다. 확인하지 않은 ID·연도·투타 조합은 빈 객체로 남긴다. 기록이 있는 행의 0과 결측을 구분한다.

- 타격은 KBO가 공개한 출루율, 루타, 타수, 볼넷, 삼진, 득점, 도루를 수기로 정리했다. 장타율은 루타를 타수로 나눠 소수 셋째 자리까지 반올림했다. OPS는 세 자리 출루율과 세 자리 장타율의 합이므로 반올림 전 원수치로 합산한 값과 0.001 차이가 생길 수 있다.
- 투구는 정수 아웃 수, 피안타, 볼넷, 피홈런, 자책점을 정리했다. 이닝은 아웃 수를 3으로 나눈 값이다. WHIP는 피안타와 볼넷의 합을 이닝으로 나눠 소수 둘째 자리까지 반올림한다. 사구는 더하지 않는다.
- 표에 있는 연도와 원장 수치는 확인한 사실이다. OPS와 WHIP 등은 위 산식의 결과다. 근거가 부족한 실제 WAR, 선발 경기 수, 해외 리그 기록은 제공하지 않는다.
- `statsHistory86`가 원본 인물 키를 조회하며 비시즌 기준 시작 연도 직전 3년만 읽는다. 예를 들어 2006년 행은 2007–2009년 시작 시 최초 3년 창에 들어온다. 시작 연도 이후에는 게임에서 생성한 기록이 우선하고, 그 기간에 기록이 없으면 공란이다. 재등장·신규 지명 선수에게 원래 역사 기록을 덧씌우지 않는다. 조회 전용이며 세이브 수정이나 별도 이관이 없다.

## 검증

저장소 루트에서 `node tests/simulation/archive86.cjs`를 실행한다. 실제 시험 환경의 Node는 22.16.0이었다. 8.5 기준 커밋은 `0922e8623805d97b180653f740acf413315152ba`다. 인덱스의 관련 스크립트 순서를 확인하고 격리한 VM에서 현재의 원장·엔진·조회 함수를 실행했다. 개인 저장소에 접근하지 않았다.

- 총 378건의 타율 또는 평균자책점 역산, 선수 ID 일치, 직전 시즌 조회 결과, 41명 FA 및 대표 6명 범위, 동명이인, 분기 전후의 기록 분리 검사가 통과했다. 데이터 조회 시험으로 화면 렌더링이나 시즌 시뮬레이션은 범위 밖이다.
- 공식 페이지는 선수별로 열람했으며 크롤러로 수집하지 않았다. 수기 정리가 끝난 후 [netsong의 KBO Player Stats v7](https://www.kaggle.com/datasets/netsong/kbo-player-stats-19822025/versions/7)과 메모리에서 대조한 결과 타격 202건과 투구 176건 모두 입력 항목 불일치가 없었다. 이 비교 자료는 CC BY-NC-SA 4.0이며 검증에만 사용했다. 공개 게임에 해당 파일이나 그 파일에서 추출한 데이터를 포함하지 않았다.

## 타격 공식 근거

선수 이름은 해당 KBO 공식 연도별 기록 페이지로 연결된다.

| 선수 | 원장 키 | 확인 시즌 | 건수 |
| --- | --- | --- | ---: |
| [양의지](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76232) | `b76232` | 2007, 2010–2025 | 17 |
| [추신수](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817) | `b51817` | 2021–2024 | 4 |
| [이승엽](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=95436) | `b95436` | 2000–2003, 2012–2017 | 10 |
| [이대호](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71564) | `b71564` | 2001–2011, 2017–2022 | 17 |
| [김현수](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76290) | `b76290` | 2006–2015, 2018–2025 | 18 |
| [박해민](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=62415) | `b62415` | 2023–2025 | 3 |
| [손아섭](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=77532) | `b77532` | 2023–2025 | 3 |
| [강민호](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=74540) | `b74540` | 2023–2025 | 3 |
| [최원준](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66606) | `b66606` | 2023–2025 | 3 |
| [강백호](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=68050) | `b68050` | 2023–2025 | 3 |
| [장성우](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=78548) | `b78548` | 2023–2025 | 3 |
| [황재균](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76313) | `b76313` | 2023–2025 | 3 |
| [한승택](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=63722) | `b63722` | 2023–2025 | 3 |
| [박찬호](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=64646) | `b64646` | 2023–2025 | 3 |
| [최형우](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=72443) | `b72443` | 2023–2025 | 3 |
| [조수행](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66209) | `b66209` | 2023–2025 | 3 |
| [서건창](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=78168) | `b78168` | 2022–2024 | 3 |
| [류지혁](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=62234) | `b62234` | 2022–2024 | 3 |
| [김헌곤](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=61404) | `b61404` | 2022–2024 | 3 |
| [허경민](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=79240) | `b79240` | 2022–2024 | 3 |
| [심우준](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=64006) | `b64006` | 2022, 2024 | 2 |
| [하주석](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=62700) | `b62700` | 2022–2024 | 3 |
| [김성욱](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=62934) | `b62934` | 2023–2024 | 2 |
| [최정](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=75847) | `b75847` | 2005–2025 | 21 |
| [양준혁](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93410) | `b93410` | 2000–2010 | 11 |
| [이종범](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93607) | `b93607` | 2001–2011 | 11 |
| [심정수](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94204) | `b94204` | 2000–2008 | 9 |
| [이정후](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=67341) | `b67341` | 2017–2023 | 7 |
| [김하성](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=64300) | `b64300` | 2014–2020 | 7 |
| [김도영](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=52605) | `b52605` | 2022–2025 | 4 |
| [채태인](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77463) | `b77463` | 2007–2020 | 14 |

## 투구 공식 근거

| 선수 | 원장 키 | 확인 시즌 | 건수 |
| --- | --- | --- | ---: |
| [류현진](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76715) | `p76715` | 2006–2012, 2024–2025 | 9 |
| [나승현](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=76529) | `p76529` | 2006–2010 | 5 |
| [김범수](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=65769) | `p65769` | 2023–2025 | 3 |
| [김태훈](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=62360) | `p62360` | 2023–2025 | 3 |
| [이승현](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=60146) | `p60146` | 2023–2025 | 3 |
| [김상수](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76430) | `p76430` | 2023–2025 | 3 |
| [양현종](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77637) | `p77637` | 2007–2020, 2022–2025 | 18 |
| [김광현](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77829) | `p77829` | 2007–2016, 2018–2019, 2022–2025 | 16 |
| [이준영](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=65665) | `p65665` | 2023–2025 | 3 |
| [조상우](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=63342) | `p63342` | 2024–2025 | 2 |
| [이영하](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=66291) | `p66291` | 2023–2025 | 3 |
| [최원준](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67263) | `p67263` | 2023–2025 | 3 |
| [임기영](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=62754) | `p62754` | 2022–2024 | 3 |
| [장현식](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=63950) | `p63950` | 2022–2024 | 3 |
| [최원태](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=65320) | `p65320` | 2022–2024 | 3 |
| [김강률](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77263) | `p77263` | 2022–2024 | 3 |
| [엄상백](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=65056) | `p65056` | 2022–2024 | 3 |
| [우규민](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=73117) | `p73117` | 2022–2024 | 3 |
| [노경은](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=73211) | `p73211` | 2022–2024 | 3 |
| [구승민](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=63543) | `p63543` | 2022–2024 | 3 |
| [김원중](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=62528) | `p62528` | 2022–2024 | 3 |
| [이용찬](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77211) | `p77211` | 2022–2024 | 3 |
| [임정호](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=63959) | `p63959` | 2022–2024 | 3 |
| [문성현](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=60336) | `p60336` | 2022–2024 | 3 |
| [송진우](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=89770) | `p89770` | 2000–2009 | 10 |
| [구대성](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93715) | `p93715` | 2000, 2006–2010 | 6 |
| [윤석민](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=75620) | `p75620` | 2005–2013, 2015–2016, 2018 | 12 |
| [오승환](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=75421) | `p75421` | 2005–2013, 2020–2025 | 15 |
| [안우진](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=68341) | `p68341` | 2018–2023 | 6 |
| [고우석](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=73629) | `p73629` | 2003–2004, 2007–2009, 2011–2012 | 7 |
| [고우석](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67119) | `p67119` | 2017–2023 | 7 |
| [김현수](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=69516) | `p69516` | 2019–2022, 2024–2025 | 6 |
