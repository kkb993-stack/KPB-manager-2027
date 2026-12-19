# 8.7 정규시즌 확장과 등번호

## 2026년 기록

2026년 12월 18일자로 표시된 [공개 KBO 통계 스냅숏](https://github.com/PsyproLEE/KBO_statics/tree/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data)에서 다음 다섯 자료를 대조했다. 2026년 이전 시즌의 게임 결과에는 2026년 성적을 역으로 적용하지 않는다. 구 커리어의 나이와 번호에 개막 명단을 일괄 덮어쓰지 않는다.

| 파일 | 원본 Git blob |
| --- | --- |
| [hitters.json](https://github.com/PsyproLEE/KBO_statics/blob/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data/hitters.json) | `16b96b089e51c8068e2703ced059f76b7f2ed2f2` |
| [pitchers.json](https://github.com/PsyproLEE/KBO_statics/blob/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data/pitchers.json) | `d58832290b4b31447e5f955b032c811f8897d159` |
| [standings.json](https://github.com/PsyproLEE/KBO_statics/blob/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data/standings.json) | `4fc7f0612675e0fd0319419bf68e97fe4794a428` |
| [players.json](https://github.com/PsyproLEE/KBO_statics/blob/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data/players.json) | `e4b2131193cbf3167444345f1caa57c71728b3e1` |
| [meta.json](https://github.com/PsyproLEE/KBO_statics/blob/751f20eb525fac54ddcb07a3d613efc75408e82e/web/public/data/meta.json) | `108097fa9c367e000c65a824262b931da1923ca9` |

- 타격 364행, 투구 296행이 한 사람당 분야별 한 행으로 연결된다. 두 분야의 중복을 빼면 591명이다. 같은 연도에 양쪽 표에 나오는 69명의 기록은 각각 따로 처리한다. 등록번호, 한글명과 소속을 대조했다. 투타를 합산해 선수 수를 부풀리지 않는다.
- 타석과 상대 타자 수 56,732, 안타 13,277, 홈런 1,366, 득점 7,301, 볼넷 5,319, 삼진 11,054, 사구 838이 양쪽에서 각각 일치했다. 투수 승패와 팀 승패의 합계는 각각 703이다. 전 구단 144경기를 확인했다. [최종 순위 보도](https://www.yna.co.kr/amp/view/AKR20261009041953007), [KBO 타격 부문별 기록](https://m.koreabaseball.com/Kbo/Top/Hitter.aspx?seasonId=1014), [KBO 시상식](https://www.koreabaseball.com/MediaNews/News/Interview/View.aspx?bdSe=62624)과 주요 수치를 대조했다. 순위표의 행 순서는 정규시즌 순위에 사용하지 않았다.
- 실제 리그 기준은 타율 .26796, 출루율 .34616, 장타율 .40442, ERA 4.68385, WHIP 1.45729다. 이닝 분수는 아웃으로 환산한다. 경기 중 능력은 2026년부터 해당 연도의 표본과 과거 실적에 가중치를 주어 추정한다. 시즌 전 추천 화면에 그해 기록을 표시하지 않는다. 투수의 선발 빈도는 QS와 경기당 이닝으로 추정했다. 2026년 야수는 일부 세부 수비 위치와 도루 빈도의 별도 자료가 없다.
- 신규 시작의 선수단에 해당 연도 복귀·뒤늦은 데뷔 선수도 포함한다. 당해 등장한 외국인을 시장 후보로 제공한다. [아시아쿼터 최초 구성](https://www.yna.co.kr/view/AKR20251224109100007)과 [교체 선수 사례](https://knpp.co.kr/news/615050)를 참고했다. 시즌 중 대체 선수도 개막 때부터 후보로 등장할 수 있다. 사용자 선택과 영입 한도 때문에 당시 구단과 다르게 계약할 수 있다. 미계약 선수가 있다면 1군 출장도 보장되지 않는다.
- 2019~2025년 지명자 25명을 원래 키를 유지하면서 등록번호로 연결했다. 지명표의 연도·이름·출신교·라운드·구단과 별도 프로필의 학교·이름·생년·ID를 확인했다. 예를 들어 [한화 지명 뒤 SSG 소속으로 데뷔한 이준기](https://www.xportsnews.com/article/2187800)는 51702다. [롯데 김동현](https://www.starnewskorea.com/sports/2026/07/05/2026070512244579333) 55502와 [LG 김동현](https://www.koreabaseball.com/Record/Player/HitterDetail/Award.aspx?playerId=56143) 56143은 같은 대학 출신인 별개 인물이다. 2026년의 미확인 가능한 후보까지 이름으로 합치지 않는다.
- 원자료는 배포에 포함하지 않는다. 재검증할 때는 승인된 로컬 사본을 한 폴더에 두고 `node scripts/dynasty8-season26.cjs <폴더>`를 실행한다. 지표를 재생성할 때만 `--write`를 추가한다. 공개 통계의 이용 허가나 공식 제휴를 보증하지 않는다.

## 등번호

2026년은 591개 프로필 중 구단 안에서 유일하고 정수 0~99로 표현할 수 있는 553건을 보관한다. 공란·00·주석이 있는 38건은 지정하지 않는다. 선수 ID와 게임의 소속 구단이 해당 연도와 일치할 때만 적용한다. 사용자가 만든 영구결번이 우선이다. 실제 구단을 떠났거나 해당 해 번호를 확인할 수 없는 경우 게임 내 번호를 배정한다.

- [삼성 이승엽](https://www.sportschosun.com/baseball/2012-03-20/201203210100138720011503)은 일본 진출 전과 복귀 후 36번을 쓴다.
- [롯데 이대호](https://sports.khan.co.kr/article/200505232110581)는 2004년까지 49번, 2005년부터 10번을 쓴다. [일본과 미국에서 돌아온 2017년](https://www.yna.co.kr/amp/view/AKR20170130065000007) 이후에도 10번이다.
- [한화 류현진](https://www.osen.co.kr/article/G1110824058)은 99번, [SSG 추신수](https://www.yna.co.kr/view/AKR20210311160351007)는 17번, [두산과 NC 양의지](https://www.starnewskorea.com/sports/2019/01/09/2019010811453807114)는 2010년부터 25번을 적용한다.

- 한화는 [KBO 야구박물관 소장 유니폼](https://www.koreabaseballmuseum.com/Contents_Collection/view/5358?page=1)과 [영구결번 보도](https://www.yna.co.kr/view/AKR20210518146400007)를 기준으로 구대성 15, 김태균 52, 송진우 21, 장종훈 35를 기록했다. [정민철의 번호 변경 이력](https://www.osen.co.kr/article/G1109353022)에 맞춰 2004년까지 55, 2005년부터 23을 적용한다. 해당 선수의 한화 소속 시기에 한정한 대표 번호다.

## 검증

`node tests/simulation/season26.cjs 100 0`은 10개 구단을 차례로 선택한 새 커리어에서 591명에 대한 접근성, 역할과 시점, 소속별 중복 번호, 외국인 예산과 수, 타자와 투수 기록 합계, 역사 등번호를 검사한다. 추가 검사는 [지명 신원 검증](draftees87.md)을 참고한다. 2026년 자료는 게임 보정에도 사용하므로 이 검사는 예측 정확도 검증이 아니다.
