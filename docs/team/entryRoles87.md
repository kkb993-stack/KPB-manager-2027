# 8.7 복귀 선수와 지명 직군 회귀 검사

원격 main `a66b5581136b22f2456a6a630703cbb00c30a883`을 확인한 뒤 로컬 8.7 통합본의 `index.html` 순서로 실행했다. [독립 QA의 수정 전 보고](regression87.md)와 `audit-82/reg87-hist.json`에 따라 신규 등록, 지명 당시 역할, 당해 실적을 따로 대조했다. 로컬에 Git 작업 트리 정보는 없었다.

## 등록 오류

2026년 LG [김민수 64793](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=64793)는 1991년생 영남대 출신 포수다. 2026년 [현지 보관 통계](https://github.com/PsyproLEE/KBO_statics/tree/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data)도 타자 4경기·3타석, 투구 행 없음이다. 복귀 경로가 삼성 시절 원장의 SP를 읽던 문제를 고쳤다. 해당 연도·구단의 8.6 판정을 먼저 적용한다. 2014 한화와 2017~21·2023~24 삼성 총 8개 실기록 모두 C이며 2026 LG 신규 명단에는 포수로 한 번만 등록된다. 67504 내야수 김민수와 분리했다.

- 2001 노승욱, 2008 김강률, 2011 김경태, 2012 오준형, 2013 원용묵, 2016 이건욱, 2020 안현준은 투구 1경기와 타격표 1경기가 같지만 타석이 0이다. 종전 DH에서 RP로 교정했다.
- 입단·복귀 때 현재 구단을 과거 수비 행에 적용하던 문제와 직군을 교정하기 전에 행을 거르던 문제를 고쳤다. 2004 이상현 OF, 2005 이대현 C, 2011 김태훈 C, 2013·2016 김대우 1B, 2015 김기현 OF, 2016 박세웅 C, 2018 김민수 C, 2020 이승민 C, 2025 안인산 IF를 확인했다. [기존 교정 근거](roles86.md)를 유지했다.
- 2007 LG [김광삼의 외야 전향](https://www.joynews24.com/view/295068)과 2017 넥센 [강지광의 투수 전향 발표](https://www.osen.co.kr/article/G1110781332)를 대조했다. 직전 기록은 RP와 RF이고 이듬해 시작은 각각 OF와 RP다. 강지광의 실제 SK 이동은 별도 거래 문제라 이 수정에서 게임의 소속을 이전하지 않았다.

## 누락된 수비 기록

선수 연도 행이 비어도 타격 원장에 ID·연도·팀이 있으면 `missingField87`에서 직접 확인한 40개 역할을 참조한다. [수비표 대조 방법](defense87.md)에 따라 로컬 [SQLite](https://github.com/vicddory/kbo_dashboard/tree/8573bc0826abcee155446229a7c8c5e70115afb9)의 동일 시즌 타자 Player_ID, 팀, 표기 이름과 수비표를 맞췄다. 67504는 비교 자료에 김정율로 기록된 동일 ID다. 동시즌 SK의 동명이인 김재현 두 명처럼 분리 근거가 부족한 경우를 보류했다. 수비 출장만으로 주전 여부를 단정하지 않는다.

이전 검사에서 공란이던 연도가 채워져 개막의 입단·복귀 명단과 다른 경우도 보인다. 다음 12건은 원장에 남은 과거 역할, 개막 등록 구단과 역할, 생성 경로를 각각 단언하고 실제 소속 명단까지 검사한다.

| 선수 | 직전 기록 → 다음 시작 | 근거 |
|---|---|---|
| 이대진 93626 | 2002 HT LF → HT SP | [타자 전향](https://news.sbs.co.kr/news/endPage.do?news_id=N0311229076)과 [2003 선발 복귀](https://www.khan.co.kr/article/200305112212141). 수비표에서 2002년 좌익수 이닝이 가장 길다. |
| 윤석민 74215 | 2005 BE IF → BE 3B | 1루 1이닝의 제한된 기록은 내야수로 묶고 다음 해 3루 97⅔이닝을 확인했다. |
| 백승현 65109 | 2018 LG SS → LG 3B, 2020 LG 3B → LG RP | 수비표 유격수·3루수 최다 이닝과 [2020년 중 투수 전향](https://www.osen.co.kr/article/G1111595007)을 확인했다. |
| 김민수 67504 | 2020 LT 3B → LT 2B, 2021 LT 2B → LT 3B | 해당 연도 최다 이닝 순이다. 2022년 3루와 2루 차는 4⅓이닝이라 기존 3루를 유지했다. |
| 김태훈 65040 | 2020 KT OF → KT RF, 2021 KT RF → KT 1B | 2020년 좌익수 2이닝을 외야로 묶었다. 2021년 우익수 91이닝, 2022년 1루 19이닝과 우익수 1이닝이다. |
| 김현준 51417 | 2021 SS OF → SS CF | 첫해 외야 세 자리의 짧은 표본과 2022년 중견수 799⅓이닝을 구분했다. |
| 이정훈 67644 | 2023 LT LF → LT DH, 2024 LT DH → KT LF | 2023년 최다 수비는 좌익수다. 2024년 수비 선발 0, [대타 기용](https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=460160)과 [해당 시즌 DH 분류](https://kborandomdraft.com/player/12916)를 대조했다. 2025년 KT 좌익수 132이닝이다. |
| 장재영 51359 | 2024 WO RF → WO CF | 2024년 우익수 157⅓이닝, 2025년 중견수 24이닝이 최다다. |

## 지명과 전향

신인 선택지는 지명 연도·순번·ID·학교·구단·이름·기존 위치를 모두 확인한다. 투타 선택은 신규 지명 후보를 평가한 뒤 붙인다. 첫해 실제 지명 우선 모드에서 선택을 명시하지 않고 맡기면 관측된 첫해 직군으로 들어간다. 직접 선택은 그대로 유지하고 명시적인 현장 위임은 팀 사정을 반영한다. RP는 신인 시즌의 불펜 기용을 표현한 게임 분류다.

- [삼성 지명표](https://www.samsunglions.com/history/stat_6_3.asp)의 노병오 IF와 최원제 투수, [2005 지명표](https://news.nate.com/view/20040630n05066)의 금민철 OF, [KT의 포수 김재윤 지명](https://www.news1.kr/sports/baseball/1829079)을 보존·교정했고 네 선수 모두 투수·야수 육성이 가능하다. [노병오의 신인 등판](https://www.imaeil.com/page/view/2002083014543085529)과 [금민철의 2005년 실적](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=75258)을 따로 대조했다.
- [롯데 문규현](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72546)은 지명 자료의 투수와 내야 경력을, [NC 박준영](https://www.yna.co.kr/view/AKR20150706158400007)과 [두산 김대한](https://www.osen.co.kr/article/G1110932731)은 아마추어 투타 겸업을 반영했다. [LG 김종운](https://www.lg.co.kr/media/release/28203)은 입단 계약에서 투수로 확인됐고 [고교 포수 경력](https://www.mt.co.kr/sports/2024/10/28/202410280507770269O)도 유지했다.
- [2013 SK 지명 김경근](https://www.yna.co.kr/view/AKR20120820139800007)은 [김정후로 개명](https://sports.donga.com/sports/article/all/20180418/89680226/3)한 외야수다. [2015 한화 주현상](https://www.yna.co.kr/amp/view/AKR20150526181000007)은 신인 3루수다. 후일 투수 경력으로 당시 신인을 투수로 고정하지 않는다.

## 재현과 한계

Node 22.16.0, LCG 시드 15, 롯데 실제 지명 우선, 지명·외국인 위임 조건에서 개막 대상 2001~2025년 11,674개, 2026년 591개 선수·시즌의 원본 ID를 소속·지명·외인 풀에 대조했다. 누락은 없었다. 직군 차이는 2006 이대현, 2015 오장훈, 2024 장재영 세 건이다. [이대현](https://www.yagoonara.com/players/1549/yearly/kbo)은 전향 결정일 미확정으로 2005 포수를 유지했다. [오장훈은 6월](https://www.xportsnews.com/article/630622), [장재영은 5월](https://www.yna.co.kr/view/AKR20240524130400007)에 전향해 개막 시점의 역할을 유지했다. 도중 전향을 게임에 강제하지 않는다.

8명 각 투타 직접 선택 16회는 지명 전·후와 결산 후 JSON 복원, 단장 픽, 실제 보직별 출장과 타석·아웃 기록을 확인했다. 명시적 현장 위임과 역사 우선 위임 각 8회는 지명 후 복원까지 확인했다. 브라우저·실사용자 저장은 열지 않았다. 아래 검사는 저장소 루트에서 실행한다.

```powershell
.\audit-82\node.exe tests/simulation/entryRoles87.cjs
.\audit-82\node.exe tests/simulation/roles86.cjs 3 audit-82/86/public/dynasty8
.\audit-82\node.exe tests/simulation/defense87.cjs
.\audit-82\node.exe scripts/dynasty8-defense87.cjs audit-82/vic87.db
```
