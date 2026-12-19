# 8.4 신원 검수의 8.3 기준선

원격 main 기준 [cd5a9ee](https://github.com/kkb993-stack/KPB-manager-2027/commit/cd5a9ee8a3204ae71c81ea66c1b1da9b3d9ddd0b). 로컬 .git이 없어 커밋별 변경 판정은 총괄 검증에 의존한다. 게임 파일은 수정하지 않았다.

## 재현

Node 22.16.0에서 `node scripts/dynasty8-audit.cjs --full`의 기존 대표 경고는 0이다. 신규 `node scripts/dynasty8-identity84.cjs --full`은 HTML의 스크립트 순서를 따라 앱 부팅 직전까지 실행한다. 로컬 저장에 접근하지 않는다. 첫 줄은 요약, 이후 각 줄은 원장 또는 지명 사건이다. review는 아래의 개별 검증 사례다. 기계 경고는 확정 오류와 다르다. 같은 시드 1에서 연도순으로 빈 명단에 makeDraft를 호출했다. 플레이 중 등록·은퇴·중복 억제 경로는 별도 검사 대상이다.

원장 2,580명 중 생년 결측은 749명이다. 게임 분류상 국내 453명, 외국인 296명이며 우즈처럼 분류 자체가 의심되는 사례도 포함한다. 27개 연도 2,577행의 직접 연결 1,316건, 별도 원장 매핑 5건, 원장 밖 공식 ID 3건, 로컬 전용 ss02kim 1건, 미연결 1,252건이다. 미연결 중 원장에 같은 이름이 있는 247건에서 첫 기록 구단·연도·최소 연령으로 좁히면 40건이다. 그중 14건은 이미 다른 지명에 같은 이름의 ID가 연결돼 있다. 연결된 선수와 첫 기록 구단이 다른 92건은 이적·복귀·구단 승계도 포함한다.

## KBO 개별 검증

행 번호는 classes의 0부터 시작하는 인덱스다. 이름만 일치할 때는 연결하지 않는다.

| 지명 행 | 선수 | 판정 또는 검토 근거 | KBO |
|---|---|---|---|
| d2002_67 | 김태완 | 74158은 2000 LG 지명. 2002 한화 8R 60순위는 1984년생 76746 | [74158](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=74158) [76746](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76746) |
| d2012_51 / d2014_11 / d2015_48 | 박세웅 | 청주고 NC 5R 62926, 경북고 KT 1차 64021, 청주고 SK 4R 65844 순. 각각 1993·1995·1996년생 | [62926](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62926) [64021](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64021) [65844](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65844) |
| d2014_114 / d2019_55 / d2020_29 / d2020_78 | 김성민 | 69860은 2019 SK 5R 야탑고 출신, 50848은 2020 SK 2R 경기고 출신. 2014 휘문고와 2020 두산 진흥고 연결을 해제한다. 일본경제대 2017 SK 67828은 유지 | [69860](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69860) [50848](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50848) [67828](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67828) |
| d2018_69 / d2020_44 | 이승민 | 2018 두산 동국대 6R 포수 68211은 1995년생이다. 2020 삼성 대구고 투수는 2000년생 50464 | [68211](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=68211) [50464](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50464) |
| d2014_28 / d2015_22 | 김민수 | 영남대 한화 2R 64793, 성균관대 KT 특별 11순위 65048. 후자는 원본 구단 HT도 다르다. 제물포고 67504는 현재 김정율로 표시된다 | [64793](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64793) [65048](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65048) [67504](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67504) |
| d2012_40 | 이동훈 | 상원고 삼성에 연결된 63606은 동산고·동국대 2013 KIA 육성선수. 분리 | [63606](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=63606) |
| d2013_50 | 이상호 | 경기고 넥센에 연결된 60566은 대구상원고·강릉영동대 2010 롯데 육성선수. 분리 | [60566](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60566) |
| d2016_109 | 최승민 | 영남대 삼성에 연결된 65905는 신일고 2015 NC 육성선수. 분리 | [65905](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=65905) |
| d2021_64 | 김준상 | 성남고 NC에 연결된 55226은 2004년생 유신고·동의과학대 2025 두산 육성선수. 분리 | [55226](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55226) |
| d2015_24 / d2015_41 | 김재윤·백승현 | 전 애리조나 출신으로 표기한 KT 특별 13순위 65062는 1990년생으로 25세다. LG 인천고 3R 65109는 1995년생으로 20세다. 모두 게임 생성 시 19세 | [65062](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65062) [65109](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65109) |
| d2017_12 / d2019_1 | 나균안·김대한 | 1998년생 용마고 롯데 1R 67539, 2000년생 휘문고 두산 1차 69238. 프로필 포지션으로 지명 당시 포지션을 일괄 덮어쓰지 않는다 | [67539](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67539) [69238](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=69238) |
| d2001_25 / d2002_85 / d2005_32 | 조영훈·문규현·금민철 | 삼성 2R 11순위, 롯데 10R 78순위, 두산 4R 26순위 | [75441](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=75441) [72546](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72546) [75258](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=75258) |
| d2008_14 / d2012_37 | 최원제·김윤동 | 삼성 1R 8순위와 KIA 4R 38순위 | [77466](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=77466) [62648](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=62648) |
| d2008_31 / d2012_19 | 나성범 | 진흥고 LG와 연세대 NC. 공식 프로필은 진흥고와 연세대를 거친 2012 NC 2R 10순위 62947 | [62947](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62947) |
| d2004_53 / d2008_16 | 전준우 | 경주고·건국대. 공식 프로필은 2008 롯데 2R 15순위 78513 | [78513](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=78513) |
| d2015_105 / d2019_102 | 박윤철 | 서울고·연세대. 공식 프로필은 2019 한화 10R 93순위 69762 | [69762](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69762) |
| d2017_106 / d2021_97 | 이재홍 | 동성고·고려대. 공식 프로필은 2021 키움 9R 89순위 51307 | [51307](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=51307) |

마지막 네 쌍은 재지명 후보이다. 고졸 사건과 대졸 사건을 별도로 보존하고 앞선 가상 입단이 있으면 두 번째 생성 여부를 검사해야 한다. 학교 이력과 최종 지명만으로 이전 지명 계약 여부까지 확정하지 않는다. 기존 세이브에서는 선수 키를 바꾸지 말고 연도·학교·이름이 맞을 때만 별도 신원 정보를 보정한다. 다른 인물의 생년이 적용되지 않도록 복원 시에도 확인한다.

## 재지명 재현

`node scripts/dynasty8-identity84.cjs --careers`로 8.3의 각 커리어에서 LCG 시드를 1로 초기화하고 고졸 선수를 먼저 지명했다. 남은 지명은 위임하고 4시즌을 진행했다. 대학 지명 연도의 지명 위임 직후 명단에서 아래 결과가 나왔다. 이전 지명으로 가상 입단한 경우 같은 인물의 커리어는 한 건만 남아야 한다.

| 시작 | 후속 지명 | 명단 결과 |
|---|---|---|
| 2008 롯데 나성범 | 2012 | 62947 계약, d2012_19 계약 |
| 2004 롯데 전준우 | 2008 | d2004_53 계약, 78513 계약 |
| 2015 KT 박윤철 | 2019 | d2015_105 자유계약, 69762 계약 |
| 2017 KT 이재홍 | 2021 | d2017_106 자유계약, 51307 계약 |

각각 단일 시드로 재현한 사례이며 모든 경로의 빈도 추정치는 아니다. 재검사에서 held와 after를 함께 보고 처음 지명한 선수의 보존 여부를 확인한다. `--careers`에서는 기존 인물 한 명을 유지하지 못하거나 후속 지명 후보가 별도로 생성되면 종료 코드 1을 반환한다. 8.3 기준 네 건 모두 실패했다.

## 추가 생년 근거

투수 이승엽 [76231](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=76231)은 1982년생이다. 원장 1976은 삼성 타자와 같다. 동명이인 투수와 2002 부산고 행의 연결 여부는 보류한다. 결측인 심재학 [95114](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=95114) 1972, 우즈 [98233](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=98233) 1969, 이상훈 [93147](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93147) 1971, 조경환 [98533](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=98533) 1972, 강상수 [94526](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=94526) 1971, 조용준 [72351](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=72351) 1979를 확인했다.

[공개 선수 대조 파일](https://github.com/PsyproLEE/KBO_statics/blob/main/web/public/data/players.json)에 ID·생년·경력 필드가 있다. 재배포 허락은 확인하지 못해 원문을 제품에 포함하지 않는다. [다른 공개 원장](https://github.com/vicddory/kbo_dashboard/blob/main/player_profiles.json)의 blob 320232abdf49879d457fb0798f75339fbe5418b3에서는 birth_date 문자열이 없어 제외했다.
