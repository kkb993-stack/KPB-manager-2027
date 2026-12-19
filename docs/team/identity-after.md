# 8.3 선수 원장 보정과 검사 결과

[개발 기준](../dynasty8/PLAN.md)의 a3da7f82 버전을 사용했다. 기준 사본과 작업 트리의 history.js 파일 해시는 동일했다. [identity83.js](../../public/dynasty8/identity83.js)는 history.js 다음에 로드한다. 원본 배열 순서와 기존 저장 자료를 유지하며 메모리에서 신규 생성용 데이터를 보정한다.

## 생년 대조

[LOPES-HUFS의 player_list.csv](https://github.com/LOPES-HUFS/Data_Wrangling_for_KBO/blob/master/data/player_list.csv)의 Git blob `dfa0fd3e5f62e559752d092a5e70702224a7a544`에서 ID·이름·출생 연도만 추린 대조본을 사용했다. ID 1,353개 중 원장과 ID 및 이름이 모두 일치한 1,286개만 후보로 삼았다. ID만 같은 29개는 이름 변경이나 오연결을 구별할 수 없어 자동 반영에서 제외했다. 일치 후보의 첫 기록 연령과 최종 기록 연령을 각각 18세 이상, 45세 이하로 검사했다. 유일한 예외인 신승현은 KBO가 1983년생과 2000년 입단을 확인해 17세 첫 기록을 인정했다. 스탯티즈 자료는 사용하지 않았다.

| 검사 기준 | 결과 |
|---|---|
| 원장 2,580명 | 결측 1,237명 → 749명. 결측 488명 보완, 기존 추정 199명 수정 |
| birth83에 수록한 출생 연도 | KBO 개별 확인 27명과 대조본만 확인한 1,268명. 합계 1,295명 중 608명은 이전 값과 동일 |
| 2001 시작 원천 352명 | 생년 결측 336명 → 252명. 국내 분류 결측 229명 잔존 |
| 2026 시작 원천 584명 | 생년 결측 90명 → 72명. 국내 분류 결측 32명 잔존 |

시작 원천은 전년도 기록 보유 ID로 집계했다. FA 보정과 구단 이동 전의 수치다. 대조본 검사는 선수별 KBO 검증을 대신하지 않는다. 아래 27명은 KBO 기록을 우선했고 그중 9명은 대조본 일치 대상 밖에서 추가 확인했다.

- [추신수 51817](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817) 1982년, [김재현 62332](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62332) 1993년, [고우석 67119](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67119) 1998년
- [김현수 69516](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69516) 2000년, [신승현 70839](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=70839) 1983년, [이대호 71564](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71564) 1982년
- [이우민 71565](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71565) 1982년, [김태균 71752](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71752) 1982년, [김동건 71806](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71806) 1982년
- [조형식 71823](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=71823) 1982년, [김건한 71851](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=71851) 1981년, [고우석 73629](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=73629) 1984년
- [김현수 76290](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76290) 1988년, [김재현 76869](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76869) 1987년, [채태인 77463](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77463) 1982년
- [최진호 77759](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77759) 1984년, [장종훈 87760](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=87760) 1968년, [이강철 89620](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=89620) 1966년
- [송진우 89770](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=89770) 1966년, [김동수 90419](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=90419) 1968년, [전준호 91511](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=91511) 1969년
- [양준혁 93410](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93410) 1969년, [김태균 94415](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94415) 1971년, [김한수 94450](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94450) 1971년
- [이승엽 95436](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=95436) 1976년, [진갑용 97202](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=97202) 1974년, [홍성흔 99222](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=99222) 1977년

## 지명 원본과의 차이

- [SK 신생 구단 특례](https://www.osen.co.kr/article/G1107250004)와 [당시 지명 보도 목록](https://www.chosun.com/sitemap/2000/06/15/)에 따라 2001년 조형식과 김동건의 구단을 SK로 수정했다. 이대호·채태인·추신수·김희걸·이승화의 원본 행과 키는 유지했다. [채태인의 당시 지명과 미국행 보도](https://www.osen.co.kr/article/G1110813212)를 추가 대조 근거로 삼았다.
- 두 김재현의 지명 구단·학교·순번에 맞춰 2006년 SK 원주고를 76869, 2012년 넥센 대전고를 62332로 서로 교정했다. 원장 첫 기록의 LF와 C도 함께 교환했다. 세부 수비 위치는 원장 기준이다. 최진호 77759는 2007년 한화 1차 지명자이며 세광고와 인하대를 거쳤다. 2011년 SK 중앙고 최진호와의 연결을 제거하고 새 KBO ID는 부여하지 않았다.
- [2026년 KBO 지명표](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11681)와 [2027년 KBO 지명표](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=12162)의 성명 4건, 소속 3건, 포지션 2건을 반영했다. [김요셉](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56846)과 [김태현](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56809)은 지명 당시 내야수다. 김태현은 이후 프로필에 투수로 표시된다. 지명권 이동은 엔진에서 처리한다.

## 검증 범위

Node 22.16.0에서 history.js와 identity83.js를 순서대로 읽어 2,580개 선수 행의 생년 외 필드 불변을 검사했다. 지명 2,577행의 연도별 길이는 같고 14행만 변경됐다. 키 차이는 김재현 두 건과 최진호 한 건으로 제한된다. 투수·포수·내야수·외야수 집계는 2026년 60·7·28·15명과 2027년 62·11·28·9명으로 두 발표와 일치했다.

연결된 지명자의 연령 중 17세 미만은 2002년 김현수 76290 한 건으로 기존 engine.js가 ss02kim으로 분리한다. 30세 이상은 해외 경력의 2017년 남윤성과 2019년 이대은이 각 30세다. 연령 범위 통과만으로 모든 동명이인의 지명 연결을 검증할 수 없다. 기존 저장 복원, 지명권 처리와 실제 기용은 통합 검증 대상이다.
