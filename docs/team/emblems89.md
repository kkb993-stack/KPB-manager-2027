# 8.9 초창기 구단 엠블럼 검수

시각 디자인 담당이 2026년 12월 19일 UTC에 [8.8판](../dynasty8/UPDATE88.md)과 원격 main `9221361`, 로컬 8.9 후보를 확인했다. [구단 역사관 조사](crestLegacy88.md)에서 웹 참조가 빠진 45개 구단·시즌을 재검토했다. 총괄에게서 `brand84.js`의 `badgeArt85`를 추가 인계받고 `badges87.js`, `tests/visual/badges87.cjs`와 함께 작업했다. 스크립트는 엠블럼 경로, 구단 도안, 유니폼, 앱 순으로 불러온다.

## 웹의 실제 엠블럼

2016~17년 넥센은 당시 자료에서 타이어 모양의 테두리, 글자와 밑줄 배치, 회색 안쪽 선을 확인했다. [KBO 경기센터에서 사용하는 64×41 파일](https://6ptotvmi5753.edge.naverncp.com/KBO_IMAGE/emblem/regular/2018/emblem_WO.png)을 2018년에서 2016~2018년으로 확대 적용했다. 시즌마다 다른 파일이 있다는 뜻은 아니다. 총 234개 구단·시즌 중 외부 공식 파일 주소가 연결된 경우가 189개에서 191개로 늘었다. 고유 주소 수는 기존과 같은 24개다.

- 2016년에는 [4월 구로구청 협약식](https://biz.heraldcorp.com/article/938687), [메트라이프 협약식](https://www.metroseoul.co.kr/article/2016050200057), [당해 11월 게재 확정된 엠블럼 연구 도판 1](https://koreantypography.org/wp-content/uploads/2017/01/kst_14_8_2_02.pdf#page=10)을 대조했다. 논문 도판은 흑백이다. [GNC 행사](https://biz.newdaily.co.kr/site/data/html/2016/04/12/2016041210055.amp.html)에서는 일부 인쇄물의 글자 안쪽이 금색에 가깝게 보인다. 시즌 중 사용한 모든 변형을 식별하지 못했다.
- 2017년에는 [구단 제공 사진](https://www.ajunews.com/view/20170321172556039)에서 협약식의 좌우 엠블럼을 확인했다. [당시 행사 사진이 있는 구단 간행물](https://heroesbaseball.co.kr/files/times.1/2018/05/03/af4d8cc2-5fc9-4a38-a1fa-f69c1bebcee2.pdf#page=35)과 [스폰서 회고](https://www.nexentire.com/kr/media/news/1208460_1224.php)도 확인했다.
- [2010년형 참고 도안](https://www.sportslogos.net/logos/view/g5iofz217ng4txfjerh2gk2q1/Nexen-Heroes-Logo/2010/Primary-Logo)은 워드마크 안쪽 선이 금색이다. 같은 타이어형이어도 2010~15년은 2018년 이미지를 연결하지 않았다. 은색 전환 시점은 [보조 자료](https://www.namu.moe/w/넥센%20히어로즈)의 설명과 대조했다.

## 자체 벡터

나머지 43개 구단·시즌은 전용 공식 파일을 확인하지 못했다. 다음 도안은 자료를 참고해 게임용으로 그렸다. 웹에서 외부 파일을 수신하지 못했을 때와 파일로 실행하는 오프라인판에도 쓰인다.

| 구단·시즌 | 수정과 근거 |
| --- | --- |
| 삼성 2001~07, 한화 2001~06, SK 2001~05 | [당시 구단 마크 모음](https://www.sportslogos.net/teams/list_by_year/842000/2000-KBO-Logos-By-Year/)과 [SK의 2000~2005 도안](https://www.sportslogos.net/logos/list_by_team/2534/SK-Wyverns-Logos/)을 대조했다. 삼성의 곡선 문구와 초록 안쪽 원 사이 간격, 한화의 독수리와 한글 외곽선, SK의 남색 W 크기와 야구공 실밥, 원형 문구를 조정했다. |
| 롯데 2001~17 | [국제신문 연표](https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0600&key=20230410.99099002903)의 2001~02년 검정 G와 날개, 2003~08년 대각선 갈매기·실밥·회색 원, 2009~17년 물보라와 갈매기·주황 테두리·검정 필기체를 참고했다. 2009년 도안은 [해당 시즌 구단 마크 모음](https://www.sportslogos.net/teams/list_by_year/842009/2009-KBO-Logos-By-Year/)과도 대조했다. |
| 우리 히어로즈 2008, 히어로즈 2009 | 넥센 시기의 타이어형을 소급한 오류를 고쳤다. [발표 당시 사진](https://www.joynews24.com/view/315531)과 [구단 출범 보도](https://www.mk.co.kr/news/sports/4371337)에 따라 와인색 다이아몬드와 투구를 쓴 영웅을 그렸다. [2008년 후반기](https://www.joynews24.com/view/wrlted/353434)에 우리 명칭이 빠졌으나 게임의 연도별 이름에 맞춰 2008년은 WOORI를 유지했다. 2009년 글자 배치는 같은 구단의 창단 도안과 당시 명칭을 근거로 추정했다. |
| 넥센 2010~18 | 타이어 홈과 큰 H, 기울어진 글자·밑줄을 조정했다. 2010~15년은 금색 선, 2016~18년은 은색 선으로 나눴다. 2018년까지 포함한 이유는 웹 엠블럼 수신 실패 시에도 같은 시기의 도안이 보이도록 하기 위해서다. |

조사한 프로스포츠 자료와 구단 연혁·보도에 나온 이미지를 별도 배포하지 않는다. 공식 파일이 표시되는 웹 참조 역시 상표 사용·상업적 재이용이나 재배포 승인을 뜻하지 않는다. [KBO 이용약관](https://www.koreabaseball.com/Etc/Policy.aspx)을 참고한다. 자체 도안은 색상·곡선·서체와 작은 문구에 차이가 있다.

## 검증

- `audit-82/node.exe tests/visual/badges87.cjs --live`를 격리 Chrome과 Node 22.16.0에서 실행했다. 외부 이미지 정상 수신, 응답 손상, 오프라인 상태에서 모두 통과했다. 파일 모드에서 외부 이미지 요청은 없었다. 360×800, 390×844, 412×915, 768×1024, 1440×900 크기를 순환해 추가 11개 사례를 각각 선택하고 구단 버튼과 미리보기, 대체 도안 표시 상태, 가로 넘침을 검사했다. 기존 검증도 함께 통과했다. 오프라인 8~10개 도안 DOM 생성과 레이아웃 110회 중앙값은 3.50ms, 95백분위는 4.50ms였다. 네트워크나 유니폼 제작 비용은 제외했다.
- 별도 격리 Chrome에서 기존 8.8 `brand84.js`와 새 버전의 자체 도안을 각각 112×112에 그려 234개 RGBA를 비교했다. 대상 46개만 변경됐고 188개는 픽셀이 같았으며 빈 도안은 없었다. 웹 주소 변경은 2016·2017 넥센 2건이다. 같은 8.9 `kit.js`에서 엠블럼 함수만 교체해 홈·원정 468개의 1024×512 원단 텍스처를 비교했으며 차이가 없었다. 세이브와 유니폼 코드는 건드리지 않았다.
- 실제 확인한 로컬 화면은 `audit-82/emblem89-offline-classic-2008-WO-390.png`, `audit-82/emblem89-offline-classic-2009-LT-360.png`, `audit-82/emblem89-live-classic-2017-WO-360.png`, `audit-82/emblem89-live-classic-2001-LT-768.png`다. 실제 휴대폰과 공개 서버 검사는 포함하지 않았다.
