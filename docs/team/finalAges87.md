# 8.7 마지막 생년 검증

신원 보완 직전 원장의 2,580명 중 `birth83`에도 `bio82`에도 생년이 없는 23명을 다시 조사했다. 23명 모두 KBO 선수 번호와 이름, 학교, 지명 또는 육성선수 등록 내역을 개별 확인했다. 기존 추정과 같았던 14명도 추정 표시를 해제했다. 달랐던 9명은 실제 생년을 반영해 해당 연도에서 생년을 빼는 방식으로 나이가 표시된다. 전체 원장의 미확정 생년은 0명이 됐다. 이 수치는 지명표에만 있는 미등록 후보를 포함하지 않는다.

`finalAges87.js`는 첫 기록 연도·소속과 원장 ID·실명·기존 추정 생년·국내 선수 표시가 일치하고 `birth83`이 비어 있는 행만 보완한다. `people`의 생년과 `birth83`만 바꾸며 원장의 기존 등록번호·역할·기록은 건드리지 않는다. `league8.js`가 나중에 선언하는 `bio82`는 이 단계에서 접근하지 않는다. 별도 검사에서 23명 모두 해당 표와 겹치지 않음을 확인했다.

## 선수별 근거

왼쪽 번호는 직접 확인한 KBO 선수 페이지다. 첫 기록은 게임 원장에 처음 나타나는 연도와 소속이다. 지명 연도와 실제 첫 출장 연도는 다를 수 있다. 표에 적은 선수별 생년은 확인을 마친 값이다. 날짜 전체와 공식 기록 원문은 제품에 넣지 않았다.

| 등록번호 | 이름 | 지명 또는 등록 단서 | 원장 첫 기록 | 추정 | 확인 |
| --- | --- | --- | --- | ---: | ---: |
| [53844](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=53844) | 김건웅 | 연세대 2023 SSG 5R | 2023 SSG | 2000 | 2000 |
| [53460](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=53460) | 강준서 | 동의대 2023 삼성 5R | 2023 삼성 | 2000 | 2000 |
| [52402](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=52402) | 김상민 | 부산고 2022 삼성 8R | 2023 삼성 | 2003 | 2003 |
| [67768](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67768) | 김태욱 | 북일고 2017 한화 1차 | 2023 롯데 | 1998 | 1998 |
| [53469](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=53469) | 박권후 | 전주고 2023 삼성 2R | 2023 삼성 | 2004 | 2004 |
| [54460](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54460) | 김호진 | 광주진흥고 2024 삼성 6R | 2024 삼성 | 2005 | 2005 |
| [53204](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=53204) | 박민준 | 동강대 2023 두산 8R | 2024 두산 | 2000 | **2002** |
| [54614](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54614) | 김두현 | 동원대 2024 KIA 11R | 2024 KIA | 2001 | **2003** |
| [54595](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=54595) | 이선우 | 덕수고 2024 롯데 7R | 2024 롯데 | 2005 | 2005 |
| [54304](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54304) | 박범준 | 대전고 2024 키움 9R | 2024 키움 | 2005 | **2004** |
| [54306](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=54306) | 심휘윤 | 배재고 2024 키움 11R | 2024 키움 | 2005 | 2005 |
| [54608](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54608) | 김민재 | 동원과학기술대 2024 KIA 8R | 2024 KIA | 2001 | **2003** |
| [54213](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54213) | 박지호 | 동강대 2024 두산 5R | 2024 두산 | 2001 | **2003** |
| [55712](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55712) | 이승현 | 성균관대 2025 한화 육성 | 2025 한화 | 2005 | **2002** |
| [55710](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55710) | 이민재 | 동원과학기술대 2025 한화 11R | 2025 한화 | 2002 | **2004** |
| [53411](https://www.koreabaseball.com/Record/Player/HitterDetail/Game.aspx?playerId=53411) | 박진우 | 청주고 2023 삼성 11R | 2025 삼성 | 2004 | **2003** |
| [55506](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55506) | 한승현 | 장충고 2025 롯데 9R | 2025 롯데 | 2006 | 2006 |
| [55224](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=55224) | 이선우 | 충암고 2025 두산 5R | 2025 두산 | 2006 | 2006 |
| [55216](https://www.koreabaseball.com/Futures/Player/HitterTotal.aspx?playerId=55216) | 김성재 | 선린인터넷고 2025 두산 8R | 2025 두산 | 2006 | 2006 |
| [53309](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=53309) | 서유신 | 원광대 2023 키움 11R | 2025 키움 | 2000 | 2000 |
| [54467](https://www.koreabaseball.com/Futures/Player/PitcherTotal.aspx?playerId=54467) | 정민성 | 군산상일고 2024 삼성 4R | 2025 삼성 | 2005 | 2005 |
| [55566](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=55566) | 김태현 | 광주제일고 2025 롯데 1R | 2025 롯데 | 2006 | **2005** |
| [55568](https://www.koreabaseball.com/Futures/Player/PitcherDetail.aspx?playerId=55568) | 박세현 | 배명고 2025 롯데 2R | 2025 롯데 | 2006 | 2006 |

## 동명이인 분리

- [2024년 한화 8라운드 71순위 이승현](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54706)은 경북고 출신 2005년생 포수다. [한화 이승현 55712](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=55712)는 성균관대를 거친 2002년생 내야수로 2025년 육성선수다. 기존 2024년 70번 인덱스와 2025년 1군 원장에 같은 번호가 들어 있었다. 총괄이 `split87.js`에서 지명 키 `d2024_70`과 실제 54706을 연결하고 원장 55712의 역할을 분리했다. 이 파일은 55712의 생년만 보완했다.
- [북일고 출신 KT 이승현 54011](https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=54011)은 별개다. 덕수고 출신 롯데 이선우 54595와 충암고 출신 두산 이선우 55224도 각각 독립된 번호로 검증했다.

## 기존 생년과 외부 자료의 차이

[야구공작소의 전 선수 프로필 안내](https://yagongso.com/kbo-%EC%A0%84-%EC%84%A0%EC%88%98-%ED%94%84%EB%A1%9C%ED%95%84-%EC%A0%95%EB%B3%B4%EB%A5%BC-%EA%B3%B5%EC%9C%A0%ED%95%A9%EB%8B%88%EB%8B%A4/)와 함께 프로젝트의 `yg87-profile.xlsx`를 읽기 전용으로 대조했다. 사용 파일의 SHA-256은 `5375ea90b5c068209d2e0a2752c3f84172cad098375003bbd701a2b9eb56ad1b`다. 5,236행 중 중복 번호 9948의 두 행을 제외해 단일 번호 5,234건을 얻었다. 생년이 기재된 단일 번호를 `birth83`의 동일 번호와 대조했다. 이름 단독 병합은 하지 않았다. 처음 대조한 시점에 서로 달랐던 4건을 아래에 남긴다. 이 파일은 이 4명의 출생연도를 변경하지 않는다.

| 선수 | 조사 시작 당시 게임 생년 | 야구공작소 및 KBO | 대조와 통합 결과 |
| --- | ---: | ---: | --- |
| [프랑코 70414](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=70414) | 1958 | 1961 | [MLB 훌리오 프랑코](https://www.mlb.com/es/player/julio-franco-212297)는 1958년 8월 23일, KBO는 1961년 8월 23일이다. [MLB 선수 이력](https://www.mlb.com/player/julio-franco-212297)에서 삼성 소속을 교차 확인했다. 기존 1958년 유지. |
| [오우진 71638](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=71638) | 1978 | 1979 | 휘문고·중앙대와 1979년 1월 30일 일치. 총괄의 별도 `split87.js`에서 1979년 반영. |
| [에르난데스 79461](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=79461) | 1978 | 1980 | [삼성 외국인 선수 이력](https://www.samsunglions.com/stat/stat_6_5.asp)에서 2009년 루넬비스로 식별했다. [MLB](https://www.mlb.com/player/runelvys-hernandez-424465)는 1978년 4월 27일, KBO는 1980년 4월 27일이다. 기존 1978년 유지. |
| [엄병열 98639](https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=98639) | 1975 | 1976 | 신일고·중앙대와 1976년 1월 12일 일치. 총괄의 별도 `split87.js`에서 1976년 반영. |

통합 후 같은 파일을 다시 대조한 시점에 생년 비교가 가능했던 2,847건 중 불일치는 해외 선수 2건이었다. 두 선수 모두 MLB와 KBO의 월·일은 같고 연도만 다르다. 실제 법적 생년을 어느 기록으로 확정할 수 있는지는 확인하지 않았다.

## 재현

저장소 루트에서 Node 22.16.0으로 실행했다. 실제 페이지의 스크립트 순서를 따라 앱 시작 직전까지 격리된 메모리에 올렸다. 기존 사용자 저장에 접근하지 않았다.

- 관련 검사인 `tests/simulation/recentAges87.cjs`의 기존 30명과 `tests/simulation/farm87.cjs`의 2001~2026년 검사가 완료됐다. `scripts/dynasty8-audit.cjs --full`의 대표 수치 경고는 0건이었다. 이 결과는 브라우저 화면이나 모든 선수의 역사 기록 일치를 보증하지 않는다.
- `node tests/simulation/finalAges87.cjs`로 대상 23명, 변경 9명, 충돌 방지 조건 8개를 확인했다. 이 모듈 유무에 따라 대상 외 원장·생년·지명표·이벤트가 바뀌지 않음을 대조했다. 2017·2022·2023·2024·2025·2026년 삼성 역사 우선, 시드 87000 + 시작 연도에서 나이·추정 표시·중복을 확인하고 생년 보완 전 환경에서 만든 저장 6개를 두 차례씩 복원했다.
- `node tests/simulation/finalAges87.cjs audit-82/86/public/dynasty8`로 8.6 독립 사본의 2024년 이승현 지명 전후 저장 두 개를 추가 생성해 검사했다. 원래 내부 키 55712와 계약·수상·지명·관심 기록은 유지되고 포수의 실제 출처만 54706으로 복원된다. 2024년 시작 시 포수 19세, 2025년 시작 시 별도 내야수 23세, 2026년 시작 시 내야수 24세를 확인했다. 저장 사본과 원본 엑셀은 배포물에 포함하지 않는다.
