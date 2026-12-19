# 8.7 선수별 실적과 경기 확률

## 근거와 단위

[2000~2025년 KBO 대시보드 보관본](https://github.com/vicddory/kbo_dashboard/tree/8573bc0826abcee155446229a7c8c5e70115afb9)의 SQLite 파일을 읽기 전용으로 열었다. Git blob은 `4cd87bd83d254b372235896929b2c84de810d584`이다. [두 번째 원장과 KBO 선수 기록 검증](ledger87.md), [2026년 자료](season26.md), [지명자 연결 근거](draftees87.md)도 함께 참고한다. 게임에는 계산한 지표와 연결 정보만 담았다. 원본 DB는 배포하지 않는다.

- 2000년은 2001년 새 게임에 필요한 전년도다. 2000~2025년 타격 8,188행과 투구 5,696행을 ID·시즌·기록 분야로 연결하고 공통 지표를 대조했다. 양쪽 기록이 있는 한 명은 분야별로 집계한다. 2001~2025년 범위는 13,526행, 중복 분야를 뺀 선수·시즌 11,674건이다.
- 타격은 타수 8,188건, 타석이 있는 볼넷률과 삼진율 각 6,361건, 출루율 6,359건, 장타율 6,346건, BABIP 6,179건, 600타석당 도루 6,161건, 도루 성공률 3,911건을 읽을 수 있다. 투구는 이닝 5,696건, WHIP·FIP 5,657건, K-BB% 5,696건, 피안타율 5,531건, 선발 비율 5,035건을 읽을 수 있다. 분모가 없는 지표와 검증되지 않은 값은 결측으로 유지한다. FIP와 OPS+는 게임에서 같은 리그 분모에 맞춰 계산한 근삿값이다.
- 예시로 [류현진의 공식 기록](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76715) 중 2006년은 201⅔이닝, ERA 2.23, 204탈삼진이다. 이닝을 605아웃으로 처리하는지 검사한다. [양의지](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76232)의 실제 시즌 표와 지명 당시 추천은 별개의 정보다.

## 경기 적용

1. 새 게임 구성 시 전년도 선수단 외에 실제 복귀자·데뷔 누락자와 외국인 후보를 보충한다. 시즌 중 합류한 선수가 일찍 나올 수 있다. 개막 당일 명단, 최종 명단, 드래프트 표는 서로 다른 모집단이다.
2. 정규시즌 준비 단계에 같은 등록번호의 투구와 타격을 각 연도 리그 평균 대비 편차로 바꾼다. 해당 연도를 중심으로 전후 3년까지 보조 자료를 참조한다. 1·2·3년 차이는 각각 기본 가중치 0.30, 0.13, 0.055를 쓰며 해당 시즌 타석·이닝이 충분할수록 주변 연도의 비중을 더 줄인다. 지명 전의 연도와 아직 도달하지 않은 2026년은 해당 대상에서 제외한다.
3. 타자의 안타·볼넷·삼진·홈런·장타 종류·도루와 투수의 피안타·제구·탈삼진·피홈런·ERA/FIP를 분리한다. 기존 능력치가 이미 설명한 부분을 뺀 차이만큼 타석의 확률을 조정한다. 표본이 작거나 게임 속 세월이 더 지날수록 이 조정의 비중을 낮춘다. 리그 평균을 맞출 때 각 구단 전력 차이는 유지한다. 사용자가 직접 지정한 기용과 에디터 변경을 존중한다.
4. 과거 시즌 보정에 실제 해당 시즌 기록도 사용한다. 이 검사는 재현 정도를 측정한다. 미래 예측 성능을 뜻하지 않는다. 단일 시즌의 출장·성적·시상은 보장하지 않는다. 스카우트 추천과 비공개 잠재력, 실제 기록표와 커리어 시뮬레이션 결과는 구분한다. 게임 기록은 첫 시즌부터 따로 쌓인다.

## 재현

- `node scripts/dynasty8-rates87.cjs <입력 DB 경로>`로 공통 기록을 확인한다. 산출물 재생성은 끝에 `--write`를 붙인다.
- `node tests/simulation/rates87.cjs`로 인덱스와 원장, 누락 항목, 소속과 화면을 확인한다.
- `node tests/simulation/individual87.cjs public/dynasty8 20 100`은 2001~2025년을 각각 20회 새로 시작한다. 시드는 연도 × 5,000 + 101~120이다. 실제 300타석 이상 타자, 90탈삼진 이상 투수 또는 세이브·홀드 합계 19개 이상 투수를 대상으로 한다. 투수 중 마지막 조건에 해당하면 구원 그룹으로 집계한다. 게임에서 최소 170타석·34이닝을 절반 이상 충족해야 평균 비교에 포함한다. 접근 가능 인원과 실제 비교 인원이 다르다. 경기 기회를 얻지 못한 사례는 별도 점검이 필요하다.

## 출생 연도 보완

기존 미상 항목만 등록번호, 등록명과 실적 원장의 해당 시즌 구단을 확인하여 채웠다. 이 표의 연도는 확인에 쓴 기록 시점이다. 이름이 같은 선수의 나이를 일괄 변경하지 않는다. KBO 외 자료는 보조 근거다.

| 등록번호 | 선수 | 구단과 확인 연도 | 생년 | 자료 |
| --- | --- | --- | --- | --- |
| 73559 | 페레즈 | LT · 2003 | 1969 | [Q6139116](https://www.wikidata.org/wiki/Q6139116) |
| 73503 | 보이 | LT · 2003 | 1966 | [Q11338522](https://www.wikidata.org/wiki/Q11338522) |
| 75333 | 서튼 | HD · 2005 | 1970 | [Q6491186](https://www.wikidata.org/wiki/Q6491186) |
| 77726 | 세드릭 | HH · 2007 | 1978 | [Q626584](https://www.wikidata.org/wiki/Q626584) |
| 77659 | 에서튼 | HT · 2007 | 1976 | [Q495752](https://www.wikidata.org/wiki/Q495752) |
| 78726 | 토마스 | HH · 2008 | 1977 | [Q494807](https://www.wikidata.org/wiki/Q494807) |
| 78665 | 디아즈 | HT · 2008 | 1980 | [Q485994](https://www.wikidata.org/wiki/Q485994) |
| 78333 | 다카쓰 | WO · 2008 | 1968 | [Q484114](https://www.wikidata.org/wiki/Q484114) |
| 78574 | 매클레리 | LT · 2008 | 1974 | [Q6777505](https://www.wikidata.org/wiki/Q6777505) |
| 79596 | 애킨스 | LT · 2009 | 1977 | [Q6270281](https://www.wikidata.org/wiki/Q6270281) |
| 79725 | 디아즈 | HH · 2009 | 1981 | [Q485037](https://www.wikidata.org/wiki/Q485037) |
| 79199 | 바우어 | LG · 2009 | 1977 | [Q625147](https://www.wikidata.org/wiki/Q625147) |
| 79727 | 연지 | HH · 2009 | 1977 | [Q624512](https://www.wikidata.org/wiki/Q624512) |
| 50815 | 킹험 | SK · 2020 | 1991 | [Q30039221](https://www.wikidata.org/wiki/Q30039221) |
| 52630 | 소크라테스 | HT · 2022 | 1992 | [Q20962336](https://www.wikidata.org/wiki/Q20962336) |
| 52645 | 로니 | HT · 2022 | 1996 | [Q110313559](https://www.wikidata.org/wiki/Q110313559) |
| 52557 | 스파크맨 | LT · 2022 | 1992 | [Q30099716](https://www.wikidata.org/wiki/Q30099716) |
| 53909 | 태너 | NC · 2023 | 1994 | [Q111668088](https://www.wikidata.org/wiki/Q111668088) |
| 96766 | 임수민 | HH · 2002 | 1973 | [KBO](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=96766) |
| 71550 | 김장현 | LT · 2001 | 1978 | [KBO](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=71550) |
| 71419 | 마르티네스 | SS · 2001 | 1970 | [KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71419) |
| 74534 | 라이온 | LT · 2004 | 1971 | [KBO](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=74534) |
| 73848 | 디아즈 | SK · 2003 | 1971 | [KBO](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=73848) |
| 53327 | 도슨 | WO · 2023 | 1995 | [KBO](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=53327) |
| 99423 | 라형진 | SS · 2000 | 1977 | [WIKI](https://ko.wikipedia.org/wiki/라형진) |
| 98504 | 서한규 | LT · 2000 | 1973 | [BEFF](https://beffreport.com/player/seohangyu) |
| 73413 | 임동규 | SS · 2003 | 1979 | [BEFF](https://beffreport.com/myeongdan/samseong-raionjeu/4) |
| 72653 | 키퍼 | HT · 2002 | 1968 | [WIKI](https://ko.wikipedia.org/wiki/마크_키퍼) |
