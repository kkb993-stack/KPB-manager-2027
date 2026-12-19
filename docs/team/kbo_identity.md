# 8.2 신원 독립 검수

기존 진단 기록 기준 ebb29f5cb40bbe662e073090753fcf169122ab44. 로컬에 .git과 git 명령이 없어 원격 일치 여부는 총괄 확인에 의존한다. index.html 순서에서 검사기는 kit·desk·front8·app을 생략한다. 로컬 Node 22.16으로 scripts/dynasty8-audit.cjs --full 실행, 시드 1의 대표 경고 6건을 재현했다. Node 24 재확인과 저장 실기 검증은 별도다.

## 원장 비교

history.js people 2,580명 중 생년 0은 1,237명이다. LOPES-HUFS Data_Wrangling_for_KBO player_list.csv 대조본 1,353개 고유 ID와 문자열 ID 및 이름이 모두 같은 1,286명에서 생년 동일 607명, 누락 481명, 기존 추정과 상충 198명이다. 홍성흔 99222는 1976과 1977로 다르다. 이 679명은 보정 후보이며 공식 전수 확인은 하지 않았다. ID만 같은 29명은 개명 등 별도 확인 전까지 제외한다. 51817·94415는 대조본 밖이다. 공식 확인값을 우선하고 추정·외부 대조·공식 확인 출처를 구별한다.

## 공식 대조와 예외

- [채태인 77463](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77463)은 1982년생, 2007 해외 특별지명이다. d2001_87 부산상고 SP 두산 10라운드 77순위와 미국행은 [OSEN](https://www.osen.co.kr/article/G1110813212)에서 확인했다. 두산 미입단과 삼성 첫 기록을 구분한다.
- [추신수 51817](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817)은 1982년생이다. d2001_3 부산고 DH 롯데 1차와 2007 특별지명, 2021 SSG 출전은 별개다. fromDB의 첫 기록 연도 기반 추정 때문에 2022년 40세가 22세로 나온다. 채태인과 추신수의 생년 0을 보정한다.
- [이대호 71564](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71564)는 1982년생으로 d2001_9 경남고 SP 롯데 2차 4순위다.
- [삼성 김태균 94415](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=94415)는 1971년생이다. 원장 1982를 고치면 2001년 19세에서 30세가 된다. [한화 71752](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71752)는 1982년생을 유지한다.
- 고우석 [73629](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=73629)는 1984년생 2003 KIA, [67119](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67119)는 1998년생 2017 LG다. 현 연결을 유지한다.
- 2002 삼성 김현수는 원본 76290을 engine.js에서 ss02kim으로 분리한다. 실제 ID는 미상이다. [76290](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76290)은 1988년생 2006 두산 육성선수, [69516](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=69516)은 2000년생 2019 롯데 투수다.

기존 저장 복원 시 커리어 ID와 과거 기록은 유지한다. 2001년 지명 연도·학교·이름·행 키가 모두 맞을 때만 별도 sourceId를 붙이고 이후 동일 인물 복귀 생성 전에 중복을 검사한다. 반복 드래프트의 별도 인물은 제외한다. 생년 보정은 신규 시작에서 먼저 검증하고 기존 저장은 연령 기준 시점과 중복 여부가 불명확하면 자동 변경을 보류한다.
