# 8.7 신인 투타 선택 2차 검증

기준은 원격 main `a66b558`과 로컬 8.7 작업본이다. 로컬 `audit-82/cross87.json` 182행을 야구공작소 `yg87-profile.json`, `yg87-arm.json`, `yg87-bat.json`의 ID와 대조했다. 지명 원장의 투수가 타석을 기록했거나 야수가 타자를 상대했던 후보는 27행이다. 학교, 출생연도, 지명 구단과 순번, 실제 활동 시점과 외부 근거를 검토해 14명에게 선택지를 열었다. 원본은 게임에 포함하지 않았다.

## 육성 경로

자동 지명 기본값은 게임에서 첫 커리어를 시작할 보직이다. 투수의 선발·구원 구분과 입단이 늦어진 선수의 즉시 육성은 게임 가정이다. 지명 후 진학하거나 다른 구단에 입단한 이력을 지명팀 계약으로 해석하지 않는다. 직접 선택과 명시적 현장 위임은 기존 규칙을 따른다.

| 지명과 식별자 | 선택지 | 기본 | 대조 근거 |
|---|---|---|---|
| 2001 SK 곽국희 71809 | RP·OF | OF | [성남고 투타](https://www.chosun.com/site/data/html_dir/2000/06/04/2000060470383.html), 2001 SK 134타석 이후 2002년부터 등판 |
| 2001 롯데 문왕식 75553 | RP·OF | RP | [외야수 지명 후 동의대에서 투수 전향](https://www.chosun.com/site/data/html_dir/2011/11/11/2011111101196.html), 2005년 20경기 등판 |
| 2001 해태 임성민 75648 | SP·OF | OF | [마산상고 투타](https://www.joongang.co.kr/article/615200), [KIA 역사관](https://tigers.co.kr/history/media?medianum=01&year=2000), [KBO 외야수](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=75648) |
| 2001 해태 박정규 71664 | SP·DH | SP | [투수 계약](https://www.khan.co.kr/article/200012121828051), [KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71664), 2001년 18이닝과 72타석. 수비 위치가 불명확해 야수 육성은 게임 내 DH로 한정 |
| 2002 삼성 최무영 72450 | SP·OF | SP | [삼성 지명 명단](https://www.samsunglions.com/history/stat_6_3.asp), 2002년 8경기 등판과 38타석, 2003년 94타석, 외야수 프로필 |
| 2003 롯데 정현석 78745 | SP·OF | OF | [대전고 투타와 투수 지명, 경희대 이후 한화 입단](https://weekly.donga.com/society/article/all/11/151103/1), [KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=78745) |
| 2003 현대 이유섭 73350 | RP·IF | IF | [KBO](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=73350), 현대 타격과 경찰 등판 이후 [히어로즈 내야수](https://www.joynews24.com/view/366762) |
| 2003 KIA 이인철 77621 | RP·IF | RP | [배명고 타격](https://www.donga.com/news/amp/all/20020318/7798231/9), [고려대 후 KIA 투수](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77621). IF는 기존 지명표를 유지했고 실제 고교 세부 수비는 미확정 |
| 2004 두산 남찬섭 74240 | SP·IF | IF | [중앙고 투수](https://www.donga.com/news/Sports/article/all/20030629/7959199/1), 2004년 31타석과 1경기 등판, 내야수 프로필 |
| 2004 두산 구명환 74244 | SP·OF | SP | [경북고 투수 지명](https://www.imaeil.com/page/view/2003070510154636267), [KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=74244). 외야수 프로필과 2007년 52타석이 있어 전향만 허용 |
| 2006 두산 박성남 76257 | RP·IF | RP | [동성고 중심 타자](https://www.khan.co.kr/article/200505051006401), [두산 투수 계약](https://sports.news.nate.com/view/20050915n01114), 2006년 14경기 중 4선발. IF는 기존 지명표 기준 |
| 2007 SK 이천웅 61186 | SP·OF | OF | [SK 지명](https://www.yna.co.kr/view/AKR20060816124300007) 후 고려대, [LG 외야수](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61186) |
| 2008 현대 임경남 d2008_44 | SP·IF | SP | [송원대 투수 지명](https://sports.news.nate.com/view/20070816n09905?mid=n1007), 히어로즈 7경기 등판과 103타석, [내야수 공시](https://www.joynews24.com/view/366762). KBO 번호 미확인으로 로컬 키 사용 |
| 2009 SK 류기훈 63605 | RP·OF | RP | [제물포고 외야수 지명](https://www.imaeil.com/page/view/2008081908593429945) 후 연세대, [KBO 2013 KIA 투수 10경기](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=63605) |

## 제외 및 회귀

- 2002 조순권 76360은 [현대 투수 지명](https://www.mk.co.kr/news/all/2535217)과 [KBO 투수 등록](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=76360)이 일치한다. [부산고 외야수](https://www.chosun.com/site/data/html_dir/2001/05/25/2001052570084.html) 이승엽은 [두산 지명](https://www.osen.co.kr/article/G1109323524), [KBO 76231](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76231), 로컬 2006년 좌·우익 수비 기록을 대조했다. 두 건 모두 단일 직군으로 처리한다.
- 나머지 11건은 소수 타석·등판만 있는 홍찬영, 윤성귀, 조용원, 정정호, 윤형관, 김상걸, 이성훈, 염진우와 연도·신원 대조가 필요한 유희상, 위대한, 이재곤이다. 전향을 추정하지 않았다.
- `farmRoles87.js`는 지명 연도·행, 이름, 학교, 라운드, 구단, 기존 보직, 연결 키와 출생연도를 검사한다. 기존 경로와 계약 후 선택을 덮어쓰지 않는다. 신원 연결은 별도 스크립트에서 관리한다.
- `audit-82/node.exe tests/simulation/farmRoles87.cjs audit-82/86/public/dynasty8`로 실제 index에서 app.js 전까지 로드했다. 시드 15로 직접 지명 후 1군 지정 28건, 2군 고정 28건, 현장 위임·역사 우선 각 14건과 8.6 저장 2건을 검사한다. 2002년 이승엽 76231과 삼성 95436은 나이·재능·보직을 분리하고 2004년 대구고 임성민과 2001년 마산상고 임성민도 구별한다. 메모리 JSON 복원 기준이며 브라우저 저장소와 장기 분포는 범위 밖이다.
