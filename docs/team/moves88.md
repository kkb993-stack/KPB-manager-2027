# 8.7 추가 개막 전 이동 검증

검사 기준은 1666784의 `audit-82/87/public/dynasty8` 사본이다. 기존 `opening88.md`의 확정 표는 그대로 두었다. 그 표 밖에 있던 이종범, 박재홍, 서재응, 최희섭, 유희관은 이듬해 개막 전까지 의사 결정 범위를 늘려 따로 확인했다. 2001~2026년의 모든 거래를 복원한 명부가 아니다.

## 표본과 의미

실제 지명 우선, 한화 선택, 고정 FA 설정, 매년 시드 1로 새로 시작했다. 실제 스크립트 순서에 따라 앱 자동 실행 직전까지 로드하고 `initial(true)`, `delegateDraft()`, 전 구단 `lineup82(t)` 순으로 확인했다. 영입·시즌 진행 전의 15,398개 구단 보유 자리는 처음 조사한 행과 전부 같았다. 원소속이 있는 `S.free`를 따로 조회했다. 사용자 저장과 제품 파일은 변경하지 않았다.

|추가 사례|1군|1군 밖 보유|FA 대기|합계|
|---|---:|---:|---:|---:|
|은퇴|36|0|1|37|
|국내 소속 이동|61|22|0|83|
|해외 계약|0|0|10|10|
|합계|97|22|11|130|

이 수치는 **실제 개막과 다른 사례**의 개수다. 겨울의 지명·FA 협상 시점부터 실제 개막일까지 일어난 선택도 포함한다. 같은 선수가 다른 해에 기록될 수 있다. 시즌 기록이 없거나 최종 기록 팀이 다르다는 이유만으로 은퇴·이적을 인정하지 않았다. 은퇴 발표, 구단별 이적 연혁, 입단 보도, 코치 전환 자료를 추가로 대조했다.

- `audit-82/moves88.json`은 연도와 문자열 선수 번호를 합쳐 한 사건을 식별한다. `year`는 해당 개막 시즌이며 `from`은 실제 원구단이다. `retire`의 `to`는 null, `abroad`는 해외 구단명, `trade`는 게임의 구단 약호다. 국내 이동에는 교환, 2차 드래프트, 방출 후 계약과 퓨처스 FA가 포함된다. 다른 선수와 현금을 포함한 계약 전문을 복원하지 않았다.
- `HT`는 해태·KIA, `SK`는 SK·SSG, `HD`는 현대, `WO`는 히어로즈다. `SS`는 삼성, `BE`는 두산, `HH`는 한화, `LT`는 롯데다. 배치 열은 구단과 게임이 정한 역할이다. ‘보유’는 1군 밖이다. FA 대기는 구단 1군이나 보유 명단 수에 더하지 않았다.
- 실제 지명 우선 모드에서 실재 개막을 어디까지 따를지는 설계 결정이다. 분기 후 사용자 계약이나 이미 진행 중인 시즌에 이 목록을 소급 적용하지 않는다. 연도별 거래 한쪽만 복원된 경우에도 역사적인 모든 대가가 그대로 오간 것으로 해석할 수 없다.

## 은퇴 확인과 발표 시점

[이종범의 7번 영구결번](https://www.yna.co.kr/view/AKR20120404059400007)은 2012년 3월 말 선수 본인의 은퇴 결정과 구분한다. 2015년 기준 류택현·현재윤은 LG에서 선수 생활을 마쳤으나 게임의 신생팀 보충 후 KT에 배치됐다. 두 선수는 명단 생성 시점에 따라 소속이 달라질 수 있다. 정명원은 2000년에 은퇴했고 [2001년 4월 별도 은퇴식](https://www.ajunews.com/view/20111103000241)을 치렀다.

|시작 연도|ID|선수|원소속 → 행선지|시드 1 배치|판단 근거|
|---|---|---|---|---|---|
|2001|89351|정명원|HD → 은퇴|HD 벤치|[2000년 은퇴. 2001년은 은퇴식](https://sports.donga.com/sports/article/all/20120307/44597730/3)|
|2005|93147|이상훈|SK → 은퇴|SK MR|[2004.06 SK 은퇴. 롯데 동명이인 90851 제외](https://www.khan.co.kr/article/200406022256451/amp)|
|2007|95712|강인권|BE → 은퇴|BE 벤치|[2006년 은퇴 후 2007년 코치](https://www.joongang.co.kr/article/25204111)|
|2008|94528|주형광|LT → 은퇴|LT LR|[2007.11 선수 생활 마감](https://www.chosun.com/site/data/html_dir/2007/11/22/2007112201161.html)|
|2009|92301|정민태|HT → 은퇴|HT 벤치|[2008.07 KIA 은퇴](https://www.edaily.co.kr/news/read?mediaCodeNo=258&newsId=01331686586472552)|
|2009|92508|염종석|LT → 은퇴|LT LR|[2008.12 은퇴. 2009년은 은퇴식](https://joynews24.com/view/376285)|
|2010|90419|김동수|WO → 은퇴|WO C|[2009.10 은퇴 후 1군 배터리코치](https://sports.khan.co.kr/article/200910142249523)|
|2012|93607|이종범|HT → 은퇴|HT 벤치|[2012.03.31 개막 1주 전 확정](https://www.yna.co.kr/view/AKR20120331039300007)|
|2013|96362|박재홍|SK → 은퇴|SK 벤치|[2013.01 확정](https://www.yna.co.kr/view/AKR20130124220351007)|
|2013|98330|김수경|WO → 은퇴|WO MR|[2012.10 넥센 불펜코치. 이후 독립구단 이력과 구분](https://www.yna.co.kr/view/AKR20121018165300007)|
|2015|70612|김상훈|HT → 은퇴|HT 벤치|[2014.07 KIA 은퇴](https://www.yna.co.kr/view/AKR20140722135600007)|
|2015|72427|현재윤|LG → 은퇴|KT C|[2014.12 LG 은퇴. 게임만 KT로 차출](https://www.yna.co.kr/amp/view/AKR20141229123200007)|
|2015|94228|류택현|LG → 은퇴|KT MR|[2015년 개막 전 LG 코치. 게임만 KT로 차출](https://www.chosun.com/site/data/html_dir/2015/03/25/2015032501747.html)|
|2016|77623|최희섭|HT → 은퇴|HT 1B|[2015시즌 후 은퇴. 2016년 5월은 합동 은퇴식](https://www.yna.co.kr/view/AKR20160515051552007)|
|2016|78640|서재응|HT → 은퇴|HT SP|[2015시즌 후 은퇴. 2016년 5월은 합동 은퇴식](https://www.yna.co.kr/view/AKR20160515051552007)|
|2016|96610|장성호|KT → 은퇴|KT 1B|[2015.12 KT 은퇴](https://www.yna.co.kr/view/AKR20151207136700007)|
|2017|73228|전병두|SK → 은퇴|SK SP|[2016년 은퇴 경기](https://www.yna.co.kr/view/AKR20161008051500007)|
|2018|97336|최영필|HT → 은퇴|HT MR|[2017.06 은퇴 의사 및 웨이버 공시](https://www.yna.co.kr/view/AKR20170609152551007)|
|2019|72466|조동찬|SS → 은퇴|SS 2B|[2018년 은퇴 후 삼성 코치](https://www.starnewskorea.com/sports/2019/02/20/2019021915251331217)|
|2019|73339|이종욱|NC → 은퇴|NC 벤치|[2018년 은퇴 후 NC 코치](https://www.yna.co.kr/view/AKR20181024140400007)|
|2019|99606|정성훈|HT → 은퇴|HT 벤치|[2018시즌 종료 후 KIA 은퇴](https://www.slist.kr/news/articleView.html?idxno=54742)|
|2020|71118|이동현|LG → 은퇴|LG MR|[2019년 LG 은퇴](https://www.yna.co.kr/view/AKR20190929033300007)|
|2020|73213|손시헌|NC → 은퇴|NC 벤치|[2019년 은퇴 후 NC 코치](https://www.yna.co.kr/view/AKR20191030049000007)|
|2020|74846|박정권|SK → 은퇴|SK 1B|[2019시즌 종료 후 2군 타격코치](https://www.yna.co.kr/amp/view/AKR20191027006900007)|
|2021|73342|이택근|WO → 은퇴|WO 벤치|[2021년 개막 전 은퇴 확인](https://www.mt.co.kr/sports/2021/03/10/2021031008014684456)|
|2021|74838|윤희상|SK → 은퇴|SK MR|[2020년 SK 은퇴](https://www.yna.co.kr/view/AKR20201027103200007)|
|2021|76858|박희수|SK → 은퇴|SK MR|[2020.12 상무 코치 전환](https://www.yna.co.kr/view/AKR20201227009500007)|
|2021|77463|채태인|SK → 은퇴|SK 1B|[2021년 개막 전 은퇴 확인](https://www.osen.co.kr/article/G1111510287)|
|2022|71184|이성우|LG → 은퇴|LG 벤치|[2021년 은퇴 후 LG 코치](https://www.yna.co.kr/view/AKR20211231048300007)|
|2022|73136|이성열|HH → 은퇴|HH 벤치|[2021년 시즌 중 은퇴](https://www.yna.co.kr/view/AKR20210828035400007)|
|2022|74359|오주원|WO → 은퇴|WO LR|[2021년 키움 은퇴](https://www.yna.co.kr/amp/view/AKR20211026172500007)|
|2022|78217|김용의|LG → 은퇴|LG 1B|[2021년 은퇴 선언 및 보류명단 제외](https://www.yna.co.kr/view/AKR20211130154700007)|
|2022|78813|모창민|NC → 은퇴|NC 벤치|[2021.04 은퇴 결정](https://www.yna.co.kr/view/AKR20210428019900007)|
|2022|79229|유희관|BE → 은퇴|BE SP|[2022.01 두산 은퇴 발표](https://www.yna.co.kr/view/AKR20220118120800007)|
|2023|76329|이현승|BE → 은퇴|BE LR|[2022.10 두산 은퇴 수용](https://www.yna.co.kr/view/AKR20221009018500007)|
|2024|79150|정주현|LG → 은퇴|LG 1B|[2024년 개막 전 코치 전환 확인](https://www.yna.co.kr/amp/view/AKR20240322078700007)|

### FA 승인 후 은퇴

|시작 연도|ID|선수|원소속 → 행선지|시드 1 배치|판단 근거|
|---|---|---|---|---|---|
|2026|76313|황재균|KT → 은퇴|KT FA 시장|[2025년 12월 19일 은퇴 발표. FA 승인 후 결정](https://www.yna.co.kr/view/AKR20251219095900007)|

KT 황재균은 2026년 FA 협상 가능 선수다. 실제 은퇴는 2025년 12월 결정이므로 겨울 시작부터 현역 은퇴 확정으로 간주하면 FA 선택에 영향을 준다.

## 원소속 FA 시장에서 확인한 해외 계약

전원 게임에서 원소속 FA 대기자다. 이들은 ‘해외에 나갔는데 팀 라인업에 남아 있음’ 사례에서 제외해야 한다. 실제 해외 계약을 재현할 때는 시장·재계약·국내 보상 처리와 중복되지 않도록 분리해야 한다. 이후 복귀까지 막는 영구 은퇴 판정은 부적절하다.

|시작 연도|ID|선수|원소속 → 행선지|시드 1 배치|판단 근거|
|---|---|---|---|---|---|
|2004|95436|이승엽|SS → 지바 롯데|SS FA 시장|[2003.12 일본 롯데 계약](https://www.yna.co.kr/view/AKR20031216001300073)|
|2007|97109|이병규|LG → 주니치|LG FA 시장|[일본 계약. 2007 LG CF 76100은 별도 선수](https://www.yna.co.kr/view/AKR20100108048000007)|
|2009|98259|이혜천|BE → 야쿠르트|BE FA 시장|[2008년 11월 입단 발표](https://www.yna.co.kr/view/AKR20081127197000007)|
|2010|70756|이범호|HH → 소프트뱅크|HH FA 시장|[2009년 FA 후 일본 진출](https://www.yna.co.kr/view/AKR20091119182600007)|
|2010|71752|김태균|HH → 지바 롯데|HH FA 시장|[2009년 FA 후 일본 진출](https://www.yna.co.kr/view/AKR20091113110500007)|
|2012|71564|이대호|LT → 오릭스|LT FA 시장|[2011년 FA 후 일본 진출](https://www.yna.co.kr/amp/view/AKR20111205170551007)|
|2014|75620|윤석민|HT → 볼티모어|HT FA 시장|[2014년 2월 계약. 74215와 구별](https://www.mlb.com/news/orioles-sign-rhp-suk-min-yoon-to-a-three-year-contract/c-67869628)|
|2016|76290|김현수|BE → 볼티모어|BE FA 시장|[두산 출신. 2002년 삼성 김현수 72442와 구별](https://www.mlb.com/news/orioles-sign-of-hyun-soo-kim-to-two-year-contract/c-160325592)|
|2017|76313|황재균|LT → 샌프란시스코|LT FA 시장|[2017년 1월 마이너 계약](https://www.mlb.com/amp/news/jae-gyun-hwang-signs-minors-deal-with-giants-c214199682.html)|
|2021|77637|양현종|HT → 텍사스|HT FA 시장|[2021년 2월 마이너 계약](https://www.mlb.com/press-release/press-release-rangers-announce-three-signings-six-spring-training-invitations)|

## 국내 구단 이동

2005년 김건한은 [당시 등록명 김희걸](https://www.kukinews.com/article/view/kuk201406260256)로 KIA에 이적했다. 2010년 히어로즈 관련 거래는 [KBO 승인 보도](https://www.yna.co.kr/view/AKR20091230192600007)도 대조했다. 2014년 넥센으로 간 내야수 윤석민(74215)과 미국 진출 투수 윤석민(75620)은 별개다. 2016년 삼성에 이적한 김대우(61365)는 롯데 김대우(78536)와 다르다.

|시작 연도|ID|선수|원소속 → 행선지|시드 1 배치|판단 근거|
|---|---|---|---|---|---|
|2001|70615|강영식|HT → SS|HT 보유|[2001.03.21 해태·삼성 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2001|91470|신동주|SS → HT|SS LF|[2001.03.21 해태·삼성 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2002|70434|이용훈|SS → SK|SS SP|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2002|90213|김상진|SS → SK|SS SP|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2002|90419|김동수|SS → SK|SS 벤치|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2002|91803|김기태|SS → SK|SS 보유|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2002|92401|김태한|SS → SK|SS MR|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2002|96441|정경배|SS → SK|SS 2B|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2002|97815|오상민|SK → SS|SK CL|[2001.12 삼성·SK 트레이드. 국내 선수만](https://www.khan.co.kr/article/200112162255501/amp)|
|2003|90419|김동수|SK → HD|SK C|[2003.01.05 현대와 계약. SK 보유로 생성](https://www.chosun.com/site/data/html_dir/2003/01/05/2003010570088.html?outputType=amp)|
|2003|95235|진필중|BE → HT|BE CL|[2003.01.16 두산·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2003|96138|손혁|HT → BE|HT SP|[2003.01.16 두산·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2003|96362|박재홍|HD → HT|HD CF|[2003.01.15 현대·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2003|97644|김창희|HT → BE|HT 보유|[2003.01.16 두산·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2003|99606|정성훈|HT → HD|HT 3B|[2003.01.15 현대·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2004|90315|권준헌|HD → HH|HD SU|[2003.12.05 현대·한화 교환](https://www.seoul.co.kr/news/2003/12/06/20031206023003)|
|2004|92306|황윤성|HT → BE|HT 보유|[2003.12.11 두산·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2004|93147|이상훈|LG → SK|LG CL|[2004.01 LG·SK 교환. 동명이인 두산 90851 제외](https://www.domin.co.kr/news/articleView.html?idxno=517848)|
|2004|95114|심재학|BE → HT|BE RF|[2003.12.11 두산·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2004|96761|송지만|HH → HD|HH RF|[2003.12.05 현대·한화 교환](https://www.seoul.co.kr/news/2003/12/06/20031206023003)|
|2005|71851|김건한|SK → HT|SK MR|[2004.12 SK·KIA 교환. 당시 김희걸](https://news.sbs.co.kr/news/endPage.do?news_id=N0311696516)|
|2005|74163|이용규|LG → HT|LG 보유|[2004.11.02 LG·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2005|90695|홍현우|LG → HT|LG 보유|[2004.11.02 LG·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2005|95601|이원식|HT → LG|HT 보유|[2004.11.02 LG·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2005|96362|박재홍|HT → SK|HT RF|[2004.12 SK·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2005|98661|소소경|HT → LG|HT 보유|[2004.11.02 LG·KIA 교환](https://tigers.co.kr/history/media?medianum=0301)|
|2006|70224|강봉규|BE → SS|BE 벤치|[2006.03.29 삼성·두산 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2006|98420|강동우|SS → BE|SS RF|[2006.03.29 삼성·두산 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2007|70615|강영식|SS → LT|SS MR|[2006.11.22 삼성·롯데 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2007|71504|신명철|LT → SS|LT 보유|[2006.11.22 삼성·롯데 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2010|73342|이택근|WO → LG|WO CF|[2009.12.30 히어로즈·LG·두산 거래](https://www.yna.co.kr/view/AKR20091230192600007)|
|2010|75258|금민철|BE → WO|BE SP|[2009.12.30 히어로즈·LG·두산 거래](https://www.yna.co.kr/view/AKR20091230192600007)|
|2010|75464|박성훈|SS → WO|SS 보유|[2009.12.30 삼성·히어로즈 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2010|76329|이현승|WO → BE|WO SP|[2009.12.30 히어로즈·LG·두산 거래](https://www.yna.co.kr/view/AKR20091230192600007)|
|2010|76355|장원삼|WO → SS|WO SP|[2009.12.30 삼성·히어로즈 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2010|76430|김상수|SS → WO|SS 보유|[2009.12.30 삼성·히어로즈 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2011|73543|박정준|LT → WO|LT 벤치|[2010.12.20 넥센·롯데 교환](https://www.yna.co.kr/view/AKR20101220138100007)|
|2011|79349|고원준|WO → LT|WO SP|[2010.12.20 넥센·롯데 교환](https://www.yna.co.kr/view/AKR20101220138100007)|
|2011|97541|이정훈|LT → WO|LT MR|[2010.12.20 넥센·롯데 교환](https://www.yna.co.kr/view/AKR20101220138100007)|
|2013|72456|손주인|SS → LG|SS 벤치|[2012.12.14 LG·삼성 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2013|74158|김태완|LG → SS|LG 벤치|[2012.12.14 LG·삼성 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2014|71347|장민석|WO → BE|WO 보유|[2013.11.26 두산·넥센 교환. 윤석민은 내야수](https://www.yna.co.kr/amp/view/AKR20131126106100007)|
|2014|72303|김민우|WO → HT|WO 벤치|[2013.11.22 2차 드래프트](https://www.yna.co.kr/view/AKR20131122141451007)|
|2014|74215|윤석민|BE → WO|BE 벤치|[2013.11.26 두산·넥센 교환. 윤석민은 내야수](https://www.yna.co.kr/amp/view/AKR20131126106100007)|
|2014|98259|이혜천|BE → NC|BE 보유|[2013.11.22 2차 드래프트](https://www.yna.co.kr/view/AKR20131122141451007)|
|2014|99507|임재철|BE → LG|BE 벤치|[2013.11.22 2차 드래프트](https://www.yna.co.kr/view/AKR20131122141451007)|
|2016|61365|김대우|WO → SS|WO MR|[2016.03.22 삼성·넥센 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2016|73241|정재훈|LT → BE|LT SU|[2015.11.27 2차 드래프트](https://www.yna.co.kr/amp/view/AKR20151127085052007)|
|2016|77463|채태인|SS → WO|SS 1B|[2016.03.22 삼성·넥센 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2016|79356|박헌도|WO → LT|WO RF|[2015.11.27 2차 드래프트](https://www.yna.co.kr/amp/view/AKR20151127085052007)|
|2016|99810|이진영|LG → KT|LG RF|[2015.11.27 2차 드래프트](https://www.yna.co.kr/amp/view/AKR20151127085052007)|
|2018|64266|이성곤|BE → SS|BE 벤치|[2017.11.22 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2018|72456|손주인|LG → SS|LG 2B|[2017.11.22 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2018|99606|정성훈|LG → HT|LG 1B|[2018.01 방출 뒤 KIA 계약](https://www.yna.co.kr/view/AKR20180329183800007)|
|2019|61353|고종욱|WO → SK|WO LF|[2018.12.07 삼각 트레이드](https://www.yna.co.kr/view/AKR20181207096200007)|
|2019|66838|김동엽|SK → SS|SK 벤치|[2018.12.07 삼각 트레이드](https://www.samsunglions.com/history/stat_6_6.asp)|
|2019|79456|이지영|SS → WO|SS DH|[2018.12.07 삼각 트레이드](https://www.samsunglions.com/history/stat_6_6.asp)|
|2020|64657|박준태|HT → WO|HT RF|[2020.01.28 키움·KIA 교환](https://www.yna.co.kr/view/AKR20200128152600007)|
|2020|75808|정근우|HH → LG|HH 1B|[2019.11.20 2차 드래프트](https://www.yna.co.kr/view/AKR20191120118551007)|
|2020|77318|장시환|LT → HH|LT SP|[2019.11.21 한화·롯데 교환](https://www.yna.co.kr/amp/view/AKR20191121055400007)|
|2020|77463|채태인|LT → SK|LT 벤치|[2019.11.20 2차 드래프트](https://www.yna.co.kr/view/AKR20191120118551007)|
|2020|79334|장영석|WO → HT|WO 3B|[2020.01.28 키움·KIA 교환](https://www.yna.co.kr/view/AKR20200128152600007)|
|2021|63248|함덕주|BE → LG|BE MR|[2021.03.25 LG·두산 교환](https://www.yna.co.kr/view/AKR20210325152851007)|
|2021|64153|양석환|LG → BE|LG 3B|[2021.03.25 LG·두산 교환](https://www.yna.co.kr/view/AKR20210325152851007)|
|2021|69104|남호|LG → BE|LG SP|[2021.03.25 LG·두산 교환](https://www.yna.co.kr/view/AKR20210325152851007)|
|2021|74163|이용규|HH → WO|HH CF|[2020.11 방출 후 키움 계약](https://www.yna.co.kr/view/AKR20201110057200007)|
|2022|60288|김응민|SS → NC|SS 벤치|[2021.12.13 삼성·NC 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2022|61411|심창민|SS → NC|SS MR|[2021.12.13 삼성·NC 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2022|69453|이학주|SS → LT|SS 보유|[2022.01.24 삼성·롯데 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2022|78122|김태군|NC → SS|NC 벤치|[2021.12.13 삼성·NC 교환](https://www.samsunglions.com/history/stat_6_6.asp)|
|2023|61666|한승혁|HT → HH|HT SP|[2022.11 KIA·한화 교환](https://www.yna.co.kr/view/AKR20221110122800007)|
|2023|69645|장지수|HT → HH|HT 보유|[2022.11 KIA·한화 교환](https://www.yna.co.kr/view/AKR20221110122800007)|
|2023|69727|변우혁|HH → HT|HH 보유|[2022.11 KIA·한화 교환](https://www.yna.co.kr/view/AKR20221110122800007)|
|2023|78135|이형종|LG → WO|LG 벤치|[2022.11 퓨처스 FA 계약](https://www.yna.co.kr/view/AKR20221124088700007)|
|2024|62146|최성훈|LG → SS|LG 보유|[2023.11.22 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2024|65586|전병우|WO → SS|WO 보유|[2023.11.22 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2026|61643|홍건희|BE → HT|BE MR|[2026.01.21 두산 퇴단 뒤 KIA 계약](https://www.yna.co.kr/view/AKR20260121082951007)|
|2026|62244|박세혁|NC → SS|NC 보유|[2025.11.25 삼성·NC 트레이드](https://www.samsunglions.com/history/stat_6_6.asp)|
|2026|62754|임기영|HT → SS|HT 보유|[2025.11.19 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2026|63202|장승현|BE → SS|BE 보유|[2025.11.19 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2026|66451|최충연|SS → LT|SS 보유|[2025.11.19 2차 드래프트](https://www.samsunglions.com/history/stat_6_6.asp)|
|2026|78168|서건창|HT → WO|HT LF|[2026.01.16 방출 후 키움 복귀](https://www.yna.co.kr/view/AKR20260116128300007)|
|2026|78224|김재환|BE → SK|BE LF|[2025.12.05 방출 후 SSG 계약](https://www.yna.co.kr/view/AKR20251205117400007)|

## 보류와 반례

- [2026년 한승혁 61666의 KT행](https://www.yna.co.kr/view/AKR20251128081900007)은 강백호의 한화 FA 계약에 따른 보상이다. 실제 새 게임에서는 한화 SU로 배치됐고 강백호의 FA 계약은 미결정이었다. 보상과 연계해 판단해야 하므로 이동 JSON에서 제외했다.
- [2001년 이동수·양현석](https://www.chosun.com/site/data/html_dir/2001/05/30/2001053070463.html), [2002년 조경환·윤재국](https://www.khan.co.kr/article/200207211848031/amp), [2026년 박계범](https://www.yna.co.kr/amp/view/AKR20260506167000007), [2026년 하주석](https://www.yna.co.kr/view/AKR20260723192800007?input=1195m)은 정규시즌 도중 이동했다. 시즌 말 팀을 자동 적용하면 오히려 개막일 소속이 잘못된다.
- [2005년 김현욱](https://www.yeongnam.com/web/view.php?key=20050523.010191045510001)은 5월에 은퇴를 결정했다. 2005년 1군 정규시즌 기록이 없다는 사실로 전년도에 은퇴 처리할 수 없다. 박충식은 [2003년 KIA 은퇴 보도](https://www.sportschosun.com/baseball/2018-07-24/201807250100226430017206)가 있지만 2003년 개막 전까지 결정됐다는 근거를 찾지 못해 보류했다.
- 신생 구단의 특별 지명·차출은 별도 검토 영역이다. 이번 표에는 선수 은퇴와 일반 2차 드래프트·국내 계약에 대해 확인한 사건만 포함했다.
