# 8.8 구단 역사관 엠블럼 추가 검증

uiux_designer 담당. 2026년 12월 19일 UTC에 원격 main `1666784f7dbb8f4e1c492d62fadd6c3df605e602` 및 로컬 8.8 작업본에서 조사했다. 기존 [구단 경기센터 대조](badgeArchive88.md)에 이어 총괄에게서 `public/dynasty8/badges87.js`, `badges87.css`, `tests/visual/badges87.cjs`를 인계받았다. 로딩 순서는 엠블럼, 구단 도안, 유니폼, 앱 실행 순이다. 저장 데이터는 변경하지 않았다.

## 실제 게임에 연결한 구간

구단 사이트의 공개 이미지를 브라우저에서 참조한다. 원본 파일을 제품이나 문서에 저장하지 않았다. 웹에서는 요청을 보내기 전까지, 그리고 인터넷 연결·수신·크기 확인에 실패하면 기존 자체 SVG가 보인다. 파일로 실행하는 오프라인판은 외부 요청을 보내지 않는다.

| 구단과 연도 | 화면에서 확인한 내용 | 근거 |
| --- | --- | --- |
| KIA 2001~2009 | 파랑 바탕의 K와 굽은 TIGERS 문구. [역사관 1번](https://tigers.co.kr/history/static/media/img_kia01.88a1c057.jpg) 324×305 | [역대 BI](https://tigers.co.kr/history/ci) · [2001년 발표](https://www.donga.com/news/amp/all/20010726/7719543/9) · [2010년 교체](https://www.yna.co.kr/view/AKR20100202053800007) |
| KIA 2010~2016 | 야구공과 붉은색 기울임체. [역사관 19번](https://tigers.co.kr/history/static/media/img_kia19.1dc84956.jpg) 324×305 | [역대 BI](https://tigers.co.kr/history/ci) · [2010년 교체](https://www.yna.co.kr/view/AKR20100202053800007) · [2017년 방패 도입](https://www.yna.co.kr/view/AKR20170110066100007) |
| 두산 2001~2009 | [구단 제공 7종](https://www.doosanbears.com/_next/image?url=%2Fimages%2Fimg_emeblem3.png&w=1200&q=75) 1088×152 중 네 번째인 곰과 노란 글씨의 엠블럼 | [베어스 브랜드](https://www.doosanbears.com/bears/brand) 1999~2009 탭 · [2010년 새 CI 발표](https://www.chosun.com/site/data/html_dir/2010/01/04/2010010400680.html?outputType=amp) |

- 2001년 실제 KIA 명칭과 새 디자인은 8월부터 사용했다. 게임의 구단명 판정 함수는 2001년을 통째로 KIA로 표시한다. 이에 따라 같은 연도에 KIA를 적용한다. 실제 시즌 전반기 해태 시기는 분리되지 않는다. 2000년까지는 KIA 이미지가 연결되지 않는다.
- 두산은 해당 시기의 공식 엠블럼 중 기존 자체 도안과도 일치하는 곰 마크를 골랐다. 특정 시즌의 기념 문양이나 유니폼용 글자와 용도가 다르다. [2007년 발표](https://www.osen.co.kr/article/G0701290029)는 그해 홍보물용이다. 2010~24는 기존 KBO 자료를 유지했다.
- 세 이미지 모두 원본의 가로세로 비율을 유지한다. CSS는 흰 여백을 줄이고 두산의 경우 네 번째 엠블럼 중심에 맞춰 표시한다. 원본을 다른 크기로 바꾸면 해당 엠블럼이 표시되지 않도록 구현했다. 같은 크기로 순서나 도안을 바꾸면 수동 재확인이 필요하다.

## 실제 확인 범위와 남은 구간

실제 `league(year)`에 들어가는 2001~2026년 234개 구단·시즌에서 공식 이미지가 연결되는 수는 164건에서 189건으로 늘었다. 서로 다른 주소는 기존 21개에서 24개가 됐다. 남은 45건은 자체 도안을 유지한다.

| 구단 | 남은 시즌 | 조사 결과 |
| --- | --- | --- |
| 삼성 | 2001~07 | [구단 엠블럼](https://www.samsunglions.com/intro/intro04.asp)의 현행판, 우승 기념판과 [2008년 교체 보도](https://sports.news.nate.com/view/20080107n13621)를 확인했다. 교체 전 대표 문양 파일은 확인하지 못했다. |
| 한화 | 2001~06 | [공식 CI](https://www.hanwhaeagles.co.kr/MN/CL/MNCLSY01.do#eaglesCon)는 현행판이다. [연혁](https://www.hanwhaeagles.co.kr/MN/HI/MNHI01.do)의 경기 사진과 구별했다. |
| SK | 2001~05 | [SSG 연혁](https://www.ssglanders.com/landers/history?year=2007)과 [디지털야구박물관](https://www.koreabaseballmuseum.com/Contents_NewClub/view/6141?page=1)에서 초기 마크를 별도 파일로 확인하지 못했다. |
| 롯데 | 2001~17 | [공식 사이트](https://www.giantsclub.com/)가 조사 당시 2027 준비 화면을 표시했다. [국제신문의 사진 연표](https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0600&key=20230410.99099002903)에서 2001~02 흑백 G, 2003~08 야구공과 갈매기, 2009~17 주황 글씨와 갈매기를 직접 대조했다. 언론사 캡처·사진은 연결하지 않았다. |
| 히어로즈 | 2008~17 | [구단 BI](https://heroesbaseball.co.kr/heroes/bi/bi.do), [넥센타이어 발표](https://www.nexentire.com/kr/media/news/1186071_1224.php)와 [디지털야구박물관](https://www.koreabaseballmuseum.com/Contents_NewClub/view/5210?page=1)에서 과거 시즌 전용 구단 이미지 경로를 확정하지 못했다. |

[두산 이용약관](https://www.doosanbears.com/about/provision)과 [KIA 이용약관](https://tigers.co.kr/terms/service)은 구단 자료의 복제·유통 또는 상업적 사용을 제한한다. 공개된 경로가 정상 작동한다는 사실만 확인했다. 외부 사용 허락, 원본 재배포 권한 또는 상업적 라이선스 취득 여부는 확인되지 않았다. 원본을 별도 배포물에 복사하지 않는다.

## 검증과 근거

- `audit-82/node.exe tests/visual/badges87.cjs --live`가 통과했다. 새 프로필에서 앱을 로컬로 열고 공식 주소에 접속했다. 360×800, 390×844, 412×915, 768×1024, 1440×900의 세 가지 추가 엠블럼에서 팀 버튼과 미리보기, 유니폼·구단명과의 간격, 문서 가로 넘침을 확인했다. 라이브·오프라인·손상 응답, 외부 요청의 참조 헤더 누락, 정상 디코딩되지만 크기가 다른 응답을 검사했다. 사용자 저장과 실제 휴대폰, 공개 서버는 이 테스트의 대상에 포함되지 않는다.
- 직접 확인한 화면은 로컬 `audit-82/badge88-live-archive-BE-2001-390.png`, `badge88-live-archive-HT-2010-360.png`, `badge88-live-archive-HT-2001-1440.png`다. 별도 격리 브라우저에서 37px와 120px, 흰색·빨간색·어두운 바탕을 대조했다. 조사용 `audit-82/crestLegacy88.json`에는 주소·연도·표시 치수와 CSS만 기록했다.
- 별도 발견으로 두산의 2001년 상의와 엠블럼은 다른 자료가 필요하다. [스포츠동아](https://sports.donga.com/sports/article/all/20170430/84145542/1)와 [중앙일보](https://www.joongang.co.kr/article/21528828)의 홍성흔 은퇴식 보도에서 1999년 입단·2001년 우승 시기 반달곰 유니폼을 대조해 총괄에게 전달했다. 유니폼은 이번 담당 범위에서 수정하지 않았다.
