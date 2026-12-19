# 로드 투 왕조 8.6

기준 커밋 0922e86. 공개 대상은 public/dynasty8/이다. 2026년 12월 19일 총괄이 게임 기획, KBO 연구·신원·포지션·성장, 경기 엔진, 화면·아트·프론트엔드, 독립 QA와 회귀 검증을 순차 및 병렬 위임했다. 각 담당의 측정 단계 및 한계는 [분야별 보고서](../team/)에 남겼다.

## 결정과 플레이 방법

- 새 커리어의 단장 설정에서 첫해 실제 지명 우선을 선택할 수 있다. 타 구단과 위임 지명에서 당시 기록을 우선한다. 사용자가 직접 바꾸면 이후 이미 뽑힌 후보는 스카우트 추천으로 대체한다. 당시 리그에 없는 신생 구단과 누락된 명단은 제외하며 1차 지명 포함 순번은 공식 2차 전체 순번과 다를 수 있다. 2001~2026년 각각 한화 위임 검증에서 자료에 연결한 2,450건이 게임 내 지명표와 일치했다. 자유 모드도 별도로 진행했다.
- 첫 시즌 지명권 거래는 KBO의 [2022](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8148), [2023](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8496), [2024](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=8809), [2025](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=10189), [2026](https://www.koreabaseball.com/MediaNews/Notice/View.aspx?bdSe=11672) 공지를 적용했다. [2006 지명](https://www.khan.co.kr/article/200508311807031) 롯데 나승현, 한화 류현진 경로를 별도로 확인했다.
- 전력분석팀장이 수요와 종합 추천을 구분한다. 성장 경로는 스카우트와 분리했다. 나승현 등의 대체 성장 경로는 게임 가정이다. 선수 검색과 소속팀별 기록을 추가했다. 세이버에는 [FIP](https://library.fangraphs.com/pitching/fip/), [BABIP](https://www.mlb.com/glossary/advanced-stats/babip), 구장 보정 없는 OPS+와 K-BB%가 있다. WAR는 게임 자체 추정치다.
- 1군은 개막 타자 14명, 투수 14명으로 단순화했다. 장기 부상 시 감독 위임 선수만 2군에서 대체한다. 2군 성적은 별도 추정으로 콜업 기간을 제외한다. 단장 픽 28세 이하 3명, 타석 목표와 보직, 겨울 특별훈련, 감독·코치 인사를 선택한다. 전반기 부진한 1군 일반 외국인 교체는 선택이다.
- 내부 FA 협상·유보·포기, 외부 FA, 직접 보상선수 지명, 이적 발표로 이어진다. 역제안 3차까지 조정한다. 외국인은 1달러 1,300원 고정 환산이다. 해외 포스팅·FA, 복귀, 은퇴식과 영구결번은 게임 규칙이다.

## 통합 판정

Node 22.16.0 및 격리 Chrome에서 확인했다. 기존 결산 기록을 고쳐 쓰지 않는다. [독립 판정](../team/qa86.md)과 [선수 회귀](../team/regression86.md)에서 출시 차단 오류는 발견되지 않았다.

- node tests/simulation/awards86.cjs 100 실행. [류현진 2006 실제](https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=76715)는 201⅔이닝 ERA 2.23 204탈삼진이다. 새 한화에서 실제 지명 우선으로 100시즌 평균 200.68이닝 ERA 2.234 208.66탈삼진 14.6승 WAR 6.415. 신인상 100회, 신인상·MVP 동시 29회. 자유 롯데 100회 평균 WAR 5.862. 두 경로 모두 음수 0회. 개인 성적이나 수상을 고정하지 않는다.
- node tests/simulation/eras86.cjs 10 both 195 실행. [2001~2025 시즌 합계](https://www.yagoonara.com/kbo-seasons)와 비교해 250개 신규 및 250개 연속 시즌에서 연도별 평균 ERA 절대차 약 0.05와 0.06. 시즌 환경 교정에 같은 기준을 사용했다. 실제 선수 분포 전체의 일치를 뜻하지 않는다.
- node tests/simulation/director86.cjs 125에서 전반기 교체 92회·재개·회계·타석·아웃 및 기용을 점검했다. 양의지 100·200·350·500타석 지시 평균 101.2·198.6·345.8·485타석이다. 별도 release.cjs 200에서 이승엽 2001 평균 36.52홈런, 추신수 2022 평균 타율 .278이다.
- [FA](../team/contracts86.md)는 356명 중 335건 계약 연결, [실제 추가 성적](../team/archive86.md)은 63명 378선수시즌. [원장 대조](../team/ledger86.md)의 소속 결측 73건과 미연결 드래프트 후보는 추가 검수 대상이다. 실제 WAR 누락분은 공란이며 전원 실측으로 간주하지 않는다. 전체 연도 규정, 실기기 Safari, 사용자 개별 세이브는 미검증이다.
