# 8.7 신인 보완 2007~2011년

기준은 원격 main `a66b558`과 로컬 8.7이다. `audit-82/missingS87.json`의 해당 연도 중 이미 연결한 류기훈을 제외한 49행을 확인했다. 21명에게 등록번호와 생년을 연결하고 8명은 지명 키에 생년만 반영했다. 김민곤은 학교만 보완했다. 나머지 19행은 기존 생년 3건, 다른 연도의 등록번호 충돌 6건, 식별 근거 부족 10건이다.

## 대조 방식

야구공작소 프로필과 투수·타자 자료의 로컬 추출본 `yg87-profile.json`, `yg87-arm.json`, `yg87-bat.json`을 지명 당시 학교·구단·순번 및 후속 이력과 비교했다. 연도별 지명 근거는 [2007 연합뉴스](https://www.yna.co.kr/view/AKR20060816124300007), [2008 OSEN](https://sports.news.nate.com/view/20070816n09905?mid=n1007), [2009 OSEN](https://www.osen.co.kr/article/G0808180082), [2010 지명회의 명단](https://gyewoo.org/bbs/board.php?bo_table=site_004&page=21&wr_id=1209), [2011 연합뉴스](https://www.yna.co.kr/view/AKR20100816149100007)다. 프로 입단·재지명은 고교 지명과 구분했다. 아래 번호는 확인한 선수와 연결하는 게임 인덱스다. 원본 기록과 마스터 자료는 게임에 포함하지 않았다.

### 개명과 1군 등록

| 연도·지명 당시 이름 | 연결한 이름·번호 | 검증 |
|---|---|---|
| 2008 민성기 | 민태호 78366 | [현대 2차 3순위 지명과 이후 경력](https://www.chosun.com/site/data/html_dir/2012/03/09/2012030900632.html), [KBO 중앙고·22순위](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=78366), [개명 전 이름](https://mykbostats.com/players/538-Min-Sung-gi-NC-Dinos) |
| 2008 김동현 | 김주현 78413 | [KBO 2009 가이드 100쪽](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009KBO_guide.pdf#page=100), [KBO 선수 조회](https://www.koreabaseball.com/Player/Search.aspx?searchWord=%EA%B9%80%EB%8F%99%ED%98%84). 경남고와 한양대, 1986년 1월 22일, 삼성 5라운드, 2008년 2군 70경기 199타수를 대조했다. 2005년 현대 김동현과 구별했다. |
| 2009 장민제 | 장민재 79764 | [개명 기사](https://sports.donga.com/sports/article/all/20170216/82907659/3), [KBO 한화 3라운드 22순위](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=79764) |
| 2009 배상현 | 배건하 79246 | [덕수고 내야수 지명](https://www.joynews24.com/view/392772), [KBO 덕수고·두산 4라운드 26순위](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=79246). 동일 지명 사건으로 확인했고 개명 날짜는 미확인이다. |
| 2011 백세웅 | 백재엽 61567 | [KBO 광주제일고·롯데 4라운드 28순위](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=61567), [개명 전 이름](https://mykbostats.com/players/1232-Baek-Se-woong-Kia-Tigers) |

위 첫 세 명은 1군 원장의 개명 후 이름, 생년, 첫 기록 연도와 소속도 일치해야 연결한다. 2008년 새 게임에서 민태호와 김주현이 지명 전 별도 선수로 생성되던 문제를 확인했다. 보완 후 두 명 모두 기존 지명 키로 한 번씩 등장하고 2009년 시작 시 1군 원장과 연결된다.

### 나머지 번호 연결

| 연도 | 선수와 확인한 근거 |
|---|---|
| 2007 | [성민규 77670](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77670)은 [상원고 투수 겸 외야수 경험](https://www.imaeil.com/page/view/2006081809462404887)이 있다. 등록된 외야수를 우선하고 투수 육성은 게임상 RP로 열었다. [조성원 78335](https://www.osen.co.kr/article/G0608250035)는 광주일고 포수와 외야를 겸했고 [KBO 가이드 184쪽](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009KBO_guide.pdf#page=184)도 현대 4순위 포수로 기재해 C를 유지했다. |
| 2007 | 김상준 77423은 [삼성 지명 명단](https://www.samsunglions.com/history/stat_6_3.asp)과 연합뉴스의 안산공고 외야수, 2007 삼성 2군 출전과 생년을 비교했다. 프로필의 ‘안상공고’는 오기로 판단했다. 장동웅 61047은 [천안북일고 포수 지명](https://www.yna.co.kr/view/AKR20060816124300007), 고려대·경찰 이력과 [생년월일](https://beffreport.com/player/jangdongung)을 대조했다. 두 번호와 조성원의 번호는 야구공작소 자료 기준이며 KBO 선수 페이지에서 번호를 별도 확인하지 못했다. 장동웅의 학교 표기는 천안북일고로 풀어 썼다. [전준수 61600](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61600)는 광주제일고에서 연세대를 거쳐 2011년 KIA 2군에 출전했다. |
| 2008 | [이상원 64067](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64067)은 [KIA 지명 당시 내야수](https://tigers.co.kr/history/media?medianum=01&year=2000)였고 건국대 이후 KT에서는 외야수였다. [이종선 78304](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=78304)은 배명고·단국대와 [히어로즈 내야수 공시](https://www.joynews24.com/view/366762)를 확인했다. |
| 2009 | [김진솔 63008](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=63008)은 경남고·동아대·경찰·롯데 외야수다. [안우주 63665](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=63665)는 화순고 투수로 지명 후 동국대를 거쳐 KIA에서 뛰었다. |
| 2010 | [강백산 65309](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=65309)은 광주제일고·인하대, [김문홍 60897](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=60897)은 한서고·한성디지털대와 SK 7라운드 56순위, [김경도 64728](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=64728)는 덕수고·고려대, [김건효 64905](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=64905)는 장충고·고려대, [안상민 64059](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64059)은 경남고·동국대로 대조했다. 내·외야 이견은 기존 지명 역할을 유지했다. |
| 2010 | 유재상 63110은 일부 지명표에 인천고 투수로 나오지만 [당시 지역 기사](https://m.joongdo.co.kr/view.php?key=20090817000001594)와 [대학 후속 취재](https://www.inews24.com/view/641121)가 한화 9순위 포수와 부천고·강릉영동대·성균관대 경로를 확인한다. 번호는 야구공작소 LG 2군 기준이다. 김민곤은 구미전자공고로 표기만 보완했다. |
| 2011 | [오태선 61458](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=61458)은 KBO·[삼성 지명 자료](https://www.samsunglions.com/history/stat_6_3.asp)·당시 지명표가 모두 김해고 투수로 일치해 인천고를 정정했다. |

### 생년만 채택한 8건

- [2007 SK 위대한](https://www.kns.tv/news/articleViewAmp.html?idxno=395903)은 부산고 투수로 1987년생이며, [2009 히어로즈 위대한](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009KBO_guide.pdf#page=185)은 경기고·연세대 내야수로 1984년생이다. 후자는 일부 기사에서 이대환으로 나와도 KBO의 9라운드 63순위 기록을 채택했다. 두 선수가 섞인 77844는 양쪽 모두 사용하지 않았다.
- 2007 김경택은 [북일고와 고양 경력 취재](https://www.m-joongang.com/news/serial.html?hosu=201202&month=02&page=60&year=2012)와 지명표로 확인한 1988년생이다. 정윤혁은 [고양 63054](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=63054)와 지명표의 정대욱 77460이 생년월일·학교·직군까지 같다. 번호와 이름은 합치지 않고 공통 생년 1988만 채택했다.
- 2008 심세준은 [본인 인터뷰](https://sports.khan.co.kr/article/202405091401003)와 프로필에 따라 1982년생이며 26세 신인이다. 야구공작소의 네 자리 번호는 쓰지 않았다.
- 2009 곽동성은 야구공작소의 1986년 표기와 [KBO 2009 가이드 184쪽](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009KBO_guide.pdf#page=184)이 충돌한다. 경동고·대불대와 8라운드 59순위가 일치하는 KBO의 1985년을 채택했다. [이성훈](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009KBO_guide.pdf#page=103)은 1989년생 상원고 투수다. 79449에 1999~2001년 등판이 섞여 번호를 제외했고, 단일 기사에 나온 외야수 경로도 추가하지 않았다.
- 2010 최유진은 [KIA 지명 자료](https://tigers.co.kr/history/media?medianum=01&year=2010), [미입단 후 연천 활동](https://mylovekbs.kbs.co.kr/index.html?contents_id=70000000287615&sname=mylovekbs&source=mylovekbs&stype=magazine), [1991년생 외야수 인터뷰](https://www.esquirekorea.co.kr/article/35178)를 대조했다.

## 보류와 회귀 범위

- 유정민 62546, 장동우 63969, 이재곤 77566, 이정윤 66115, 조윤성 64187, 박태원 65093은 다른 지명 연도에서 사용 중이다. 특히 2008 경남고 내야수 이재곤은 2007 경남고 투수와 동일인으로 간주하지 않았다.
- 박윤식·나현수·임경남은 기존 생년을 유지했다. 박종선·이중훈·손재윤·경정수·문준용·오동환·김진영·민정후·임경모·김선민은 생년 또는 프로 등록을 독립적으로 확정하지 못했다.
- `audit-82/node.exe tests/simulation/picksMiddle87.cjs audit-82/86/public/dynasty8`로 시드 24, 실제 index의 app.js 직전까지 실행했다. 29명 신원·나이·지명 구단과 중복, 학교명, 잘못된 외부 키 차단, 성민규의 직접 선택 두 경로와 현장 위임 후 실제 경기, 8.6 저장 3건의 JSON 복원을 검사했다. `farmRoles87.cjs` 기존 14명 및 `dynasty8-audit.cjs --strict`도 통과했다. 브라우저 저장소와 장기 성장 분포는 별도 검증 대상이다.
- 통합 `tests/simulation/farm87.cjs 1 23`은 2015년 석지형의 28세 예외 반영 뒤 다시 실행해 프로필 524개와 2001~2026년 각 한 시즌을 통과했다.
