# 8.5 신규 시작 FA와 지명 출신교 대조

2026-12-19 UTC 원격 main `c6d590afbdb93a5c7000bf5ee8c77a8643752f5f` 확인. 검사는 작업 중인 로컬 8.5에서 수행했다. Git 작업 트리 정보는 없었다. KBO의 [2025년 FA 승인자 20명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10297)과 [2026년 승인자 21명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11762)의 원소속·이름을 신규 시장과 대조했다. 아래는 동명이인과 투수 역할 중복 행의 검토 결과다. SP·RP는 직전 시즌 기용을 반영한 게임 분류다.

## 2026년 삼성 내부 FA와 동명이인

| 대상 | KBO 근거와 게임상 판정 |
|---|---|
| 삼성 [이승현 60146](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=60146) | 1991년생 화순고 우완. 2025년 42경기 35⅔이닝 11홀드. [삼성의 불펜 기용](https://www.xportsnews.com/article/2090656)과 B등급 RP 일치. 같은 팀 [51454](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=51454)는 2002년생 대구상원고 좌완, 25경기 101⅓이닝으로 소속 SP다. |
| 삼성 [김태훈 62360](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=62360) | 1992년생 부경고 우완. 73경기 66⅓이닝 2세이브 19홀드로 A등급 RP 일치. [65040](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=65040)은 1996년생 유신고 외야수로 분리됐다. |
| 롯데 [김상수 76430](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76430) | 1988년생 우완. 45경기 36⅔이닝 2세이브 3홀드로 B등급 RP 일치. 공시명 김상수와 현 기록명 김태혁은 [개명한 동일인](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=551295)이다. [79402](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=79402)는 1990년생 KT 내야수다. |
| 두산 [최원준 67263](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67263) | 1994년생 우언. 2024년 24경기 110이닝, 2025년 47경기 107이닝 9홀드. [선발과 구원 겸업](https://www.news1.kr/sports/baseball/5991542)이어서 2025년 시작 SP, 2026년 시작 RP 모두 가능하다. NC [66606](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66606)은 1997년생 외야수다. 두 선수 모두 별도 A등급 FA다. |

김태훈과 김상수는 history.js의 원본 생년과 보정 후 생년이 다르다. identity83·84 반영 후 2025년/2026년 신규 시작 나이는 각각 33/34세, 37/38세로 연도 기준 일치했다.

## 선발·구원 중복 행 재검사

2025년 시작 시 [문성현 60336](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=60336)은 직전 키움 RP 60점과 SP 62점 중 높은 행이 선택됐다. 실제 2024년은 [42경기 전부 구원](https://sports.khan.co.kr/article/202412171040003)으로 38⅓이닝 3세이브 2홀드다. 40경기와 세이브·홀드 합계 10개를 요구하던 초기 보정에서 C등급 SP 오류를 재현했다.

16:57:52 UTC에 engine.js fromDB의 합계 기준 4개 조정 후 같은 조건으로 재검사했다. 2025년 문성현은 C등급 RP, 두산 [박치국 67266](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67266)은 소속 RP였다. 박치국은 2024년 52경기 48이닝 1세이브 3홀드로 [선발 등판 0회](https://www.yagoonara.com/players/1213/gamelog?year=2024)다. 2026년 이승현 60146은 조정 전후 모두 RP였다.

직전 시즌 2024~25년에서 새 기준이 추가로 적용되는 선수는 문성현과 박치국뿐이다. 2000~23년에는 20개 행이 더 해당한다. 과거 각 행의 실제 선발 비중은 미검증이다.

## 지명과 검증 범위

2006년 지명 배열 65번 [양의지 76232](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76232)의 학교 ‘진흥고’는 KBO 표기와 일치한다. 두산 포수, 2차 8라운드 59순위다.

Node 22.16.0에서 index.html의 스크립트 순서대로 app.js 직전까지 로드했다. 검사 스크립트와 공통 엔진 순서를 대조했다. 저장을 끄고 감사 스크립트의 LCG 시드 1, 삼성 신규 initial()로 S.free와 소속 명단을 읽었다. 브라우저 렌더링, 기존 세이브와 개막 이후 배치는 범위에서 제외했다. 제품 파일은 수정하지 않았다.
