# 9.0 국내 투수 49명 투타 방향 검증

2026-12-19 UTC 기준. 기준 커밋 `9221361`. 담당은 KBO 기록 조사원이다.

## 범위와 결과

- 총괄이 전달한 91개 후보 중 `foreign` 값이 0인 49개 ID만 확인했다. 2001년 이후 전체 선수에 대한 결과로 확대할 수 없다.
- KBO 기록실과 퓨처스 선수 카드에서 선수 ID, 이름, 출생연도, 투수 등록을 대조했다. 49명 모두 일치했고 미확인은 0명이다. 출처는 아래 ID 링크에 연결했다. 타자 기록 탭의 선수 카드에서도 포지션과 등록 투타를 확인할 수 있다.
- 우투우타 34명, 좌투좌타 10명, 우언우타 2명, 우투좌타 2명, 우투양타 1명이다. 박명근과 정지헌은 우언으로 보존하고 좌우 상대 기록 집계에서는 우완으로 분류한다. 송영진의 양타는 선수 등록 기준이다. 해마다 실제로 양쪽 타석에 들어선 사실까지 뜻하지 않는다.
- 로컬 검증 자료 `audit-82/domesticHand90.json`에는 ID와 투타만 기록했다. 원본 선수 ID, 구단과 지명 이력은 유지한다. 이 파일은 배포 대상에서 제외한다.

## 교차 점검

Node v22.16.0으로 요청 명단과 JSON의 ID 차집합을 양방향으로 확인했다. 누락과 초과는 모두 0건이다. 2023~2026년 로컬 투구 자료 `track90/release.json`에서 49명에 해당하는 표본 합계는 30,636구다. 릴리스 위치로 추정한 좌우와 KBO 등록 투구 방향이 49명 모두 일치했다. 투구 위치는 이상치 점검에만 썼다. 해당 ID의 `track90/coverage.json` 내 `unknown` 합계는 7,826건이다. 최종 반영 후의 기록 적용률은 별도 통합 검사에서 확인한다.

## 선수별 KBO 출처

| KBO 선수 ID | 이름 | 출생연도 | 등록 투타 |
| --- | --- | ---: | --- |
| [53006](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=53006) | 강건 | 2004 | 우투우타 |
| [53139](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=53139) | 박명근 | 2004 | 우언우타 |
| [53262](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53262) | 김유성 | 2002 | 우투우타 |
| [53298](https://www.koreabaseball.com/Record/Player/HitterDetail/Situation.aspx?playerId=53298) | 백승우 | 2000 | 좌투좌타 |
| [53300](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=53300) | 오상원 | 2004 | 우투우타 |
| [53455](https://www.koreabaseball.com/Record/Player/HitterDetail/Situation.aspx?playerId=53455) | 이호성 | 2004 | 우투우타 |
| [53469](https://www.koreabaseball.com/Record/Player/PitcherDetail/Award.aspx?playerId=53469) | 박권후 | 2004 | 우투우타 |
| [53560](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=53560) | 석상호 | 2000 | 우투우타 |
| [53594](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=53594) | 이태연 | 2004 | 좌투좌타 |
| [53596](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=53596) | 장세진 | 2004 | 좌투좌타 |
| [53613](https://koreabaseball.com/Record/Player/PitcherDetail/Situation.aspx?playerId=53613) | 윤영철 | 2004 | 좌투좌타 |
| [53615](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=53615) | 이도현 | 2005 | 우투우타 |
| [53898](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=53898) | 송영진 | 2004 | 우투양타 |
| [53996](https://www.koreabaseball.com/Record/Player/PitcherDetail/Game.aspx?playerId=53996) | 이준호 | 2000 | 우투우타 |
| [54063](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=54063) | 원상현 | 2004 | 우투우타 |
| [54064](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=54064) | 육청명 | 2005 | 우투우타 |
| [54148](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=54148) | 진우영 | 2001 | 우투우타 |
| [54149](https://www.koreabaseball.com/Record/Player/PitcherDetail/Game.aspx?playerId=54149) | 정지헌 | 2003 | 우언우타 |
| [54213](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=54213) | 박지호 | 2003 | 좌투좌타 |
| [54304](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54304) | 박범준 | 2004 | 우투좌타 |
| [54363](https://www.koreabaseball.com/Record/Player/HitterDetail/Situation.aspx?playerId=54363) | 손현기 | 2005 | 좌투좌타 |
| [54401](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54401) | 김대호 | 2001 | 우투우타 |
| [54467](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=54467) | 정민성 | 2005 | 우투우타 |
| [54561](https://www.koreabaseball.com/Futures/Player/HitterDaily.aspx?playerId=54561) | 전미르 | 2005 | 우투우타 |
| [54608](https://www.koreabaseball.com/Record/Player/HitterDetail/SeasonReg.aspx?playerId=54608) | 김민재 | 2003 | 우투우타 |
| [54645](https://www.koreabaseball.com/Record/Player/HitterDetail/Daily.aspx?playerId=54645) | 김민주 | 2002 | 우투우타 |
| [54802](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=54802) | 박기호 | 2005 | 우투우타 |
| [54803](https://koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=54803) | 최현석 | 2003 | 우투우타 |
| [54807](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54807) | 박성빈 | 2003 | 우투우타 |
| [54900](https://www.koreabaseball.com/Record/Player/PitcherDetail/Situation.aspx?playerId=54900) | 임상현 | 2005 | 우투우타 |
| [54913](https://www.koreabaseball.com/Record/Player/PitcherDetail/Game.aspx?playerId=54913) | 김민규 | 2001 | 우투우타 |
| [55040](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55040) | 김동현 | 2006 | 우투우타 |
| [55043](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55043) | 김재원 | 2006 | 우투우타 |
| [55046](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55046) | 박건우 | 2006 | 우투우타 |
| [55122](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=55122) | 김종운 | 2006 | 우투우타 |
| [55300](https://www.koreabaseball.com/Record/Player/HitterDetail/SeasonReg.aspx?playerId=55300) | 손힘찬 | 2002 | 우투우타 |
| [55396](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=55396) | 윤현 | 2006 | 우투우타 |
| [55566](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=55566) | 김태현 | 2005 | 좌투좌타 |
| [55568](https://www.koreabaseball.com/Record/Player/PitcherDetail/Daily.aspx?playerId=55568) | 박세현 | 2006 | 우투우타 |
| [55632](https://www.koreabaseball.com/Record/Player/HitterDetail/Daily.aspx?playerId=55632) | 이성원 | 2006 | 우투우타 |
| [55646](https://www.koreabaseball.com/Record/Player/PitcherDetail/Situation.aspx?playerId=55646) | 김정엽 | 2006 | 우투우타 |
| [55663](https://www.koreabaseball.com/Record/Player/PitcherDetail/Situation.aspx?playerId=55663) | 이호민 | 2006 | 우투우타 |
| [55860](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=55860) | 신지환 | 2006 | 좌투좌타 |
| [63292](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=63292) | 박소준 | 1995 | 우투우타 |
| [63894](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=63894) | 김사윤 | 1994 | 좌투좌타 |
| [63961](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=63961) | 윤호솔 | 1994 | 우투우타 |
| [64768](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64768) | 조이현 | 1995 | 우투좌타 |
| [67768](https://www.koreabaseball.com/Record/Player/PitcherDetail/SeasonReg.aspx?playerId=67768) | 김태욱 | 1998 | 좌투좌타 |
| [69745](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=69745) | 김도현 | 2000 | 우투우타 |
