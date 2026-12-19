# 8.8 퓨처스리그 정규시즌 실제 경기 수

기준 커밋은 `1666784`다. 8.8 작업본은 `farmRecent87.js` 다음에 `farm87.js`를 불러온다. 이 조사에서는 2022~2025년의 11개 팀, 44개 구단·시즌을 검증했다. 팀별 출장 기회의 상한을 정하는 데 쓸 수 있다. 챔피언결정전, 올스타전, 비공식 교류 경기는 집계하지 않았다. 상무는 포함했다.

## 정규시즌 집계

| 연도 | KBO 공식 순위·상대 전적 | 북부 내부 | 남북 교류전 | 남부 내부 | 홈 승 | 원정 승 | 무승부 | 총경기 | 팀당 평균 | 팀 최다 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2022 | [북부](https://www.koreabaseball.com/Futures/TeamRank/North.aspx?gameDate=2022-05-28) · [남부](https://www.koreabaseball.com/Futures/TeamRank/South.aspx?gameDate=2022-07-25) | 168 | 167 | 229 | 265 | 282 | 17 | 564 | 102.55 | 108 |
| 2023 | [북부](https://www.koreabaseball.com/Futures/TeamRank/North.aspx?gameDate=2023-12-31) · [남부](https://www.koreabaseball.com/Futures/TeamRank/South.aspx?gameDate=2023-12-31) | 142 | 171 | 202 | 262 | 247 | 6 | 515 | 93.64 | 105 |
| 2024 | [북부](https://www.koreabaseball.com/Futures/TeamRank/North.aspx?gameDate=2024-12-31) · [남부](https://www.koreabaseball.com/Futures/TeamRank/South.aspx?gameDate=2024-12-09) | 168 | 165 | 214 | 281 | 261 | 5 | 547 | 99.45 | 103 |
| 2025 | [북부](https://www.koreabaseball.com/Futures/TeamRank/North.aspx?gameDate=2025-12-31) · [남부](https://www.koreabaseball.com/Futures/TeamRank/South.aspx?gameDate=2025-12-31) | 160 | 158 | 221 | 281 | 249 | 9 | 539 | 98.00 | 103 |

구단을 한 번씩 세면 북부와 남부는 각각 2022년 503·625, 2023년 455·575, 2024년 501·593, 2025년 478·600 팀경기다. 북부 팀경기는 북부 내부 경기의 두 배에 교류전을 더한 값이다. 남부도 같은 방식이다. 전체 팀경기 합계는 1,128·1,030·1,094·1,078이다. 이를 각각 2로 나누면 리그 총경기, 11로 나누면 팀당 평균이다.

- 각 팀에서 승·패·무의 합이 경기 수와 일치하고, 홈과 원정의 승·패·무를 더하면 동일한 값을 얻었다. 전 구단의 승 합계와 패 합계, 홈 승과 원정 패, 원정 승과 홈 패, 홈 무와 원정 무가 각각 일치했다.
- 팀 간 승패표의 11행에서 대각선을 제외한 10개 상대별 전적을 더해 각 행의 경기 수를 확인했다. 4개 연도 각각 55쌍의 구단 간 경기 수는 양방향이 모두 같았다. 상삼각 또는 하삼각만 더하면 표의 총경기 수와 같다.
- 2022년 링크의 날짜는 시즌 중이지만 표시되는 순위표는 연간 최종값이다. 이 표로 계산한 564경기는 [뉴시스의 시즌 종료 기사](https://www.newsis.com/view/NISX20221007_0002041647)와 일치한다. 2023년은 [KBO 종료 공지](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=9829)와 515경기가 일치한다.
- 2024년 [시즌 전 일정 공지](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=9958)의 650경기는 편성 규모다. [종료 공지](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10241)의 제목에도 이 숫자가 있지만 붙임 순위표는 542승, 542패, 팀 무승부 10건이다. 중복을 빼면 547경기이고 상대 전적과도 맞는다.
- 2025년 [종료 공지](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11693)의 승패표에서도 530승, 530패, 팀 무승부 18건으로 총 539경기다. 9월 29일부터 별도 진행한 챔피언결정전은 포함하지 않았다.

## 적용 시 주의점

조사 파일 `audit-82/futureSeasons88.json`은 연도를 키로 한다. `gamesByTeam`은 팀별 실제 경기 수로 고양은 WO, SSG는 SK, 상무는 SM이다. `g`는 해당 연도 최다 경기 수다. `games`는 리그 총경기, `teamGames`는 구단별 경기 수의 합이다. 실전에서 상무 소속을 따로 모델링하지 않는 경우 소속 구단 코드가 있는 선수에게 해당 구단 경기 수를 사용한다. 이 수치는 실제 출장 기회와 별도로 정할 게임용 가정이다.

`pa`, `ab`, `h`, `hr`, `r`, `outs`, `er`, `so`는 완전한 연간 리그 합계를 확인하지 못해 `null`로 남겼다. 게임의 `farmPriors87`에는 타자당 타석과 타석당 비율 등이 있어 조사 파일의 합계와 단위가 다르다. 조사 파일 자체를 합치지 말고 확인한 경기 수 필드만 선택한다. 2021년 율을 대체 기준으로 유지한다면 추정임을 표시한다.

[2025년 KBO 챔피언결정전 예고](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11699)에서 상무의 정규시즌 팀 타율 .317, KT의 팀 평균자책점 4.57을 확인했다. 두 구단의 부분 자료는 `partialTeamRates`에 따로 뒀다. 양 리그의 평균이나 합계로 환산하지 않았다. [공식 타격](https://www.koreabaseball.com/Futures/Team/Hitter.aspx)과 [투구](https://www.koreabaseball.com/Futures/Team/Pitcher.aspx) 기본 화면은 조회 당시 2026년 12팀을 표시했다. 과거 전체 표의 분모를 얻지 못했다. 공개 연감 안내와 시즌 중간 집계, 개인별 수상자 통계도 연간 합계에서 제외했다.
