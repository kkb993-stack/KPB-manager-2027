# 8.5 신인 지명 명단 독립 검수

[원격 main 기준 커밋 c6d590a](https://github.com/kkb993-stack/KPB-manager-2027/commit/c6d590afbdb93a5c7000bf5ee8c77a8643752f5f)와 [8.4 검증 기록](../dynasty8/DEPLOYED84.md)을 확인했다. 총괄이 준비한 8.4 사본과 작업 디렉터리에서 history, identity83, identity84, intake84의 파일 해시가 일치했다. [class85.js](../../public/dynasty8/class85.js)는 intake84 이후, engine이 원장과 학교 조회표를 만들기 전에 실행한다.

**원인과 범위** 8.4 원장에는 김광현 77829가 있지만 지명 명단에는 해당 행이 없다. 2007년 1차에 학교명이 합쳐진 행 3개만 있었고, 2004·2009년에도 1차 지명자 수가 부족했다. 2001~2022년 연도별 1차 인원과 원장 미연결 후보를 조사하고 공식 자료가 있는 아래 사례를 반영했다. 모든 2차 지명자와 미입단자의 이력을 확인한 범위는 아니다. 표의 인덱스는 0부터 센다.

| 연도 | 1차 인원 전후 | 기존 행 수 | 새 인덱스 |
|---|---:|---:|---|
| 2004 | 6 → 7 | 67 | 67 |
| 2007 | 3 → 14 | 62 | 62~72 |
| 2009 | 3 → 8 | 68 | 68~72 |

### 2007년 1차

[KBO 발표 1819](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=1819)와 [동시대 보도](https://www.imaeil.com/page/view/2006060513070894814)에서 7구단 각 2명과 현대의 지명권 부재를 확인했다. 원래 배열의 앞 세 행은 이름, 학교 문자열, 구단, 지명 단계, 포지션, 기존 키가 모두 맞을 때 학교만 고친다. 추가 행의 순서는 저장용 인덱스이고 지명 당시 선수 간 우열이나 순번을 뜻하지 않는다.

| 인덱스 | 지명 구단 | 당시 이름·학교 | 생년 | KBO 원장 또는 로컬 키 |
|---|---|---|---:|---|
| 0 | 삼성 | 김상걸 경주고 | 1988 | d2007_0 |
| 1 | 두산 | 이용찬 장충고 | 1989 | [77211](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77211) |
| 2 | KIA | 오준형 인하대 | 1984 | [77641](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77641) |
| 62 | 삼성 | 김동명 대구고 | 1988 | [77462](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=77462) 김동욱 |
| 63 | 두산 | 임태훈 서울고 | 1988 | [77251](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77251) |
| 64 | SK | 나현수 야탑고 | 1988 | d2007_64 |
| 65 | SK | 김광현 안산공고 | 1988 | [77829](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77829) |
| 66 | 한화 | 최진호 인하대 | 1984 | [77759](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77759) |
| 67 | 한화 | 장필준 북일고 | 1988 | [77927](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77927) |
| 68 | 롯데 | 이상화 경남고 | 1988 | [77563](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77563) |
| 69 | 롯데 | 이재곤 경남고 | 1988 | [77566](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77566) |
| 70 | LG | 봉중근 신일고 | 1980 | [77147](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=77147) |
| 71 | LG | 김유선 덕수정보고 | 1988 | d2007_71 |
| 72 | KIA | 정영일 광주진흥고 | 1988 | [62056](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62056) |

오준형은 인하대 출신으로 23세다. 봉중근은 신일고 표기와 별개로 27세이며, 이용찬은 18세, 김광현은 19세다. 시즌 연도에서 출생 연도를 뺐다. KBO 명단의 포수 김동명과 프로필 김동욱은 생년월일, 학교, 지명 연도, 구단과 1차가 맞는다. [삼성 지명 명단](https://www.samsunglions.com/history/stat_6_3.asp)도 대구고 포수 김동명을 기록한다. 나현수, 김유선, 김상걸은 지명 당시의 생년만 확인해 별도 KBO ID를 만들지 않았다.

이재곤의 이름·롯데·경남고가 모두 맞아도 [2008 KBO 연감 144쪽](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2008offica.pdf#page=144)의 2차 6라운드 내야수와 2007년 1차 투수를 하나로 합치지 않는다. 2004 KIA 경성대 이상화, 2011 SK 중앙고 최진호, 2020 키움 홍익대 김동욱도 분리한다.

### 2004년과 2009년

- 2004년 SK 안산공고 박권수 [74840](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=74840). 개인 프로필의 지명란은 공란이므로 [KBO 구단 가이드 32쪽](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009KBO_guide.pdf#page=32)의 2004 SK 1차 항목까지 대조했다.
- 2009년 1차는 [8구단 행사 보도](https://www.chosun.com/site/data/html_dir/2008/06/05/2008060501390.html)와 KBO 프로필을 대조했다. 두산 덕수고 성영훈 [79222](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79222), KIA 광주제일고 정성철 [79621](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79621), 롯데 부산고 오병일 [79540](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79540), LG 경기고 오지환 [79109](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=79109), 삼성 경북고 김상수 [79402](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=79402)를 순서대로 추가했다. 오병일은 [지명 당시 보도](https://www.hankyung.com/article/2008060623717)의 1990년 4월 20일, 학교, 지명 구단과 순번이 오수호 프로필과 맞는다. 유격수 김상수는 2006년 신일고 투수 76430과 분리한다.
- 2009년 기존 SK 김태훈 [79847](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79847), 한화 김회성 [79705](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=79705)는 유지했다. 우리 히어로즈는 [당시 강윤구 지명](https://imnews.imbc.com/news/2008/sports/article/2173358_30943.html)을 확인하여 2번 행의 강리호를 강윤구 [79358](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79358)로 연결했다. [개명 보도](https://www.osen.co.kr/article/G1112009258)와 장충고, 지명 구단, 라운드를 대조했다.

### 그 밖의 선수 연결과 예외

| 기존 키 | 확인한 근거 | 처리 |
|---|---|---|
| d2001_14 | [장기영과 장민석](https://www.newsis.com/view/NISX20131126_0012544019) [71347](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71347) | 경남고 현대 2차 1라운드, 지명 당시 투수 유지 |
| d2004_10 | [오재영과 오주원](https://www.osen.co.kr/article/G1110475006) [74359](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=74359) | 청원고 현대 2차 1라운드 |
| d2005_1 | [부산고 이왕기](https://www.donga.com/news/amp/all/20040626/8076755/9)와 이재율 [75539](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=75539) | 2005 롯데 1차와 출신 학교, 입단 연도 일치 |
| d2006_1 | [남윤희와 남윤성](https://isplus.com/article/view/isp201807060001) [67840](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67840) | 당시 이름 남윤희, 신일고 두산 지명 후 미입단 |
| d2015_2 | [삼성 지명 명단](https://www.samsunglions.com/history/stat_6_3.asp)과 [입단 보도](https://www.osen.co.kr/article/G1109955254) | 설악고 김영한을 외야수에서 투수로 교정 |
| d2019_3 | [2019 KBO 발표](https://cleankbo.com/bbs/board.php?bo_table=media&page=22&sod=desc&sop=and&sst=wr_hit&wr_id=201) | 마산용마고 내야수 박수현의 2000년생 확인. 원장 밖에서 로컬 키 유지 |
| d2021_4 | KT 장안고 신범준 [51057](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=51057) | 2002년생. 로컬 키와 KBO ID를 분리 |
| d2022_0 | NC 마산용마고 박성재 [52980](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52980) | 2003년생. 2021 두산 부산고 박성재 51298과 분리 |

2021 NC는 [지명 철회로 1차 지명권이 소멸](https://www.newsis.com/view/NISX20200827_0001145051)했다. [2023 두산 지명 보도](https://www.yna.co.kr/view/AKR20220916139900007)와 [53262](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=53262)를 확인했다. 2021년 109명, 2023년 두산 2라운드 김유성을 그대로 둔다.

### 저장과 재지명

기존 지명 행 2,577개는 모두 원래 인덱스를 유지한다. 9행의 일부 필드와 원장 생년 결측 3명만 교정한다. 예전 저장에 이미 존재하는 선수의 로컬 키를 다시 쓰지 않는다. 이전에 미연결이던 5명은 연도·키·기존 이름·학교가 맞을 때만 legacyDraft84를 통해 sourceId를 부여한다. 2021·2022년 원장 밖 2명은 prospectIds84에 등록했다. 과거에 진행 중이던 드래프트의 대기열이나 확정된 성적은 재구성하지 않는다. 1차 발표에서 투수로만 기재된 새 선수의 SP는 게임의 초기 역할 가정이다.

| 같은 인물 | 첫 지명과 인덱스 | 나중 지명과 인덱스 |
|---|---|---|
| 67840 | 2006 두산 1 | 2017 SK 65 |
| 77927 | 2007 한화 67 | 2015 삼성 20 |
| 62056 | 2007 KIA 72 | 2014 SK 64 |

세 선수의 첫 지명과 후속 지명은 별개 사건이다. 가상 커리어에서 첫 입단이 이루어진 경우 같은 원장 ID로 재생성하지 않고, 후속 연도에 새로 시작할 때는 재지명 대상에 남긴다.

### 구현 검증

`node scripts/dynasty8-class85.cjs`를 Node 22.16.0으로 실행했다. HTML의 실제 순서대로 앱 부팅 직전까지 불러왔다. 2,594행, 기존 변경 9행, 추가 17행, 원장 생년 결측 249→246명을 확인했다. 시드 1로 SK에서 2004·2007·2009·2021·2022년의 자유 및 시대별 총 10개 새 커리어를 시작하고 드래프트를 마쳤다. 시대별 모드에서 2007년 김광현을 직접 지명하고 14명 전원의 연고 구단을 확인했다. 자유 모드에서 미지명 후보는 연도별 0·1·1·9·10명이었고 시대별은 모두 0명이었다.

별도 검사에서 재지명 3명은 새 커리어에 한 번 등장했고, 이전에 지명한 선수를 현역 또는 은퇴 명단에 둔 뒤 명단을 다시 만들면 0명이었다. 구버전 키 5건의 기록 보존과 학교가 다른 사례의 분리도 확인했다. 이 검사는 명단 상태를 구성하며 실제 다년 진행이나 브라우저 저장 복원을 대체하지 않는다.
