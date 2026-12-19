# 8.7 개막 기록과 드래프트 동명이인 검증

기준은 8.6 공개본 `a66b5581136b22f2456a6a630703cbb00c30a883`이다. 2026년 12월 19일 UTC에 검증했다. 개막 보완을 적용한 8.7에서 지명 후보 중 등록번호를 모르는 동명이인이 있으면 이전 기록이 없는 선수의 생성을 보류했다. 이 보류가 8명, 투타 9행에 걸렸다. 아래 비교의 ‘전’은 같은 8.7에서 `identity87.js`와 해당 예외만 비활성화한 대조군이다.

## 판정과 출처

성적은 연도·등록번호·이름·구단·투타를 [타격 원자료](https://github.com/juho127/KBO/blob/main/kbo_hitter_stats_2000_2025.json), [투구 원자료](https://github.com/juho127/KBO/blob/main/kbo_pitcher_stats_2000_2025.json)의 로컬 사본과 각각 대조했다. 두산의 원자료 OB는 게임 BE다. [원장 검증 기록](ledger87.md)에 Git blob 및 재이용 한계가 있다. KBO 페이지와 기사별로 개별 사실을 확인했다. 스탯티즈와 KBO 자동 수집을 하지 않았고 원본 표·사진을 게임에 추가하지 않았다. 해당 연도 출장은 시즌 소속의 근거이며 개막일 등록 여부나 실제 계약일은 보증하지 않는다.

| 연도와 원장 | 확인한 1군 정규시즌 | 해당 해의 지명자 및 판정 |
|---|---|---|
| 2001 김경태 [98128](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=98128) | LG 4경기 1⅔이닝 ERA 10.80. 1975년생 성남고·경희대, 1998 LG 2차 1라운드 | [해태 신일고 9번째](https://www.xportsnews.com/article/8690)는 별도 선수다. 공식 등록번호 미확인으로 `d2001_77`을 유지한다. 이 한 쌍만 연도·등록번호·이름·행·학교·순번·지명 구단을 한정해 예외 처리했다. |
| 2001 이대현 71202 | 두산 21경기 19타석 1안타 1타점 .056. 2006년 4경기 등판과 구분 | [청원정보고·1982년생](https://www.yagoonara.com/players/1549), [생년 보조](https://beffreport.com/player/idaehyeon), [2001 두산 포수 명단](https://sports.news.nate.com/view/20080619n12192), [지명표 보조](https://mlbpark.donga.com/mlbpark/b.php?b=kbotown&id=598284&m=search&p=1&query=10%EC%8A%B9&reply=&select=title&user=)와 두산 원장의 조합으로 4라운드 `d2001_39`에 연결했다. 이 선수의 KBO 개인 페이지는 직접 확인하지 못했다. |
| 2002 이태호 [72448](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72448) | 삼성 8경기 7타석 6타수 0안타 2득점 | 1983년생 경동고, [삼성 지명표](https://www.samsunglions.com/history/stat_6_3.asp)의 투수, [입단 기사](https://www.imaeil.com/page/view/2001071114080272091)를 교차 확인했다. `d2002_71`은 같은 선수다. 지명 당시 투수를 유지하고 타자 전향도 선택 가능하게 했다. 우익수는 게임의 해당 연도 수비 분류다. |
| 2011 최진호 [77759](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77759) | 한화 [투수 4경기 2⅔이닝 ERA 10.13](https://www.yagoonara.com/players/2096/yearly/kbo), 타자 1경기 0타석은 한 사람의 기록 | 1984년생 세광고·인하대, 2007 한화 1차. [중앙고 1992년생 61896](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=61896)은 [SK 9라운드 계약](https://www.ajunews.com/view/20100903000138)에 따라 `d2011_70`에 별도 연결했다. |
| 2019 이정훈 [67644](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=67644) | [KIA 7경기 4안타 3타점 .286](https://eng.koreabaseball.com/Teams/Playerinfohitter/summary.aspx?pcode=67644). [당시 포수](https://www.spotvnews.co.kr/news/articleView.html?idxno=316795) | 1994년생 경희대, 2017 KIA 10라운드다. [경남고 2000년생 69035](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=69035)는 KT 2라운드 투수 `d2019_20`이다. |
| 2022 장재혁 [50641](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=50641) | [KIA 3경기 3이닝 4탈삼진 ERA 6.00](https://eng.koreabaseball.com/Teams/PlayerInfoPitcher/Summary.aspx?pcode=50641) | 경남고 2001년생, 2020 KIA 6라운드다. [경북고 2002년생 52417](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=52417)은 삼성 9라운드 `d2022_92`다. |
| 2022 김민수 [69500](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=69500) | 롯데 5경기 7타석 1안타 1타점 .143 | 마산고·경성대 1996년생, 2019 롯데 9라운드다. [연세대 1998년 12월생 52303](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=52303)은 키움 10라운드 `d2022_105`다. |
| 2023 서동욱 [53569](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=53569) | 롯데 13경기 20타석 2안타 .118 | 홍익대 2000년생 육성선수다. 포수로 확인해 일반 타자 B를 C로 바꿨다. [신일고 2004년생 53999](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=53999)는 NC 9라운드 투수 `d2023_83`이다. |

### 김민수의 지명과 개명

- [경성대 외야수 입단 보도](https://m.dhnews.co.kr/news/view/179518039383704)와 KBO 포지션에 따라 69500의 2019 지명 97번 행과 2022 롯데 기록만 3B에서 OF로 보정했다. 같은 2019년 [KIA 7라운드 경남고 69627](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=69627)은 2000년생이다. `d2019_79`에 별도로 연결했다.
- 67504는 [2017 지명 발표](https://www.yna.co.kr/view/AKR20160822120400007)의 롯데 제물포고 2라운드 내야수다. [첫 선발 기사](https://www.osen.co.kr/article/G1110628589), [2024 LG 발표](https://lg.co.kr/media/release/27280), [KBO 김정율](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=67504), [개명 보도](https://www.sportschosun.com/baseball/2026-01-14/202601140100077980010350)로 확인했다. 지명 시점 이름인 김민수를 유지하며 2017년 지명 22번 행과 롯데 2017·LG 2024~25의 포수 표기만 내야수로 바꿨다. 롯데 2022~23년 3루수 표기는 유지했다. 개명 시점의 자동 표시 변경은 이번 범위에 없다.

## 재현과 결과

저장소 루트에서 `node tests/simulation/identity87.cjs`를 실행한다. 이전 공개판 디렉터리들을 인자로 추가하면 각 빌드로 임시 저장을 생성해 현행 복원을 검증한다. 이 환경에서는 Node 22.16.0으로 `audit-82/node.exe tests/simulation/identity87.cjs audit-82/public/dynasty8 audit-82/86/public/dynasty8`을 실행했다. 원본 저장과 브라우저 저장소에는 접근하지 않았다.

- 실제 지명 우선, 삼성, 시드 8700 + 시작 연도. 2001~25 각 해 시작 당시와 자동 지명 완료 직후의 선수단·국내외 시장·후보를 합쳤다. 외국인 재계약자가 같은 객체로 두 번 보일 때만 시장의 재노출을 제외했다. 투타 13,526행, 선수·시즌 11,674건 모두 연결됐다. 누락은 9행에서 0행으로 줄었고 지명 전후 각각 로컬 키 및 등록번호 중복은 0이었다. 2012 NC 16명, 2014 KT 18명은 당시 1군 지명권이 없어 완료 뒤에도 후보로 남는다. 이 검사는 이들의 다음 해 합류까지 보증하지 않는다.
- 지명 후보 2,374명 중 숫자 등록번호 연결은 1,385명에서 1,393명으로 증가했다. 2001년 49→50, 2002년 52→53, 2011년 49→50, 2019년 72→74, 2022년 54→56, 2023년 50→51이며 나머지 19개 연도는 동일하다. 미연결 981명은 이 표본의 누락 선수와 다르다. 퓨처스 등록번호가 있어도 1군 기록을 추가하지 않았다.
- 신규 커리어에서 최진호 2007→2011, 이정훈 2017→2019 총 6시즌을 진행해 선배의 경기 이력·관심 목록과 후배의 신규 지명을 분리 확인했다. 이태호 선발투수와 우익수 직접 지명도 각각 통과했다. 실제 기용과 성적 분포는 별도 검증 대상이다.
- 대조군 저장 16건, 8.2와 8.6 원본으로 만든 지명 전후 저장 각 22건을 `app.js`의 `restore`로 두 번씩 복원했다. 기존 `id`, 관심 목록, 지명 이력, 계약과 수상·시즌 이력을 보존했다. 8.2 중앙고 최진호만 기존 로컬 키 77759를 유지한 채 `sourceId`를 61896으로 읽는다. 이미 계약한 선수의 포지션은 바꾸지 않는다. 구 저장의 미지명 선수도 기존 수비 위치를 유지하며, 투타 선택 경로가 새로 열린 이태호는 지명 시 선택할 수 있다. 구 저장에 없던 사람을 소급 생성하지 않는다.
- 확인 범위는 VM에서의 데이터 연결과 게임 상태 복원이다. 가입 시점, 등록일수, 서비스 기간, 일부 시즌 수비 위치, 미등록 선수의 생년, 2026 이후 개명 자동 반영은 별도 확인이 필요하다. 모바일 및 IndexedDB 검사는 독립 QA 범위다.
