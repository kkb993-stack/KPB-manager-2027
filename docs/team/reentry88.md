# 8.8 해외 복귀와 해외 출신 최초 합류

2001년부터 2026년까지의 국내 선수 기록에서 40명 41건을 대조했다. 최향남의 두 복귀는 별건이다. `audit-82/reentry88.json`은 조사용이며 일괄 생성 명단으로 쓰지 않는다. 연도는 한국에서 계약 효력이 생긴 시즌, 구단은 그때의 코드다. 비시즌 계약은 다음 시즌으로 넣었다. 실제 1군 출장, 지명권 취득, 귀국과 구분했다. HT는 해태·KIA, BE는 OB·두산, WO는 히어로즈, SK는 SK·SSG다. 원장 ID에 달린 링크는 KBO 개인 기록이다.

## 실제 경로와 검사

- `public/dynasty8/index.html` 순서로 앱 초기화만 제외하고 메모리 VM에서 2001년 한화, 첫해 실제 지명 우선, 자동 지명으로 시작했다. 현역·자유계약·은퇴·해외 상태, 지명 키와 `events83`가 연결한 ID를 대조했다. 신원은 `people`의 ID·이름·연도·팀으로 확인하고 동명이인은 분리했다. 원본 세이브를 열거나 제품 코드를 바꾸지 않았다.
- 2001년 시작과 연도별 지명에서 별도 경로가 필요한 후보는 아래 14명과 특별지명 5명이다. 작업 중 추가된 `arrivals88.js`를 따로 검증했다. 2001년 자동 지명 뒤 2002~26년의 `addWinterClass88()`만 차례로 실행하고 2008년에 현대 팀 키를 WO로 넘겼다. 19명 전원이 해당 시즌에 합류했다. 김일엽과 신성현은 육성 계약으로 들어갔다. 이 검사는 합류 함수 격리 검사라 실제 26시즌 경기·재계약·저장 검증을 대신할 수 없다.
- 이 중 18명은 계약 구단도 같았다. 고지행은 [한화에서 삼성으로 2003-04-25 이적한 구단 기록](https://www.samsunglions.com/history/stat_6_6.asp) 때문에 첫 1군 원장은 삼성이다. 2003 신규 시작 VM에서도 삼성으로 등장한다. 개막 소속과 첫 출장 소속을 구분해야 하며 가상 이력에 트레이드를 강제하지 않는다.
- `openingPool87`은 신규 시작 기준이다. 연도별 합류와 동시에 추가 생성하면 중복된다. 기존 지명, 해외 체류·은퇴, 자유계약, `S.used`, 로컬 지명 키와 `sourceId`를 먼저 본다. 계약일이 4~8월인 선수의 개막 전 합류는 시즌 단위 단순화다.
- 41건 중 같은 해 그 팀 1군 기록이 없는 건은 김일엽, 고지행, 최향남의 두 번째 복귀, 오승환이다. 이일의·김진유·김영화는 로컬 야구공작소 선수 명부의 ID, 출생연도, 자유선발 구단과 계약 연도를 대조했다. [동시대 교포 선수 보도](https://www.mk.co.kr/news/all/2978779)도 참조했다. 경기 원장에 없는 [롯데 김용강](https://sports.news.nate.com/view/20051226n06209)과 [한신 출신 SK 김대유](https://www.chosun.com/site/data/html_dir/2010/11/30/2010113001037.html)는 보류했다. 후자를 1991년생 60337과 합치면 안 된다.

## 우선권과 직접 계약, 육성과 교포 입단

|한국 시즌|선수와 ID|구단|구분|경로와 시점|근거|
|---|---|---|---|---|---|
|2002|정민철 [92704](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=92704)|HH|return|한화 → 요미우리 → 한화. 2년 뒤 원소속 복귀, 2002-01-21 발표.|[보도·발표](https://www.seoul.co.kr/news/2002/01/22/20020122017005)|
|2002|이상훈 [93147](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93147)|LG|return|LG → 주니치 → 미국 → LG. 2002-04-25 계약. 두산 동명이인 90851도 1971년생.|[보도·발표](https://www.seoul.co.kr/news/2002/04/26/20020426019007)|
|2002|이일의 72195|LG|diaspora|다이에에서 투수→외야수 전향. 2002년 초 두산 테스트 후 LG 추천 입단. 03-28 보도.|[보도·발표](https://www.chosun.com/site/data/html_dir/2002/03/28/2002032870226.html)|
|2003|조진호 [73830](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=73830)|SK|rights|1998 쌍방울 1차 지명 → 보스턴 산하 포터킷 → 지명권 승계 SK. 2002-08-04 합의 발표, 08-20 귀국.|[보도·발표](https://www.chosun.com/site/data/html_dir/2002/08/04/2002080470239.html)|
|2003|김진유 73168|LG|diaspora|일본 히로시마 NKK 실업팀 → LG. 2003-02-27 계약. 교포 직접 영입.|[보도·발표](https://www.mk.co.kr/news/all/3009330)|
|2003|고지행 [73732](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=73732)|HH|diaspora|다카야마 도모유키. 한신 → 2003-01-05 한화 훈련 보도 → 04-25 삼성 트레이드. 1군 원장 첫 구단은 삼성.|[보도·발표](https://www.mk.co.kr/news/all/2965182)|
|2003|김영화 73540|LT|diaspora|일본 프로 출신 교포 포수. 2003-01-10 롯데 계약. 같은 날 외국인 투수 모리와 구분.|[보도·발표](https://news.sbs.co.kr/news/endPage.do?news_id=N0311352807)|
|2005|조성민 [75799](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=75799)|HH|undrafted|요미우리 은퇴, 2003·04 지명 불발 뒤 2005-05-05 한화 계약. 직후 훈련, 후반기 출장 목표.|[보도·발표](https://www.khan.co.kr/article/200505051807481)|
|2007|김일엽 [78543](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=78543)|LT|development|필라델피아 산하 → 유예기간·지명 불발 → 2007-01-04 롯데 신고 계약 발표, 2008 첫 1군. 삼성 옛 권리 소멸.|[보도·발표](https://www.osen.co.kr/article/G0701040027)|
|2008|서재응 [78640](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=78640)|HT|rights|1996 해태 고졸 우선지명 → 미국 → 2007-12-07 KIA 계약.|[보도·발표](https://sports.khan.co.kr/article/200712071822243)|
|2008|김선우 [78232](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=78232)|BE|rights|1996 OB 고졸 우선지명 → 미국 → 2008-01-10 두산 계약. KIA 김선우 51604와 분리.|[보도·발표](https://www.chosun.com/site/data/html_dir/2008/01/10/2008011000681.html)|
|2009|강병수 [79720](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79720)|HH|diaspora|오오하라 헤이슈. 야쿠르트 → 한화. 2008-12-17 계약 발표.|[보도·발표](https://www.yna.co.kr/view/AKR20081217038000007)|
|2012|박찬호 [62761](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=62761)|HH|exception11|미국 → 일본 오릭스 → 한화. 2011-12-13 KBO 이사회 별건 특례, 12-20 입단. KIA 박찬호 64646과 분리.|[보도·발표](https://www.yna.co.kr/view/AKR20111220045300007)|
|2015|신성현 [64086](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=64086)|HH|development|히로시마 → 고양 원더스 → 국내 신인지명 불발 → 한화 육성. 2015-05-27 정식 등록, 05-30 1군 데뷔.|[보도·발표](https://www.yna.co.kr/view/AKR20150610197351007)|

[해외 복귀 절차 정리](https://m.ytn.co.kr/news_view.amp.php?param=1401_201107260610779338)와 [조진호 귀국 보도](https://www.khan.co.kr/article/200208201834311)를 함께 확인했다. 서재응·김선우는 1996년 2차 우선 지명권이 있었고, 조진호는 1998년 쌍방울의 권리를 SK가 이어받았다. 김일엽은 기존 고졸 우선지명 효력이 사라지고 국내 지명 불발 뒤 신고선수로 입단했다. [박찬호의 별도 이사회 허가](https://www.fnnews.com/news/201112131204294723)는 2007년과 같은 조건을 적용한 2011년 별도 결정이다.

## 2007년 해외 진출자 특별지명

[회의 예고와 규정](https://www.osen.co.kr/article/G0703300045)에 따르면 1999년 이후 해외 진출 5년이 지난 7명이 대상이었다. KIA는 [김병현보다 최희섭을 우선](https://www.khan.co.kr/article/200703291812061)했고 롯데는 [이승학 대신 송승준을 선택](https://sports.khan.co.kr/article/200704052144543)했다. 2007-04-02 [나머지 6구단의 추첨 결과](https://www.seoul.co.kr/news/newsView.php?id=20070403024001)는 SK, LG, 두산, 삼성, 현대, 한화 순이었다. 한화 차례에는 남은 선수가 없었다. 영구 지명권은 양도할 수 없고 등록 뒤 1년간 트레이드도 금지됐다. [현대에서 넥센으로 넘어간 권리](https://www.hankyung.com/article/2012011898821)는 별도로 기록했다.

|한국 시즌|선수와 ID|구단|구분|경로와 시점|근거|
|---|---|---|---|---|---|
|2007|송승준 [77591](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=77591)|LT|special07|캔자스시티 산하 → 롯데 연고 우선. 2007-03-23 계약 발표.|[보도·발표](https://www.khan.co.kr/article/200703231808341)|
|2007|이승학 [77257](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77257)|BE|special07|필라델피아 산하 → 두산 추첨 3순위. 2007-04-05 계약 발표.|[보도·발표](https://www.khan.co.kr/article/200704051809551)|
|2007|채태인 [77463](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=77463)|SS|special07Existing|보스턴 산하 → 삼성 추첨 4순위. 2007-04-05 계약 발표. 2001년 키 d2001_87 우선.|[보도·발표](https://www.khan.co.kr/article/200704051809551)|
|2007|최희섭 [77623](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77623)|HT|special07|탬파베이 → KIA 연고 우선. 2007-05-10 계약, 05-14 입단식.|[보도·발표](https://www.joynews24.com/view/261895)|
|2012|김병현 [62349](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=62349)|WO|special07|현대 추첨 5순위. 미국·일본 라쿠텐을 거쳐 권리 승계 넥센과 2012-01-18 계약 발표.|[보도·발표](https://www.hankyung.com/article/2012011898821)|
|2013|류제국 [63111](https://www.koreabaseball.com/record/player/pitcherdetail/Basic.aspx?playerId=63111)|LG|special07|미국 → 귀국·병역 → LG 추첨 2순위 권리 행사. 2013-01-30 계약.|[보도·발표](https://www.yna.co.kr/view/AKR20130131104000007)|
|2021|추신수 [51817](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817)|SK|special07Existing|SK 추첨 1순위. 텍사스 이후 2021-02-23 신세계 계약 발표, SSG로 출전. 2001년 키 d2001_3 우선.|[보도·발표](https://www.yna.co.kr/view/AKR20210223094300007)|

[7명 전체의 실제 계약 시점](https://www.yna.co.kr/view/AKR20210223094300007)을 보면 같은 해 합류한 선수는 4명이다. 채태인은 투수로 지명된 뒤 타자로 전향했다. 추신수·채태인은 2001년 로컬 지명 키와 `engine.js`의 기존 복귀 분기가 있으므로 새로 만들지 않는다. 당시 일부 보도의 ‘유제국’은 KBO 등록명 류제국으로 대조했다. 개명으로 단정하지 않았다. 이승학은 필라델피아 산하에서 2006년 뛰었고, 2007년 3월 기사에는 전 양키스로도 나온다. [김병현의 일본 이력](https://www.yna.co.kr/view/AKR20120118091500007)도 대조했다.

[2007 LG 1차 봉중근 77147](https://www.lg.co.kr/media/release/6574), [같은 해 KIA 재지명 권윤민 77632](https://m.ytn.co.kr/news_view.amp.php?param=1401_201107260610779338), [2019 이대은 67008, 이학주 69453, 하재훈 69813, 포수 김성민 69860](https://www.yna.co.kr/view/AKR20180910093252007) 등은 정규 지명 경로다. 2007·2014 두 번 나타나는 정영일 62056도 중복 생성 대상에서 뺐다. 일본 사회인·학교를 거친 뒤 국내 육성으로 들어간 [한두솔](https://www.yna.co.kr/view/AKR20210612034500007)과 [황목치승](https://www.sportschosun.com/baseball/2013-10-02/201310020100029320001606)은 국내 경로 담당 범위로 분리했다.

## 이미 개막 명단 또는 해외 체류 기록에 있는 사례

|한국 시즌|선수와 ID|구단|구분|경로와 시점|근거|
|---|---|---|---|---|---|
|2001|이종범 93607|HT|opening|주니치 → KIA. 2001년 8월 복귀. 2001 시작부터 이미 있음.|[보도·발표](https://sports.news.nate.com/view/20060518n05851)|
|2003|정민태 92301|HD|leaving|현대 → 요미우리 → 현대. 2002-12-16 발표. 2001 출국 행.|[보도·발표](https://www.seoul.co.kr/news/2002/12/17/20021217019004)|
|2006|구대성 93715|HH|leaving|한화 → 오릭스·뉴욕 메츠 → 한화. 2006-03-01 발표. 2001 출국 행.|[보도·발표](https://www.seoul.co.kr/news/sport/2006/03/02/20060302020002)|
|2007|최향남 90687|LT|leaving|KIA 자유계약 → 클리블랜드 산하 → 롯데. 2007-01-19 발표. 2006 출국 행. 원소속팀 강제 금지.|[보도·발표](https://www.osen.co.kr/article/G0701190041)|
|2011|최향남 90687|LT|leavingDiff|롯데 → 미국·일본 독립리그 → 롯데. 2010-12-26 발표. 2009 출국 행은 back 2012. 2011 방출 뒤 KIA 입단은 별개.|[보도·발표](https://www.yna.co.kr/amp/view/AKR20101226049600007)|
|2014|임창용 95657|SS|leaving|삼성 → 야쿠르트·시카고 컵스 → 삼성. 2014-03-26 계약. 2008 출국 행.|[보도·발표](https://www.yna.co.kr/view/AKR20140326183700007)|
|2018|박병호 75125|WO|leaving|넥센 → 미네소타 → 넥센. 2017-11-27 계약 발표. 2016 출국 행.|[보도·발표](https://heroesbaseball.co.kr/story/nexenNews/view.do?num=16455)|
|2019|오승환 75421|SS|leavingDiff|삼성 → 한신·미국 → 삼성. 2019-08-06 계약. 2014 출국 행은 1군 등판이 가능한 2020을 back으로 둠.|[보도·발표](https://www.samsunglions.com/m/intro/intro02.asp?act=mview&idx=824194)|
|2022|김광현 77829|SK|leaving|SK → 세인트루이스 → SSG. 2022-03-08 발표. 2020 출국 행.|[보도·발표](https://www.yna.co.kr/view/AKR20220308042551007)|
|2024|류현진 76715|HH|leaving|한화 → LA 다저스·토론토 → 한화. 2024-02-22 발표. 2013 출국 행.|[보도·발표](https://www.yna.co.kr/view/AKR20240222087451007)|

`opening88.js`의 `leavingBook88`에서 복귀 시즌이 지정된 9건과 대조했다. 7건은 같은 해다. 2011 신규 시작의 최향남과 2019 신규 시작의 오승환은 VM에서 모두 해외 체류 상태였다. 최향남은 [2011 롯데 입단 후 방출](https://imnews.imbc.com/news/2012/sports/article/3072944_31071.html)과 [2012-06-05 KIA 합류](https://www.sportschosun.com/baseball/2012-06-05/201206050100031950002131)가 구분된다. 오승환의 [2020-06-09 복귀 등판](https://www.yna.co.kr/amp/view/AKR20200609184800007)도 2019년 삼성 계약과 별개다.

해외 체류 객체가 이미 있으면 `international86`에서 같은 객체로 복귀한다. 포스팅은 팀 복귀, 그 외는 시장에 나온다. 2001년 시작에서 정민태와 구대성은 이미 해외 상태다. 이후 가상 경력에서 출국하지 않은 선수에게 출국이나 복귀를 강제하지 않는다. `back=0`인 선수는 실제 계약 복귀를 추정하지 않았다.

## 해외 FA 경로 참고 전용

다음 10건은 해외 FA 진출 이후 실제 국내 계약 구단을 대조하는 자료다. 당시 복귀 때의 세부 보상 제도는 각 계약에 따르며, 가상 시즌의 보유권·계약·시장 선택에 우선하지 않는다. 특히 [이범호 보상 사례](https://www.yna.co.kr/view/AKR20110130029300007)와 김현수·황재균처럼 원소속팀과 복귀팀이 다른 경우에 강제 이동을 금한다.

|한국 시즌|선수와 ID|구단|구분|경로와 시점|근거|
|---|---|---|---|---|---|
|2010|이병규 97109|LG|fa|LG → 주니치 → LG. 2010-01-08 발표. 외야수 76100과 분리.|[보도·발표](https://www.yna.co.kr/view/AKR20100108048000007)|
|2011|이혜천 98259|BE|fa|두산 → 야쿠르트 → 두산. 2010-12-08 발표.|[보도·발표](https://www.chosun.com/site/data/html_dir/2010/12/08/2010120800583.html)|
|2011|이범호 70756|HT|fa|한화 → 소프트뱅크 → KIA. 2011-01-27 합의 발표. 한화에 보상.|[보도·발표](https://www.yna.co.kr/view/AKR20110127205400007)|
|2012|이승엽 95436|SS|fa|삼성 → 지바 롯데·요미우리·오릭스 → 삼성. 2011-12-05 발표.|[보도·발표](https://www.yna.co.kr/amp/view/AKR20111205146300007)|
|2012|김태균 71752|HH|fa|한화 → 지바 롯데 → 한화. 2011-12-12 발표. 삼성 출신 김태균 94415와 분리.|[보도·발표](https://www.yna.co.kr/amp/view/AKR20111212033451007)|
|2015|윤석민 75620|HT|fa|KIA → 볼티모어 산하 → KIA. 2015-03-06 발표. 야수 윤석민 74215와 분리.|[보도·발표](https://www.yna.co.kr/view/AKR20150306019600007)|
|2017|이대호 71564|LT|fa|롯데 → 오릭스·소프트뱅크·시애틀 → 롯데. 2017-01-24 발표.|[보도·발표](https://www.yna.co.kr/amp/view/AKR20170124050951007)|
|2018|김현수 [76290](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=76290)|LG|fa|두산 → 볼티모어·필라델피아 → LG. 2017-12-19 계약. 2006 국내 육성 경로 우선.|[보도·발표](https://www.lg.co.kr/media/release/8600)|
|2018|황재균 76313|KT|fa|롯데 → 샌프란시스코 → KT. 2017-11-13 발표.|[보도·발표](https://www.yna.co.kr/view/AKR20171113057100007)|
|2022|양현종 77637|HT|fa|KIA → 텍사스 → KIA. 2021-12-24 발표.|[보도·발표](https://www.yna.co.kr/amp/view/AKR20211224103300007)|

국내 프로 1군 원장과 확인 가능한 계약 보도를 중심으로 한 조사다. 모든 해외 아마추어·독립리그 이력이나 1군 미등판 선수까지 완전 수록했다고 볼 수 없다.
