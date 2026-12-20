'use strict';
// Supplemental regular-season references. Each range names a representative
// source, not a claim that every trim or sponsor stayed unchanged. External
// pages open only on user request. See docs/team/kitExtra90.md.
for(const [club,rows] of Object.entries({
 SS:[
  [2008,2015,'홈','2014 대구 · 이승엽','https://www.osen.co.kr/article/G1109931338'],
  [2008,2015,'원정','2012 목동 · 이승엽','https://www.osen.co.kr/article/G1109402270'],
  [2016,2023,'','2016 발표 · 줄무늬 제거','https://www.imaeil.com/page/view/2016032218215024106'],
  [2024,2025,'','2024 구단 발표 · 청백','https://www.samsunglions.com/intro/intro02.asp?act=view&idx=1013795']
 ],
 LG:[
  [2002,2003,'홈','2002~03 변천 자료','https://www.namu.moe/w/LG%20%ED%8A%B8%EC%9C%88%EC%8A%A4/%EC%9C%A0%EB%8B%88%ED%8F%BC'],
  [2004,2004,'','2004 민소매 · 변천 자료','https://www.namu.moe/w/LG%20%ED%8A%B8%EC%9C%88%EC%8A%A4/%EC%9C%A0%EB%8B%88%ED%8F%BC'],
  [2005,2005,'홈','2005 시즌 중 교체 · 변천 자료','https://www.namu.moe/w/LG%20%ED%8A%B8%EC%9C%88%EC%8A%A4/%EC%9C%A0%EB%8B%88%ED%8F%BC'],
  [2006,2007,'원정','2006 대전 · 박용택','https://www.osen.co.kr/article/G0607050111']
 ],
 LT:[
  [2003,2003,'원정','KBO 박물관 · 검은 상의','https://koreabaseballmuseum.com/Archives/Type/view/19197'],
  [2018,2022,'','2018 유니폼 발표','https://www.kookje.co.kr/news2011/asp/newsbody.asp?key=20180305.99099001440'],
  [2023,2025,'','2023 쇼케이스 · 홈과 원정','https://www.jungle.co.kr/magazine/205127']
 ],
 HT:[
  [2004,2004,'원정','2004 짙은 회색 · 변천 자료','https://www.namu.moe/w/KIA%20%ED%83%80%EC%9D%B4%EA%B1%B0%EC%A6%88/%EC%9C%A0%EB%8B%88%ED%8F%BC']
 ],
 HH:[
  [2001,2002,'홈','1999~02 변천 자료','https://namu.moe/w/%ED%95%9C%ED%99%94%20%EC%9D%B4%EA%B8%80%EC%8A%A4/%EC%9C%A0%EB%8B%88%ED%8F%BC'],
  [2001,2002,'원정','2001 복각 · 김태균 은퇴식','https://www.yna.co.kr/view/AKR20210529037251007'],
  [2003,2004,'','2003~04 단추형 · 변천 자료','https://namu.moe/w/%ED%95%9C%ED%99%94%20%EC%9D%B4%EA%B8%80%EC%8A%A4/%EC%9C%A0%EB%8B%88%ED%8F%BC'],
  [2005,2006,'홈','2006 대전 · 류현진 200K','https://www.osen.co.kr/article/G0609260088'],
  [2005,2006,'원정','2006 잠실 · 류현진','https://www.osen.co.kr/article/G0608120143'],
  [2007,2014,'','2007 발표 · 주황과 검정','https://www.osen.co.kr/article/G0704010050'],
  [2023,2024,'홈','2015 발표 · 홈 기본형','https://www.edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01679366609234768'],
  [2023,2024,'원정','2023 원정 2종 · 줄무늬형','https://m.edaily.co.kr/news/Read?mediaCodeNo=258&newsId=01298886635540696']
 ],
 HD:[
  [2001,2007,'','현대 회고 · 백색과 검정','https://www.mk.co.kr/news/all/5523149']
 ],
 SK:[
  [2006,2014,'홈','2009 문학 · 김광현','https://www.osen.co.kr/article/G0905220233'],
  [2006,2014,'원정','2009 잠실 · 정근우','https://www.osen.co.kr/article/G0905120168'],
  [2015,2018,'홈','2015 발표 · 등번호만 표시','https://www.starnewskorea.com/sports/2015/01/19/2015011911261277031'],
  [2015,2019,'원정','2015 발표 · 회색 원정','https://www.starnewskorea.com/sports/2015/01/19/2015011911261277031'],
  [2019,2019,'홈','2019 선수 이름 복원','https://www.xportsnews.com/article/1065492'],
  [2020,2020,'홈','2020 창단 20주년 발표','https://www.yna.co.kr/view/AKR20200120073100007'],
  [2020,2020,'원정','2020 주중 잠실 · 한동민','https://www.osen.co.kr/article/G1111352104'],
  [2021,2023,'','2021 창단식 · 홈과 원정','https://www.newsis.com/view/NISX20210330_0001389142'],
  [2024,2025,'','2024 유니폼 발표','https://www.yna.co.kr/view/AKR20240113021800007']
 ],
 WO:[
  [2008,2008,'','2008 명명식 · 개막 당시','https://www.joynews24.com/view/315531'],
  [2009,2009,'홈','2009 목동 · 이택근','https://sports.news.nate.com/view/20090506n17002'],
  [2009,2009,'원정','2009 잠실 · 옆선','https://www.osen.co.kr/article/G0906230234'],
  [2010,2011,'','2010 넥센 출범 발표','https://www.etoday.co.kr/news/view/294672'],
  [2012,2012,'','2012 발표 · Y자 선','https://www.yna.co.kr/view/AKR20120314060400007'],
  [2013,2014,'','2013 발표 · 은색과 옆선','https://www.osen.co.kr/article/G1109553410'],
  [2015,2015,'홈','2015 목동 · 박병호','https://www.osen.co.kr/article/G1110160413'],
  [2015,2015,'원정','2015 잠실 · 박병호','https://www.osen.co.kr/article/G1110207502'],
  [2016,2017,'홈','2016 고척 · 서건창','https://www.osen.co.kr/article/G1110474181'],
  [2016,2017,'원정','2017 잠실 · 이정후','https://www.osen.co.kr/article/G1110620700'],
  [2018,2018,'홈','2018 고척 · 박병호','https://www3.osen.co.kr/article/G1110994835'],
  [2018,2018,'원정','2018 잠실 · 박병호','https://www.osen.co.kr/article/G1110929928'],
  [2019,2024,'','2019 키움 출범식','https://www.yna.co.kr/view/AKR20190115083700007'],
  [2025,2025,'','2025 구단 발표 · 7종','https://heroesbaseball.co.kr/story/heroesNews/view.do?num=22051']
 ],
 NC:[
  [2013,2015,'','2012시즌 기본형 발표','https://www.osen.co.kr/article/G1109320824'],
  [2016,2018,'홈','2017 마산 · 한화전','https://www.osen.co.kr/article/G1110711680'],
  [2016,2018,'원정','2017 잠실 · 박민우','https://www.osen.co.kr/article/G1110669573'],
  [2019,2020,'홈','2019 양의지 입단식','https://www.osen.co.kr/article/G1111061486'],
  [2019,2020,'원정','2019 잠실 · 양의지','https://m.newspim.com/news/view/20190602000178'],
  [2021,2021,'홈','2021 창원 · 양의지','https://www.osen.co.kr/article/G1111590794'],
  [2021,2021,'원정','2021 광주 · 양의지','https://www.osen.co.kr/article/G1111611152'],
  [2022,2024,'홈','2023 창원 · 손아섭','https://www.osen.co.kr/article/G1112165477'],
  [2022,2024,'원정','2023 잠실 · 페디 선발','https://www.osen.co.kr/article/G1112117674'],
  [2025,2025,'홈','2025 창원 · 박건우','https://www.osen.co.kr/article/G1112652138'],
  [2025,2025,'원정','2025 잠실 · LG전','https://osen.co.kr/article/G1112554001']
 ],
 KT:[
  [2015,2019,'','창단 발표 · 홈과 원정','https://www.osen.co.kr/article/G1109724945'],
  [2024,2025,'','2024 발표 · KBO 사진','https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=431427']
 ]
})){
 (kitArchive90[club]??=[]).push(...rows)
}
