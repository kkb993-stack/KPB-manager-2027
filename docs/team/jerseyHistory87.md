# 8.7 과거 선수 등번호 검증

기준은 [8.6 공개본](https://github.com/kkb993-stack/KPB-manager-2027/commit/a66b5581136b22f2456a6a630703cbb00c30a883)과 2026년 12월 19일 UTC의 8.7 개발본이다. 2001~2025년 선수 326명에 대해 구단과 연도까지 지정한 배번 1,416건을 확인했다. 같은 기간 기존 1군 기록의 선수·시즌 11,674건 중 12.1%다. 현역 선수 명단을 리그 단위로 확인한 해는 2019년뿐이다. 나머지 시즌은 선수별 이력과 구단 발표 등으로 부분 확인했다.

## 적용 방법

- `public/dynasty8/jerseyHistory87.js`의 `archivalNumber87(id,t,y)`는 5자리 문자열 등록번호, 2자리 구단 코드, 정수 시즌 연도가 맞을 때만 번호를 반환한다. 0은 유효한 번호다. 00·세 자리 번호는 변환하지 않았다. 미확정 값·범위 밖 연도는 `undefined`다. 2026년 자료는 기존 별도 경로를 유지한다.
- `jerseySpans87`은 선수 143명의 연도별 구간 1,223건이다. 자료의 번호 사용 기간을 [게임 원장 검수 기록](ledger87.md)의 해당 선수·연도·소속과 교차했다. 각 구간의 양 끝은 포함한다. 구단은 SK에 SSG, HT에 KIA, BE에 두산, WO에 히어로즈를 포함한다. 현대 HD는 분리했다. 원장에 없는 연도, 해외 체류기, 선수 시절 외의 코치 배번을 합치지 않았다.
- `jersey2019_87`의 추가 193건은 공개된 KBO [2019년 8월 9일](https://www.cleankbo.com/adm/news/98-KBO3-1565337007.pdf#page=1) 및 [8월 16일](https://www.cleankbo.com/adm/news/118-KBO3-1565941807.pdf#page=1) 현역선수 등록 명단의 검색 색인 표를 대조했다. 문서 원본을 직접 렌더링하지 못했다. 감독과 코치를 빼고 두 날짜 모두 구단·이름·번호가 같으며 그 시즌 원장에서 해당 구단 이름이 단 한 명의 등록번호에 대응하는 선수만 골랐다. 구간에 이미 있는 번호와 중복하지 않았다. 단일 날짜의 오독 가능성이 있는 NC 노진혁, 구단 내 0과 00을 구분하지 못하는 경우, 확인이 어려운 개명은 이 표에서 제외했다. 명단은 해당 날짜의 근거이며 개막일·시즌 전체를 보증하지 않는다.
- KBO와 스탯티즈에 대한 자동 수집을 하지 않았다. 원문이나 표를 재배포하지 않고 게임의 등록번호와 대조한 배번만 사용했다. 공개 페이지를 확인했다는 사실은 원자료의 재배포 허가를 뜻하지 않는다.

## 우선 확인 및 충돌 처리

- [이대호 2005년 보도](https://sports.khan.co.kr/article/200505232110581)와 [2017년 복귀 기사](https://www.yna.co.kr/view/AKR20170130065000007)가 2001~04년 49번, 2005년부터 10번이라고 명시한다. 일본어 자료의 2001년 전반 64번 표기와 차이가 있어 국내 보도를 우선했다. [이승엽 복귀](https://www.sportschosun.com/baseball/2012-03-20/201203210100138720011503), [박경완 구단 발표](https://www.ssglanders.com/media/news/detail?idx=17971), [LG 영구결번](https://www.yna.co.kr/view/AKR20170709046800007), [한화 영구결번](https://www.yna.co.kr/view/AKR20210518146400007), [정민철 55→23](https://www.osen.co.kr/article/G1109353022), [양의지 32→25](https://sports.donga.com/sports/article/all/20190108/93599917/1)도 대조했다. 영구결번 선수의 등번호 이력과 게임에서 실제 결번을 지정하는 절차는 분리돼 있다.
- 2019년 KIA 25번은 [7월 13일 이범호가 박찬호에게 양도](https://www.mk.co.kr/news/sports/8896870)했다. 시즌별로 번호를 하나만 지정할 수 있어 먼저 쓰던 이범호에게만 연결했다. [손아섭의 한화 31번](https://www.sportschosun.com/baseball/2025-08-05/202508050100031890004147)과 [박병호의 삼성 59→52](https://isplus.com/article/view/isp202501240190)는 이적 후 해당 구단 소속 원장과 일치하는 해만 반영했다. 김하성 2015, 임창용 2006, 안지만 2012, 오재일 2024 등 소속 구간 안에서 번호가 둘 이상인 사례는 보류했다.
- [LG 1974년생 이병규 97109](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=97109) 9번과 [2014년 동명이인 76100](https://www.yna.co.kr/view/AKR20140506076652007) 7번, [1981년생 이승호 70820](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=70820) 20번과 [2010년 SK 동명이인 99137](https://www.xportsnews.com/article/132236) 37번을 분리했다. [2009년 삼성 2번](https://www.osen.co.kr/article/G0901160057)은 [내야수 김상수 79402](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=79402)에게만 적용했다. 해당 시즌 투수 김상수 76430과 합치지 않았다.

## 구단·언론의 배번 발표별 연결

아래는 해당 출처가 구간 등록의 주된 근거인 경우다. 구체적인 유효 연도와 구단은 코드에서 등록번호로 조회할 수 있다.

- [연합뉴스 이대호](https://www.yna.co.kr/view/AKR20170130065000007) — 이대호 71564
- [노컷뉴스 김태균](https://www.nocutnews.co.kr/news/5561384) — 김태균 71752
- [KBO 김강민](https://www.koreabaseball.com/MediaNews/News/Interview/View.aspx?bdSe=56022) — 김강민 71837
- [일간스포츠 삼성](https://isplus.com/article/view/isp202501240190) — 최원태 65320, 후라도 53375, 송은범 73801, 이재익 63492, 이호성 53455, 배찬승 55455, 이승민 50464, 이재희 51460, 차승준 55435, 심재훈 55438, 함수호 55440, 양창섭 68415, 이해승 69416, 김도환 69442
- [국제신문 롯데](https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0600&key=20250120.22018005186) — 최준용 50556, 손성빈 51528, 조세진 52516, 김민석 53554, 데이비슨 55536, 김태현 55566, 박시영 60559, 전민재 68205, 정철원 68242, 고승민 69517
- [SSG 구단 발표](https://www.ssglanders.com/media/news/detail?idx=19276) — 조형우 51865, 김건우 51867, 장지훈 51895, 크론 52827, 노바 52833, 윤태현 52867, 신헌민 52873, 오태곤 60558, 오준혁 61743, 김재현 64499, 서동민 64896, 김주온 65411, 안상현 66864, 이정범 67807, 로맥 67872, 노경은 73211, 김상수 76430
- [OSEN 한화](https://www.mt.co.kr/amp/sports/2025/01/18/202501151651773624O) — 김서현 53754, 문현빈 53764, 정우주 55743, 권민규 55764, 심우준 64006, 엄상백 65056, 장진혁 66706, 정은원 68743
- [엑스포츠뉴스 SK](https://www.xportsnews.com/article/132236) — 이승호 99137
- [연합뉴스 LG](https://www.yna.co.kr/view/AKR20140506076652007) — 이병규 76100
- [OSEN 삼성](https://www.osen.co.kr/article/G0901160057) — 심광호 96722, 박민규 79448

## 개인별 연도 이력 출처

일본어 위키백과 각 선수 문서의 등번호 이력을 확인했다. 링크의 원문은 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)이며 작성자는 각 문서의 편집 역사에서 볼 수 있다. 아래 구간은 해당 자료의 명시적 사용 기간에서 게임의 같은 해 구단과 1군 출장이 확인된 범위다. 이 자료만으로 확인된 배번은 KBO의 공식 확정 명단과 구분한다.

| 선수 | ID | 선수별 출처 | 구단 연도와 번호 |
|---|---|---|---|
| 박용택 | 72133 | [朴龍澤](https://ja.wikipedia.org/wiki/%E6%9C%B4%E9%BE%8D%E6%BE%A4) | LG 2002~2020 #33 |
| 이용규 | 74163 | [李容圭](https://ja.wikipedia.org/wiki/%E6%9D%8E%E5%AE%B9%E5%9C%AD) | LG 2004 #63, HT 2005~2013 #15, HH 2014 #1, HH 2015~2018 #15, HH 2020 #19, WO 2021~2022 #19, WO 2023~2025 #15 |
| 이택근 | 73342 | [李宅根](https://ja.wikipedia.org/wiki/%E6%9D%8E%E5%AE%85%E6%A0%B9) | HD 2003~2004 #42, HD 2005~2007 #31, WO 2008~2009 #29, LG 2010~2011 #29, WO 2012~2018 #29, WO 2020 #29 |
| 정근우 | 75808 | [鄭根宇](https://ja.wikipedia.org/wiki/%E9%84%AD%E6%A0%B9%E5%AE%87) | SK 2005~2013 #8, HH 2014~2019 #8, LG 2020 #8 |
| 강민호 | 74540 | [姜珉鎬](https://ja.wikipedia.org/wiki/%E5%A7%9C%E7%8F%89%E9%8E%AC) | LT 2004 #40, LT 2005~2017 #47, SS 2018~2025 #47 |
| 김현수 | 76290 | [金賢洙](https://ja.wikipedia.org/wiki/%E9%87%91%E8%B3%A2%E6%B4%99) | BE 2006 #90, BE 2007~2015 #50, LG 2018~2025 #22 |
| 류현진 | 76715 | [柳賢振](https://ja.wikipedia.org/wiki/%E6%9F%B3%E8%B3%A2%E6%8C%AF) | HH 2006~2012 #99, HH 2024~2025 #99 |
| 임창용 | 95657 | [林昌勇](https://ja.wikipedia.org/wiki/%E6%9E%97%E6%98%8C%E5%8B%87) | SS 2001 #39, SS 2002~2005 #37, SS 2007 #35, SS 2014~2015 #37, HT 2017~2018 #12 |
| 오승환 | 75421 | [呉昇桓](https://ja.wikipedia.org/wiki/%E5%91%89%E6%98%87%E6%A1%93) | SS 2005~2013 #21, SS 2020~2025 #21 |
| 양현종 | 77637 | [梁玹種](https://ja.wikipedia.org/wiki/%E6%A2%81%E7%8E%B9%E7%A8%AE) | HT 2007~2008 #37, HT 2009~2020 #54, HT 2022~2025 #54 |
| 김하성 | 64300 | [金河成](https://ja.wikipedia.org/wiki/%E9%87%91%E6%B2%B3%E6%88%90) | WO 2014 #0, WO 2016~2020 #7 |
| 최정 | 75847 | [崔廷](https://ja.wikipedia.org/wiki/%E5%B4%94%E5%BB%B7) | SK 2005~2006 #47, SK 2007~2025 #14 |
| 박병호 | 75125 | [朴炳鎬](https://ja.wikipedia.org/wiki/%E6%9C%B4%E7%82%B3%E9%8E%AC) | LG 2005~2006 #25, LG 2009~2010 #25, WO 2011~2015 #52, WO 2018~2021 #52, KT 2022~2023 #52, SS 2024 #59, SS 2025 #52 |
| 강정호 | 76325 | [姜正浩](https://ja.wikipedia.org/wiki/%E5%A7%9C%E6%AD%A3%E6%B5%A9) | HD 2006 #25, HD 2007 #17, WO 2008 #17, WO 2009~2014 #16 |
| 구대성 | 93715 | [具臺晟](https://ja.wikipedia.org/wiki/%E5%85%B7%E8%87%BA%E6%99%9F) | HH 2006~2010 #15 |
| 최형우 | 72443 | [崔炯宇](https://ja.wikipedia.org/wiki/%E5%B4%94%E7%82%AF%E5%AE%87) | SS 2002 #43, SS 2004 #43, SS 2008~2016 #34, HT 2017~2025 #34 |
| 추신수 | 51817 | [秋信守](https://ja.wikipedia.org/wiki/%E7%A7%8B%E4%BF%A1%E5%AE%88) | SK 2021~2024 #17 |
| 이종범 | 93607 | [李鍾範](https://ja.wikipedia.org/wiki/%E6%9D%8E%E9%8D%BE%E7%AF%84) | HT 2001~2011 #7 |
| 이승엽 | 95436 | [李承燁 (野球)](https://ja.wikipedia.org/wiki/%E6%9D%8E%E6%89%BF%E7%87%81_%28%E9%87%8E%E7%90%83%29) | SS 2001~2003 #36, SS 2012~2017 #36 |
| 정민철 | 92704 | [鄭珉哲](https://ja.wikipedia.org/wiki/%E9%84%AD%E7%8F%89%E5%93%B2) | HH 2002~2004 #55, HH 2005~2009 #23 |
| 장종훈 | 87760 | [張鍾勲](https://ja.wikipedia.org/wiki/%E5%BC%B5%E9%8D%BE%E5%8B%B2) | HH 2001~2005 #35 |
| 송진우 | 89770 | [宋津宇](https://ja.wikipedia.org/wiki/%E5%AE%8B%E6%B4%A5%E5%AE%87) | HH 2001~2009 #21 |
| 양의지 | 76232 | [梁義智](https://ja.wikipedia.org/wiki/%E6%A2%81%E7%BE%A9%E6%99%BA) | BE 2007 #32, BE 2010~2018 #25, NC 2019~2022 #25, BE 2023~2025 #25 |
| 양준혁 | 93410 | [梁埈赫](https://ja.wikipedia.org/wiki/%E6%A2%81%E5%9F%88%E8%B5%AB) | LG 2001 #10, SS 2002~2010 #10 |
| 이병규 | 97109 | [李炳圭](https://ja.wikipedia.org/wiki/%E6%9D%8E%E7%82%B3%E5%9C%AD) | LG 2001~2006 #9, LG 2010~2016 #9 |
| 김광현 | 77829 | [金廣鉉](https://ja.wikipedia.org/wiki/%E9%87%91%E5%BB%A3%E9%89%89) | SK 2007~2016 #29, SK 2018~2019 #29, SK 2022~2025 #29 |
| 이정후 | 67341 | [李政厚](https://ja.wikipedia.org/wiki/%E6%9D%8E%E6%94%BF%E5%8E%9A) | WO 2017 #41, WO 2018~2023 #51 |
| 박찬호 | 62761 | [朴贊浩](https://ja.wikipedia.org/wiki/%E6%9C%B4%E8%B4%8A%E6%B5%A9) | HH 2012 #61 |
| 이범호 | 70756 | [李杋浩](https://ja.wikipedia.org/wiki/%E6%9D%8E%E6%9D%8B%E6%B5%A9) | HH 2001 #56, HH 2002~2003 #31, HH 2004~2009 #7, HT 2011~2019 #25 |
| 박경완 | 92809 | [朴勍完](https://ja.wikipedia.org/wiki/%E6%9C%B4%E5%8B%8D%E5%AE%8C) | HD 2001~2002 #26, SK 2003~2013 #26 |
| 홍성흔 | 99222 | [洪性炘](https://ja.wikipedia.org/wiki/%E6%B4%AA%E6%80%A7%E7%82%98) | BE 2001~2008 #22, LT 2009~2012 #49, BE 2013~2016 #22 |
| 박한이 | 71432 | [朴漢伊](https://ja.wikipedia.org/wiki/%E6%9C%B4%E6%BC%A2%E4%BC%8A) | SS 2001 #32, SS 2002~2019 #33 |
| 진갑용 | 97202 | [陳甲龍](https://ja.wikipedia.org/wiki/%E9%99%B3%E7%94%B2%E9%BE%8D) | SS 2001~2015 #20 |
| 이호준 | 94629 | [李昊俊](https://ja.wikipedia.org/wiki/%E6%9D%8E%E6%98%8A%E4%BF%8A) | SK 2001 #17, SK 2002~2005 #27, SK 2007~2012 #27, NC 2013~2017 #27 |
| 손아섭 | 77532 | [孫児葉](https://ja.wikipedia.org/wiki/%E5%AD%AB%E5%85%90%E8%91%89) | LT 2007 #32, LT 2008 #99, LT 2009 #68, LT 2010~2021 #31, NC 2022~2024 #31, HH 2025 #31 |
| 김동주 | 98218 | [金東柱](https://ja.wikipedia.org/wiki/%E9%87%91%E6%9D%B1%E6%9F%B1) | BE 2001~2013 #18 |
| 심정수 | 94204 | [沈正洙](https://ja.wikipedia.org/wiki/%E6%B2%88%E6%AD%A3%E6%B4%99) | HD 2001 #44, HD 2002~2004 #32, SS 2005~2008 #32 |
| 김기태 | 91803 | [金杞泰](https://ja.wikipedia.org/wiki/%E9%87%91%E6%9D%9E%E6%B3%B0) | SS 2001 #11, SK 2002~2005 #10 |
| 손승락 | 75321 | [孫勝洛](https://ja.wikipedia.org/wiki/%E5%AD%AB%E5%8B%9D%E6%B4%9B) | HD 2005~2006 #21, WO 2010~2015 #1, LT 2016~2019 #1 |
| 나성범 | 62947 | [羅成範](https://ja.wikipedia.org/wiki/%E7%BE%85%E6%88%90%E7%AF%84) | NC 2013~2021 #47, HT 2022~2025 #47 |
| 박석민 | 74465 | [朴錫珉](https://ja.wikipedia.org/wiki/%E6%9C%B4%E9%8C%AB%E7%8F%89) | SS 2004 #65, SS 2005 #35, SS 2008~2010 #8, SS 2011~2015 #18, NC 2016~2023 #18 |
| 구자욱 | 62404 | [具滋昱](https://ja.wikipedia.org/wiki/%E5%85%B7%E6%BB%8B%E6%98%B1) | SS 2015~2019 #65, SS 2020~2025 #5 |
| 김선빈 | 78603 | [金善彬](https://ja.wikipedia.org/wiki/%E9%87%91%E5%96%84%E5%BD%AC) | HT 2008~2014 #3, HT 2016~2025 #3 |
| 오지환 | 79109 | [呉智煥](https://ja.wikipedia.org/wiki/%E5%91%89%E6%99%BA%E7%85%A5) | LG 2009 #9, LG 2010~2011 #7, LG 2012 #52, LG 2013~2018 #2, LG 2019~2025 #10 |
| 박해민 | 62415 | [朴海旻](https://ja.wikipedia.org/wiki/%E6%9C%B4%E6%B5%B7%E6%97%BB) | SS 2014~2019 #58, SS 2020~2021 #13, LG 2022~2025 #17 |
| 이진영 | 99810 | [李晋暎](https://ja.wikipedia.org/wiki/%E6%9D%8E%E6%99%8B%E6%9A%8E) | SK 2001 #10, SK 2002~2008 #35, LG 2009~2015 #35, KT 2016~2018 #35 |
| 이종욱 | 73339 | [李鍾旭](https://ja.wikipedia.org/wiki/%E6%9D%8E%E9%8D%BE%E6%97%AD) | BE 2006~2013 #39, NC 2014~2018 #39 |
| 이대형 | 73153 | [李大炯](https://ja.wikipedia.org/wiki/%E6%9D%8E%E5%A4%A7%E7%82%AF) | LG 2003~2013 #53, HT 2014 #53, KT 2015~2019 #53 |
| 정수빈 | 79231 | [鄭秀彬](https://ja.wikipedia.org/wiki/%E9%84%AD%E7%A7%80%E5%BD%AC) | BE 2009~2016 #31, BE 2018~2025 #31 |
| 김재환 | 78224 | [金宰煥](https://ja.wikipedia.org/wiki/%E9%87%91%E5%AE%B0%E7%85%A5) | BE 2008 #24, BE 2011 #27, BE 2012 #24, BE 2014~2025 #32 |
| 이승호 | 70820 | [李承浩](https://ja.wikipedia.org/wiki/%E6%9D%8E%E6%89%BF%E6%B5%A9) | SK 2001~2005 #20, SK 2008~2011 #20, LT 2012 #20, NC 2013 #20, NC 2015 #20 |
| 정민태 | 92301 | [鄭珉台](https://ja.wikipedia.org/wiki/%E9%84%AD%E7%8F%89%E5%8F%B0) | HD 2003~2007 #20, HT 2008 #64 |
| 봉중근 | 77147 | [奉重根](https://ja.wikipedia.org/wiki/%E5%A5%89%E9%87%8D%E6%A0%B9) | LG 2007~2008 #47, LG 2009~2016 #51 |
| 박명환 | 96251 | [朴明桓](https://ja.wikipedia.org/wiki/%E6%9C%B4%E6%98%8E%E6%A1%93) | BE 2001~2006 #27, LG 2007~2010 #27, NC 2014 #41, NC 2015 #22 |
| 배영수 | 70425 | [裵英洙](https://ja.wikipedia.org/wiki/%E8%A3%B5%E8%8B%B1%E6%B4%99) | SS 2001~2006 #25, SS 2008~2014 #25, HH 2015 #37, HH 2017~2018 #33, BE 2019 #25 |
| 윤석민 | 75620 | [尹錫珉](https://ja.wikipedia.org/wiki/%E5%B0%B9%E9%8C%AB%E7%8F%89) | HT 2005~2009 #20, HT 2010 #28, HT 2011~2013 #21, HT 2015~2016 #20, HT 2018 #24 |
| 송승준 | 77591 | [宋勝準](https://ja.wikipedia.org/wiki/%E5%AE%8B%E5%8B%9D%E6%BA%96) | LT 2007 #91, LT 2008~2020 #21 |
| 정성훈 | 99606 | [鄭成勲](https://ja.wikipedia.org/wiki/%E9%84%AD%E6%88%90%E5%8B%B2) | HT 2001 #6, HT 2002 #5, HD 2003~2007 #16, WO 2008 #16, LG 2009~2010 #59, LG 2011~2017 #16, HT 2018 #56 |
| 임태훈 | 77251 | [林泰勲](https://ja.wikipedia.org/wiki/%E6%9E%97%E6%B3%B0%E5%8B%B2) | BE 2007~2014 #51 |
| 장원삼 | 76355 | [張洹三](https://ja.wikipedia.org/wiki/%E5%BC%B5%E6%B4%B9%E4%B8%89) | HD 2006~2007 #55, WO 2008~2009 #13, SS 2010~2018 #13, LG 2019 #30, LT 2020 #19 |
| 안치홍 | 79608 | [安致弘](https://ja.wikipedia.org/wiki/%E5%AE%89%E8%87%B4%E5%BC%98) | HT 2009~2014 #8, HT 2016~2019 #8, LT 2020~2023 #13, HH 2024~2025 #3 |
| 김주찬 | 70410 | [金周燦](https://ja.wikipedia.org/wiki/%E9%87%91%E5%91%A8%E7%87%A6) | LT 2001~2004 #12, LT 2007~2012 #12, HT 2013~2020 #16 |
| 박건우 | 79215 | [朴健祐](https://ja.wikipedia.org/wiki/%E6%9C%B4%E5%81%A5%E7%A5%90) | BE 2009 #15, BE 2013~2014 #56, BE 2015~2021 #37, NC 2022~2025 #37 |
| 김상수 | 79402 | [金相豎](https://ja.wikipedia.org/wiki/%E9%87%91%E7%9B%B8%E8%B1%8E) | SS 2009~2010 #2, SS 2011~2022 #7, KT 2023~2025 #7 |
| 이재학 | 60263 | [李在學](https://ja.wikipedia.org/wiki/%E6%9D%8E%E5%9C%A8%E5%AD%B8) | BE 2010 #63, NC 2013~2024 #51 |
| 최희섭 | 77623 | [崔熙燮](https://ja.wikipedia.org/wiki/%E5%B4%94%E7%86%99%E7%87%AE) | HT 2007~2013 #23, HT 2015 #23 |
| 서건창 | 78168 | [徐建昌](https://ja.wikipedia.org/wiki/%E5%BE%90%E5%BB%BA%E6%98%8C) | LG 2008 #68, WO 2012~2020 #14, LG 2021~2023 #14, HT 2024~2025 #58 |
| 이대은 | 67008 | [李大恩](https://ja.wikipedia.org/wiki/%E6%9D%8E%E5%A4%A7%E6%81%A9) | KT 2019~2021 #11 |
| 김원중 | 62528 | [金元中](https://ja.wikipedia.org/wiki/%E9%87%91%E5%85%83%E4%B8%AD) | LT 2015 #69, LT 2016~2025 #34 |
| 오재일 | 75334 | [呉在一](https://ja.wikipedia.org/wiki/%E5%91%89%E5%9C%A8%E4%B8%80) | HD 2005 #34, WO 2009~2011 #35, BE 2012~2020 #36, SS 2021~2023 #44 |
| 오재원 | 77248 | [呉載元](https://ja.wikipedia.org/wiki/%E5%91%89%E8%BC%89%E5%85%83) | BE 2007 #48, BE 2008~2009 #7, BE 2010~2012 #53, BE 2013 #97, BE 2014~2015 #17, BE 2016~2022 #24 |
| 윤성환 | 74454 | [尹盛桓](https://ja.wikipedia.org/wiki/%E5%B0%B9%E7%9B%9B%E6%A1%93) | SS 2004 #54, SS 2007~2020 #1 |
| 안지만 | 72463 | [安志晩](https://ja.wikipedia.org/wiki/%E5%AE%89%E5%BF%97%E6%99%A9) | SS 2003~2011 #28, SS 2013~2016 #28 |
| 정우람 | 74857 | [鄭ウラム](https://ja.wikipedia.org/wiki/%E9%84%AD%E3%82%A6%E3%83%A9%E3%83%A0) | SK 2004~2012 #57, SK 2015 #57, HH 2016~2024 #57 |
| 나지완 | 78629 | [羅志完](https://ja.wikipedia.org/wiki/%E7%BE%85%E5%BF%97%E5%AE%8C) | HT 2008~2022 #29 |
| 이의리 | 51648 | [李義理](https://ja.wikipedia.org/wiki/%E6%9D%8E%E7%BE%A9%E7%90%86) | HT 2021~2025 #48 |
| 김도영 | 52605 | [金倒永](https://ja.wikipedia.org/wiki/%E9%87%91%E5%80%92%E6%B0%B8) | HT 2022~2025 #5 |
| 정의윤 | 75151 | [鄭義潤](https://ja.wikipedia.org/wiki/%E9%84%AD%E7%BE%A9%E6%BD%A4) | LG 2005~2008 #51, LG 2011 #49, LG 2012~2014 #24, SK 2015~2020 #37, SK 2021 #10 |
| 원태인 | 69446 | [元兌仁](https://ja.wikipedia.org/wiki/%E5%85%83%E5%85%8C%E4%BB%81) | SS 2019~2021 #46, SS 2022~2025 #18 |
| 박세웅 | 64021 | [朴世雄](https://ja.wikipedia.org/wiki/%E6%9C%B4%E4%B8%96%E9%9B%84) | LT 2016~2021 #32, LT 2022~2025 #21 |
| 이대진 | 93626 | [李大振](https://ja.wikipedia.org/wiki/%E6%9D%8E%E5%A4%A7%E6%8C%AF) | HT 2003~2004 #11, HT 2006~2010 #45, LG 2011~2012 #34 |
| 서재응 | 78640 | [徐在応](https://ja.wikipedia.org/wiki/%E5%BE%90%E5%9C%A8%E5%BF%9C) | HT 2008~2009 #40, HT 2010~2015 #26 |
| 김선우 | 78232 | [金善宇](https://ja.wikipedia.org/wiki/%E9%87%91%E5%96%84%E5%AE%87) | BE 2008~2013 #32, LG 2014 #32 |
| 우즈 | 98233 | [タイロン・ウッズ](https://ja.wikipedia.org/wiki/%E3%82%BF%E3%82%A4%E3%83%AD%E3%83%B3%E3%83%BB%E3%82%A6%E3%83%83%E3%82%BA) | BE 2001~2002 #33 |
| 테임즈 | 64914 | [エリック・テームズ](https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%AA%E3%83%83%E3%82%AF%E3%83%BB%E3%83%86%E3%83%BC%E3%83%A0%E3%82%BA) | NC 2014~2016 #14 |
| 니퍼트 | 61240 | [ダスティン・ニッパート](https://ja.wikipedia.org/wiki/%E3%83%80%E3%82%B9%E3%83%86%E3%82%A3%E3%83%B3%E3%83%BB%E3%83%8B%E3%83%83%E3%83%91%E3%83%BC%E3%83%88) | BE 2011~2017 #40, KT 2018 #40 |
| 리오스 | 72659 | [ダニエル・リオス](https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%8B%E3%82%A8%E3%83%AB%E3%83%BB%E3%83%AA%E3%82%AA%E3%82%B9) | HT 2002~2004 #59, BE 2005~2006 #45, BE 2007 #27 |

## 재현

Node 22.16.0에서 `audit-82/node.exe tests/simulation/jerseyHistory87.cjs`로 실행했다. 일반 환경의 명령은 `node tests/simulation/jerseyHistory87.cjs`다. 실제 스크립트 순서로 격리 VM을 구성해 네트워크와 사용자 저장소를 사용하지 않았다.

- 1,416건 전부 원장·팀·연도·등록번호와 대응한다. 같은 구단·연도·배번 및 같은 선수·연도 중복은 각각 0건이다. 다른 구단에서는 반환하지 않으며 동명이인, 원본 키를 보존한 선수, 재등장, 편집, 영구결번 예약, 기존 저장 유지도 검사했다.
- 실제 지명 우선, 삼성, 시작 연도별 시드 18700 + 연도로 2001~2025년을 따로 시작해 위임 지명 후 다시 번호를 배정했다. 당시 게임 로스터에 해당 구단으로 존재한 1,211건 전부 일치했다. 동일 구단 번호 중복은 없었다. 나머지는 당시 시장 또는 다른 구단 등에서 배정 조건이 성립하지 않은 경우를 포함한다. 이 검사는 이적·영입 후 모든 경우, 장기 커리어, UI 표시를 보증하지 않는다.
- 연도별 확인 건수는 2001~05년 25·29·32·38·42, 2006~10년 42·51·58·62·60, 2011~15년 59·60·59·60·59, 2016~20년 54·50·54·241·45, 2021~25년 42·55·37·45·57이다.
