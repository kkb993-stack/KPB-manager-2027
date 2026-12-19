# 8.7 과거 정규시즌 통계 검증

기준은 8.6 공개본 `a66b5581136b22f2456a6a630703cbb00c30a883`이다. 2026년 12월 19일 UTC에 기존 원장의 2000–2025년 13,884개 선수·연도·투타 조합을 대조했다. `people`에 해당 시즌이 비어 있던 타격 53건과 투구 20건의 소속을 기록 화면에서 보완했다. 타격과 투구가 동시에 비어 있던 다섯 시즌을 한 번씩 세면 68개 선수·연도다. 신규 선수, 포지션, 지명, 계약, 개막 명단, 능력치, 기존 세이브를 이 모듈이 바꾸지 않는다.

## 자료와 판정

- [juho127/KBO 타격 JSON](https://github.com/juho127/KBO/blob/main/kbo_hitter_stats_2000_2025.json)의 Git blob은 `5346bf5efa15d97bee710a274af2fa4d8a7d7f10`이며 [투구 JSON](https://github.com/juho127/KBO/blob/main/kbo_pitcher_stats_2000_2025.json)은 `b2c3333382c59e0991618f79041122e0f48a3a17`이다. GitHub에서 기존 공개 자료를 읽어 로컬에서 계산했다. [원본 안내](https://github.com/juho127/KBO#readme)는 개인 학습·연구 목적과 KBO의 데이터 저작권을 명시한다. 원본을 공개 재배포할 별도 허가는 확인하지 못했다. 원본 파일·페이지·수집 코드는 게임에 포함하지 않았다. 신규 게임용 계산값의 공개 이용 허가를 이 문서에서 보증하지 않는다.
- [vicddory/kbo_dashboard의 자료](https://github.com/vicddory/kbo_dashboard/tree/8573bc0826abcee155446229a7c8c5e70115afb9)는 로컬 SQLite에서 읽기 전용으로 열었다. 연도별 basic1 표의 선수 ID, 연도, 구단, WHIP를 제외한 공통 수치가 일치했다. 두 자료 모두 같은 리그 기록에 근거하므로 서로 독립적인 원천은 아니다. 타격 16행과 투구 30행의 이름 차이는 네 ID에 한정된다. 기존 표기는 76430 김상수, 67504 김민수, 69645 장지수, 68419 최채흥이다. 비교 자료에는 각각 김태혁, 김정율, 장유호, 최지명으로 나타난다. 게임의 기존 키와 이름은 보존했다.
- 기존 게임의 연도·투타·ID 키, 인물 이름, 타격 G·AVG·HR·H·RBI·PA, 투구 G·W·L·ERA·SO·SV·HLD가 첫 자료와 모두 일치했다. 두산 OB는 게임 키 BE로 대응했다. 이름 단독 검색, 다른 시즌의 현 소속 추정, 동명이인 합산은 사용하지 않았다. 팀이 확인되는 행과 충돌하거나 같은 ID가 같은 시즌 같은 구분에 두 번 나오면 변환을 중지한다.
- 직접 열람한 KBO 선수별 연도 기록과 대조한 결측 행은 타격 48건, 투구 13건이다. 해당 연도에 한해 직접 확인한 추가 사실도 적용한다. 나머지 12행은 위 두 자료에서 ID·연도·소속과 원장 수치를 대조했다. 공식 선수 페이지에서 별도 확인하지 못한 추가 필드는 보완표에 넣지 않았다. KBO와 STATIZ의 페이지 수집 프로그램은 실행하지 않았다.
- 비교 자료의 2000년 투구 154행 중 아웃을 잡은 153행의 WHIP가 전부 0이었다. 피안타·볼넷·정수 아웃 수로 다시 계산했다. 예를 들어 2000년 임창용은 88⅔이닝, 피안타 58개, 볼넷 22개로 0.90이다. 2000년 0아웃 한 행은 WHIP가 정의되지 않는다.

## 조회 결과와 계산

`ledgerLine87(id,y,isPitch)`는 원래 KBO 인물 ID와 정수 연도, 투구 여부를 받아 매번 새 객체를 반환한다. 기록이 없으면 빈 객체, 분모가 없으면 해당 비율 키를 생략한다. `rates87.js`에서 다른 검증 자료와 합치고 기존 `archive86.js`의 직접 확인값을 우선한다. 아래 건수는 이 모듈만 단독 호출한 결과다.

| 구분 | 제공 지표 | 건수 |
| --- | --- | ---: |
| 타격 | 타수·루타 | 8,188 |
| 타격 | 장타율 | 6,346 |
| 타격 | 출루율 / OPS / BABIP | 1,114 / 1,111 / 347 |
| 타격 | 안타 중 2루타·3루타 비율 | 5,683 |
| 투구 | 아웃 수·이닝 | 5,696 |
| 투구 | WHIP·BB/9·H/9·HR/9·FIP | 5,657 |
| 투구 | K/BB | 5,419 |

타수는 기존 타석과 타석당 타수 비율로 계산하고 루타는 안타 + 2루타 + 2 × 3루타 + 3 × 홈런을 기준으로 산출한 장타율과 타수로 계산한다. 비율은 천분율로 저장하며 정수를 복원했을 때 원래 타수·루타와 하나라도 다르면 변환을 멈춘다. 타석이 없는 1,827행도 타수와 루타가 모두 0임을 원천에서 확인했다. 0타수 1,842행의 장타율은 공란이다.

2002년 이후에는 타석에서 타수·희생번트·희생플라이를 뺀 나머지가 0이며 타수 + 희생플라이가 양수인 경우에만 안타와 해당 분모로 출루율을 계산한다. 나머지 타석을 임의로 볼넷이나 사구로 간주하지 않는다. 2000–2001년에는 타석이 타수 + 볼넷 + 사구와 같고 양수인 경우에만 출루율을 계산한다. 별도로 확인한 KBO 출루율도 사용한다. OPS는 표시된 세 자리 출루율과 장타율의 합이다. BABIP는 삼진과 희생플라이가 모두 확정될 때 (안타 − 홈런) ÷ (타수 − 삼진 − 홈런 + 희생플라이)로 계산한다.

이닝은 정수 아웃 수 ÷ 3, WHIP는 (피안타 + 볼넷) ÷ 이닝이다. BB/9·H/9·HR/9는 각각 볼넷·피안타·피홈런에 9를 곱해 이닝으로 나눈다. [FanGraphs의 FIP 산식](https://library.fangraphs.com/pitching/fip/)에 따라 13 × 피홈런 + 3 × (볼넷 + 사구) − 2 × 탈삼진을 이닝으로 나누고, 연도별 리그 ERA와 리그 전체의 같은 계산값 차이를 더한다. 상수에는 0아웃 등판의 자책점과 투구 사건도 포함한다. 개인 FIP는 분모가 양수일 때만 계산하며 소표본에서 음수가 나와도 0으로 바꾸지 않는다. 이 FIP는 게임용 계산값이다. 실제 WAR와 선발 횟수는 이 모듈이 만들지 않는다.

## 소속 누락 73행

원장 키의 첫 글자는 타격 b 또는 투구 p이며 뒤 다섯 자리가 KBO ID 겸 게임 원본 인물 ID다. 표의 링크는 직접 확인한 정규시즌 기록이다. 해당 기록 연도보다 늦게 시작한 커리어에서만 과거 기록으로 조회한다. 예를 들어 장재영의 2024년 타격은 2025년 이후 시작 시 해당하며, 2024년 시작 시 게임 진행 결과가 우선한다.

| 선수 | 원장 키 | 보완한 팀과 연도 | 확인 범위 |
| --- | --- | --- | --- |
| [박주홍](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=50357) | `b50357` | WO 2020·2021 | KBO 대조 |
| [장재영](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=51359) | `b51359` | WO 2024·2025 | KBO 대조 |
| [김현준](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=51417) | `b51417` | SS 2021 | KBO 대조 |
| [김정훈](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=60860) | `b60860` | SK 2014 | KBO 대조 |
| 김정후 | `b61962` | SK 2013 | 두 공개 자료 |
| [김민수](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=64793) | `b64793` | HH 2014, SS 2017·2023·2024 | KBO 대조 |
| [김태훈](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=65040) | `b65040` | KT 2015·2020·2021 | KBO 대조 |
| [백승현](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=65109) | `b65109` | LG 2017·2018·2019·2020 | KBO 대조 |
| [김강현](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=65522) | `b65522` | LT 2020 | KBO 대조 |
| [주현상](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=65707) | `b65707` | HH 2015·2016 | KBO 대조 |
| [박준영](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66928) | `b66928` | NC 2016 | KBO 대조 |
| [김민수](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=67504) | `b67504` | LT 2019·2020·2021 | KBO 대조 |
| [나균안](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=67539) | `b67539` | LT 2017·2018·2019 | KBO 대조 |
| [이정훈](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=67644) | `b67644` | HT 2017, LT 2023·2024 | KBO 대조 |
| 이상현 | `b70738` | HH 2000 | 두 공개 자료 |
| [윤석민](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=74215) | `b74215` | BE 2004·2005·2006·2007 | KBO 대조 |
| [김재현](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76869) | `b76869` | SK 2007·2008 | KBO 대조 |
| [최원제](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=77466) | `b77466` | SS 2017·2018 | KBO 대조 |
| [김기현](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77869) | `b77869` | SK 2009 | KBO 대조 |
| 하준호 | `b78517` | LT 2009, KT 2021 | 두 공개 자료 |
| [김대우](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=78536) | `b78536` | LT 2012·2015 | KBO 대조 |
| 강지광 | `b79130` | SK 2018 | 두 공개 자료 |
| [김기태](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=91803) | `b91803` | SS 2000 | KBO 대조 |
| [이대진](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93626) | `b93626` | HT 2002 | KBO 대조 |
| [김재현](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94107) | `b94107` | SK 2005·2006·2007·2008·2010 | KBO 대조 |
| [박준영](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=66928) | `p66928` | NC 2016 | KBO 대조 |
| [나원탁](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67454) | `p67454` | LT 2022·2023 | KBO 대조 |
| 김민수 | `p67504` | LT 2021 | 두 공개 자료 |
| [장민석](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=71347) | `p71347` | HD 2001·2002·2003 | KBO 대조 |
| [이형종](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=78135) | `p78135` | LG 2010 | KBO 대조 |
| [하준호](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=78517) | `p78517` | LT 2009·2010, KT 2020·2021·2022·2024 | KBO 대조 |
| 강지광 | `p79130` | SK 2018·2019·2020·2021 | 두 공개 자료 |
| 오장훈 | `p79544` | BE 2015 | 두 공개 자료 |
| 박상혁 | `p79657` | NC 2016 | 두 공개 자료 |

## 재현

저장소 루트에서 다음 명령을 실행한다. 첫 명령은 배포 대상 파일만 이용한다. 두 번째와 세 번째 명령은 공개 원천 JSON 두 개가 로컬에 있을 때 수행한다. 변환기 마지막에 `--write`를 추가하면 검사를 통과한 게임용 지표 파일 두 개를 다시 생성한다.

```text
node tests/simulation/ledger87.cjs
node scripts/dynasty8-ledger87.cjs <hitter.json> <pitcher.json>
node tests/simulation/ledger87.cjs <hitter.json> <pitcher.json>
```

Node 22.16.0에서 세 명령과 기존 archive86 검사가 통과했다. 타격 75,234바이트, 투구 89,928바이트다. 연도별로 오름차순 ID 차이와 계산한 지표를 가변 길이 정수로 보관하고 사용한 연도만 해독한다. 원본을 넣고 13,884개 행을 다시 계산해 확인했다. 대표 대조에는 2006년 류현진 605아웃과 나승현 163아웃, 2003년 이승엽 335루타, 2010년 이대호 장타율 .667, 양의지·추신수·채태인·이정후·김광현·양현종·오승환·윤석민을 포함했다. 동명 김재현 두 명의 2008년 루타는 145와 0으로 구분된다. 실제 통합 함수의 중복 지표 차이는 0건이었다. 시드와 무관한 과거 조회 시험으로, 실제 저장소와 브라우저는 사용하지 않았다.
