# 8.7 최근 선수 30명 생년 검증

[8.6 원격 기준](https://github.com/kkb993-stack/KPB-manager-2027/commit/a66b5581136b22f2456a6a630703cbb00c30a883)과 8.7 개발본을 2026년 12월 19일 UTC에 대조했다. 대상은 2022~2025년 기록을 검사하며 남은 30명이다. 선수별 게임 원장 첫 시즌은 2022년 3명, 2023년 15명, 2024년 12명이다. 2025년 첫 기록 선수는 대상에 없었다.

## 판정 기준

- 30명 전원 KBO 공식 선수 페이지의 등록번호와 이름, 생년을 확인했다. 구단과 연도는 기존 정규시즌 [타자 기록](https://github.com/juho127/KBO/blob/main/kbo_hitter_stats_2000_2025.json)과 [투수 기록](https://github.com/juho127/KBO/blob/main/kbo_pitcher_stats_2000_2025.json)의 로컬 사본에서 같은 ID·등록명·시즌·소속·경기 수로 확인했다. 파일 출처와 이용 한계는 [기존 원장 검증](ledger87.md)에 정리돼 있다.
- 1군 시즌 기록은 KBO 국문 21명, 영문 6명의 정규시즌 기록으로 교차 확인했다. 배영빈·윤수녕·스미스 3명은 공식 페이지의 등록명·생년·입단 연도·구단을 대조하고, 1군 출전 수는 원장과 별도 자료를 사용했다. 백두산과 한경빈은 퓨처스 출전을 빼고 각각 1군 1경기로 확인했다. KBO와 스탯티즈 페이지 자동 수집은 하지 않았다. 원문 전체와 월·일은 저장하지 않았다.
- 와이드너 53927의 2023년 기록은 NC 11경기와 삼성 10경기를 합한 21경기다. 게임 원장의 첫 행은 그해 마지막 구단인 SS로 집계돼 있다. 이번 패치는 집계 방식·구단을 유지했다. 한경빈의 2024년은 게임 첫 1군 기록 연도다. 등록번호 앞 두 자리로 데뷔 시점을 추정하지 않았다.

## 선수별 출처

첫 열에 KBO 신원 근거, 마지막 열에 시즌 기록 대조 자료를 연결했다. 연도 기준 나이는 시즌 연도에서 생년을 뺀 값이다.

| KBO 등록번호와 등록명 | 생년 | 첫 기록 시즌과 소속 | 연도 기준 나이 | 1군 경기 |
|---|---:|---|---:|---|
| [52125 가르시아](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=52125) | 1993 | 2022 LG | 29 | [39경기 · KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=52125) |
| [52257 브랜든](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=52257) | 1994 | 2022 두산 | 28 | [11경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=52257) |
| [52707 라미레즈](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=52707) | 1993 | 2022 한화 | 29 | [13경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=52707) |
| [53955 마틴](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=53955) | 1995 | 2023 NC | 28 | [118경기 · KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=53955) |
| [53211 로하스](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=53211) | 1993 | 2023 두산 | 30 | [122경기 · KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=53211) |
| [53587 배영빈](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53587) | 2000 | 2023 롯데 | 23 | [18경기 · 연합뉴스](https://www.yna.co.kr/view/AKR20231116123700007) |
| [53506 구드럼](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=53506) | 1992 | 2023 롯데 | 31 | [50경기 · KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=53506) |
| [53505 윤수녕](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53505) | 2000 | 2023 롯데 | 23 | [3경기 · 야구나라](https://www.yagoonara.com/players/376) |
| [53716 윌리엄스](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=53716) | 1993 | 2023 한화 | 30 | [68경기 · KBO](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=53716) |
| [53712 오그레디](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53712) | 1992 | 2023 한화 | 31 | [22경기 · KBO](https://eng.koreabaseball.com/Teams/PlayerInfoHitter/Summary.aspx?pcode=53712) |
| [53040 슐서](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=53040) | 1994 | 2023 KT | 29 | [9경기 · KBO](https://eng.koreabaseball.com/Teams/PlayerInfoPitcher/Summary.aspx?pcode=53040) |
| [53833 맥카티](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53833) | 1995 | 2023 SSG | 28 | [24경기 · KBO](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53833) |
| [53233 딜런](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53233) | 1996 | 2023 두산 | 27 | [2경기 · KBO](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53233) |
| [53664 앤더슨](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=53664) | 1994 | 2023 KIA | 29 | [14경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=53664) |
| [53645 메디나](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53645) | 1996 | 2023 KIA | 27 | [12경기 · KBO](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53645) |
| [53927 와이드너](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=53927) | 1994 | 2023 NC·삼성 | 29 | [21경기 · KBO](https://eng.koreabaseball.com/Teams/PlayerInfoPitcher/Summary.aspx?pcode=53927) |
| [53734 스미스](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=53734) | 1990 | 2023 한화 | 33 | [1경기 · OSEN](https://www.osen.co.kr/article/G1112246129) |
| [53322 맥키니](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53322) | 1994 | 2023 키움 | 29 | [12경기 · KBO](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53322) |
| [54295 제러드](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=54295) | 1995 | 2024 두산 | 29 | [38경기 · KBO](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=54295) |
| [54507 백두산](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54507) | 2001 | 2024 롯데 | 23 | [1경기 · KBO](https://eng.koreabaseball.com/Teams/PlayerInfoHitter/Summary.aspx?pcode=54507) |
| [52710 한경빈](https://koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=52710) | 1998 | 2024 한화 | 26 | [1경기 · KBO](https://koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=52710) |
| [54612 크로우](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54612) | 1994 | 2024 KIA | 30 | [8경기 · KBO](https://eng.koreabaseball.com/Teams/PlayerInfoPitcher/Summary.aspx?pcode=54612) |
| [54664 알드레드](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54664) | 1996 | 2024 KIA | 28 | [9경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54664) |
| [54666 라우어](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=54666) | 1995 | 2024 KIA | 29 | [7경기 · KBO](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=54666) |
| [54615 스타우트](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54615) | 1993 | 2024 KIA | 31 | [4경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54615) |
| [54452 코너](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54452) | 1996 | 2024 삼성 | 28 | [28경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54452) |
| [54134 엔스](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54134) | 1991 | 2024 LG | 33 | [30경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54134) |
| [54243 발라조빅](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54243) | 1998 | 2024 두산 | 26 | [12경기 · KBO](https://eng.koreabaseball.com/Teams/PlayerInfoPitcher/Summary.aspx?pcode=54243) |
| [54930 하트](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54930) | 1992 | 2024 NC | 32 | [26경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54930) |
| [54920 카스타노](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54920) | 1994 | 2024 NC | 30 | [19경기 · KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54920) |

## 변경과 검증

`recentAges87.js`는 `ages87.js` 다음에 로드한다. ID·등록명·첫 행 연도·팀이 모두 일치하고 `people`의 생년과 `birth83`이 모두 비어 있을 때만 두 곳을 함께 채운다. 외국인 26명과 국내 선수 4명에만 적용했다.

`node tests/simulation/recentAges87.cjs`로 재현할 수 있다. 이 환경은 Node 22.16.0으로 `audit-82/node.exe tests/simulation/recentAges87.cjs`를 실행했다. 실제 인덱스의 로드 순서를 따라 격리 VM에서 실행했으며 원본 저장과 브라우저에는 접근하지 않았다.

- 패치 직전과 직후의 선수·생년·지명 원장을 비교했다. 30명 생년 이외의 차이는 없고 두 번째 실행 결과도 같았다. 기존 생년 두 위치, 등록명·연도·팀·ID 불일치를 30명 각각 시험한 180건에서 기존 데이터가 유지됐다.
- 삼성, 실제 지명 우선, 초기 시드 202487로 2022~2025년을 순서대로 새로 시작했다. 첫 기록 시즌의 선수단·시장·지명 후보에서 각 ID는 한 번씩만 발견됐다. 연도 기준 나이 30건이 모두 일치했다. 메모리상의 선수 복사본에 기존 신원 복원 함수를 호출해 활성 선수 나이 갱신과 은퇴 당시 나이 보존을 확인했다. 실제 저장 파일·모바일 화면 검증은 이번 검사에 포함하지 않았다.
