# 8.4 선수 원장·지명 기록 대조

[기준 커밋 cd5a9ee](https://github.com/kkb993-stack/KPB-manager-2027/commit/cd5a9ee8a3204ae71c81ea66c1b1da9b3d9ddd0b) · [기존 검수](identity84.md) · [보정 코드](../../public/dynasty8/identity84.js)

## 결과

- 기존 원장 2,580명의 ID와 순서 및 시즌 기록은 보존했다. 생년이 없는 749명 중 480명을 보완했고 기존 값 92건을 정정했다. 생년 미상은 269명이며 게임 분류 기준 국내 140명과 외국인 129명이다.
- 전년도 기록으로 구성하는 2001년 시작 원천 352명의 생년 결측은 252명에서 49명으로 줄었다. 2026년 시작 원천인 2025년 기록 보유 584명은 기존 72건의 결측을 전부 보완했다. 스카우트·FA·임시선수 처리 전 수치다.
- 27개 연도 지명 2,577행 중 60행을 수정했다. 로컬 키 48건을 KBO ID에 연결하고 5건은 다른 ID로 정정했다. 6건은 오연결을 해제해 로컬 키로 되돌렸다. 나머지 1건은 구단만 교정했다. 미연결 자체는 오류를 뜻하지 않는다.

**결측 해소와 신원 확정은 다르다.** 전체 2,580명 중 8.3·8.4 생년표에 근거가 있는 선수는 2,206명이다. 105명은 원장의 기존 값이 있으나 두 표로 확인되지 않았다. 나머지 269명은 0이다. 2026년 시작 원천 584명 중 568명은 근거가 있고 16명은 기존 추정값이다. 2001년 시작 원천 352명 중 302명은 근거가 있고 1명은 기존 추정값이며 49명은 결측이다.

## 생년 근거와 재현

| 우선 적용한 출처 | 결측 보완 | 값 정정 | 기존 값 재확인 | 추가 근거 합계 |
|---|---:|---:|---:|---:|
| KBO 개별 확인 | 112 | 12 | 7 | 131 |
| 2000년 소속과 별도 이력 대조 | 24 | 0 | 0 | 24 |
| 선수 프로필 대조본 | 36 | 37 | 181 | 254 |
| 위키데이터 이름 일치 | 168 | 43 | 150 | 361 |
| 위키데이터 괄호 구분어 제거 | 30 | 0 | 1 | 31 |
| 위키데이터 외국인 등록명 | 110 | 0 | 0 | 110 |

같은 ID가 여러 자료에 있으면 표 위쪽을 우선했다. 8.3에서 이미 근거가 있는 동일 연도는 중복 집계하지 않았다. 출처별 ID와 생년은 코드의 birth84에서 항목군별로 추적할 수 있다. 기존 값 재확인은 이전 추정과 연도가 같더라도 생년 기반 나이 계산을 사용할 수 있도록 birth83에 추가한 경우다.

1. [공개 프로필 대조본](https://github.com/PsyproLEE/KBO_statics/blob/main/web/public/data/players.json)의 Git blob e4b2131193cbf3167444345f1caa57c71728b3e1에서 원장과 ID·한국어명 모두 일치한 473명을 확인했다. 40명이 결측, 39명이 기존 값과 달랐다. 사진과 프로필 원문은 포함하지 않았다.
2. [위키데이터 타자 ID](https://www.wikidata.org/wiki/Property:P4370), [투수 ID](https://www.wikidata.org/wiki/Property:P4371), [생년월일](https://www.wikidata.org/wiki/Property:P569)과 한국어 레이블을 대조했다. [구조화 자료 이용 조건](https://www.wikidata.org/wiki/Wikidata:Licensing)상 CC0이다. 2026-12-19 기준 역할별 조회 2,234행을 참조했다. 역할 통합 뒤 한국어 이름과 연도가 같은 행을 중복 제거해 별도로 얻은 2,176행과 비교했다. 재조회 시 편집에 따라 달라질 수 있다.

```sparql
SELECT DISTINCT ?id ?name (YEAR(?birth) AS ?year) ?item WHERE {
  { ?item wdt:P4370 ?id } UNION { ?item wdt:P4371 ?id }
  ?item wdt:P569 ?birth ; rdfs:label ?name .
  FILTER(LANG(?name) = "ko")
}
```

3. 역할별로 확인하려면 위 질의의 UNION을 빼고 P4370과 P4371을 각각 조회한다. ID가 같아도 이름·인물 항목·생년이 갈리면 자동 적용을 보류한다. 같은 항목이 양쪽에 있으면 첫 기록의 SP·RP는 투수, 나머지는 타자 ID와 비교한다. 이름 뒤 괄호의 동명이인 구분어를 뺀 뒤 정확히 일치하는 사례는 별도 집계했다. 외국인은 원장에 이미 외국인으로 분류된 경우에만 전체 이름의 마지막 단어가 등록명과 같을 때 허용했다. 발음 유사도는 사용하지 않았다. 신규 생년과 모든 수록 시즌의 차이가 17~46세 밖인 경우는 0건이다.
4. 위키데이터 역할과 원장 포지션이 달랐던 정원배·김재학·고상천·장성국·조윤채·나균안·김강현·이승민은 KBO 개별 페이지로 별도 확인했다. [바티스타](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61727)는 위키데이터 1982년과 KBO 1980년이 달라 기존 1980년을 유지했다. 복수 연도가 나온 리즈는 1983년, 김수관은 1975년으로 KBO를 따랐다. 원장은 국내로 분류한 우즈·기론·갈베스 등의 외국인 자격 판정은 건드리지 않았다.

## 지명 보정 이력

행 이름 d2001_25는 2001년 배열의 인덱스 25를 뜻한다. 첫 인덱스는 0이다. 로컬은 고유 KBO 키 미부여 상태다. 이전 지명명과 학교를 유지하며 ID·구단 정정에 한정했다. 링크는 해당 ID의 KBO 페이지다. 현재 프로필의 등록 포지션과 당시 지명 포지션은 다를 수 있다.

| 지명 행 | 지명명 · 학교 또는 소속 | 기존 → 신규 ID | 대조 근거 |
|---|---|---|---|
| d2001_25 | 조영훈 · 속초상고 | 로컬 → [75441](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=75441) | 삼성 2R 11순위 |
| d2001_35 | 박종윤 · 포철공고 | 로컬 → [71562](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71562) | 롯데 4R 33순위 |
| d2002_39 | 노병오 · 청주기공 | 로컬 → [72461](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=72461) | 삼성 4R 32순위 |
| d2002_67 | 김태완 · 중앙고 | [74158](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=74158) → [76746](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76746) | 한화 8R 60순위·74158은 2000 LG |
| d2002_85 | 문규현 · 군산상고 | 로컬 → [72546](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72546) | 롯데 10R 78순위 |
| d2003_18 | 임준혁 · 동산고 | 로컬 → [73632](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=73632) | KIA 2R 12순위 |
| d2004_53 | 전준우 · 경주고 | 로컬 → [78513](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=78513) | 경주고·건국대 후 2008 롯데 2R |
| d2005_32 | 금민철 · 동산고 | 로컬 → [75258](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=75258) | 두산 4R 26순위 |
| d2005_49 | 박성호 · 부산고 | 로컬 → [79760](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79760) | 부산고·고려대 후 2009 한화 4R |
| d2006_35 | 이해창 · 경기고 | 로컬 → [60343](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60343) | 경기고·한양대 후 2010 넥센 7R |
| d2006_58 | 김태훈 · 대구고 | 로컬 → [60630](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60630) | 대구고·영남대 후 2010 KIA 6R |
| d2007_44 | 나성용 · 진흥고 | 로컬 → [61742](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=61742) | 진흥고·연세대 후 2011 한화 3R |
| d2007_50 | 김재율 · 광주일고 | 로컬 → [61114](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=61114) | 광주제일고·고려대 후 2011 LG 5R |
| d2008_8 | 하준호 · 경남고 | 로컬 → [78517](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=78517) | 롯데 1R 2순위 |
| d2008_14 | 최원제 · 장충고 | 로컬 → [77466](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=77466) | 삼성 1R 8순위 |
| d2008_54 | 박세혁 · 신일고 | 로컬 → [62244](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62244) | 신일고·고려대 후 2012 두산 5R |
| d2010_42 | 김태훈 · 영남대 | 로컬 → [60630](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60630) | KIA 6R 46순위 |
| d2010_46 | 문상철 · 배명고 | 로컬 → [64007](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64007) | 배명고·고려대 후 2014 KT 특별 |
| d2010_73 | 이성곤 · 경기고 | 로컬 → [64266](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64266) | 경기고·연세대 후 2014 두산 3R |
| d2011_57 | 김명찬 · 선린인고 | 로컬 → [65696](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65696) | 선린고·연세대 후 2015 KIA 6R |
| d2012_0 | 노성호 · 동국대 | 로컬 → [62920](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62920) | NC 우선지명·노건우 |
| d2012_19 | 나성범 · 연세대 | 로컬 → [62947](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62947) | 진흥고·연세대 NC 2R 10순위 |
| d2012_37 | 김윤동 · 경북고 | 로컬 → [62648](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=62648) | KIA 4R 38순위 |
| d2012_40 | 이동훈 · 상원고 | [63606](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=63606) → 로컬 | 63606은 동국대 2013 KIA 육성 |
| d2012_51 | 박세웅 · 청주고 | 로컬 → [62926](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62926) | NC 5R 50순위 |
| d2012_61 | 김원석 · 동의대 | 로컬 → [62768](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62768) | 한화 7R 60순위 |
| d2012_92 | 김호은 · 대구고 | 로컬 → [66113](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66113) | 대구고·연세대 후 2016 LG 7R |
| d2013_50 | 이상호 · 경기고 | [60566](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60566) → 로컬 | 60566은 2010 롯데 육성 |
| d2014_11 | 박세웅 · 경북고 | [62926](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62926) → [64021](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64021) | KT 1차·경북고 |
| d2014_13 | 최영환 · 동아대 | 로컬 → [64718](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64718) | 한화 1R 2순위·최설우 |
| d2014_22 | 문상철 · 고려대 | [64007](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64007) → [64007](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64007) | KT 특별 11순위 · HH → KT |
| d2014_28 | 김민수 · 영남대 | 로컬 → [64793](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64793) | 한화 2R 24순위 |
| d2014_53 | 이승헌 · 신일고 | 로컬 → [68910](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=68910) | 신일고·고려대 후 2018 NC 9R |
| d2014_114 | 김성민 · 휘문고 | [69860](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69860) → 로컬 | 69860은 야탑고 2019 SK 5R |
| d2015_19 | 채지선 · 광주일고 | 로컬 → [65241](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65241) | 두산 1R 8순위·채원후 |
| d2015_22 | 김민수 · 성균관대 | [64793](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64793) → [65048](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65048) | KT 특별 11순위 · HT → KT |
| d2015_24 | 김재윤 · 전ARI | 로컬 → [65062](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65062) | KT 특별 13순위 |
| d2015_41 | 백승현 · 인천고 | 로컬 → [65109](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65109) | LG 3R 30순위 |
| d2015_48 | 박세웅 · 청주고 | [64021](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64021) → [65844](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65844) | SK 4R 40순위 |
| d2015_105 | 박윤철 · 서울고 | 로컬 → [69762](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69762) | 서울고·연세대 후 2019 한화 10R |
| d2016_109 | 최승민 · 영남대 | [65905](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=65905) → 로컬 | 65905는 신일고 2015 NC 육성 |
| d2017_12 | 나균안 · 마산용마고 | 로컬 → [67539](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67539) | 롯데 1R 3순위 |
| d2017_26 | 양기현 · 장충고 | 로컬 → [67365](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67365) | 넥센 2R 17순위·양지율 |
| d2017_106 | 이재홍 · 동성고 | 로컬 → [51307](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51307) | 광주동성고·고려대 후 2021 키움 9R |
| d2018_23 | 박주홍 · 광주제일고 | 로컬 → [68703](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=68703) | 한화 2R 14순위·박성웅 |
| d2018_61 | 김윤수 · 북일고 | 로컬 → [68403](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=68403) | 삼성 6R 52순위·김무신 |
| d2018_69 | 이승민 · 동국대 | 로컬 → [68211](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=68211) | 두산 6R 60순위 |
| d2018_78 | 최보성 · 개성고 | 로컬 → [68909](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=68909) | NC 7R 69순위 |
| d2019_1 | 김대한 · 휘문고 | 로컬 → [69238](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69238) | 두산 1차 |
| d2019_55 | 김성민 · 전OAK | 로컬 → [69860](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69860) | SK 5R 46순위·전 오클랜드 |
| d2019_57 | 박영완 · 대구고 | 로컬 → [69507](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69507) | 롯데 5R 48순위 |
| d2019_63 | 박준형 · 광주일고 | 로컬 → [69363](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69363) | 넥센 6R 54순위 |
| d2020_23 | 박재민 · 전주고 | 로컬 → [50563](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50563) | 롯데 2R 14순위·박로건 |
| d2020_29 | 김성민 · 경기고 | 로컬 → [50848](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50848) | SK 2R 20순위 |
| d2020_44 | 이승민 · 대구고 | [68211](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=68211) → [50464](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50464) | 삼성 4R 35순위 |
| d2020_78 | 김성민 · 진흥고 | [50848](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50848) → 로컬 | 50848은 경기고 2020 SK 2R |
| d2021_42 | 권혁경 · 신일고 | 로컬 → [51640](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51640) | KIA 4R 34순위·권다결 |
| d2021_64 | 김준상 · 성남고 | [55226](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55226) → 로컬 | 55226은 유신고·동의과학대 2025 두산 육성 |
| d2022_18 | 김동준 · 군산상고 | 로컬 → [52267](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52267) | 두산 1R 9순위 |
| d2025_69 | 김종운 · 창원공고 | 로컬 → [55122](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55122) | LG 7R 70순위 |

## 복수 지명과 오인 방지

다음 15명은 각 연도의 지명 행을 모두 보존한다. KBO의 최종 지명과 학력, 고교·대학 이름, 원본 지명 연도 간격, 당시 이름을 대조했다. [박세혁의 대학 진학 보도](https://www.mksports.co.kr/news/sports/9191980), [2010 지명 보도](https://www.osen.co.kr/article/G0908170074)도 참고했다. 같은 이름과 4년 차이만으로는 연결하지 않았다. 두 장지훈은 경주고와 김해고·동의대로 학교가 다르며, 광주일고 이정호는 KBO에 2011 두산 입단이 기록돼 있어 2015 경희대 이정호와 분리했다. 과거 지명권 행사만으로 계약을 확정하지 않는다.

| 인물 | 고교 때 | 대학 때 |
|---|---|---|
| [전준우 78513](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=78513) | d2004_53 경주고 | d2008_16 건국대 |
| [박성호 79760](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79760) | d2005_49 부산고 | d2009_32 고려대 |
| [이해창 60343](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60343) | d2006_35 경기고 | d2010_49 한양대 |
| [김태훈 60630](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60630) | d2006_58 대구고 | d2010_42 영남대 |
| [김재율 61114](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=61114) | d2007_50 광주일고 | d2011_33 고려대 |
| [나성용 61742](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=61742) | d2007_44 진흥고 | d2011_16 연세대 |
| [박세혁 62244](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62244) | d2008_54 신일고 | d2012_48 고려대 |
| [나성범 62947](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62947) | d2008_31 진흥고 | d2012_19 연세대 |
| [문상철 64007](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64007) | d2010_46 배명고 | d2014_22 고려대 |
| [이성곤 64266](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64266) | d2010_73 경기고 | d2014_43 연세대 |
| [김명찬 65696](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65696) | d2011_57 선린인고 | d2015_66 연세대 |
| [김호은 66113](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66113) | d2012_92 대구고 | d2016_76 연세대 |
| [이승헌 68910](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=68910) | d2014_53 신일고 | d2018_98 고려대 |
| [박윤철 69762](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69762) | d2015_105 서울고 | d2019_102 연세대 |
| [이재홍 51307](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51307) | d2017_106 동성고 | d2021_97 고려대 |

## 2000년 활동 선수 수동 대조

KBO 식별자가 없는 자료는 선수명·당시 구단·활동 시기와 독립 기록을 확인했다. 외국인 선수는 [2000년 구단별 명단](https://koreabaseballhistory.blogspot.com/2013/10/foreign-players-in-kbo-2000.html)의 영문 이름과 아래 기록을 대조했다. 위키데이터에서 선수 이름과 소속(P54)만 맞는 후보는 자동으로 채택하지 않았다. 별도 소속 조회에는 한국어 구단 레이블을 사용했다. 원장과 동명이인이 여럿이면 실제 활동 시기와 구단을 구별했다. 예컨대 2000년 한화 신재웅과 이후 LG·SK 신재웅은 서로 다른 선수다. 이 표의 ID는 게임 원장의 기존 행을 가리키며 생년만 반영했다.

| 원장 선수 | 생년 | 대조 자료 |
|---|---:|---|
| 70123 테이텀 | 1967 | [Jim Tatum](https://www.mlb.com/player/jim-tatum-123109) |
| 70124 쿡슨 | 1969 | [Brent Cookson](https://www.mlb.com/player/brent-cookson-112634) |
| 70220 파머 | 1968 | [Mike Farmer](https://www.milb.com/player/mike-farmer-114014) · [두산 계약](https://www.seoul.co.kr/news/1999/12/24/19991224018004) |
| 70309 윌리엄스 | 1964 | [Eddie Williams](https://www.mlb.com/player/eddie-williams-124305) |
| 70310 카펜터 | 1968 | [Bubba Carpenter](https://www.mlb.com/player/bubba-carpenter-150084) |
| 70317 퀸란 | 1968 | [Tom Quinlan](https://www.mlb.com/player/tom-quinlan-120838) |
| 70335 브링클리 | 1968 | [Darryl Brinkley](https://www.milb.com/player/darryl-brinkley-464606) |
| 70503 우드 | 1967 | [Ted Wood](https://www.mlb.com/player/ted-wood-124529) |
| 70640 포조 | 1973 | [Arquimedez Pozo](https://www.mlb.com/player/arquimedez-pozo-120739) |
| 70641 타바레스 | 1971 | [Jesus Tavarez](https://www.mlb.com/player/jesus-tavarez-123117) |
| 70643 배스 | 1974 | [Jayson Bass](https://www.milb.com/player/jayson-bass-407931) |
| 70644 미첼 | 1969 | [Keith Mitchell](https://www.mlb.com/player/keith-mitchell-119194) |
| 70655 윤형진 | 1977 | [해태 윤형진의 활동 연도와 출생 연도](https://www.yagoonara.com/wiki/debut-players/kia/2000) · [구단 역사관](https://tigers.co.kr/history/player?datayear=2000) |
| 70831 뮬렌 | 1967 | [Hensley Meulens](https://www.mlb.com/player/hensley-meulens-119004) |
| 70834 브리또 | 1972 | [Tilson Brito](https://www.mlb.com/player/tilson-brito-111483) · [SK 입단과 삼성 이적](https://www.khan.co.kr/article/200401202133201) |
| 70837 혼즈 | 1970 | [Tyrone Horne](https://www.baseball-reference.com/bullpen/Tyrone_Horne) |
| 70840 콜 | 1968 | [Victor Cole](https://www.mlb.com/player/victor-cole-112470) |
| 89221 이명수 | 1966 | [현대 이명수 기록](https://www.yagoonara.com/players/2685/stats/kbo) · [연합뉴스](https://www.yna.co.kr/view/AKR19981024002900007) · [위키데이터](https://www.wikidata.org/wiki/Q12611366) |
| 91011 이병석 | 1971 | [해태·LG 이병석의 소속·은퇴 연도](https://www.yagoonara.com/players/2840) · [위키데이터](https://www.wikidata.org/wiki/Q12611527) |
| 95223 김유봉 | 1976 | [두산 김유봉 활동 기간](https://www.yagoonara.com/wiki/debut-players/doosan/1995) · [위키데이터](https://www.wikidata.org/wiki/Q16177473) |
| 95511 박보현 | 1972 | [두산 박보현 시즌 기록](https://www.yagoonara.com/players/3207/stats/kbo) · [위키데이터](https://www.wikidata.org/wiki/Q55729992) |
| 95601 이원식 | 1972 | [해태·LG 이원식 시즌 기록](https://www.yagoonara.com/players/3219/stats/kbo) · [위키데이터](https://www.wikidata.org/wiki/Q12612246) |
| 95728 신재웅 | 1972 | [한화 신재웅의 소속·은퇴 연도](https://www.yagoonara.com/players/3230) · [위키데이터](https://www.wikidata.org/wiki/Q16084258) |
| 97140 전승남 | 1974 | [LG 불펜 전승남 기록](https://www.yagoonara.com/players/3334/1998) · [당시 보도](https://www.chosun.com/site/data/html_dir/2006/02/14/2006021470294.html) |

## 기타 KBO 확인 페이지와 생년

- [김수인 50115](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=50115) 1997, [장지훈 51895](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=51895) 1998, [천현재 52208](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52208) 1999
- [반즈 52528](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=52528) 1995, [에르난데스 54119](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54119) 1995, [헤이수스 54354](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54354) 1996
- [김대호 54401](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54401) 2001, [양도근 54408](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54408) 2003, [레예스 54443](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54443) 1996
- [카디네스 54444](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54444) 1997, [강승구 54506](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54506) 2003, [앤더슨 54833](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54833) 1994
- [패트릭 55032](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55032) 1995, [케이브 55208](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55208) 1992, [양재훈 55215](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55215) 2003
- [콜어빈 55257](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55257) 1994, [손힘찬 55300](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55300) 2002, [스톤 55326](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55326) 1995
- [메르세데스 55342](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55342) 1994, [가라비토 55460](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55460) 1995, [이태경 55511](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55511) 2002
- [벨라스케즈 55526](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55526) 1992, [감보아 55532](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55532) 1997, [데이비슨 55536](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55536) 1996
- [플로리얼 55734](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55734) 1997, [맥브룸 55844](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55844) 1992, [백진우 60100](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60100) 1988
- [리즈 61158](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61158) 1983, [이정호 61262](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61262) 1992, [바티스타 61727](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61727) 1980
- [이태오 62294](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62294) 1993, [김태훈 62360](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62360) 1992, [류원석 63103](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=63103) 1989
- [박소준 63292](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=63292) 1995, [조성운 63348](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=63348) 1989, [지시완 64717](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64717) 1994
- [김강현 65522](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65522) 1995, [최원준 66606](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66606) 1997, [남하준 66660](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=66660) 1996
- [이시원 66702](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66702) 1996, [김민수 67504](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67504) 1998, [박정우 67609](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67609) 1998
- [김성민 67828](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67828) 1994, [김민수 69500](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69500) 1996, [신철인 70323](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=70323) 1977
- [박승민 70349](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=70349) 1977, [가르시아 70441](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=70441) 1968, [김장백 70719](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=70719) 1975
- [조윤채 70723](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=70723) 1977, [김재학 71150](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71150) 1978, [갈베스 71443](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=71443) 1964
- [고상천 71745](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=71745) 1978, [김우석 72108](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72108) 1975, [조용준 72351](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=72351) 1979
- [이태호 72448](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72448) 1983, [황이갑 74559](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=74559) 1981, [김명제 75255](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=75255) 1987
- [이재율 75539](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=75539) 1986, [이동훈 75554](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=75554) 1981, [이승엽 76231](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76231) 1982
- [조순권 76360](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76360) 1983, [박정규 76638](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76638) 1983, [이용찬 77211](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77211) 1989
- [이승학 77257](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77257) 1979, [이재곤 77566](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77566) 1988, [오준형 77641](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77641) 1984
- [김준 78823](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=78823) 1985, [김정수 86612](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=86612) 1962, [이상군 86722](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=86722) 1962
- [송유석 87672](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=87672) 1966, [김종석 89214](https://www.koreabaseball.com/Record/Player/PitcherDetail/Daily.aspx?playerId=89214) 1971, [강태원 89672](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=89672) 1971
- [최해식 90020](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=90020) 1968, [김경기 90313](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=90313) 1968, [박동희 90532](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=90532) 1968
- [신동주 91470](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=91470) 1972, [양용모 91734](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=91734) 1967, [임주택 91739](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=91739) 1968
- [안병원 92302](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=92302) 1973, [장광호 92303](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=92303) 1967, [이재주 92304](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=92304) 1973
- [오봉옥 92403](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=92403) 1968, [김정민 93112](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93112) 1970, [이상훈 93147](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93147) 1971
- [박상근 93217](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93217) 1970, [이동수 93494](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=93494) 1973, [노장진 93728](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93728) 1974
- [인현배 94134](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=94134) 1971, [최익성 94426](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94426) 1972, [강상수 94526](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=94526) 1971
- [심재학 95114](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=95114) 1972, [최용호 95247](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=95247) 1976, [심성보 95835](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=95835) 1973
- [정성훈 96465](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=96465) 1977, [이계성 96468](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=96468) 1977, [김대익 96503](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=96503) 1973
- [정원배 96822](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=96822) 1973, [박주언 96847](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=96847) 1973, [장문석 97126](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=97126) 1974
- [안재만 97157](https://www.koreabaseball.com/Futures/Player/PitcherDaily.aspx?playerId=97157) 1974, [문희성 97219](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=97219) 1973, [장성국 97424](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=97424) 1974
- [문동환 97575](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=97575) 1972, [오철민 97621](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=97621) 1973, [김창희 97644](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=97644) 1973
- [우즈 98233](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=98233) 1969, [김수관 98455](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=98455) 1975, [조경환 98533](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=98533) 1972
- [곽현희 98617](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=98617) 1973, [소소경 98661](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=98661) 1979, [강혁 99210](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=99210) 1974
- [박장희 99360](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=99360) 1976, [스미스 99433](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=99433) 1969, [기론 99548](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=99548) 1972
- [장일현 99607](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=99607) 1976, [로마이어 99724](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=99724) 1965, [데이비스 99725](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=99725) 1969
- [황우구 99731](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=99731) 1976

## 검사와 남은 범위

Node 22.16.0에서 history.js → identity83.js → identity84.js 순으로 적용한 원본 대비 2,580개 선수 행의 ID·이름·외국인 플래그·시즌 기록 불변, 지명 2,577행의 순서·이름·학교·포지션·라운드 불변, 동일 연도 키 중복 0건을 확인했다. scripts/dynasty8-identity84.cjs --careers의 시드 1 검사에서 나성범·전준우·박윤철·이재홍 모두 첫 입단 이후 대학 졸업 시점에 후보로 다시 등장하지 않았고 첫 ID가 남았다. 15명 전원의 저장 복원 검사는 별도 통합 검증 대상이다.

2001년 다섯 사건과 2026년 세 사건의 events83 매핑, 2002년 김현수의 ss02kim 예외는 유지했다. [두산 이승엽 76231](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76231)은 KBO에서 1982년생 내야수로 확인했다. 은퇴선수 투수 페이지 경로만으로 보직을 판단하지 않는다. 2002년 부산고 행과의 지명 근거는 미확정이다. 박세웅 62926·김민수 64793·김성민 69860·이승민 68211의 KBO 프로필과 원장 첫 시즌 투타 구분은 상충하며 이 변경에서는 해당 시즌 기록을 수정하지 않았다. 2001년 시작 원천에서 SP로 표기한 투수의 생년 결측은 모두 해소했다. 생년과 달리 지명 자체가 확인되지 않은 조순권 76360, 이태호 72448은 지명 행과 연결을 보류했다. 현역 외 선수·미계약자의 미확정 ID는 임의로 연결하지 않았다.
