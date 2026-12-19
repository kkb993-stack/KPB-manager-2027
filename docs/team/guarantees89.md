# 8.9 다년 계약과 구단별 연봉 검증

2026년 12월 19일 UTC에 [main 9221361](https://github.com/kkb993-stack/KPB-manager-2027/commit/922136137ff927ddb51f49064ce27847441d6aaa)을 기준으로 조사했다. [8.6 국내 FA 계약 원장](contracts86.md)과 같은 시즌 표기를 쓴다. 선수 ID는 게임 `history.js`의 `people` 및 KBO 선수페이지와 대조했다. 이 조사에서는 게임 파일과 저장 데이터를 바꾸지 않았다.

## 어떤 계약이 FA 신청을 막았나

[KBO 2025년 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10294)와 [선수별 명단](https://www.yna.co.kr/view/AKR20241101058452007)의 유보 11명, [KBO 2026년 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11753)와 [선수별 명단](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=514150)의 14명을 `audit-82/faService89.json`과 대조했다. 두 해 합계 **25건, 고유 선수 16명** 모두 기존 계약으로 확인했다. 유보 연도는 FA 자격 승인 신청을 할 수 없는 해당 FA 시즌이다. 다년 계약자가 모두 유보 명단에 오르지는 않는다. 자격 취득에 필요한 기간이 남은 계약자도 있다.

금액은 **억원**이다. 선수명은 계약 근거로 연결된다. 2026년 유보 링크는 KBO 선수별 연봉·생년·소속 확인용이다. 계약금, 연봉 합계, 금전 옵션 순으로 적었다. ‘—’는 분리 확인이 되지 않은 항목이다. 계약기간 연장 시에만 받을 금액은 아래 예외를 함께 읽는다.

| 선수 | KBO ID | 구단 | 시작 | 보장 / 최장 연수 | 보장 / 최대액 | 계약금 / 연봉 / 옵션 | 유보 |
|---|---|---|---:|---:|---:|---:|---|
| [정수빈](https://www.yna.co.kr/view/AKR20201216050000007) | 79231 | BE | 2021 | 6 / 6 | 52 / 56 | 16 / 36 / 4 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=79231) |
| [박종훈](https://www.yna.co.kr/view/AKR20211214118400007) | 60841 | SK | 2022 | 5 / 5 | 56 / 65 | 0 / 56 / 9 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=60841) |
| [문승원](https://www.yna.co.kr/view/AKR20211214118400007) | 62869 | SK | 2022 | 5 / 5 | 47 / 55 | 0 / 47 / 8 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62869) |
| [한유섬](https://www.ssglanders.com/media/news/detail?idx=19273) | 62895 | SK | 2022 | 5 / 5 | 56 / 60 | 0 / 56 / 4 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62895) |
| [구자욱](https://www.samsunglions.com/m/intro/intro02.asp?act=mview&idx=915274) | 62404 | SS | 2022 | 5 / 5 | 90 / 120 | 0 / 90 / 30 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62404) |
| [최재훈](https://www.yna.co.kr/view/AKR20211127031051007) | 78288 | HH | 2022 | 5 / 5 | 49 / 54 | 16 / 33 / 5 | [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=78288) |
| [박건우](https://www.yna.co.kr/view/AKR20211214091600007) | 79215 | NC | 2022 | 6 / 6 | 94 / 100 | 40 / 54 / 6 | [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=79215) |
| [나성범](https://tigers.co.kr/contents/press/995404) | 62947 | HT | 2022 | 6 / 6 | 120 / 150 | 60 / 60 / 30 | [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62947) |
| [김현수](https://www.lg.co.kr/media/release/24255) | 76290 | LG | 2022 | 4 / 6 | 90 / 115 | 50 / 40 / — | [2025](https://www.yna.co.kr/view/AKR20241101058452007) |
| [박세웅](https://www.yna.co.kr/amp/view/AKR20221026053051007) | 64021 | LT | 2023 | 5 / 5 | 70 / 90 | 0 / 70 / 20 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64021) |
| [김태군](https://tigers.co.kr/contents/press/1013842) | 78122 | HT | 2024 | 3 / 3 | 20 / 25 | 0 / 20 / 5 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=78122) |
| [최형우](https://tigers.co.kr/contents/press/1014951) | 72443 | HT | 2024 | 1 / 2 | 10 / 22 | 0 / 20 / 2 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) |
| [김성현](https://www.ssglanders.com/media/news/detail?idx=19559) | 76802 | SK | 2024 | 3 / 3 | 6 / 6 | — / — / 0 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76802) |
| [고영표](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=428590) | 64001 | KT | 2024 | 5 / 5 | 95 / 107 | 0 / 95 / 12 | [2025](https://www.yna.co.kr/view/AKR20241101058452007) · [2026](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64001) |
| [최주환](https://heroesbaseball.co.kr/story/nexenNews/view.do?num=21957) | 76267 | WO | 2025 | 2 / 4 | 6 / 12 | 0 / 6 / 0 | [2026](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76267) |
| [김광현](https://www.ssglanders.com/media/news/detail?idx=19767) | 77829 | SK | 2026 | 2 / 2 | 30 / 36 | 0 / 30 / 6 | [2026](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77829) |

- [김현수](https://www.donga.com/news/amp/all/20251105/132704388/2)의 4+2년 중 2년 25억은 조건 미충족으로 실행되지 않았다. LG 최초 계약 90억에는 계약금 50억·연봉 40억이 들어간다. [이후 KT 계약](https://www.yna.co.kr/view/AKR20251125099400007)은 별도 FA로 처리한다.
- 최형우의 1+1년 연봉 20억은 연장분을 포함한다. [2024년](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=9985)과 [2025년](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11394) KBO 공시에서 각각 10억을 확인했다. 최초 보장액은 첫해 연봉으로 계산했다.
- 최주환은 2025~26년 각 3억 보장, 2027·28년 각 3억 조건부 연장이다. 성적 인센티브로 6억을 일괄 계상하면 중복된다.
- [고영표 보장액의 연봉 구분](https://sports.news.nate.com/view/20240126n01796?mid=n1101)을 추가 확인했다. 김성현은 3년 총액 6억 전액 보장 및 2026년 연봉 2.5억만 확인했다. 2024·25년에는 임의로 연봉을 배분하지 않았다.
- [김광현의 연장](https://www.yna.co.kr/view/AKR20241106135151007)은 2025년 6월에 발표해 2026년부터 발효됐다. 2022~25년 복귀 계약과 구분한다.

## 추가로 발효된 주요 계약

| 선수 | KBO ID | 구단 | 시작 | 보장 / 최장 연수 | 보장 / 최대액 | 계약금 / 연봉 / 옵션 | 유보 |
|---|---|---|---:|---:|---:|---:|---|
| [김광현](https://www.ssglanders.com/media/news/detail?idx=19290&page=10) | 77829 | SK | 2022 | 4 / 4 | 131 / 151 | 0 / 131 / 20 | — |
| [구창모](https://www.osen.co.kr/article/G1112009335) | 65933 | NC | 2023 | 6 / 7 | 88 / 132 | — / 88 / — | — |
| [이원석](https://www.yna.co.kr/view/AKR20230628118700007) | 75566 | WO | 2024 | 2 / 3 | 7 / 10 | 0 / 7 / 0 | — |
| [김상수](https://www.sportschosun.com/baseball/2024-02-04/202402040100029070003674) | 76430 | LT | 2024 | 2 / 2 | 4 / 6 | 0 / 4 / 2 | — |
| [류현진](https://www.yna.co.kr/view/AKR20240222087451007) | 76715 | HH | 2024 | 8 / 8 | 170 / 170 | — / — / 0 | — |
| [김재현](https://heroesbaseball.co.kr/mobile/story/nexenNews/view.do?num=21964) | 62332 | WO | 2025 | 6 / 6 | 6 / 10 | 0 / 6 / 4 | — |
| [김재환](https://www.ssglanders.com/media/news/detail?idx=19825) | 78224 | SK | 2026 | 2 / 2 | 16 / 22 | 6 / 10 / 6 | — |

- [구창모의 두 가지 분기](https://isplus.com/article/view/isp202212190032) 가운데 2024시즌 후 FA 자격 미취득 경로를 기록했다. 보장연봉 88억에 인센티브와 7년차 실행분을 합한 상한이 44억이다. [군 복무 연장 조항](https://www.newsis.com/view/NISX20230601_0002324613)과 [2025년 6월 전역](https://www.newsis.com/view/NISX20250617_0003216778)을 확인했다. 최종 만료일은 확인이 필요하므로 시작 연도에 7을 더해 FA를 강제하지 않는다.
- 이원석은 4억과 3억이 보장됐고 3년차 3억은 조건부였다. [2025년 은퇴](https://heroesbaseball.co.kr/story/nexenNews/view.do?num=22366)에 따라 2026년 연봉으로 잡지 않았다.
- [류현진은 170억 전액 보장](https://www.yna.co.kr/amp/view/AKR20240222101000007)이며 선수 옵트아웃이 있다. 구단이 발표하지 않은 행사 기준이나 지급 스케줄은 만들지 않았다. 김상수는 롯데 투수 76430, 김재현은 키움 포수 62332다. SSG 김재환은 계약금이 명시된 이적 계약이다.

[2021년 12월 비FA 다년계약 첫 사례](https://www.yna.co.kr/view/AKR20211214118400007)부터 [2025년 8월까지의 보도 명단](https://sports.news.nate.com/view/20251212n31041)을 출발점으로 구단 발표와 당시 계약 보도를 확인했다. 2001~2021시즌은 이 범위의 비FA 다년 계약이 확인되지 않았다. [LG 오지환의 2024년 계약](https://www.lg.co.kr/media/release/27147)은 FA로 체결돼 8.6 원장에만 남긴다. 2001년 이후 국내 FA 전체를 이번 23건으로 대체하지 않는다.

**발효 전 계약과 미발효 계약은 별도 보관한다.** [노시환](https://www.yna.co.kr/view/AKR20260223018851007), [서건창](https://heroesbaseball.co.kr/mobile/story/nexenNews/view.do?num=22562), [하영민](https://heroesbaseball.co.kr/mobile/story/nexenNews/view.do?num=22639)은 2026시즌 중 또는 개막 전에 서명한 2027년 시작 계약이다. [송성문](https://heroesbaseball.co.kr/story/heroesNews/view.do?num=22285&searchType=all&searchWord=%EA%B3%84%EC%95%BD)의 6년 120억은 [구단의 미실행 확인](https://heroesbaseball.co.kr/mobile/story/nexenNews/view.do?num=22639)에 따라 제외했다. 2026시즌 종료 뒤 새로 체결된 계약은 수록하지 않았다.

## 연봉과 급여 기준

`audit-82/guarantees89.json`은 발효 계약 23건(FA 5, 비FA 16, 해외 복귀 2), `future` 3건, `notEffective` 1건이다. 계약별 `annual`은 KBO 등록 연봉 또는 명시된 연간 연봉이며 단위는 억원이다. 2021~26년 차례로 1·10·12·16·18·18건, 총 **75건**을 확인했다. FA 유보 선수 25건 중 해당 연도 연봉은 24건을 확보했다. 2025년 김성현이 미확인이다. 누락된 연도는 무급을 뜻하지 않는다.

`years`와 `maxYears`는 최초 보장 연수와 발표 최장 연수다. `salaryYears`가 있으면 그 기간의 연봉 합계만 `salary`에 담았다. `extension`은 연봉 합계에서 빠진 조건부 연장 금액이다. `lastActual`은 실제 경로에서 확인한 종료 시즌이다. `guaranteed`는 발표한 보장액 또는 확정된 계약금과 연봉 합계다. 공개된 구성이 총액을 모두 설명하는 경우에만 잔액 0을 썼다. 가상 커리어에서 향후 이적·은퇴·계약 달성을 미리 강제하지 않는다.

`audit-82/teamCosts89.json`의 **금액 단위는 만원**이다. KBO 공시의 국내 소속선수 연봉 비교표에서 신인과 외국인, 2026년 아시아쿼터를 제외한 구단별 인원과 연봉 총액을 읽었다. 평균은 총액을 인원으로 나누고 만원 단위로 반올림했다. 각 구단 최고 연봉은 같은 첨부의 구단별 연봉 순위표에서 동률까지 확인했다. 연간 임금 총액은 구단 운영 예산이나 경쟁균형세 산정액과 구별한다.

| KBO 발표와 첨부 | 표본 인원 | 연봉 총액(만원) | 평균(만원) | 리그 최고 연봉자 |
|---|---:|---:|---:|---|
| [2022](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8273) | 527 | 8,041,720 | 15,259 | 추신수 |
| [2023](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8644) | 506 | 7,411,820 | 14,648 | 구자욱 |
| [2024](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=9985) | 513 | 7,949,100 | 15,495 | 박동원·류현진 |
| [2025](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11394) | 519 | 8,340,660 | 16,071 | 김광현 |
| [2026](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11861) | 529 | 9,276,650 | 17,536 | 양의지 |

[2021 등록 현황](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7980)은 정수빈의 연봉 확인에만 썼다. 2022년은 2월 발표 후 [김광현이 복귀](https://www.ssglanders.com/media/news/detail?idx=19290&page=10)했다. [복귀 첫해 연봉 81억](https://www.yna.co.kr/view/AKR20260318114700007)은 개인 계약에만 기록했다. 발표 시점 최고 연봉 27억인 추신수와 팀 집계는 원래 발표 시점으로 유지했다.

## 검증과 한계

Node에서 유보 연도·ID 집합을 각각 비교하고, 27건의 ID·이름·계약 시작 중복, FA 5건의 8.6 총액·연수, 공개 구성의 산술 합계 및 실연봉 합계의 범위를 확인했다. 2026시즌 이전의 연봉 행은 `people` 소속과 대조했고 2026년 계약자 18명은 KBO 개별 선수페이지에서 연봉을 확인했다. 구단 50개 연도 행의 인원과 연봉 총액을 연도별로 합친 결과 모두 KBO 공시와 일치한다. 2026 KIA에서 양현종과 나성범이 8억으로 공동 1위여서 구단별 최고 연봉자는 51명분이다.

자료 검증 범위는 공개 계약과 연봉이다. 연도별 순위에 없는 선수, 비공개 수령 조건, 성과급 실제 지급액은 확인이 필요하다. 이 자료만으로 게임의 급여 반영과 FA 진행, 기존 세이브 호환까지 검증되지는 않는다.
