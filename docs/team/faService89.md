# 8.9 FA 자격과 신청 이력 검수

기준 커밋 `1666784f7dbb8f4e1c492d62fadd6c3df605e602`의 8.8 원장과 시즌 시작 로직을 조사했다. 검수 자료는 로컬 `audit-82/faService89.json`에 둔다. 제품에 포함하거나 원문을 재배포하지 않는다. 담당 범위에서 게임·세이브 수정, 커밋과 배포는 하지 않았다.

## 판정

- 2001~2026년 FA 자격 598건 중 기존 게임의 승인 356건과 별도 미승인 235건을 대조했다. 같은 사람의 여러 해가 각각 한 건이다. 2001년 미승인 7명 중 2명은 사전 보도만 있고 나머지 5명은 성명 미확인이다. 2002~2026은 공시 총수와 승인·미승인 인원 합계가 연도별로 일치한다. 이 합계는 모든 개별 계약의 성사 여부나 총액을 보증하지 않는다.
- 신규·재자격·유지·특례 구분을 개인별로 확인한 사례는 508건, 공시 인정연수 378건, 등급 178건이다. 2022~2026년에는 총 153건의 KBO 자격 명단 첨부표에 있는 이름과 생년을 해당 시즌의 게임 선수 ID와 대조하고 구분·인정연수·등급을 전부 확인했다. 게임 원장의 ID를 연결했으며 KBO의 개인 페이지 329개를 일일이 조회한 자료로 간주할 수 없다.
- 2025년 11명과 2026년 14명의 FA계약 유보자는 자격 명단 밖에 별도로 공시됐다. 비FA 장기계약 및 기존 옵션 연장 등이 해당한다. 2023~24년에는 미신청자에 장기계약 관계자가 섞여 있어 최근 제도를 소급하면 중복된다.
- 8.8 `estimateService85`는 과거 승인 이력이 없는 선수도 추정 시즌 수가 충분하면 FA 1회 및 4년 주기의 잔여 연수를 지정한다. 자격, 승인, 계약으로 이어지는 사건을 분리하고, 검증된 승인 이력이 없을 때 추정치로 FA 횟수를 늘리는 분기를 제거하는 편이 안전하다. `startingService85`에서 다음 해 승인 명단만으로 최초 자격을 추정하면 미신청 기간이 사라진다.

## 서건창 78168 재현

[KBO 선수 기록](https://www.koreabaseball.com/Record/Player/HitterDetail/SeasonReg.aspx?playerId=78168)과 [등록일수 보조자료](https://www.yagoonara.com/players/2112), 아래 KBO 첨부표 및 [계약 보도](https://www.chosun.com/sports/baseball/2025/01/09/RWBOUOF4OWJ465JXT6LBRE55CQ/)를 대조했다. 연도는 FA 시장의 계약 대상 시즌이다. 2022년 FA 공시는 2021년 한국시리즈 종료 후 이뤄졌다.

| 시장 | 직전 시즌 기준 | 상태 | 인정연수 | 검증 수준 |
|---|---|---|---:|---|
| 2020 | 키움 | 첫 취득 전 | 7 | 등록일수 기반 추정 |
| 2021 | 키움 | 첫 취득 전 | 8 | 등록일수 기반 추정 |
| 2022 | LG | 신규 A, 미신청 | 9 | 공식 첨부표 |
| 2023 | LG | 유지 A, 미신청 | 10 | 공식 첨부표 |
| 2024 | LG | 유지 B, 미신청 | 10 | 공식 첨부표 |
| 2025 | KIA | 유지 C, 첫 승인 | 11 | 공식 첨부표, 2025년 1월 9일 KIA와 1+1년 계약 |
| 2026 | KIA | 첫 행사 후 재취득 전 | 0 | 2025년 27일을 토대로 추정 |

2019년까지 145일 이상인 다섯 시즌에 미달 시즌의 12·131·126·56일을 합친 325일로 두 시즌을 추가하면 7년과 잔여 35일이다. 미달 시즌 합산·대표팀 보상일 처리 등 공식 개인별 일수 원장을 온전히 확보하지 못했으므로 2020·21·26 값은 추정에만 둔다. 2022~25년은 공시 인정연수를 우선한다. 2020년에 시작한 가상 커리어에 이후 실제 구단·계약을 강제하지 않는다.

## 적용과 검증

1. 계약 시즌을 키로 `byYear`를 읽는다. `approved`는 기존 `openings85`와 `modernFA85`의 ID 순서를 유지한다. `unapproved`에는 은퇴, 다년 계약, 미신청 등 여러 사유가 섞인다. `held`는 명시적 별도 유보, `provisional`은 공시 전 보도 후보다. 승인 이력만으로 계약 성사, 이전 조건이나 소속팀 이적을 생성하지 않는다.
2. `service`는 자격 공시 당시 인정연수의 ID별 값, `classified`의 F/R/C/X는 각각 신규·재자격·자격유지·특례다. `grades`의 A/B/C는 보상 등급이다. `categoryTotals`는 개인별 구분이 일부만 알려진 해에도 연도별 합계에 쓸 수 있다. 필드가 없거나 빈 값이면 미확인이다. 자격유지한 선수가 이미 과거에 FA를 행사한 경우도 있다. 대표 사례가 2025년 최정이다.
3. [2002년 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=421), [2018년 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=6840), [KBO 규약 제162조](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2023_%EC%95%BC%EA%B5%AC%EA%B7%9C%EC%95%BD.pdf#page=94), [제163~165조](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2023_%EC%95%BC%EA%B5%AC%EA%B7%9C%EC%95%BD.pdf#page=95)를 적용 시점별로 구분한다. 2001년 당시 10시즌, 2002년 9시즌이 기준이었다. 이후 2005년까지 150일, 2006년부터 145일로 바뀌었고 2006년 이후 처음 현역 등록한 선수는 등록일수가 기준이다. 4년제 졸업 특례는 4년간 대학선수 등록 조건이 있다. 2022시즌 종료 후 일반 8시즌, 해당 대졸 7시즌으로 단축했다. 미달 기록은 합산한다. FA 행사 뒤 또는 규약상 해당 국외 진출 선수의 복귀 등록 뒤 4시즌인 경우를 별도 취급한다.
4. 2009년 히어로즈 구제 대상 전준호 외야수 91511과 정상 신규 자격 전준호 투수 94364를 구분했다. 2012년 SK 이승호 두 명은 1981년생 70820이 9년, 1976년생 99137이 8년이다. 2026년 NC 최원준 66606과 두산 최원준 67263은 각각 8년과 7년이다. 2022년 박병호, 2024년 오승환은 해외 복귀 후 공시상 신규 4년이다. 2008년 최상덕은 2007년 자격 보도와 이듬해 연감의 신규 표기가 충돌하여 구분을 비웠다. 2018년 3명과 2019년 2명의 유지자 인정연수는 원문에 수치가 없다.
5. 현재 프로젝트의 `index.html` 스크립트 순서에서 화면 기동 파일만 제외하고 로컬 Node 22.16.0으로 재확인했다. 26개 시즌 모두 기존 승인 배열 순서·ID 일치, 연도 내 중복 및 승인·미승인·유보의 교집합 0건, 관련 이름 결측 0건, 2010~26년 자격 구분 및 2021~26년 등급 누락 0건, 서건창 공시 이력 검사를 통과했다. 권장 Node 24 실행 파일은 찾지 못했다. 이 검증은 자료 내부 일관성을 평가하며 실제 플레이 및 저장 호환성은 별도 검증 대상이다.

## 연도별 대조표

마지막 세 수치 열은 해당 필드를 확인한 건수다. 유보는 공시 자격 총수에서 제외했다. ‘—’는 미확인 또는 별도 공시가 없음을 뜻한다. 2000년 승인 5명은 [제도 첫해 보도](https://www.donga.com/news/amp/all/19991111/7484086/9)를 근거로 이전 이력에만 포함했다.

| 연도 | 자격 | 승인 | 미승인 | 유보 | 구분 | 연수 | 등급 | 근거 |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 2001 | 13 | 6 | 미상 7 | — | — | — | — | [기사1](https://www.donga.com/news/amp/all/20001120/7610599/1) · [기사2](https://www.chosun.com/site/data/html_dir/2000/11/10/2000111070445.html) |
| 2002 | 17 | 4 | 13 | — | — | — | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=421) |
| 2003 | 15 | 4 | 11 | — | — | — | — | [기사1](https://www.khan.co.kr/article/200211151900271/amp) |
| 2004 | 24 | 13 | 11 | — | 5 | 5 | — | [기사1](https://www.imaeil.com/page/view/2003103111015880334) |
| 2005 | 17 | 11 | 6 | — | 17 | — | — | [기사1](https://www.donga.com/news/List/article/all/20041107/8125293/1) |
| 2006 | 21 | 14 | 7 | — | 5 | — | — | [기사1](https://sports.news.nate.com/view/20051024n01679) |
| 2007 | 20 | 12 | 8 | — | 20 | — | — | [기사1](https://www.osen.co.kr/article/G0611030019) · [기사2](https://www.joynews24.com/view/231770) |
| 2008 | 20 | 6 | 14 | — | 19 | 20 | — | [KBO 연감](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2008offica.pdf#page=84) · [기사2](https://www.osen.co.kr/article/G0711070014) |
| 2009 | 27 | 11 | 16 | — | 18 | — | — | [기사1](https://www.nocutnews.co.kr/news/515045) · [기사2](https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01157846586602768) · [기사3](https://www.gnmaeil.com/news/articleView.html?idxno=114616&replyAll=&reply_sc_order_by=C) · [기사4](https://sports.donga.com/article/all/20081109/5124703/1) |
| 2010 | 27 | 8 | 19 | — | 27 | — | — | [연합1](https://www.yna.co.kr/view/AKR20091029040700007) · [기사2](https://www.joynews24.com/view/453823) |
| 2011 | 18 | 4 | 14 | — | 18 | — | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=3855) · [기사2](https://joynews24.com/view/wrlted/523765) |
| 2012 | 28 | 17 | 11 | — | 28 | 28 | — | [연합1](https://www.yna.co.kr/amp/view/AKR20111105030300007) · [기사2](https://www.joynews24.com/view/wrlted/615954) · [연합3](https://www.yna.co.kr/view/AKR20111105030300007) |
| 2013 | 21 | 11 | 10 | — | 21 | — | — | [연합1](https://www.yna.co.kr/view/AKR20121106047200007) · [기사2](https://www.sportschosun.com/baseball/2012-11-06/201211060100037070002806) |
| 2014 | 21 | 16 | 5 | — | 21 | 21 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=5303) · [연합2](https://www.yna.co.kr/view/AKR20131109025000007) |
| 2015 | 21 | 19 | 2 | — | 21 | 21 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=5778) · [연합2](https://www.yna.co.kr/amp/view/AKR20141119069300007) |
| 2016 | 24 | 22 | 2 | — | 24 | 24 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=6130) · [연합2](https://www.yna.co.kr/view/AKR20151121023900007) |
| 2017 | 18 | 15 | 3 | — | 18 | 18 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=6454) · [기사2](https://www.inews24.com/view/990292) |
| 2018 | 22 | 18 | 4 | — | 22 | 19 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=6840) · [기사2](https://www.kyeonggi.com/article/201711070952642) |
| 2019 | 22 | 15 | 7 | — | 22 | 20 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7235) · [기사2](https://www.xportsnews.com/article/1044878) |
| 2020 | 24 | 19 | 5 | — | 24 | 24 | — | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7598) · [기사2](https://www.newsis.com/view/NISX20191103_0000818008) |
| 2021 | 25 | 16 | 9 | — | 25 | 25 | 25 | [연합1](https://www.yna.co.kr/view/AKR20201125033500007) · [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7923) |
| 2022 | 19 | 14 | 5 | — | 19 | 19 | 19 | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8215) · [연합2](https://www.yna.co.kr/view/AKR20211122065100007) · [연합3](https://www.yna.co.kr/view/AKR20211125087600007) · [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8218) |
| 2023 | 40 | 21 | 19 | — | 40 | 40 | 40 | [기사1](https://www.news1.kr/sports/baseball/4866252) · [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8556) |
| 2024 | 34 | 19 | 15 | — | 34 | 34 | 34 | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=9883) · [기사2](https://www.ftimes.kr/news/articleView.html?idxno=23730) · [기사3](https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01321846635806048) · [기사4](https://www.sportsworldi.com/newsView/20231115524277) |
| 2025 | 30 | 20 | 10 | 11 | 30 | 30 | 30 | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10294) · [기사2](https://sports.khan.co.kr/article/202411051040003) · [연합3](https://www.yna.co.kr/view/AKR20241101058451007) · [연합4](https://www.yna.co.kr/view/AKR20241101058452007) · [연합5](https://www.yna.co.kr/view/AKR20241105058751007) |
| 2026 | 30 | 21 | 9 | 14 | 30 | 30 | 30 | [KBO](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11753) · [연합2](https://www.yna.co.kr/amp/view/AKR20251108033251007) · [기사3](https://www.sportsseoul.com/news/read/1560573) · [연합4](https://www.yna.co.kr/view/AKR20251105081700007) |
| 전체 | 598 | 356 | 235 확인 | 25 | 508 | 378 | 178 | 2001년 7건 별도 |
