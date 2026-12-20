'use strict';
// Reference pages are only opened after a user click. Never request remote
// product images on startup. Changing the year here cannot alter a save.
const kitLinks88={
 "SS": {
  "home": "https://kbomarket.com/product/detail.html?product_no=743",
  "away": "https://kbomarket.com/product/detail.html?product_no=744",
  "source": "KBO마켓 레플리카"
 },
 "BE": {
  "home": "https://www.doosanbearswefan.shop/goods/goods_view.php?goodsNo=1000000080",
  "away": "https://www.doosanbearswefan.shop/goods/goods_view.php?goodsNo=1000000079",
  "source": "두산베어스 위팬샵"
 },
 "LG": {
  "home": "https://www.twinslockerdium.co.kr/product/detail.html?product_no=586",
  "away": "https://www.twinslockerdium.co.kr/product/detail.html?product_no=585",
  "source": "LG트윈스 어패럴 샵"
 },
 "LT": {
  "home": "https://www.lotteon.com/m/product/LO2647068828",
  "away": "https://www.lotteon.com/m/product/LO2647068859",
  "source": "롯데ON 롯데자이언츠샵"
 },
 "HT": {
  "home": "https://tigers.co.kr/tigers/bi/uniform",
  "away": "https://tigers.co.kr/tigers/bi/uniform",
  "source": "KIA 타이거즈 구단 CI"
 },
 "HH": {
  "home": "https://spyder.co.kr/product/detail.html?product_no=17191",
  "away": "https://spyder.co.kr/product/detail.html?product_no=17195",
  "source": "스파이더코리아"
 },
 "WO": {
  "home": "https://nolmdshop.com/product/detail.html?product_no=2353",
  "away": "https://nolmdshop.com/product/detail.html?product_no=2354",
  "source": "NOL MD shop"
 },
 "SK": {
  "home": "https://kbomarket.com/product/detail.html?product_no=634",
  "away": "https://kbomarket.com/product/detail.html?product_no=635",
  "source": "KBO마켓 레플리카"
 },
 "NC": {
  "home": "https://store.ncdinos.com/product/detail.html?product_no=2351",
  "away": "https://store.ncdinos.com/product/detail.html?product_no=2350",
  "source": "NC 다이노스 팀스토어"
 },
 "KT": {
  "home": "https://kbomarket.com/product/detail.html?product_no=668",
  "away": "https://kbomarket.com/product/detail.html?product_no=669",
  "source": "KBO마켓 레플리카"
 }
};
function zoomKit88(){
 return '<button type="button" data-kit-view class="zoomKit88" title="유니폼 크게 보기" aria-label="유니폼 크게 보기"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15"/></svg></button>'
}
function viewKit88(control){
 const canvas=control.parentElement.querySelector('.jersey-canvas');
 if(!canvas||document.querySelector('.locker88'))return;
 const {club,year,name,num}=canvas.dataset;
 let y=Number(year);
 const current=Number.isInteger(y)&&y>=2001&&y<=2050?y:2026;
 y=current;
 const locker=document.createElement('dialog');
 locker.className='locker88';
 locker.setAttribute('aria-label','유니폼 크게 보기');
 const years=Array.from({length:26},(_,i)=>2026-i).filter(v=>league(v).includes(club));
 if(y>2026)years.unshift(y);
 if(!years.includes(y))return;
 const originalRoad=roadKit85;
 const reference=()=>{
  const slot=locker.querySelector('.kitRef88'),link=y===2026?kitLinks88[club]:null;
  const detail=roadKit85?'원정':'홈';
  const archive=kitSource90(club,y,detail);
  if(archive){slot.innerHTML=archive;return}
  slot.innerHTML=link?'<a target="_blank" rel="noopener noreferrer" href="'+esc(link[roadKit85?'away':'home'])+'">2026 '+detail+' 참고 사진 ↗</a><small>'+esc(link.source)+'</small>':'<small>연도별 자료를 참고해 그린 유니폼입니다.</small>'
 };
 const renderKit=()=>{
  const face=(locker.querySelector('.jersey-canvas')||canvas).dataset.face90;
  const marker=club84(club,y);
  locker.style.setProperty('--accent88',marker.color);
  const shown=!name&&num===String(current%100)?y%100:num==='–'?null:Number(num);
  locker.innerHTML='<div class="kitHeader88">'+crest84(club,y)+'<div>'+badgeRef90(club,y)+'<h2>'+esc(clubName(club,y))+'</h2></div>'+
   '<button type="button" aria-label="유니폼 닫기" class="closeKit88">×</button></div>'+
   '<div class="kitBody88">'+jerseyHTML(club,shown,y,name)+'</div>'+
   (name?'<div class="kitLabel88">'+esc(name)+' · '+(shown===null?'배번 미정':'#'+shown)+(y!==current?' 마킹 미리보기':'')+'</div>':'')+
   '<div class="kitOptions88"><select aria-label="유니폼 시즌">'+years.map(year=>'<option value="'+year+'"'+(y===year?' selected':'')+'>'+year+' 시즌</option>').join('')+'</select><div class="kitRef88"></div></div>';
  locker.querySelector('.closeKit88').onclick=()=>locker.close();
  locker.querySelector('select').onchange=e=>{y=Number(e.target.value);renderKit();locker.querySelector('select').focus({preventScroll:true})};
  const preview=locker.querySelector('.jersey-canvas');
  preview.dataset.face90=face||'front';
  initJersey(preview);
  reference()
 };
 locker.addEventListener('click',e=>{
  if(e.target.closest('.venue85'))reference();
  if(e.target===locker){
   const r=locker.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)locker.close()
  }
 });
 locker.addEventListener('close',()=>{
  locker.remove();
  if(roadKit85!==originalRoad)switchKit85();
  if(control.isConnected)control.focus({preventScroll:true})
 },{once:true});
 document.body.append(locker);
 locker.showModal();renderKit();locker.querySelector('.closeKit88').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-kit-view]');
 if(b){e.preventDefault();viewKit88(b)}
});
