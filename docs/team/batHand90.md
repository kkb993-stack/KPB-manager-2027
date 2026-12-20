# 9.0 타자 74명 투타 검증

2026-12-19 UTC. 기준 커밋 `9221361`. 담당은 KBO 기록 조사원이다.

## 검증 범위

`audit-82/track90/batMissing.json`에 포함된 2023~2025년 74개 선수 ID를 KBO 공식 프로필과 대조했다. 아래 표의 ID는 선수별 출처 링크다. 게임의 외국인 구분에 따라 국내 56명, 외국인 18명이다. 명단의 집계량 합계는 7,812건이다. 국내·외국인 투수 보완 목록과 중복 ID 및 충돌은 각각 0건이다.

KBO 프로필의 투타는 우투우타 42명, 우투좌타 20명, 좌투좌타 10명, 우투양타 1명, 좌투우타 1명이다. 미확인은 0명이다. 구드럼은 양타로 보존했다. 실제 개별 타석에서 어느 쪽에 섰는지는 이번 프로필 검증으로 확인할 수 없다. 맥브룸은 좌투우타로 투구 방향과 타석 방향이 다르다.

## 신원과 시점 점검

- 50115는 2024년 관측명 김태우와 현재 등록명 김수인이 다르다. 같은 ID의 [KBO 통산 기록](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=50115)에서 2024년 LG 3타석이 맞는다. 개명 이력은 [보조 자료](https://namu.moe/w/%EA%B9%80%EC%88%98%EC%9D%B8%28%EC%95%BC%EA%B5%AC%EC%84%A0%EC%88%98%29)에서 확인했다. KBO ID와 게임의 선수명을 유지했다.
- 54444는 2024년 삼성 카데나스와 2025년 키움 카디네스로 두 이름이 관측된다. [키움 계약 당시 보도](https://www.xportsnews.com/article/1933749)와 일치한다. 멜 로하스 주니어와 혼동하기 쉬운 53211은 2023년 두산 로하스다.
- 8.9판 `public/dynasty8/index.html`에서 지정한 순서로 마지막 화면 시작 스크립트 `app.js` 직전까지 Node v22.16.0 격리 환경에서 불러왔다. 불러온 `people`의 선수 ID·이름·출생연도는 74명 전원 KBO 프로필과 일치했다. 원본 `history.js`에서 연도가 다르던 53204, 53411, 53991, 54614, 55226, 55710, 55712, 66702도 기존 생년 보정을 거쳐 일치했다.
- 통합용 `audit-82/batHand90.json`에는 선수 ID와 등록 투타만 담았다. 게임 코드·저장 자료는 변경하지 않았다. 집계량은 입력 목록 기준이며 실제 통합 후 반영률은 별도 검증 대상이다.

## KBO 선수별 출처

| KBO ID | 등록명 | 출생연도 | 등록 투타 | 구분 | 입력 건수 |
| --- | --- | ---: | --- | --- | ---: |
| [50115](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=50115) | 김수인 | 1997 | 우투우타 | 국내 | 3 |
| [52002](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52002) | 김병준 | 2003 | 우투좌타 | 국내 | 23 |
| [52009](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52009) | 알포드 | 1994 | 우투우타 | 외국인 | 547 |
| [52105](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52105) | 김성우 | 2003 | 우투우타 | 국내 | 10 |
| [52208](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52208) | 천현재 | 1999 | 우투좌타 | 국내 | 3 |
| [52402](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52402) | 김상민 | 2003 | 우투좌타 | 국내 | 13 |
| [52405](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52405) | 조민성 | 2003 | 우투우타 | 국내 | 29 |
| [52547](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52547) | 렉스 | 1993 | 우투좌타 | 외국인 | 234 |
| [52704](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52704) | 이상혁 | 2001 | 우투좌타 | 국내 | 29 |
| [52705](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52705) | 유상빈 | 2000 | 좌투좌타 | 국내 | 8 |
| [52710](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52710) | 한경빈 | 1998 | 우투좌타 | 국내 | 1 |
| [52803](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52803) | 김태윤 | 2003 | 우투좌타 | 국내 | 4 |
| [53105](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53105) | 송대현 | 2000 | 우투우타 | 국내 | 3 |
| [53144](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53144) | 김범석 | 2004 | 우투우타 | 국내 | 209 |
| [53204](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53204) | 박민준 | 2002 | 우투우타 | 국내 | 7 |
| [53211](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53211) | 로하스 | 1993 | 우투좌타 | 외국인 | 464 |
| [53302](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53302) | 이승원 | 2004 | 우투우타 | 국내 | 48 |
| [53303](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53303) | 송재선 | 2000 | 우투우타 | 국내 | 3 |
| [53309](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53309) | 서유신 | 2000 | 우투우타 | 국내 | 8 |
| [53327](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53327) | 도슨 | 1995 | 우투좌타 | 외국인 | 690 |
| [53411](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53411) | 박진우 | 2003 | 우투우타 | 국내 | 1 |
| [53460](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53460) | 강준서 | 2000 | 우투우타 | 국내 | 15 |
| [53505](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53505) | 윤수녕 | 2000 | 우투좌타 | 국내 | 4 |
| [53506](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53506) | 구드럼 | 1992 | 우투양타 | 외국인 | 201 |
| [53569](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53569) | 서동욱 | 2000 | 우투우타 | 국내 | 47 |
| [53587](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53587) | 배영빈 | 2000 | 우투우타 | 국내 | 18 |
| [53659](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53659) | 정해원 | 2004 | 우투우타 | 국내 | 46 |
| [53712](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53712) | 오그레디 | 1992 | 우투좌타 | 외국인 | 86 |
| [53716](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53716) | 윌리엄스 | 1993 | 좌투좌타 | 외국인 | 273 |
| [53795](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53795) | 이민준 | 2004 | 우투우타 | 국내 | 2 |
| [53844](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53844) | 김건웅 | 2000 | 우투우타 | 국내 | 3 |
| [53955](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53955) | 마틴 | 1995 | 우투좌타 | 외국인 | 503 |
| [53991](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53991) | 신용석 | 2003 | 우투우타 | 국내 | 2 |
| [53992](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53992) | 박한결 | 2004 | 우투우타 | 국내 | 108 |
| [54112](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54112) | 최명경 | 2001 | 우투좌타 | 국내 | 3 |
| [54164](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54164) | 김대원 | 2001 | 우투우타 | 국내 | 4 |
| [54205](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54205) | 여동건 | 2005 | 우투우타 | 국내 | 32 |
| [54295](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54295) | 제러드 | 1995 | 우투좌타 | 외국인 | 169 |
| [54305](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54305) | 이재상 | 2005 | 우투우타 | 국내 | 91 |
| [54344](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54344) | 고영우 | 2001 | 우투우타 | 국내 | 316 |
| [54408](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54408) | 양도근 | 2003 | 우투우타 | 국내 | 227 |
| [54424](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=54424) | 맥키넌 | 1994 | 우투우타 | 외국인 | 315 |
| [54444](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54444) | 카디네스 | 1997 | 우투우타 | 외국인 | 386 |
| [54460](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54460) | 김호진 | 2005 | 우투우타 | 국내 | 32 |
| [54506](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54506) | 강승구 | 2003 | 우투우타 | 국내 | 3 |
| [54507](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54507) | 백두산 | 2001 | 우투우타 | 국내 | 1 |
| [54567](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54567) | 강성우 | 2005 | 우투우타 | 국내 | 3 |
| [54614](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54614) | 김두현 | 2003 | 우투우타 | 국내 | 6 |
| [54805](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54805) | 박지환 | 2005 | 우투우타 | 국내 | 317 |
| [54806](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54806) | 이승민 | 2005 | 좌투좌타 | 국내 | 5 |
| [54815](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54815) | 정현승 | 2001 | 좌투좌타 | 국내 | 33 |
| [54905](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54905) | 김세훈 | 2005 | 우투우타 | 국내 | 5 |
| [54908](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54908) | 고승완 | 2001 | 우투좌타 | 국내 | 11 |
| [55013](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55013) | 스티븐슨 | 1994 | 좌투좌타 | 외국인 | 168 |
| [55164](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55164) | 박관우 | 2006 | 좌투좌타 | 국내 | 58 |
| [55208](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55208) | 케이브 | 1992 | 좌투좌타 | 외국인 | 593 |
| [55216](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55216) | 김성재 | 2006 | 우투우타 | 국내 | 1 |
| [55224](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55224) | 이선우 | 2006 | 우투좌타 | 국내 | 11 |
| [55226](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55226) | 김준상 | 2004 | 우투좌타 | 국내 | 17 |
| [55326](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55326) | 스톤 | 1995 | 우투우타 | 외국인 | 93 |
| [55506](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55506) | 한승현 | 2006 | 우투우타 | 국내 | 19 |
| [55511](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55511) | 이태경 | 2002 | 우투우타 | 국내 | 1 |
| [55637](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55637) | 박헌 | 2006 | 좌투좌타 | 국내 | 14 |
| [55645](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55645) | 위즈덤 | 1991 | 우투우타 | 외국인 | 486 |
| [55703](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55703) | 리베라토 | 1995 | 좌투좌타 | 외국인 | 273 |
| [55710](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55710) | 이민재 | 2004 | 우투좌타 | 국내 | 4 |
| [55712](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55712) | 이승현 | 2002 | 우투좌타 | 국내 | 1 |
| [55734](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55734) | 플로리얼 | 1997 | 우투좌타 | 외국인 | 285 |
| [55832](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55832) | 이율예 | 2006 | 우투우타 | 국내 | 13 |
| [55844](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55844) | 맥브룸 | 1992 | 좌투우타 | 외국인 | 80 |
| [64717](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64717) | 지시완 | 1994 | 우투우타 | 국내 | 10 |
| [66702](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66702) | 이시원 | 1996 | 좌투좌타 | 국내 | 32 |
| [67900](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67900) | 김수윤 | 1998 | 우투우타 | 국내 | 37 |
| [69702](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69702) | 김건 | 2000 | 우투우타 | 국내 | 12 |
