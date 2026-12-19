# 8.7 구단 엠블럼과 구단 선택

기준은 `a66b558`이다. 총괄 승인으로 `front8.js`의 선택 구단 미리보기에 `crest84(t,yr,true)` 한 곳을 추가했다. 나머지 변경은 `brand84.js`, `badges87.js`, `badges87.css`, `tests/visual/badges87.cjs`에 한정했다. 시작 연도, 단장 정보, 선수 자료, 저장 형식은 건드리지 않았다.

## 적용 범위

- 구단 선택, 미리보기, 이어하기, 단장실, 드래프트, 결산 등은 기존 `crest84`를 공유한다. 로고 옆 팀명을 남기고 장식용 로고는 보조기기에서 제외했다. 화면에 구단명이 없는 곳에 새 버튼이나 장식 행은 추가하지 않았다.
- 현행 10구단은 [LG 트윈스 공식 홈페이지](https://www.lgtwins.com/) 순위표에서 확인한 외부 PNG 주소를 그대로 참조한다. `badges87.js`의 팀별 값은 적용 시작 시즌과 해당 CDN의 고정 파일명이다. [키움](https://heroesbaseball.co.kr/index.do) 및 [NC 경기일정](https://www.ncdinos.com/game/majorSchedule.do)에도 같은 구단 표식이 있다. LG와 KIA 외곽 흰 테두리, 120×120 이상의 원본 해상도를 기준으로 LG 제공본을 골랐다.
- 화면을 그리자마자 연도별 자체 SVG를 표시하고 PNG가 실제로 로드됐을 때만 바꾼다. 외부 요청에는 구단별 파일명만 들어가며 `referrerpolicy="no-referrer"`를 쓴다. 실패한 URL은 같은 접속에서 반복 요청하지 않고 네트워크가 돌아오면 다시 시도한다. 실물 파일을 제품이나 세이브에 저장하지 않는다. 브라우저의 일반 HTTP 캐시는 별개다.
- 모바일 구단 선택 버튼은 높이 52px 이상을 유지하고 마크를 37~40px로 확대했다. 선택한 엠블럼과 구단 연고지·시즌을 한 줄에 놓고 구단명을 다음 줄로 분리했다. 데스크톱 대형 마크는 120px 이내로 제한했다. 원형, 가로형, 방패형 심벌 모두 비율을 유지한다.

## 연도 구분과 자료

[KBO 구단 변천사](https://www.koreabaseball.com/Kbo/League/TeamHistory.aspx)를 계보 기준으로 삼고 발표 시점과 실제 형태를 대조했다. 아래 시작 연도는 게임의 연간 표식 선택 기준이다. 창단은 1군 참가 시점과 다를 수 있다. 시즌 중간 변경, 한정판, 기념 엠블럼은 별도 선택하지 않는다.

| 구단 | 역사 표현과 근거 | 현행 PNG 시작 |
| --- | --- | --- |
| 삼성 | [사자 문양](https://www.sportslogos.net/logos/list_by_team/2533/Samsung-Lions-Logos/)에서 [2008년 교체 발표](https://sports.news.nate.com/view/20080107n13621?mid=n0000)와 [현행 청색 워드마크](https://www.samsunglions.com/intro/intro04.asp)로 구분 | 2008 |
| 두산 | [곰과 노란 BEARS, 원형 BEARS](https://www.sportslogos.net/logos/list_by_team/2527/Doosan-Bears-Logos/)를 2010년에 구분하고 [2025년 다이아몬드](https://www.yna.co.kr/view/AKR20250113070500007) 적용 | 2025 |
| LG | [2005년까지의 원형과 2006~2016년 그라운드](https://www.sportslogos.net/logos/list_by_team/2532/LG-Twins-Logos/)를 나누고 [2017년 새 BI](https://www.lg.co.kr/media/release/6927) 적용 | 2017 |
| 롯데 | [국제신문과 자이언츠TV의 변천 정리](https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0600&key=20230410.99099002903)에 따라 2003·2009·2018·2023년 구분 | 2023 |
| KIA | 게임의 2001년 구단명과 [그해 7월 공식 발표](https://www.donga.com/news/amp/all/20010726/7719543/9)에 맞췄다. [2010년 원형](https://www.sportslogos.net/logos/list_by_team/2530/Kia-Tigers-Logos/), [2017년 방패형](https://www.sportschosun.com/baseball/2017-01-10/201701110100070170004733), [2021년 기업 로고 변경](https://tigers.co.kr/contents/press/986555)을 구분 | 2021 |
| 한화 | [붉은 독수리와 한글](https://www.sportslogos.net/logos/list_by_team/3483/Hanwha-Eagles-Logos/), [2007년 교체](https://www4.osen.co.kr/article/G0704010050), [현행 주황 원형](https://www.hanwhaeagles.co.kr/MN/CL/MNCLCI01.do)을 구분 | 2025 |
| 현대 | [녹색 원과 황색 Unicorns](https://www.sportslogos.net/logos/list_by_team/2529/Hyundai-Unicorns-Logos/)를 사용하고 히어로즈와 구분 | 해당 없음 |
| 히어로즈 | [2008년 우리](https://www.hankyung.com/article/2008022807491), [2009년 무스폰서](https://sports.khan.co.kr/article/200912141840163/amp), [2010년 넥센](https://www.xportsnews.com/article/113545), [2019년 키움](https://www.seoul.co.kr/news/sport/baseball/2019/01/16/20190116030035) 순으로 구분했다. 2009년은 서울을 팀명에서 뺀 [시즌 당시 표기](https://www.si.re.kr/sites/default/files/2010-PR-18_0.pdf#page=59)를 우선했다. 넥센 시절 2016년부터의 테두리 톤 차이는 근사치다. | 2019 |
| SK·SSG | [초기 남색 W와 2020년 홈플레이트](https://www.sportslogos.net/logos/list_by_team/2534/SK-Wyverns-Logos/), [2006년 개편](https://m.inews24.com/v/197462), [2021년 착륙선](https://www.shinsegaegroupnewsroom.com/ssg-landers-official-emblem-logo/), [2024년 새 BI](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=428464)를 구분 | 2024 |
| NC·KT | [KBO 구단 소개](https://www.koreabaseball.com/Kbo/League/TeamInfo.aspx)와 게임 내 1군 참가 연도 기준 | 2013·2015 |

## 확인한 결과

`audit-82/node.exe tests/visual/badges87.cjs --live` 통과. 기본 실행은 연도별 경계 및 URL 검증, `--chrome`은 외부 통신 없이 별도 Chrome 컨텍스트에서 오프라인과 손상된 이미지 응답을 검사한다. `--live`는 실제 PNG 표시를 추가한다. 기존 세이브를 불러오지 않았다.

- Chrome에서 360×800, 390×844, 412×915, 768×1024, 1440×900의 어두운 첫 화면과 밝은 선택 화면을 확인했다. 세 환경 각각 5개 크기에서 버튼 최소 높이, 마크·이름 간격, 화면 폭, 미리보기 영역, 표시 중인 이미지 유형 검사를 통과했다. 새로 열린 라이브 세션에서 10개 구단의 서로 다른 파일이 로드됐다. 이미지 참조 페이지 헤더 전송과 처리되지 않은 페이지 예외는 관측되지 않았다.
- 별도 390px Chrome에서 오프라인 시작 시 대기 10개, 연결 복구 시 성공 10개를 확인했다. SSG 취임 후 드래프트에서 6개 중 6개가 로드됐다. 외부 리소스를 차단한 2026년 삼성 신규 커리어로 단장실, 드래프트, 영입, 선수단, 자동 진행 및 시즌 결산까지 확인했다. 모든 화면의 문서 폭은 390px였다. 결과 수치는 시드 고정 대상이 아니다.
- 전후 증거는 제품 외부 `audit-82/`의 `badge87-before-{2001,2011,2026}.png`, `badge87-draw-{2001,2011,contact}.png`, `badge87-live-lobby-{폭}.png`, `badge87-live-selected-{폭}.png`, `badge87-offline-selected-{폭}.png`, `badge87-missing-season-{2001,2009,2011,2021}.png`, `badge87-reconnected.png`, `badge87-ssg-{office,draft}.png`, `badge87-off-{home,draft,market,team,result}.png`다. 진행 중 캡처의 8.6 표시는 총괄의 최종 버전 교체 전 상태다.

## 한계

외부 PNG·JPG의 영구 제공은 보장되지 않는다. 외부 원본이 없는 시기와 오프라인에서 쓰는 SVG는 당시 심벌에 맞춘 별도 소형 도안으로 서체, 세부 윤곽과 색상까지 원본과 일치하지는 않는다. 타 게임 자산은 사용하지 않았다. [LG 이용약관](https://www.lgtwins.com/footer/terms-of-service), [SSG 엠블럼 안내](https://www.ssglanders.com/landers/emblem) 등 공개 조건을 확인했다. 공식 구단의 제휴·재배포·상업 이용 승인을 확보한 것은 아니다. 실제 공개 서버에서의 CSP와 외부 CDN 접근 가능 여부는 총괄의 배포 검증 범위다.

## 구시즌 추가 검증

`audit-82/node.exe tests/visual/badges87.cjs --live`를 다시 실행했다. 지정된 실행 파일은 Node 22.16.0이다. Chrome 3개 격리 세션에서 5개 해상도 검증을 통과했다. 오프라인에서 2001·2006·2010·2018·2021년의 8~10개 마크 묶음을 5회 예열하고 110회 측정한 결과 중앙값 2.90ms, 95백분위 3.80ms였다. 마크 문자열 생성과 DOM 삽입 및 레이아웃까지만 측정했고, 외부 이미지 전송·GPU 그리기·유니폼·화면 전환 시간은 제외했다.

[LG 트윈스 역사관 엠블럼](https://www.lgtwins.com/twins/history/twins-emblem)의 연도 표기와 실제 이미지를 대조해 [1990~2005년 원형](https://www.lgtwins.com/images/sub/twins/img_emblem_09.jpg)과 [2006~2016년 그라운드형](https://www.lgtwins.com/images/sub/twins/img_emblem_05.jpg)을 연결했다. 두 이미지 모두 250×250 JPG다. 2017년부터 현행 구단 마크로 바뀐다. 원본 바깥의 흰 여백만 CSS에서 잘라 표시한다. 외부 참조는 현행 10종과 과거 2종이고, 파일 복사나 임의 URL 추정은 하지 않았다.

| 확인한 자료 | 적용한 내용 |
| --- | --- |
| [한화 구단 연혁](https://www.hanwhaeagles.co.kr/MN/HI/MNHI01.do#history_00-09), [기존 한화 로고볼](https://www.koreabaseballmuseum.com/Archives/Type/view/4106), [연대별 사진 대조](https://baseball.vqoo.net/baseball/54374) | 2006년까지의 붉은 원, 독수리 머리와 날개를 나눠 그렸다. 한화이글스 한글 글자는 기기별 글꼴에 의존하지 않도록 윤곽을 구성했다. 2007~2024년은 원형 배경에 주황 부리와 E를 결합했다. |
| [롯데 변천 사진](https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0600&key=20230410.99099002903), [롯데 컬렉션](https://www.koreabaseballmuseum.com/Contents_Collection/view/5328?page=1) | 2003~2008년에는 회색 바탕, 하늘색 야구공 하단, 자주색 실밥, 사선 방향 글자, 검은 깃털 끝과 노란 부리를 적용했다. |
| [삼성 역사관](https://www.samsunglions.com/intro/intro05_3.asp), [2001년 팬북](https://www.koreabaseballmuseum.com/Archives/Type/view/1537) | 팬북 표지의 유니폼 글자와 구단 심벌을 구분했다. 기존 연대별 엠블럼 자료를 대조해 사자 갈기와 녹색·회색 원호를 조정했다. |
| [두산 2010년 가이드북](https://www.koreabaseballmuseum.com/Archives/Type/view/520), [현대 로고볼](https://www.koreabaseballmuseum.com/Archives/Type/view/9351), [SK 로고 사인볼](https://www.koreabaseballmuseum.com/Archives/Type/view/6537), [2006 SK 연혁](https://www.ssglanders.com/landers/history?year=2006) | 두산 2010~2024년 BEARS의 각진 글자와 음영, 현대의 꼬리가 긴 U, SK의 남색 고리형·주황색 W를 보강했다. 가이드북 표지와 사인볼 사진은 서체와 시기 확인용이며 엠블럼 원본과 구분했다. |
| [KIA 공식 역대 BI](https://tigers.co.kr/history/ci), [서비스 이용약관](https://tigers.co.kr/terms/service) | KIA 역사관의 구단 엠블럼 세 가지를 화면에서 확인했다. 초기 원형의 곡선 글자, 2010년대 전반의 기울어진 T와 공, 2017년형 적색 방패와 남색 V를 보완했다. |

[디지털야구박물관 저작권 정책](https://www.koreabaseballmuseum.com/Etc/Copyright) 및 [Chris Creamer's SportsLogos.Net의 이용 안내](https://www.sportslogos.net/image-usage/)를 확인했다. 박물관 소장품 사진, 개인 참고 목적 아카이브 원본, KIA 역사관 이미지 등은 제품에 넣거나 연결하지 않았다. 사용 조건이 확인되지 않은 로고를 영구 재배포할 권리는 전제하지 않았다.

두 번째 검증에서는 8.7 화면을 확인했다. LG 2006년 오프라인에서 온라인으로 전환하면 선택 타일과 상단 미리보기 두 곳이 자동 복구됐다. 2006년 360px, 2001년 390px, 2016년 412px에서는 공식 JPG, 2017년 768px에서는 현행 PNG가 표시됐다. 직접 확인한 결과물은 `audit-82/badge87-archive-final.png`, `badge87-lg-real-{2001,2006,2016,2017}.png`, `badge87-live-lg-{2001,2006}.png`, `badge87-hist-{SS,LT,HH,HD,BE,SK}.png`다. 구단 홈페이지와 박물관 확인용 캡처는 진단용 폴더에만 두었다.
