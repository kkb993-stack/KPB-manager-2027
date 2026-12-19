# 8.7 퓨처스 기록과 신원 연결

## 원천과 검증

[야구공작소의 프로필 공개 자료](https://yagongso.com/kbo-전-선수-프로필-정보를-공유합니다/)와 [자료 폴더](https://drive.google.com/drive/folders/13n9VuguF46f3e1GMgSuOKLVGW4ShzcUH)의 2022년 2월 프로필 5,236행, 퓨처스 타격·투구 연도별 자료를 읽었다. 원본은 제품에 포함하지 않는다. 개발용 원본을 확보한 경우 다음 순서로 생성한다.

```
node scripts/dynasty8-farm87.cjs profile.xlsx bat.xlsx arm.xlsx --players players.json --write
node tests/simulation/hand87.cjs
node tests/simulation/farm87.cjs 10 6000
node tests/storage/farmBook87.cjs ./audit-82/package
```

프로필, 타격, 투구 순서로 각각 KBO_Profile_12goon_20220217, futures_batter_20220224, futures_pitcher_20220224를 쓴다. 최근 프로필은 [2026년 자료](season26.md)를 사용한다.

- 이름·학교·구단·지명 연도와 라운드를 대조한 356건과 학교·나이·첫 퓨처스 출전 등 추가 단서로 연결한 110건을 합쳤다. 후자에는 별도 검토한 사례가 있다. 466건 중 19건은 내부 키로만 유지한다. 짧은 자료 번호에 임의로 0을 붙이지 않는다. 생년 보완은 268건이다. 이 숫자들은 서로 중복된다.
- 투타 유형은 3,130개 키, 고교는 2,015개 키에 연결했다. [추신수](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817)의 부산고와 좌투좌타도 확인했다. 검색과 소개에 쓰고 경기 확률에 좌우 보너스를 추가하지 않았다.
- 2000~2021년 퓨처스 정규시즌을 썼다. 이병규의 2021년 행을 통합하고 고성민의 2020년 중복을 제거했다. 무아웃 등판의 자책점도 합계에 포함했다. 정리한 타격 7,646건 중 1,421명 6,310건, 투구 6,044건 중 1,307명 5,566건을 게임 인물과 연결했다. 투타 겸업은 양쪽에 포함된다.

## 경기와 육성

타율은 안타를 타수로 나누고, 홈런은 타석당 비율로, ERA는 자책점과 아웃 수로 계산한다. 출장량과 개인 지표의 표본 크기를 반영한다. 같은 해 기록을 중심으로 앞뒤 한 해도 낮은 가중치로 참고한다. 포지션, 현재 기량, 출전 기회, 시즌 컨디션에 따라 결과가 달라진다. 27세 이하의 성장에 리그 평균 대비 성적과 표본 크기를 제한적으로 반영한다. 2군 WAR를 1군에 더하지 않는다. 결산에서 구단·리그, 타자·투수를 전환해 정렬하고 선수 상세를 연다.

2022~2025년은 같은 형식의 연간 자료를 확보하지 못해 2021년 리그 분포로 대체했다. 2022년에는 전년 개인 기록의 영향도 남는다. 2026년은 [KBO 퓨처스 팀 타격](https://www.koreabaseball.com/Futures/Team/Hitter.aspx)과 [투구](https://www.koreabaseball.com/Futures/Team/Pitcher.aspx)에서 12개 팀 599경기, 47,161타석, 40,138타수, 10,827안타, 711홈런, 31,271아웃, 5,604자책점, 7,962탈삼진을 집계했다. 타율 .270과 ERA 4.84를 적용하고 개인 출장량 기준은 2021년을 썼다. 이후 가상 연도에는 마지막 분포를 유지한다.

## 동명이인과 저장

- [마산상고 임성민](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=75648)과 2004년 지명 [대구고 투수](https://www.imaeil.com/page/view/2003071319145842225)를 분리했다. [고교 투타 기사](https://www.joongang.co.kr/article/615200)도 참고했다.
- [경북고 이승현](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=54706)과 성균관대 이승현 55712를 분리했다. [삼성 김현수](https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=72442)는 1984년생으로 두산 출신 김현수 76290과 구분했다.
- 8.6에서 이미 계약한 사람의 성적과 역할은 보존한다. 기존 관심 명단은 일치하는 키가 있을 때 이전한다. 양쪽에 이미 계약이 있으면 자동 병합하지 않는다. 근거는 [초기](picksEarly87.md), [2004~06](picksClassic87.md), [2007~11](picksMiddle87.md), [2012~20](picksLate87.md), [최근](futuresIds87.md), [전향](farmRoles87.md), [생년](finalAges87.md)에 기록했다.
