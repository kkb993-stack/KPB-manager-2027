# 8.8 신생 구단 개막 전 이적 검증

기준은 main `a66b558`과 로컬 8.7의 스크립트 순서다. 독립 연구 범위는 NC의 2013년, KT의 2015년 첫 1군 시즌을 앞두고 타 KBO 구단에서 이동한 국내 선수다. 조사용 자료는 `audit-82/expansion88.json`에 보관한다. 아래 표는 소스나 개별 기사를 다시 읽지 않고도 후보를 검토할 수 있도록 만든 대조표다. 신인 지명, 외국인, 독립·해외 구단에서 온 선수는 별도 검토 대상이다.

## 사용 원칙

- 60건, 59명이다. 황덕균은 두 시점에 모두 합류했다. 1군 참가 연도를 `year`로 썼다. `from`은 이전 KBO 구단이다. 방출과 공백이 있는 경우 직전 시즌에 출전했다는 의미는 없다. `name`은 게임의 현 이름이고 `id`는 다섯 자리 문자열이다. 같은 이름의 다른 선수로 이동시키지 않는다.
- `special`은 기존 팀별 보호선수 외 1인, `secondary`는 2차 드래프트다. 1군 참가 전년 신인 지명과 구분한다. `trade`는 대가 없는 이적도 당시 트레이드 공시를 따른다. `release`는 방출 후 합류, `tryout`은 공개 테스트, `join`은 이전 소속과 합류는 확인했으나 세부 계약 방식이 불분명한 경우다.
- `FA` 5명은 당시 계약 결과를 비교하는 사례다. 이전 구단에서 FA를 신청한 상태로 시장에 남겨야 한다. 게임에서 미리 신생팀에 넣을 경우 내부 FA와 이적 경쟁이 사라진다.
- 권리를 취득한 선수 중 즉시 출전 가능한지가 다른 선수가 있다. **63450 정현, 79453 오정복, 79621 정성철**은 아래 예외를 확인한다. 새 커리어 개막 명단용으로 쓴다. 이미 분기한 커리어의 계약·방출·은퇴 결과를 이 표로 덮으면 안 된다.

## 보호선수 외 특별지명 17명

[NC 2012년 11월 15일 지명](https://www.yna.co.kr/view/AKR20121115183351007), [2013시즌 NC 선수단 배번](https://sports.news.nate.com/view/20121221n18354?mid=n1101), [KT 2014년 11월 28일 지명](https://www.yna.co.kr/view/AKR20141128069352007), [KT 구단 발표 후 기자회견](https://www.yna.co.kr/view/AKR20141218091400007), [2015년 KT 1월 캠프](https://www.inews24.com/view/877370)를 맞췄다. 개막 전 다른 구단에서 받은 선수로 표시한다.

|기존 구단|2013 NC|2015 KT|
|---|---|---|
|삼성 SS|김종호 77454|정현 63450|
|두산 BE|고창성 78248|정대현 60264|
|LG|김태군 78122|배병옥 → 배정대 64166|
|롯데 LT|이승호 70820|용덕한 74223|
|KIA HT|조영훈 75441|이대형 73153|
|한화 HH|송신영 99314|윤근영 75730|
|넥센 WO|이태양 61323|장시환 77318|
|SK|모창민 78813|김상현 70646|
|NC|해당 없음|이성민 63935|

[배정대의 KBO 경력](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=64166)과 퓨처스 2014 LG를 확인했다. 1군 첫 시즌인 2015년 소속만 보면 기존 LG에서 지명된 사실이 빠진다. [정현은 지명 후 상무 입대](https://www.yeongnam.com/web/view.php?key=20141129.010200745100001)했다. 2015~16년 퓨처스 상무 출장 자료를 확인했다. 1군 개막 명단에서 빼고 KT 복귀 권리를 남긴다.

## 2차 드래프트 15명

[2011년 KBO 원문](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=4372), [직전 구단 대조](https://www.fnnews.com/news/201111221518338811), [NC 2012년 캠프](https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01239846599398376), [2013년 KT 8인 보도](https://www.kyeonggi.com/article/201311230542857)에 따른다.

|차례|NC 2011.11|KT 2013.11|
|---|---|---|
|1|WO 조평호 74358|SK 김주원 61894|
|2|BE 이재학 60263|LG 이윤학 63137|
|3|SS 오정복 79453|NC 김용성 → 김건국 76225|
|추가 1|HT 정성철 79621|SS 이준형 62463|
|추가 2|SS 윤영삼 61456|SS 김동명 → 김동욱 77462|
|추가 3|WO 허준 75344|SS 김영환 63448|
|추가 4|SS 문현정 → 문수호 72643|SS 신용승 62468|
|추가 5|해당 없음|WO 김사연 → 김지열 78753|

- [문수호](https://www.sportsseoul.com/news/printP/75000), [김건국](https://www.osen.co.kr/article/G1110529466), [김동욱](https://www.donga.com/news/amp/all/20170223/83019083/9), [김지열](https://www.chosun.com/site/data/html_dir/2018/01/17/2018011700800.html)의 개명 전 이름을 구별했다. 김건국은 초기 두산 시절 이후 NC에서 KT로 이적했다. [KBO 프로필](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76225)의 경력 요약에 NC가 빠지지만 2013년 퓨처스 NC 기록과 본인 인터뷰가 일치한다.
- [김주원](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=61894)은 1991년생 개성고 투수다. 2002년생 NC 내야수와 구분한다. [신용승](https://www.osen.co.kr/article/G1110074569)도 2015 KT 캠프에 참가했다.
- [오정복은 2013년 9월 경찰청 복무를 마쳤다](https://web.donga.com/pdf/pdf_viewer.php?vcid=2013103110W0601#page=1). 2012~13년 경찰, 2014년 NC라는 퓨처스 기록을 확인했다. 정성철은 NC 지명과 2012 캠프는 확인되지만 [이전 퓨처스 출전](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=79621) 이후 2013 배번과 등록은 확인하지 못했다. 두 사람 모두 2013년 개막부터 현역으로 넣지 않는다.

## 트레이드와 자유계약

- [2012년 11월 18일 NC 최초 트레이드](https://www.sportschosun.com/baseball/2012-11-18/201211190100119020009809)에서 WO 임창민 78352, 차화준 75307이 NC로 왔다. 반대 방향으로 이동한 1993년생 NC 김태형 62918은 2013 새 게임에서 넥센 소속이다. 2012년 신인 전원이 NC에 남았다는 가정을 쓰면 중복될 수 있다.
- [2014년 2월 조중근](https://news.sbs.co.kr/news/endPage.do?news_id=N1002230922) 71835는 넥센에서 KT로 무상 트레이드됐다. 방출 요청을 받아들였지만 실제로는 트레이드 형태였다는 원 소속팀 설명을 따랐다.
- [NC 외부 FA](https://sports.donga.com/sports/article/all/20121118/50928215/2)는 SK 이호준 94629 · HT 이현곤 72606이다. [KT 외부 FA](https://www.yna.co.kr/view/AKR20141128098000007)는 LG 박경수 73113 · LT 김사율 99563 · LT 박기혁 70553이다.

## 방출·테스트와 세부 방식 미확정 합류

|시즌|구단별 이전 소속과 선수|근거|
|---|---|---|
|2013|SK 김동건 71806, 한윤기 77853 · BE 황덕균 72261|[트라이아웃 합격](https://www.fnnews.com/news/201109091137386186), [황덕균 두산 이후 공백](https://star.ohmynews.com/NWS_Web/OhmyStar/at_pg.aspx?CNTN_CD=A0002244979)|
|2013|WO 김진성 75867 · LG 원종현 76118 · SK 이상호 60566 · WO 민성기 → 민태호 78366|[김진성 방출 후 테스트](https://www.yna.co.kr/view/AKR20211222115300007), [창단 선수단 인터뷰](https://weekly.chosun.com/news/articleView.html?idxno=4055). 이상호는 롯데 이후 2011년 SK 퓨처스 경기가 있다.|
|2013|LG 이태원 60102 · WO 강병우 75143|[개막 전 캠프](https://www.osen.co.kr/article/G1109528336)|
|2013|HT 박상혁 79657 · HT 이명환 78694|KIA 퓨처스 이후 2012 NC 퓨처스, [2013 NC 배번](https://sports.news.nate.com/view/20121221n18354?mid=n1101). 계약 방식은 미확정이다.|
|2015|SS 신명철 71504 · LT 장성호 96610|[신명철](https://www.yna.co.kr/view/AKR20131205164100007), [장성호](https://www.yna.co.kr/view/AKR20141127052300007)|
|2015|BE 윤도경 78242 · WO 이해창 60343|[윤도경](https://www.sportsworldi.com/newsView/20150203001873), [이해창](https://sports.news.nate.com/view/20160909n03423)|
|2015|LG 김기표 76119 · NC 황덕균 72261|[보류선수 제외](https://www.etoday.co.kr/news/view/1029109), [황덕균의 KT 테스트](https://newstomato.com/ReadNews.aspx?no=457026), [캠프 합류](https://www.inews24.com/view/877370)|
|2015|HH 한윤섭 78762 · SK 최원재 60848 · LG 배우열 79191|[KBO 한윤섭](https://www.koreabaseball.com/Record/Player/HitterDetail/SeasonReg.aspx?playerId=78762), [최원재](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=60848), [배우열](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=79191). 앞의 두 명은 1월 캠프, 배우열은 2014 LG·KT 및 2015 KT 퓨처스 기록이 있다. 계약 방식은 미확정이다.|

이 목록의 목적은 오프시즌 이적 확인이다. 선수별 개막 당일 1군 등록 여부까지 확인하지 않았다. 캠프·퓨처스 참가자는 구단 소속이어도 2군에서 출발할 수 있다. 2013 NC 배번의 김정수는 [KBO 75662](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=75662)와 2012 퓨처스 기록을 확인했으나 과거 소속 표기가 불완전해 이적 목록에서 보류했다.

## 시즌 중 이동을 거꾸로 적용하지 않기

|시점|개막 전과 구분해야 할 사건|
|---|---|
|2013년 4월|[손민한 97571 신고선수 입단](https://www.chosun.com/site/data/html_dir/2013/04/15/2013041501276.html)은 개막 이후다. [넥센 발표](https://heroesbaseball.co.kr/mobile/story/nexenNews/view.do?num=9732)에 따르면 송신영 99314·신재영 62937은 4월 18일 NC에서 넥센으로 이동했다. 지석훈 73306·이창섭 60304·박정준 73543은 이날 NC에 들어왔다.|
|2015년 4월|[이준형 62463](https://www.yna.co.kr/view/AKR20150420117700007)은 20일 KT에서 LG, 박용근 77104·윤요섭 78892는 반대 방향으로 이적했다. [삼성 방출 이후 모상기 76469의 KT 입단](https://www.inews24.com/view/911118)은 29일이다.|
|2015년 5월|[2일 롯데와 KT의 5대4 트레이드](https://www.kmib.co.kr/article/20150502500650) 전까지 박세웅 64021·안중열 64022·이성민 63935·조현우 64047은 KT다. 장성우 78548·윤여운(윤수강) 62537·최대성 74543·이창진 64560·하준호 78517은 롯데다.|
|2015년 6월|[21일 용덕한 74223은 KT에서 NC](https://www.newsis.com/view/NISX20150621_0013742213)로 이동했다. 홍성용 75149·오정복 79453은 같은 날 KT로 합류했다.|

## 검증 결과

- 로컬 8.7에서 `index.html`의 외부 JS를 기재 순서대로 읽고 마지막 `app.js`만 제외했다. 2013 NC와 2015 KT에서 각각 시드 1, `eraChoice=2`, 저장 비활성, `initial(true)` 직후를 검사했다. 신규 NC에 채태인·이종욱, 신규 KT에 임창용·허경민이 배치됨을 재현했다. `expand`의 39명 충원 시 타 구단 전력 순위 기준 차출이 원인이었다.
- `year + id` 중복 0건, 60건 모두 [야구공작소 2022년 2월 프로필 및 퓨처스 자료](farm87.md)와 번호·현재 이름을 대조했다. 특별지명은 두 연도 모두 리그의 기존 구단별로 정확히 1명이다. FA 5명은 `openings85`의 이전 소속·번호·이름과 모두 일치했다.
- 57건은 `master`, 세 건은 `events83`에서 확인했다. 1군 통합 원장에 없는 한윤기 `d2007_32`, 김주원 `d2011_14`, 신용승 `d2012_76`을 새로 만들 때 기존 지명·계약 이력과 충돌하지 않도록 검사한다. 이 자료에서 현재 기량이나 연봉, 계약 연수는 결정하지 않는다.
- 이 문서는 조사와 8.7 재현 결과다. 실제 8.8 적용, 저연령·복무자 처리 및 이어하기 회귀 검증은 총괄·독립 QA 범위다.
