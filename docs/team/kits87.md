# 8.7 유니폼 제작 및 검증

담당은 visual_artist다. 총괄이 지정한 기준은 `a66b558`이다. 변경 전 `kit.js`가 `audit-82/86/public/dynasty8/kit.js`와 줄바꿈을 제외하고 일치함을 확인했다. 제품 변경은 [kit.js](../../public/dynasty8/kit.js) 한 파일이다. 기존 `jerseyHTML(t,n,y,name)`, `initJersey`, 앞뒤 회전, 홈·원정 전환과 같은 탭에서의 원정 선택 유지를 그대로 사용한다. 엠블럼과 화면 연결은 다른 담당 범위다.

## 무엇을 바꿨나

기존 유니폼은 앞번호 위치, 각진 대문자, 양쪽 소매 원형 패치를 여러 팀이 공유했다. 이제 상의 앞판, 양쪽 소매, 등판, 글자와 숫자 테두리를 구단과 연도에 따라 선택한다. 원정복은 배경색과 함께 글자와 패치의 종류도 바뀐다. 어깨 곡면, 목깃, 단추선과 옆선도 조정했다. 양면 원단을 WebGL과 2D가 공유한다. 새 사진이나 외부 스크립트, 게임 에셋을 넣지 않았다.

주요 영문은 직접 그린 곡선과 다각형을 쓴다. 몇몇 과거 구단명과 작은 패치, 한글 이름은 시스템 글꼴도 활용한다. **공식 도안과 픽셀 단위로 동일한 복제품은 아니다.** 제조사 표식, 광고, 소매 문장과 자수는 소형 화면의 가독성을 고려해 간략화했다. 마킹은 게임의 이름과 배정 번호를 따른다. 앞번호가 없는 상의는 뒤집어 번호를 확인할 수 있다.

## 실물 대조

공개 상품 앞뒤 사진, 구단 발표 사진과 착용 장면을 격리 브라우저에서 확인했다. 상품의 미마킹 버전에는 실착 번호가 없을 수 있어 경기 사진도 대조했다. 아래 링크는 대표 근거다. 한 시즌에 복수의 상의가 있는 경우 기본 홈·원정 한 쌍을 선정했다.

| 구단 | 확인한 특징과 적용 |
| --- | --- |
| 삼성 | [구단의 구형 줄무늬 소개](https://www.samsunglions.com/m/intro/intro02.asp?act=view&idx=924745&page=1), [2024 구단 발표](https://www.samsunglions.com/intro/intro02.asp?act=view&idx=1013795), [2026 홈](https://shop.berriz.in/en/product/?productId=294162231606656), [실착](https://www.osen.co.kr/article/G1112778965). 2007년까지 세로줄·대문자, 2016~2023 옆판, 2024년부터 청백 이중선과 기울어진 Lions, 넓어지는 밑줄, 곡선 이름을 적용했다. |
| 두산 | [KBO 경기 사진](https://www.koreabaseball.com/MediaNews/News/BreakingNews/View.aspx?bdSe=56650), [2025 변경 발표와 홈·원정 사진](https://sports.khan.co.kr/article/202501131147003), [후원사 공개 사진](https://busan.fnnews.com/news/202503191353359668). 이전 대문자와 2025년 이후 빨간 Bears 필기체를 구별했다. 원정은 진청색 상의 한쪽 가슴에 문장, 반대쪽에 앞번호가 있다. |
| LG | [회색 원정 전환](https://www.yna.co.kr/view/AKR20110728170000007), [2017 LG 발표](https://www.lg.co.kr/media/release/6927), [2019 검정 복귀](https://www.yna.co.kr/view/AKR20190224018300007), [상품 사진](https://twinslockerdium.co.kr/), [2026 실착](https://www.mt.co.kr/sports/2026/04/14/2026041421023713156). 홈 세로줄, 어깨 이중선, 꺾인 W와 검정 등번호를 적용했다. 2011년은 후반기 회색, 2019년은 검정 원정을 선택했다. 게임에서 전년도 우승팀이 달라지면 2026 LG 우승 패치를 생략한다. |
| 롯데 | [2009 변경](https://www.yna.co.kr/view/AKR20090109074500007), [2018 발표 사진](https://www.kookje.co.kr/news2011/asp/newsbody.asp?key=20180305.99099001440), [2026 착용 장면](https://v.daum.net/v/20260319200245507), [홈 상품](https://www.ebay.com/itm/157816572887), [원정 상품](https://www.ebay.com/itm/157078717498). 원정의 G와 2009년 이후 GIANTS, 2018년 필기체, 2023년 이후 기울어진 Giants와 선수 오른팔 사선, 아이보리·남색을 나눴다. |
| KIA | [2010 변경](https://sports.khan.co.kr/article/201002011904413), [2012 발표](https://www.xportsnews.com/article/218548), [원정 실착](https://www.news1.kr/sports/baseball/6189870), [구단의 서드 유니폼 발표](https://tigers.co.kr/contents/press/1036545). 현재 홈 흰색과 원정 검정 바탕에 붉은 옆판과 뒤 V선, 등번호 외곽선, 가슴 상단이 길게 이어진 TIGERS를 넣었다. 2026 별도 서드 상의는 제외했다. |
| 한화 | [2015 복수 유니폼 도입](https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01679366609234768), [2025 발표 사진](https://v.daum.net/v/20241112204851186), [스파이더 2026 상품](https://m.spyder.co.kr/project/26-한화-어센틱-유니폼-출시/1531/), [원정 실착](https://v.daum.net/v/20260407215053626). 현행 흰색·주황 필기체 홈과 회색 세로줄·검은 아치·주황 앞번호 원정을 골랐다. |
| SK·SSG | [2002~2003 변경 이력](https://star.ohmynews.com/NWS_Web/OhmyStar/at_pg.aspx?CNTN_CD=A0000296475), [2015 발표](https://m.dailian.co.kr/news/view/482967), [2024 변경](https://www.yna.co.kr/view/AKR20240113021800007), [2026 실착](https://biz.chosun.com/en/en-photo-spo/2026/03/17/7GIWJ5EIZRBYHF255PVDFUHTI4/). 2001 Wyverns와 2002~2003 큰 SK 표기를 분리했다. 이후 붉은색, 회색 원정, LANDERS 아치, 별 모양 끝장식의 Landers로 구별했다. |
| 키움 및 이전 구단 | [2008 우리](https://fruitsfamily.com/product/527hl/kbo-우리히어로즈-2008-창단유니폼-홈져지-l), [넥센](https://globalbunjang.com/product/337811138), [구단 발표](https://heroesbaseball.co.kr/story/nexenNews/view.do?num=21809), [홈](https://nolmdshop.com/product/키움히어로즈-2026-고급형-유니폼-홈/2353/), [원정](https://nolmdshop.com/product/키움히어로즈-2025-고급형-유니폼-원정/1651/). WOORI, HEROES, Nexen, Kiwoom을 나눴다. 현재는 짙은 버건디와 가슴 아래 키움증권 표기, 흰색·분홍 띠를 쓴다. |
| NC | [팀스토어 2026 홈](https://m.store.ncdinos.com/product/2026-어센틱-홈-유니폼/2351/), [원정 상품](https://kream.co.kr/products/529479), [실착](https://www.xportsnews.com/article/2126690). 흰색 바탕에 남색 옆판과 소매 금색 선, 원정의 금색 Dinos와 위쪽 NC를 적용했다. |
| KT | [2020 구단 제공 자료](https://www.fnnews.com/news/202003121258453297), [KBO의 2024 소개](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=431427), [구단 2026 홈](https://ktwizstore.co.kr/product/케이티위즈-2026-어센틱-홈-유니폼/586/), [원정](https://ktwizstore.co.kr/product/케이티위즈-2026-어센틱-어웨이-유니폼/587/). 과거 붉은 글자와 2024년부터의 기울어진 KT WIZ, 두 개의 붉은 빛무늬와 가는 밑선을 구별했다. |
| 현대·쌍방울 | [현대 착용 장면](https://v.daum.net/v/86auWbHlrU), [쌍방울 복각품](https://www.hellomarket.com/item/182628323). 현대의 긴 U와 황색·녹색 이중선, 쌍방울의 회색 원정과 황색 소매를 표현했다. 쌍방울은 현 시작 연도 밖의 시험 표본이다. |

## 재현과 한계

저장소 루트의 격리 Chrome에서 다음 순서로 실행했다. 기준 실행은 같은 앱의 유니폼 파일만 원본으로 바꿔 비교한다. 기존 사용자 세이브와 프로필을 읽지 않는다.

```powershell
.\audit-82\node.exe tests/visual/kits87.cjs --baseline
.\audit-82\node.exe tests/visual/kits87.cjs
.\audit-82\node.exe tests/visual/kits87.cjs --flat
```

- 360×800 SK 2001, 390×844 키움 2026, 412×915 두산 2026, 768×1024 KIA 2026, 1440×900 삼성 2026에서 가로 넘침 없이 홈·원정과 앞뒤 버튼 중심이 실제 버튼에 닿았다. 버튼은 양쪽 모두 최소 44×44px이었다.
- 현행 10개와 과거 30개 조합에서 WebGL 및 강제 2D를 비교했다. Enter·Space 전환, 원정 전환 뒤 방향 유지, 모션 감소, 일반 모드 회전 중 옷 바꾸기와 마우스 드래그를 확인했다. 페이지 예외와 콘솔 오류는 없었다. WebGL은 SwiftShader를 허용했고 2D는 WebGL 컨텍스트 획득을 차단했다.
- 1배 원단 생성 후 1픽셀 읽기 20표본의 단일 실행 중앙값과 90백분위는 변경 전 5.4·6.3ms, 변경 후 3.6·5.2ms, 강제 2D 환경 4.1·6.0ms였다. 다른 실행에서 중앙값이 4~5ms대로 달라져 성능 향상을 단정하지 않는다. 실제 휴대폰의 GPU, 발열, 프레임률, Safari는 미검증이다.
- 시각 확인용 임시 캡처는 `audit-82/kit87-before-modern-home.png`, `audit-82/kit87-after-modern-home.png`, `audit-82/kit87-after-modern-away.png`, `audit-82/kit87-after-modern-back.png`에 있다. 같은 방식으로 `legacy`, `classic`, `transitions`와 `after-flat`을 쓴다. 실제 첫 화면은 `audit-82/kit87-after-start-390.png` 등이다. 총 51개이며 제품 배포에서 제외한다. 통합 전 캡처의 상단 버전과 구단 엠블럼은 당시 로컬 상태다.

세부 패치가 바뀐 모든 연도와 모든 경기의 착용 조합을 확인한 것은 아니다. 연도 근거가 부족한 구간은 해당 시대 대표 사진에 맞췄고, 가상의 미래 연도는 최신 기본 복식을 이어 쓴다. 화면과 실제 사진의 남은 차이는 소매 스폰서 구성, 세밀한 서체와 획 두께, 실제 선수별 상의 폭과 주름, 등번호·패치의 상세 위치다.
