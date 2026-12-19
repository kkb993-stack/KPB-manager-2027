# 8.7 지명 순서와 지명권

신인 지명 중계, 단장 순번, 구단 지명 결과와 결산의 순위 표기를 하나로 맞췄다. 1차와 우선 지명은 해당 단계 명칭을 쓰고, 이후 전체 지명은 1번부터 센다. 과거 저장에서 사용한 일련번호는 보존하고 새 지명에 `overall87`과 `stage87`을 함께 보관한다. 이미 진행된 지명에 현재 규칙을 소급 적용하지 않는다.

- [2001년 SK 김희걸·조형식·김동건](https://www.dailian.co.kr/news/view/238918), [2002년 제춘모·윤길현](https://www.donga.com/news/amp/all/20140327/62031221/5) 및 [박창근 3순위](https://www.kyeonggi.com/article/200106270077346)를 확인했다. 윤길현과 박창근은 현대 배정 오류를 SK로 정정했다. 이대호는 2001년 2차 전체 4번째다.
- [2006년 롯데 나승현, 한화 류현진](https://www.khan.co.kr/article/200508311807031)은 2차 전체 1·2순위다. [양의지](https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76232)는 두산 8라운드 59순위다. 단장이 직접 앞 순서에서 다른 선수를 고르면 남은 후보가 바뀐다.
- 2001년과 2007~2016년은 짝수 라운드에서 순서를 뒤집는다. [2007년 지명표](https://www.yna.co.kr/view/AKR20060816124300007), [2010년 지명 방식](https://www.seoul.co.kr/news/sport/2009/08/18/20090818021009), [2016년](https://www.xportsnews.com/article/625842), [2017년 방식 변경](https://sports.news.nate.com/view/20160822n28684)을 대조했다.
- NC는 [2012년](https://www.joynews24.com/view/598257)과 [2013년](https://www.knnews.co.kr/news/articleView.php?idxno=1040734) 2라운드 직후 특별 지명권을 각각 5장과 3장 사용한다. 윤강민의 한화 표기를 NC로 고쳤다. KT는 [2014년](https://www.news1.kr/amp/sports/baseball/1294112)과 [2015년](https://www.news1.kr/amp/sports/baseball/1829210) 1라운드 직후 5장과 3장을 사용한다. 연고 지명 모드에도 2013 NC와 2015 KT 각 두 장의 우선 지명을 적용했다.
- 2007년 LG 김태식은 공개 명부의 17번과 달리 [당시 지명표](https://www.yna.co.kr/view/AKR20060816124300007)에서 14번이다. 2015년 배진호의 KBO 프로필 75번은 윤영수와 겹친다. [삼성 지명 연혁](https://www.samsunglions.com/history/stat_6_3.asp)과 [당시 기사](https://www.xportsnews.com/article/488890)에 근거해 10라운드 95순위를 적용했다. 2017년 북일고 김태욱은 [KBO에서 한화 1차](https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67768)를 확인했다.

## 검사

`node tests/simulation/draftBoard87.cjs`로 2001~2026년 첫해 실제 지명 우선, 한화 자동 진행 26개 시작을 검사했다. 2,484건 중 순번이 붙는 지명 2,314건과 별도 단계 170건이다. 2013·2015년은 연고 모드도 검사했다. 공개 프로필의 날짜와 순번이 모두 있는 1,297건은 1,295건이 일치했고 두 예외는 위 근거로 판정했다. 이 검사는 지명 기록과 맞춘 결과다. 실제 계약과 입단이 모든 경우에 그대로 이어지지는 않는다. 자유 모드와 이후 연도 순위는 게임에서 결정한다.
