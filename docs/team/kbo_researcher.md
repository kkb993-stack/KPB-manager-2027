# 로드 투 왕조 8.2 선수·지명 고증 진단

검토 기준은 `ebb29f5cb40bbe662e073090753fcf169122ab44`의 8.2 사본이다. `history.js`에서 선수와 지명 행을 별도로 집계하고 `engine.js`의 initial, fromDB, makeDraft와 `league8.js`의 source82를 추적했다. KBO 발표 첨부표와 선수 페이지, 당시 보도를 대조했다. 게임·세이브·DB 수정이나 스탯티즈 수집은 없었다.

## 우선 확인할 오류

**P0 동명이인 정보 혼입 위험**이 있다. 삼성 [김태균 94415](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94415)는 1971년 8월 19일생인데 게임에 1982년생으로 들어 있다. 한화 신인 [김태균 71752](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71752)는 1982년 5월 29일생이다. 두 ID는 분리돼 있다. 출생 연도 오류는 확정이며 기록 전체가 병합됐는지는 미확인이다.

**P1 초기 나이 오류**가 누적된다. 시작 연도 Y의 기존 선수는 Y−1에 기록이 있는 ID에서 출발한다. 2001년 시작 원천은 352명 중 336명, 2026년은 584명 중 90명에게 출생 연도가 없다. 이 중 국내 선수는 각각 313명과 47명이다. 이는 FA·추가 보정 전 원천 집계다. 2001년 당해 기록 384명 중 348명 결측이라는 수치와 구분한다. 국내 선수의 기본 추정식은 첫 수록 연도에 21세로 보고 39세에서 제한한다. 자료 시작점인 2000년에 이미 활약한 베테랑에게 특히 불리하다.

| 시작 연도와 선수 | 기본 계산 | KBO 출생 연도 기준 나이 |
|---|---:|---:|
| 2001 삼성 김태균 | 19 | 30 |
| 2001 한화 [송진우](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=89770) | 22 | 35 |
| 2001 LG [양준혁](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93410) | 22 | 32 |
| 2001 삼성 [진갑용](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=97202) | 22 | 27 |
| 2022 SSG [추신수](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817) | 22 | 40 |

표는 시즌 연도에서 출생 연도를 뺀 값이다. 생일 기준 만 나이와 다르다. 실제 계약·은퇴·성장에 미치는 효과는 별도 시뮬레이션이 필요하다.

## 2001년 지명과 선수 경력

게임의 101행 중 41행에 원장 키가 있고 60행은 미연결이다. 1차 8행과 2차 93행을 구분해야 한다. [당시 2차 지명 보도](https://www.imaeil.com/page/view/2000061600145240574)와 [SK 우선지명 보도](https://www.osen.co.kr/article/G1107250004)에 따르면 지난 세 시즌 성적 역순과 정순을 교대했고 신생 SK가 1라운드 첫 세 명을 지명했다. [당시 보도 목록](https://www.chosun.com/sitemap/2000/06/15/)과 KBO에서 김희걸·조형식·[김동건](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71806)이 SK로 간 사실을 확인했다. 게임은 조형식·김동건을 삼성 코드 SS로 적었고 지명 순서는 매 라운드 같은 8팀으로 반복한다. 2차 순번에 1차 인원을 더하지 않아야 한다.

- 김희걸은 [김건한 71851](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=71851)로 기록된 2차 1순위, 이승화는 [이우민 71565](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71565)으로 기록된 2차 17순위다. 과거 이름을 보존한다.
- [이대호 71564](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71564)는 롯데 2차 4순위다. 지명 당시 투수와 타자 경력을 구분한다. 추신수는 [롯데 1차 지명](https://www.seoul.co.kr/news/2000/06/06/20000606022009), 해외 진출, 2007년 특별지명, 2021년 SSG 출전을 별개 사건으로 보관한다.
- [채태인 77463](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77463)은 [보스턴 투수 경력과 삼성 계약·타자 전향](https://www.khan.co.kr/article/200704051809551)이 확인된다. 게임의 2001년 두산 10라운드 표기는 별도 지명 근거를 확보하기 전까지 유보한다.

## 2026·2027년 전면 드래프트

두 연도 모두 11라운드 110명이다. [2026년 개최 공지](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11672)와 [2027년 개최 공지](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=12137)에 따르면 각각 2024·2025년 구단 순위의 역순이다. 게임 기본 순서는 일치한다. 실제 역사로 시작할 때 원순번 구단과 최종 행사 구단을 분리해야 한다.

| 연도 | 지명권 이동 | 공식 결과와 게임의 차이 |
|---|---|---|
| [2026 결과](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11681) | KIA 10·40번 → 키움, 한화 23번·SSG 35번 → NC | 이동 4건 미반영. 11번 김지성 → [김지석](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56326). 37번 신우열은 전 탬파베이, 45번 조재우는 미국 센트럴플로리다대 |
| [2027 결과](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=12162) | 삼성 27번 → NC | 게임은 2027년 시작 조건에서만 이동. 6번 곽보승 → 박보승, 15번 최지민 → 최지만, 87번 김다온 → 김다운. 65번 최민영은 야탑고 |

2027년 게임 행은 구단별로 배열돼 있어 배열 인덱스에 1을 더하면 전체 순번이 틀린다. 지명권 이동은 실제 거래가 이미 일어난 시점에 시작한 경우 반영하고 가상 커리어의 분기 이후에는 거래 이력에 따라 처리한다.

**지명 당시 포지션과 등록 포지션을 나눠야 한다.** 2026년 공식 투수·포수·내야수·외야수는 60·7·28·15명인데 게임은 62·7·26·15명이다. SSG 15번 [김요셉](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56846)은 지명표와 프로필 모두 내야수다. 85번 [김태현](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56809)은 지명표상 내야수, KBO 프로필상 좌투 투수다. 투수 등록만으로 선발 보직은 확정할 수 없다. 2027년은 62·11·28·9명으로 집계가 일치한다.

2026년 이서준 24·39·69번은 부산고 내야수, 인천고 투수, 성남고 포수다. 삼성 안에서도 두 명이므로 이름과 구단 조합만으로 병합하면 안 된다. 김현수 20·104번, 김유빈 101·106번도 별개다. 학교명이 ‘대’로 끝나는 2026년 게임 후보는 17명인데 KBO 대학 분류는 16명이다. 대학·기타·얼리 여부는 별도 속성으로 관리한다.

## 재검사 기준과 한계

동명이인은 서로 다른 ID로 유지하고 개명·전향·해외 복귀는 동일 인물의 경력으로 추적한다. 2001년 2차 첫 네 명의 구단은 SK·SK·SK·롯데, 2026년 키움과 NC는 각 13명, 2027년 NC는 12명이어야 한다. 2001년 전 지명 행의 개별 신원이나 후반 지명 포기 순서, 2027년 이미지의 모든 글자, 전 선수의 실제 수비 이닝까지 확인한 것은 아니다. 원장 미연결은 오류 수와 다르다.
