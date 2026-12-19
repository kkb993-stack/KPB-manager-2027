# 8.6 국내 FA 계약 원장과 지명 검증

2026년 12월 19일 UTC 기준 · [8.5 공개판 0922e86](https://github.com/kkb993-stack/KPB-manager-2027/commit/0922e8623805d97b180653f740acf413315152ba)과 8.6 작업본을 대조했다.

## 수록 기준

[계약 데이터](../../public/dynasty8/contracts86.js)는 **2001~2026년 26시즌 승인 356건 중 국내 계약 335건(94.1%), 고유 ID 263개**다. [2001~24 승인 명단](faHistory85.md)과 [2025년 KBO 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10297), [2026년 KBO 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11762)에서 시작했다. 최근 두 해는 41건 중 39건(95.1%)을 수록했다. 자료에서 공개된 개별 계약 사실을 ID별로 재구성했다. 기사나 연감의 원본 파일을 게임에 넣지 않았다.

- 연도는 계약을 맺은 날짜가 속한 달력 연도와 다를 수 있다. 2025년 11월~2026년 2월의 2026시즌 FA는 2026으로 넣었다. 구단·등록명·생년과 이전 시즌 기록을 확인한 뒤 승인 연도와 KBO ID를 함께 키로 쓴다. 기존 FA를 다시 취득한 경우 연도별로 따로 센다.
- 각 값은 `[등록명, 총액에 대응하는 계약 연수, 발표 총액(억원)]`이다. 계약금, 전 기간 연봉, 공개된 옵션을 합친 명목 총액을 썼다. 조건부 연장까지 포함한 금액은 연수도 최장으로 맞췄다. 구단이 발표한 최대액에 별도 추정치를 가산하지 않았다. 연봉·보장액·실수령액·경쟁균형세 산정액으로 그대로 쓸 수 없다. 보상금이나 보상선수 가치도 제외했다.
- 대상은 그해 승인자 본인의 국내 FA 계약이다. FA 권리 행사 뒤 해외행, 미계약, 은퇴 등 21건은 숫자 0을 채우지 않고 키를 뺐다. 포스팅, 외국인, 퓨처스 FA, 비FA 다년 계약, 별도 해외 복귀도 집계에서 제외했다. 사인 앤드 트레이드는 첫 FA 계약을 체결한 팀에 기록했다. 이후 이적은 별도 사건이다.
- 실제 계약을 신규 시작 때 가격 참고치로 쓸 경우 승인자와 시대만 맞추고, 가상 커리어에서 해당 가격·이적팀·향후 FA 자격을 강제하지 않는다. 특히 임금 상승과 공시 방식의 변화 때문에 26시즌 전체를 같은 가격표로 보기 어렵다.

## 2025·26 승인자 전원 대조

선수명을 누르면 계약 또는 은퇴 근거로 이동한다. 세부 금액은 억원 단위로 계약금 + 연봉 합계 + 옵션 순이다. 보장액만 공개됐거나 세부 조건이 제한된 경우에는 항목을 나누지 않았다. 조건부 연차에 해당하는 연봉은 지급이 확정되지 않을 수 있다. 팀은 게임 내부 약어로 적었다. HT는 KIA, BE는 두산, WO는 키움, SK는 SSG, LT는 롯데, HH는 한화, SS는 삼성이다.

### 2026년

| 선수 | ID | 원소속 → 계약팀 | 기간 | 총액 | 세부 금액 또는 사유 |
|---|---|---|---:|---:|---|
| [김현수](https://www.ktwiz.co.kr/media/wizpress/197571) | 76290 | LG → KT | 3 | 50 | 30 + 20 + 0 |
| [박해민](https://www.lg.co.kr/media/release/29619) | 62415 | LG | 4 | 65 | 35 + 25 + 5 |
| [김범수](https://tigers.co.kr/contents/press/1036305) | 65769 | HH → HT | 3 | 20 | 5 + 12 + 3 |
| [손아섭](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=516749) | 77532 | HH | 1 | 1 | 총액만 반영 |
| [김태훈](https://isplus.com/article/view/isp202512180047) | 62360 | SS | 3+1 | 20 | 6 + 12 + 2 |
| [이승현](https://isplus.com/article/view/isp202512180047) | 60146 | SS | 2 | 6 | 2 + 3 + 1 |
| [강민호](https://www.samsunglions.com/intro/intro02.asp?act=view&idx=1017170&keyword=FA&page=26&search=) | 74540 | SS | 2 | 20 | 10 + 6 + 4 |
| [최원준](https://www.koreabaseball.com/MediaNews/News/Interview/View.aspx?bdSe=61140) | 66606 | NC → KT | 4 | 48 | 22 + 20 + 6 |
| [강백호](https://www.xportsnews.com/article/2080844) | 68050 | KT → HH | 4 | 100 | 50 + 30 + 20 |
| [장성우](https://biz.chosun.com/sports/baseball/2026/01/20/ME4TKMZXMVQWIZLBHBRDCYZWMU/?outputType=amp) | 78548 | KT | 2 | 16 | 8 + 6 + 2 |
| [황재균](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=515760) | 76313 | KT | — | — | 협상 중 은퇴 |
| [김상수](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=515855) | 76430 | LT | 1 | 3 | 총액만 반영 |
| [양현종](https://www.sportschosun.com/baseball/2026-11-04/202611040100027690002787) | 77637 | HT | 2+1 | 45 | 계약금 10, 연봉·인센티브 합계 35 |
| [이준영](https://www.xportsnews.com/article/2081564) | 65665 | HT | 3 | 12 | 3 + 6 + 3 |
| [조상우](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=516054) | 63342 | HT | 2 | 15 | 5 + 8 + 2 |
| [한승택](https://www.koreadaily.com/article/20261103144222045) | 63722 | HT → KT | 4 | 10 | 2 + 6 + 2 |
| [박찬호](https://www.newsis.com/view/NISX20251118_0003407135) | 64646 | HT → BE | 4 | 80 | 50 + 28 + 2 |
| [최형우](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=515424) | 72443 | HT → SS | 2 | 26 | 최대 총액만 반영 |
| [이영하](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=515209) | 66291 | BE | 4 | 52 | 23 + 23 + 6 |
| [최원준](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=515212) | 67263 | BE | 4 | 38 | 18 + 16 + 4 |
| [조수행](https://www.khan.co.kr/article/202511181541011) | 66209 | BE | 4 | 16 | 6 + 8 + 2 |

최원준은 NC 출신 외야수와 두산 투수를 분리했다. 삼성 이승현은 우완 60146이다. 롯데 김상수는 이후 [김태혁으로 개명한 투수](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=551295)로 KT 내야수와 다르다. [1월 말 19건](https://biz.chosun.com/sports/baseball/2026/01/26/GJQWCZTFGRRDANLGMVRTIYZSMM/?outputType=amp)과 손아섭 최종 계약을 더해 총 643억원이다.

### 2025년

| 선수 | ID | 원소속 → 계약팀 | 기간 | 총액 | 세부 금액 또는 사유 |
|---|---|---|---:|---:|---|
| [임기영](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=470314) | 62754 | HT | 3 | 15 | 3 + 9 + 3 |
| [장현식](https://www.xportsnews.com/article/1928081) | 63950 | HT → LG | 4 | 52 | 16 + 36 + 0 |
| [서건창](https://www.xportsnews.com/article/1948810) | 78168 | HT | 1+1 | 5 | 1 + 2.4 + 1.6 |
| [류지혁](https://www.samsunglions.com/m/intro/intro02.asp?act=mview&idx=1016889) | 62234 | SS | 4 | 26 | 3 + 17 + 6 |
| [김헌곤](https://www.samsunglions.com/intro/intro02.asp?act=view&idx=1016882&keyword=FA&page=1&search=subject) | 61404 | SS | 2 | 6 | 2 + 2 + 2 |
| [최원태](https://www.samsunglions.com/intro/intro02.asp?act=view&idx=1016888&keyword=&page=14&search=) | 65320 | LG → SS | 4 | 70 | 24 + 34 + 12 |
| [김강률](https://www.hansbiz.co.kr/news/articleView.html?idxno=725592) | 77263 | BE → LG | 3+1 | 14 | 5 + 9, 연장 조건부 |
| [허경민](https://www.ktwiz.co.kr/media/wizpress/190985) | 79240 | BE → KT | 4 | 40 | 16 + 18 + 6 |
| [엄상백](https://www.koreabaseball.com/MediaNews/News/Interview/View.aspx?bdSe=58254) | 65056 | KT → HH | 4 | 78 | 34 + 32.5 + 11.5 |
| [우규민](https://www.xportsnews.com/article/1928081) | 73117 | KT | 2 | 7 | 2 + 4 + 1 |
| [심우준](https://www.koreabaseball.com/MediaNews/News/Interview/View.aspx?bdSe=58254) | 64006 | KT → HH | 4 | 50 | 24 + 18 + 8 |
| [노경은](https://www.shinsegaegroupnewsroom.com/ssg-landers-holdwang-no-kyung/) | 73211 | SK | 2+1 | 25 | 3 + 13 + 9 |
| [최정](https://www.chosun.com/sports/baseball/2024/11/06/QVH4NA4ZIPUQSBQPDE5HKZGVXI/) | 75847 | SK | 4 | 110 | 30 + 80 + 0 |
| [구승민](https://www.newsis.com/view/NISX20241110_0002953335) | 63543 | LT | 2+2 | 21 | 3 + 12 + 6 |
| [김원중](https://www.xportsnews.com/article/1928081) | 62528 | LT | 4 | 54 | 보장 44, 인센티브 10 |
| [하주석](https://www.xportsnews.com/article/1948810) | 62700 | HH | 1 | 1.1 | 보장 0.9, 옵션 0.2 |
| [이용찬](https://www.xportsnews.com/article/1954718) | 77211 | NC | 2+1 | 10 | 계약금 1, 보장 3, 옵션 6 |
| [임정호](https://www.osen.co.kr/article/G1112465359) | 63959 | NC | 3 | 12 | 3 + 6 + 3 |
| [김성욱](https://www.koreabaseball.com/medianews/news/breakingnews/View.aspx?bdSe=58272) | 62934 | NC | 2 | 3 | 0.5 + 2 + 0.5 |
| [문성현](https://www.starnewskorea.com/sports/2026/07/16/2026071613095487791) | 60336 | WO | — | — | 미계약 후 은퇴 |

임정호는 [김성욱 계약을 전한 후속 기사](https://www.koreabaseball.com/medianews/news/breakingnews/View.aspx?bdSe=58272)에 옵션 2억으로 적혀 합계가 11억원이 된다. [계약 당일 발표](https://www.mt.co.kr/sports/2024/11/28/2024112816464692895)와 [별도 보도](https://www.osen.co.kr/article/G1112465359)의 옵션 3억원을 채택했다. 2023~26년 합계 803.15억, 605.5억, 599.1억, 643억은 [연도별 결산 보도](https://www.kmib.co.kr/article/20261213501074)와 모두 일치한다. 결산 기사의 연도는 FA 시장이 개장한 해라 게임 시즌 연도보다 하나 작다.

## 연도별 모집단과 출처

연감 번호는 KBO 2020 연감 PDF의 페이지다. 과거 금액과 기간은 공개된 연감 표기를 우선했다. 연도별 합계에는 해당 시작 연도의 승인자 중 위 기준을 충족한 선수만 포함된다.

| 시즌 | 승인 | 국내 계약 | 명목 합계(억원) | 제외 선수 | 기간·금액 근거 |
|---|---:|---:|---:|---|---|
| 2001 | 6 | 6 | 58.68 | — | [연감 102](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=102) · [연감 103](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=103) |
| 2002 | 4 | 4 | 63.20 | — | [연감 102](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=102) |
| 2003 | 4 | 4 | 44.00 | — | [연감 102](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=102) |
| 2004 | 13 | 12 | 201.70 | 이승엽 | [연감 102](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=102) |
| 2005 | 11 | 11 | 202.96 | — | [연감 102](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=102) |
| 2006 | 14 | 14 | 186.80 | — | [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) · [연감 102](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=102) · [박재홍](https://www.chosun.com/site/data/html_dir/2006/01/06/2006010670093.html) |
| 2007 | 12 | 9 | 113.60 | 이병규·차명주·노장진 | [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) · [김수경](https://www.chosun.com/site/data/html_dir/2007/01/15/2007011500804.html) |
| 2008 | 6 | 6 | 92.20 | — | [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) |
| 2009 | 11 | 10 | 52.19 | 이혜천 | [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) |
| 2010 | 8 | 6 | 31.75 | 이범호·김태균 | [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) |
| 2011 | 4 | 2 | 51.00 | 최영필·이도형 | [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) |
| 2012 | 17 | 16 | 261.50 | 이대호 | [연감 100](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=100) · [연감 101](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=101) |
| 2013 | 11 | 11 | 242.60 | — | [연감 100](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=100) |
| 2014 | 16 | 15 | 523.50 | 윤석민 | [연감 100](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=100) |
| 2015 | 19 | 19 | 630.60 | — | [연감 99](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=99) · [연감 100](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=100) |
| 2016 | 22 | 21 | 766.20 | 김현수 | [연감 99](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=99) |
| 2017 | 15 | 13 | 553.00 | 황재균·용덕한 | [연감 99](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=99) |
| 2018 | 18 | 17 | 428.05 | 이우민 | [연감 98](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=98) · [연감 99](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=99) |
| 2019 | 15 | 14 | 490.00 | 노경은 | [연감 98](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=98) |
| 2020 | 19 | 18 | 390.20 | 손승락 | [연감 98](https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2020_%EC%97%B0%EA%B0%90.pdf#page=98) |
| 2021 | 16 | 15 | 446.50 | 양현종 | [잔류·이적](https://osen.co.kr/article/G1111504053) · [김상수·차우찬](https://www.mt.co.kr/sports/2021/02/13/202102130008770946O) · [이용찬](https://www.sportschosun.com/baseball/2021-08-24/202108250100181080011619) · [유희관](https://www.sportschosun.com/baseball/2021-02-16/202102170100113660007524) · [김용의](https://www.lg.co.kr/media/release/22777) · [이대호](https://www.hankyung.com/article/202101297676H) · [삼성](https://www.samsunglions.com/history/stat_6_4.asp) |
| 2022 | 14 | 14 | 886.00 | — | [기간·금액](https://sports.news.nate.com/view/20220105n31266) · [승인자 기준](https://www.news1.kr/amp/sports/baseball/4545548) · [삼성](https://www.samsunglions.com/history/stat_6_4.asp) |
| 2023 | 21 | 20 | 803.15 | 강윤구 | [시장 결산](https://www.news1.kr/sports/baseball/4998684) · [포수 2명](https://www.chosun.com/sports/baseball/2022/11/21/QLNNQ46Z6JYJ5WBYVY5M7FYLZU/) · [채은성](https://www.sportschosun.com/baseball/2022-11-22/202211230100165170021655) · [박민우](https://www.sportschosun.com/baseball/2022-11-23/202211230100179030023102) · [박세혁](https://www.starnewskorea.com/sports/2022/11/24/2022112411014497765) · [정찬헌](https://heroesbaseball.co.kr/story/heroesNews/view.do?num=21261) · [이재학](https://www.mt.co.kr/sports/2022/12/16/2022121610003487210) · [권희동](https://www.chosun.com/sports/baseball/2023/02/27/JWUMPQB4VPJSDJEXTNSEFGVHIM/) · [김상수](https://www.sportschosun.com/baseball/2022-11-24/202211240100187690024252) · [오태곤](https://www.shinsegaegroupnewsroom.com/ssg-landers-fa-otaegon-contract/) · [김진성](https://www.lg.co.kr/media/release/25656) · [신본기](https://www.osen.co.kr/article/G1112022858) · [원종현](https://m.heroesbaseball.co.kr/mobile/story/heroesNews/view.do?num=21113) · [장시환](https://www.xportsnews.com/article/1657002) |
| 2024 | 19 | 19 | 605.50 | — | [1~16호](https://www.xportsnews.com/article/1814773) · [김민성·홍건희](https://www.mt.co.kr/sports/2024/01/26/2024012615554324677) · [주권](https://www.sportschosun.com/baseball/2024-01-26/202401260100178830024761) · [마감](https://www.mt.co.kr/sports/2024/01/27/2024012709554494329) |
| 2025 | 20 | 19 | 599.10 | 문성현 | [연말 정리](https://biz.chosun.com/sports/baseball/2025/01/17/7F5RSYO27TLKVB7XL6SQPDQO7Q/?outputType=amp) |
| 2026 | 21 | 20 | 643.00 | 황재균 | [손아섭 전 19건](https://biz.chosun.com/sports/baseball/2026/01/26/GJQWCZTFGRRDANLGMVRTIYZSMM/?outputType=amp) |

### 예외 처리

- 2006년 박재홍은 두 구간이 각각 15억원인 2+2년 계약이다. [당시 발표](https://www.chosun.com/site/data/html_dir/2006/01/06/2006010670093.html)에 따라 최대 30억원으로 기록했다. 반대로 2007년 김수경은 [1+2년 중 첫해 금액만 공개](https://www.chosun.com/site/data/html_dir/2007/01/15/2007011500804.html)돼 1년 5억으로 기록했다. 연장 2년은 금액과 기간 합계에 모두 더하지 않았다.
- 2009·10년 한 해짜리 공시 금액은 연감대로 기록했다. 비공식 이면 계약 규모는 추정하지 않았다. 2012년 송신영은 3년 13억원 외에 액수 비공개 옵션이 있어 공개분만 반영했다. 2012년 SK 이승호는 1976년생 99137과 1981년생 70820의 서로 다른 계약이다.
- 2019년 미계약 노경은은 [다음 겨울 롯데와 2년 11억](https://sports.khan.co.kr/article/201911041646003)에 계약했다. 2020년 신규 승인자가 아니어서 2019·20년 모두 계약 키를 넣지 않았다. 이 사례를 포함한 연감의 2020년 인원과 1건 차이 난다.
- 해외행은 2004 이승엽, 2007 이병규, 2009 이혜천, 2010 이범호·김태균, 2012 이대호, 2014 윤석민, 2016 김현수, 2017 황재균, 2021 양현종이다. 이들과 미계약·은퇴한 11건을 분리했다. 2022년에는 [해외 복귀 양현종 103억원까지 더한 기사](https://sports.news.nate.com/view/20220105n31266)의 989억과 달리 14명 886억원이다.
- 2023년 강윤구는 이듬해 기사에 [강리호](https://www.news1.kr/sports/baseball/4998684)로 표기되기도 한다. 2024년 이지영 및 김민성 등 계약 직후 이적한 선수는 국내 FA 계약액을 한 번만 센다.

## 연령별 표본

등급제가 공통으로 적용된 2021~26년 국내 계약 107건을 비교했다. 나이는 시작 연도에서 생년을 뺀 게임 기준이다. 연령별 보상 규정을 판단할 때 쓰는 공시일 기준 만 나이와 다르다. 총액 중위수와 선수별 총액을 각자의 계약 기간으로 나눈 값의 중위수를 따로 계산했다. 기간은 산술평균이다.

| 시즌 나이 | 계약 수 | 평균 기간(년) | 총액 중위수(억) | 연평균액 중위수(억) |
|---|---:|---:|---:|---:|
| 29 이하 | 7 | 4.00 | 52 | 13 |
| 30~32 | 24 | 4.08 | 41 | 9.75 |
| 33~35 | 42 | 3.57 | 23 | 8.38 |
| 36~38 | 27 | 2.74 | 10 | 3.50 |
| 39 이상 | 7 | 2.14 | 22 | 10 |

30~38세 구간에서는 나이가 많아질수록 계약 기간이 짧아지고 총액 중위수가 내려갔다. 39세 이상에는 현역을 유지하고 FA 계약까지 성사된 소수의 베테랑만 남는다. 이 집단의 연평균액 반등을 일반적인 고령 선수의 임금 상승 근거로 삼을 수 없다. 기량·포지션·등급·시대의 영향을 따로 통제하지 않았고 동일인이 여러 번 포함된다.

## 자격과 해외 진출

- 2001년 시즌 개막 전 시장은 10시즌이었다. [2001년 10월 말 변경](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=426)으로 9시즌이 됐다. [2011년 첫 이사회](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=3886)에서 4년제 대졸 국내 FA를 8시즌으로 줄이고 당시 해외 FA는 9시즌을 유지했다. [2022시즌 종료 후](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7651)부터 기본 8시즌, 4년제 대학 졸업 및 대학선수 등록 4년 요건을 갖춘 경우 7시즌이다. 과거 대졸자의 해외 FA에 일반 기준을 쓰던 예외는 이때 삭제됐다.
- [KBO 규약 제162조](https://6ptotvmi5753.edge.naverncp.com/KBO_FILE/ebook/pdf/2025_%EC%95%BC%EA%B5%AC%EA%B7%9C%EC%95%BD.pdf#page=94)는 2005년까지 150일, 2006년부터 145일의 정규시즌 현역 등록을 기준으로 둔다. 2006년 이후 처음 현역 등록한 선수는 등록 일수 기준만 쓴다. 그 이전은 시기별로 타자 경기 수·투수 규정 이닝의 3분의 2 경로도 있었다. [제163~164조](https://6ptotvmi5753.edge.naverncp.com/KBO_FILE/ebook/pdf/2025_%EC%95%BC%EA%B5%AC%EA%B7%9C%EC%95%BD.pdf#page=95)에 따라 미달 시즌 기록은 합산하며, FA 행사 또는 제104조에 따른 해외 진출 후 국내 복귀 시 등록 뒤 인정 4시즌을 채워 재취득한다. 다년 계약이나 연장 옵션으로 계약이 남으면 종료 연도까지 자격이 유보된다. [제166조](https://6ptotvmi5753.edge.naverncp.com/KBO_FILE/ebook/pdf/2025_%EC%95%BC%EA%B5%AC%EA%B7%9C%EC%95%BD.pdf#page=96)의 승인 신청 절차도 있으므로 자격 보유자 전부가 시장에 나오지는 않는다.
- [등급별 보상](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=7923)은 신규 FA의 구단·리그 연봉 순위를 보되 만 35세 이상 신규 FA는 C다. 두 번째 FA는 원칙적으로 B이고 첫 FA가 C면 C를 유지한다. 세 번째 이상은 C다. A는 직전 연봉 200%와 보호 20인 외 선수 1명 또는 300%, B는 100%와 보호 25인 외 1명 또는 200%, C는 150%다. 이 금액은 계약 총액과 별도다.
- [제104조](https://6ptotvmi5753.edge.naverncp.com/KBO_FILE/ebook/pdf/2025_%EC%95%BC%EA%B5%AC%EA%B7%9C%EC%95%BD.pdf#page=72)에 따른 외국 프로구단 양도는 최초 등록 후 7시즌 이상, 구단의 결정과 총재 사전 승인, 구단당 연 1명이다. [김혜성 포스팅 공시](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10320)의 MLB 협상 기간은 고지 다음 날부터 30일이고 계약 시 원소속 구단에 이적료가 지급된다. 과거 협정 전체에 같은 협상 기간을 소급하지 않는다. 국내 등록 없이 해외에 먼저 진출한 신인은 같은 문서 제107조의 적용 요건과 2년 대기 규정을 별도 검토해야 한다.
- 위 내용은 공개 규약과 당시 공시를 기준으로 정리했다. 개인별 등록 말소일·대표팀 일수·해외 경력 예외까지 소급 복원한 자료는 아니다.

## 상위 지명 교차 확인

연도마다 1라운드의 첫 지명, 2023~25년은 1~3순위, 2026년은 1~10순위를 확인했다. 총 41명 모두 기록 페이지의 연도·지명 순번·ID와 일치한다. 지역 1차와 2차가 병행되던 시기에는 표에서 **2차 1라운드**를 비교했다. 신생 구단 우선 지명과 지역 1차를 전체 순번으로 환산하지 않았다. [2023년부터는 11라운드 전면 지명](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8496)이다.

2001년 [김희걸 지명 보도](https://www.imaeil.com/page/view/2000061600145240574)는 이후 등록명 김건한과 연결한다. 2026년 10순위 박한결은 원래 KIA 차례지만 [지명권 양수](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11672)로 키움이 지명했다. 8.5의 원본 배열과 `engine.js`의 지명권 처리, [별도 ID 대조표](../dynasty8/ROOKIES-2026.md)를 함께 확인했다. 아래 기록은 실제 지명 사건이고 게임을 진행한 뒤 팀별 선택이나 선수 성장까지 고정하지 않는다.

| 시즌 | 지명 순서별 선수와 KBO ID |
|---|---|
| 2001 | [김희걸 71851](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=71851) |
| 2002 | [제춘모 72801](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=72801) |
| 2003 | [김대우 78536](https://www.koreabaseball.com/record/Player/PitcherDetail/Total.aspx?playerId=78536) |
| 2004 | [김수화 74529](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=74529) |
| 2005 | [조정훈 75537](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=75537) |
| 2006 | [나승현 76529](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=76529) |
| 2007 | [양현종 77637](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77637) |
| 2008 | [정찬헌 78148](https://www.koreabaseball.com/record/Player/PitcherDetail/Basic.aspx?playerId=78148) |
| 2009 | [안치홍 79608](https://www.koreabaseball.com/record/Player/HitterDetail/Basic.aspx?playerId=79608) |
| 2010 | [신정락 60140](https://www.koreabaseball.com/record/Player/PitcherDetail/Basic.aspx?playerId=60140) |
| 2011 | [유창식 61715](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=61715) |
| 2012 | [하주석 62700](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=62700) |
| 2013 | [조상우 63342](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=63342) |
| 2014 | [배재환 64995](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=64995) |
| 2015 | [김민우 65764](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=65764) |
| 2016 | [남태혁 66052](https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66052) |
| 2017 | [이정현 67048](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67048) |
| 2018 | [강백호 68050](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=68050) |
| 2019 | [이대은 67008](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=67008) |
| 2020 | [정구범 50995](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50995) |
| 2021 | [김진욱 51516](https://www.koreabaseball.com/record/Player/PitcherDetail/Total.aspx?playerId=51516) |
| 2022 | [박준영 52731](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=52731) |
| 2023 | [김서현 53754](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=53754) · [윤영철 53613](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=53613) · [김민석 53554](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53554) |
| 2024 | [황준서 54729](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=54729) · [김택연 54263](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=54263) · [전미르 54561](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=54561) |
| 2025 | [정현우 55313](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55313) · [정우주 55743](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55743) · [배찬승 55455](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55455) |
| 2026 | [박준현 56318](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56318) · [신재인 56909](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56909) · [오재원 56754](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56754) · [신동건 56567](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56567) · [김민준 56840](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56840) · [박지훈 56066](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56066) · [김주오 56266](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56266) · [양우진 56165](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56165) · [이호범 56441](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=56441) · [박한결 56304](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=56304) |

## 재현

저장소 루트에서 `node scripts/dynasty8-contracts86.cjs`로 원장·명단·ID·원소속 기록, 시즌별 건수와 총액, 연령별 요약을 검사한다. Node 22.16.0에서 8.6 작업본의 HTML 순서로 스크립트를 읽고 저장 데이터 접근 없이 통과했다. 직전 팀 원장에 기록이 없는 보완 2건은 2001 김기태와 2009 김재현이다. 시뮬레이션의 계약 가격 분포나 기존 저장 호환성은 이 데이터 검사에서 판정하지 않는다.

`node scripts/dynasty8-contracts86.cjs --opening`은 첫 시장 연결도 검사한다. 17시 29분 UTC 작업본의 실제 HTML 순서로 `agency86.js`까지 로드하고 UI 부팅과 저장을 제외했다. 시드 86부터 난수를 이어 사용하며 삼성으로 매 시즌을 각각 새로 시작했다. 최초 시장의 356명 중 335명이 기준 계약에 연결됐고 연수·최대액·연평균액 비교 오류는 0건이었다. 각 선수 검사 중 경력 배열에 한 시즌 이력을 임시로 넣으면 356건 모두 과거 계약 참조가 해제됐다. 실제 시즌을 진행한 저장·복원 검사는 별도다.
