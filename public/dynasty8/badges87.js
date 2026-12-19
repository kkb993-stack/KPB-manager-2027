'use strict';
// PNGs displayed by LG Twins' standings. Identifiers stay fixed across saves:
// never substitute a current club for a different historical owner.
const png87={
 SS:[2008,'1768822469649'],
 BE:[2025,'1768822378153'],
 LG:[2017,'1768822273638'],
 LT:[2023,'1768822293133'],
 HT:[2021,'1768822214480'],
 HH:[2025,'1768822191904'],
 WO:[2019,'1768822548535'],
 SK:[2024,'1768822437008'],
 NC:[2013,'1768822327807'],
 KT:[2015,'1768822254748']
};
// Separate from the current standings. Only the regular emblems identified
// by season in the Twins' history museum, excluding commemorative versions.
const history87={
 LG:[
  [1990,2005,'https://www.lgtwins.com/images/sub/twins/img_emblem_09.jpg','round'],
  [2006,2016,'https://www.lgtwins.com/images/sub/twins/img_emblem_05.jpg','ground']
 ]
};
function oldBadge87(team,year){
 if(Object.hasOwn(history87,team))return history87[team].find(([from,to])=>year>=from&&year<=to)
}
function badgeURL87(team,year){
 const item=Object.hasOwn(png87,team)&&png87[team];
 return item&&year>=item[0]?'https://ep-prod-cdcqfmasbve4b4gv.a01.azurefd.net/team/'+item[1]+'.png':oldBadge87(team,year)?.[2]||''
}

// Keep the vector visible during decoding or if a club's CDN is unavailable.
// Requests send only the public filename, with no game or career parameters.
const missing87=new Set();
function badgeImage87(team,year){
 if(typeof location!=='undefined'&&location.protocol==='file:')return '';
 const src=badgeURL87(team,year);
 if(!src)return '';
 const crop=oldBadge87(team,year)?.[3];
 const attr=missing87.has(src)||(typeof navigator!=='undefined'&&navigator.onLine===false)?'data-src':'src';
 return '<img class="badge87" alt="" draggable="false" width="100" height="100" decoding="async" loading="lazy" referrerpolicy="no-referrer" '+(crop?'data-cut="'+crop+'" ':'')+attr+'="'+src+'">'
}
if(typeof document!=='undefined'&&document.addEventListener){
 document.addEventListener('load',event=>{
  const img=event.target;
  if(img.classList?.contains('badge87')&&img.naturalWidth)img.classList.add('loaded87')
 },true);
 document.addEventListener('error',event=>{
  const img=event.target;
  if(img.classList?.contains('badge87'))missing87.add(img.src)
 },true);
 if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('online',()=>{
  missing87.clear();
  document.querySelectorAll('img.badge87:not(.loaded87)').forEach(img=>{img.src=img.dataset.src||img.src})
 })
}
