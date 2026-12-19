# 8.8 육성 계약과 첫 1군 기록 대조

기준은 main 1666784 이후 8.8 작업본이다. `arrivals88.js`의 지명 예약 ID, 기존 육성 계약 129건과 겹치지 않는 국내 신원 중 2021~26년에 첫 1군 기록이 있는 선수를 조사했다. KBO 선수 페이지에서 번호·이름·생년·지명순위의 육성선수 표시를 확인하고 퓨처스 출전 또는 당시 명단과 맞췄다. 해외 선수, 지명 후 미입단자, 1군 기록이 없는 육성선수는 조사 대상에서 제외했다.

## 대조 결과

- 2021~26년 육성 시즌이 확인된 37명은 연도순 4·9·3·8·11·2명이다. 이 가운데 10명은 첫 1군 기록보다 1~4시즌 이른 때부터 육성 계약을 확인했다. 합계 18시즌이다. 실제 출전량 보장은 없다.
- 이와 별도로 개명으로 누락됐던 과거 계약 4건을 확인했다. 41건 모두 로컬 이름, 생년, 팀과 첫 1군 기록이 맞았고 기존 지명·육성 명단과 ID 중복은 없었다. 35명은 `people`과 `baseline`, 6명은 `form26Data87.entries`와 2026 타격·투구 기록을 대조했다. 연도는 지금 확인한 선수의 육성 시즌으로 한정한다. 전체 육성선수 계약 수나 계약서 서명일 추정에는 쓸 수 없다.
- KBO의 '입단년도'는 프로필에 적힌 값을 그대로 연도로 변환했다. 이 값과 육성 시작, 첫 1군 경기의 연도가 모두 다를 수 있다. 타석이 없어도 실제 출장 경기가 있으면 포함했다. [한화 이도훈](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=56708)은 2026년 17경기 0타석이다.
- 포지션은 프로필의 대분류다. RP는 투수의 기본 분류로 두며 실제 시즌의 선발·구원 기용 근거를 우선한다. [한화 박준영](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=529781)과 [삼성 김백산](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=12041)은 첫 1군 등판 때 선발이었다. [삼성 김상준](https://www.sportschosun.com/baseball/2026-05-06/202605060100025170001639)은 2025년 육성선수로 뛰다 2026년 5월 정식 등록됐다.

| 육성 | 구단 | 선수와 KBO 근거 | ID | 분류 | 입단년도 | 첫 1군 기록 | 추가 근거 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2012 | 두산 | [이태오](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62294) | 62294 | RP | 2019 | 2020 | [인터뷰](https://www.sportschosun.com/baseball/2022-03-07/202203080100041410002397) |
| 2013 | 두산 | [박소준](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=63292) | 63292 | RP | 2015 | 2015 | [개명 보도](https://www.chosun.com/sports/sports_photo/2021/12/26/RLGTAH3NONRC34D5JJWEMLHQGQ/) |
| 2014 | 한화 | [지시완](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64717) | 64717 | C | 2014 | 2015 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=64717) |
| 2020 | LG | [김수인](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=50115) | 50115 | IF | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=50115) |
| 2021 | KT | [전진영](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51009) | 51009 | OF | 2022 | 2022 | [KBO 가이드북](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2021_%EA%B0%80%EC%9D%B4%EB%93%9C%EB%B6%81.pdf#page=75) |
| 2021 | 롯데 | [이주찬](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51560) | 51560 | IF | 2021 | 2021 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=51560) |
| 2021 | 롯데 | [최종은](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51574) | 51574 | IF | 2021 | 2021 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=51574) |
| 2021 | 한화 | [장지승](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51706) | 51706 | OF | 2021 | 2021 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=51706) |
| 2022 | 두산 | [최지강](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=52206) | 52206 | RP | 2022 | 2022 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=52206) |
| 2022 | 두산 | [천현재](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52208) | 52208 | OF | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52208) |
| 2022 | 키움 | [박수종](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52305) | 52305 | OF | 2023 | 2023 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52305) |
| 2022 | KIA | [박상준](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52634) | 52634 | IF | 2026 | 2026 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52634) |
| 2022 | 한화 | [이상혁](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52704) | 52704 | OF | 2023 | 2023 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52704) |
| 2022 | 한화 | [유상빈](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52705) | 52705 | OF | 2022 | 2022 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52705) |
| 2022 | 한화 | [한경빈](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52710) | 52710 | IF | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52710) |
| 2022 | SSG | [석정우](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52804) | 52804 | IF | 2022 | 2022 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52804) |
| 2022 | SSG | [임근우](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52807) | 52807 | OF | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52807) |
| 2023 | 롯데 | [윤수녕](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53505) | 53505 | OF | 2023 | 2023 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=53505) |
| 2023 | 롯데 | [서동욱](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53569) | 53569 | C | 2023 | 2023 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=53569) |
| 2023 | 롯데 | [배영빈](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53587) | 53587 | IF | 2023 | 2023 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=53587) |
| 2024 | LG | [최명경](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54112) | 54112 | OF | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54112) |
| 2024 | 키움 | [원성준](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54307) | 54307 | OF | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54307) |
| 2024 | 삼성 | [김대호](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54401) | 54401 | RP | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54401) |
| 2024 | 삼성 | [양도근](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54408) | 54408 | IF | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54408) |
| 2024 | 롯데 | [강승구](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54506) | 54506 | C | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54506) |
| 2024 | 롯데 | [백두산](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54507) | 54507 | C | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54507) |
| 2024 | 한화 | [김도빈](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54705) | 54705 | RP | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54705) |
| 2024 | NC | [김민규](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54913) | 54913 | RP | 2024 | 2024 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54913) |
| 2025 | 두산 | [김한중](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55221) | 55221 | RP | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=55221) |
| 2025 | 두산 | [김준상](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55226) | 55226 | IF | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55226) |
| 2025 | 키움 | [손힘찬](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55300) | 55300 | RP | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=55300) |
| 2025 | 키움 | [이준우](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55301) | 55301 | RP | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=55301) |
| 2025 | 삼성 | [김백산](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55420) | 55420 | RP | 2026 | 2026 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=55420) |
| 2025 | 삼성 | [김상준](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55425) | 55425 | IF | 2026 | 2026 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55425) |
| 2025 | 롯데 | [박건우](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55509) | 55509 | C | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55509) |
| 2025 | 롯데 | [이태경](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55511) | 55511 | IF | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55511) |
| 2025 | 롯데 | [박찬형](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55530) | 55530 | IF | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55530) |
| 2025 | 롯데 | [조민영](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55534) | 55534 | OF | 2026 | 2026 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55534) |
| 2025 | 한화 | [이승현](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55712) | 55712 | IF | 2025 | 2025 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55712) |
| 2026 | 한화 | [이도훈](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56708) | 56708 | OF | 2026 | 2026 | [퓨처스](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=56708) |
| 2026 | 한화 | [박준영](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56709) | 56709 | RP | 2026 | 2026 | [퓨처스](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=56709) |

## 적용할 때 주의할 점

- 전진영 등 2021년 네 명은 [기존 프로필](farm87.md)의 시즌이 두 자리 21로 들어 있다. 연도를 네 자리로 보정하는 경우 추가 목록과 중복되지 않게 처리한다. 키움의 퓨처스는 고양으로 대조했다. SSG는 게임 내부 SK, KIA는 HT, 두산은 BE를 쓴다.
- 2026년에 처음 1군 기록이 있는 박상준, 김백산, 김상준, 조민영, 이도훈, 박준영은 `people`에 없다. 앞 네 명은 특히 이전 시즌 합류를 위해 2026 전용 신원 자료가 필요하다. 새 커리어 첫해 개막 풀에서 이미 만든 인물은 중복 생성하지 않는다.
- 62294 이동원과 이태오, 63292 박종기와 박소준, [64717 지성준과 지시완](https://www.sportschosun.com/baseball/2021-01-19/202101200100125300007835), 50115 김태우와 김수인은 각각 과거 자료와 최신 프로필의 ID·생년월일·학교·팀이 모두 맞았다. 동명 선수와 합치지 않는다.
- [김강현 65522](https://www.sportschosun.com/baseball/2023-06-13/202306140100094560011820)은 롯데에서 2015년 포수로 시작해 방출과 재입단을 거쳤다. 2020년에 포수로 1군에 출전했고 이후 [투수로 전향했다](https://www.osen.co.kr/article/G1112379152). 별도 전향 처리가 필요해 41건에 넣지 않았다.
- [김기현 62919](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=62919)과 [최금강 62966](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62966)의 2012년 NC, [송민섭 64012](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=64012)의 2014년 KT는 해당 팀의 1군 참가 전이다. 1군 가입 시점과 육성 시즌이 달라 일반 자동 계약 처리에서 제외했다.

## 검사 범위

실제 스크립트 순서로 입력 자료와 게임 원장을 비교했다. 각 구단의 해당 연도 리그 참가 여부, 첫 1군 기록이 계약 시즌보다 앞서는지, 지명 예약·기존 육성 ID와의 중복 여부, 신원 불일치를 검사했다. 이 문서는 자료 검증 결과이며 실제 이관·기용·재계약 기능 검증은 별도다.
