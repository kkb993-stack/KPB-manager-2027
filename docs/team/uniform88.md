# 8.8 유니폼 실물 대조와 렌더링 검증

visual_artist 담당. 원격 main 8.7 기준 `1666784f7dbb8f4e1c492d62fadd6c3df605e602`과 동일한 로컬 사본에서 출발했다. 제품 변경은 `public/dynasty8/kit.js`에 한정했다. 저장 구조, 배번 선정, 구단 선택용 엠블럼과 선수 능력치에는 손대지 않았다.

## 사진을 보고 조정한 점

공식 상품 페이지, 구단 발표 자료와 경기 사진을 화면에서 대조했다. 게임 안의 표면은 Canvas 경로, 자체 레터링과 글자, 계산한 명암으로 그린다. 사진 파일이나 다른 게임의 그래픽을 넣지 않았다. 아래는 정규 홈·원정 대표 디자인의 근거이며 연도별 모든 광고와 한정판까지 확인했다는 뜻은 아니다.

| 팀 | 확인 자료 | 반영 사항 |
| --- | --- | --- |
| 삼성 | [구단의 올드 유니폼 소개](https://www.samsunglions.com/m/intro/intro02.asp?act=view&idx=924745&page=1) · [구단 2024 발표](https://www.samsunglions.com/intro/intro02.asp?act=view&idx=1013795) | 현재 Lions의 첫 글자와 밑줄, SAMSUNG 위치, 목선과 소매의 두 줄. 과거 세로 줄무늬 유지 |
| 두산 | [KBO 경기 사진](https://www.koreabaseball.com/MediaNews/News/BreakingNews/View.aspx?bdSe=56650) · [2025 후원사 발표](https://busan.fnnews.com/news/202503191353359668) | 현재 홈의 붉은 글자 외곽선과 밑줄, 원정 가슴의 작은 방패형 패치와 반대쪽 번호, 옆선 |
| LG | [LG 2017 발표](https://www.lg.co.kr/media/release/6927) · [2019 원정 변경](https://www.yna.co.kr/view/AKR20190224018300007) · [구단 판매처](https://twinslockerdium.co.kr/product/list.html?cate_no=64) | TWINS 글자 획과 간격, 2026 기념 패치. 게임에서 2025 다른 팀 우승 이력이 있을 때 LG 패치를 붙이지 않음 |
| 롯데 | [2018 공개 사진](https://www.kookje.co.kr/news2011/asp/newsbody.asp?key=20180305.99099001440) · [2026 실착](https://v.daum.net/v/20260319200245507) | 구형 필기체와 현행 각진 글자 구분, 홈의 남색 이름과 붉은 배번을 분리하고 번호 테두리 조정 |
| KIA | [2012 발표](https://www.xportsnews.com/article/218548) · [최근 원정 실착](https://www.news1.kr/sports/baseball/6189870) | 2012~16 어깨를 두른 곡선과 옛 Tigers 외곽선, 최근 목 아래 Seltos 표기 |
| 한화 | [2026 스파이더 상품](https://m.spyder.co.kr/project/26-한화-어센틱-유니폼-출시/1531/) · [경기 사진](https://www.xportsnews.com/article/2126690) | 현행 홈의 큰 필기체와 가슴 위 표식, 원정 회색 핀스트라이프와 아치형 글자, 둥근 번호 |
| SSG | [2024 발표](https://www.yna.co.kr/view/AKR20240113021800007) | Landers의 기울기와 밑줄 끝 별의 녹색, 가슴 표식과 소매 |
| 키움 · 우리 | [2026 상품](https://nolmdshop.com/product/키움히어로즈-2026-고급형-유니폼-홈/2353/) · [2008 실물 소장품 참고](https://fruitsfamily.com/product/527hl/kbo-우리히어로즈-2008-창단유니폼-홈져지-l) | 현행 KIWOOM의 기울기와 보조 글자, 2008의 연결된 두 O와 배경판. 2008 자료는 비공식 |
| NC | [NC 2026 팀스토어](https://m.store.ncdinos.com/product/2026-어센틱-홈-유니폼/2351/) · [원정 실착](https://www.xportsnews.com/article/2126690) | 상단 NC와 Dinos 간격, 청색·금색 원정 옆선과 어깨 표식 |
| KT | [2020 구단 제공 사진](https://www.fnnews.com/news/202003121258453297) · [KBO 2024 소개](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=431427) | 구형 소문자 표식과 현행 각진 글자 구분, 밑줄과 작은 보조 글자 |
| 현대 | [선수 착용 사진](https://v.daum.net/v/86auWbHlrU) | 앞 가슴의 노란 Unicorns와 녹색 테두리, 단추선과 소매 띠 |

### 한화 시대 구분

8.7은 류현진 신인 시절의 조끼와 이후 주황색 어깨 디자인이 구분되지 않았다. 새 기준은 다음과 같다.

- 2001~02는 [김태균 은퇴식 복각](https://www.mksports.co.kr/news/sports/9881599)과 [구단 소개 보도](https://m.joongdo.co.kr/view.php?key=20210521010004906)를 참고해 앞 단추가 없는 V넥과 붉은 필기체로 그렸다.
- 2005~06은 [2006 한국시리즈 사진](https://sports.news.nate.com/view/20061026n13061)과 [회고 기사 사진](https://v.daum.net/v/20251101031232393)의 홈 줄무늬 조끼, 붉은 소매, 이글스 아래 한글 표기로 구분했다.
- [2007 공개 사진](https://sports.news.nate.com/view/20070401n04019)과 [2015년 변경 보도](https://sports.khan.co.kr/article/201412041652193/amp)를 참고해 2007~14는 날개형 글자, 홈의 주황색 어깨와 원정의 주황색 몸판을 적용했다.
- [2023 변경 보도](https://www.chosun.com/sports/baseball/2023/03/07/UDO4PHHDEM6DEICEPBG4K7I66E/)를 참고해 2023~24 원정의 독수리 표식과 번호 위치를 2025년 이후와 분리했다.
- 2003~04 및 2005~06 원정은 실착 사진 대조가 불충분해 추정이 포함된다. 다른 팀도 로고의 전용 서체, 작은 광고, 개인별 패치와 원단 색상은 근사치다. 연도에 따라 같은 대표 디자인을 공유하며 특별 경기복 전종을 지원하지 않는다.

## 모델과 사용성

- 소매 안쪽 13개 위치를 양쪽 몸판 가장자리 좌표와 일치시켰다. 앞면 좌우 26점의 x, y, z 축별 최대 절대차가 모델 좌표로 8.7의 0.01206에서 0으로 줄었다. 정점 배열과 삼각형 수를 늘리지 않았다.
- 어깨 곡률, 겨드랑이의 사선 주름, 아래로 처지는 밑단과 원단 반사광을 조정했다. 소매와 목의 박음선, 옆선은 2D 대체 화면에도 동일한 원단 도안을 쓴다.
- WebGL을 사용하다 컨텍스트를 잃어 2D로 바뀐 경우에도 남아 있던 `is3d` 표시를 제거했다. 그래픽 컨텍스트를 강제로 잃게 한 뒤 2D에서 앞뒤와 홈·원정을 다시 전환하는 검사에 통과했다.

## 재현과 수치

저장소 루트의 `audit-82/node.exe` 22.16.0과 격리된 Chrome에서 실행했다. 이 환경에 Node 24는 확인되지 않아 해당 버전에서의 실행은 미검증이다. 로컬 `audit-82/package`의 Playwright, 비교 명령에는 `audit-82/87` 사본이 필요하다. 테스트는 외부 요청 없이 로컬 제품으로 응답한다.

```text
node tests/visual/uniform88.cjs --baseline
node tests/visual/uniform88.cjs
node tests/visual/uniform88.cjs --flat
node tests/visual/kits87.cjs --label=final88
node tests/visual/kits87.cjs --flat --label=flat88
```

- 모두 종료 코드 0. 2001~2026 리그 구성 234개 구단·시즌 쌍에서 홈·원정 468장씩 생성해 양면 표본 픽셀을 확인했다. 이 검사는 누락된 표면을 찾는다. 디자인의 역사적 정확성을 자동으로 판정하지 않는다.
- 시대별 10개 사례와 기존 40개 대표 사례의 회전·전환을 확인했다. 모션 감소와 기본 모드, 드래그, 키보드, 3D와 WebGL 미지원 2D를 점검했다. 시작 화면 360×800, 390×844, 412×915, 768×1024, 1440×900에서 가로 넘침이 없고 양쪽 버튼의 유효 터치 면적이 44×44 이상이었다. 브라우저 오류 0건.
- 현행 10팀에 대해 한 번씩 예열한 뒤 홈·원정 원단 생성과 픽셀 읽기 합계 20회 기준으로 WebGL 실행 환경 중앙값 4.05ms, 90백분위 5.80ms였고 2D 강제 환경은 3.90ms, 6.50ms였다. 전 연도 468회 검사에서는 양면 픽셀을 읽으며 중앙값 8.4ms, 90백분위 12.1ms였다. 격리된 데스크톱 Chrome의 소프트웨어 WebGL 측정으로, 실제 휴대폰 GPU나 전체 화면 프레임 시간은 측정하지 않았다.

로컬 확인용 화면은 `audit-82/` 아래에만 둔다. 제품·배포 대상에서 제외한다.

| 용도 | 파일 |
| --- | --- |
| 역사적 표본 전후 | `uniform88-before-home.png` · `uniform88-after-home.png` · `uniform88-after-away.png` · `uniform88-after-back.png` |
| WebGL 미지원 | `uniform88-flat-home.png` · `kit87-flat88-modern-home.png` |
| 현행 10팀 | `kit87-final88-modern-home.png` · `kit87-final88-modern-away.png` · `kit87-final88-modern-back.png` |
| 실제 구단 선택 | `kit87-final88-start-390.png` 등 폭별 5장 |
