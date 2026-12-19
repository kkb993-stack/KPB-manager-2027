'use strict';
// node tests/visual/badges87.cjs [--chrome] [--live]
// --chrome uses an isolated Playwright profile without external traffic.
// --live also verifies current standings images and official museum images.
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),dir=path.join(root,'public','dynasty8');
const out=path.join(root,'audit-82'),source='https://ep-prod-cdcqfmasbve4b4gv.a01.azurefd.net/team/';
const history='https://www.lgtwins.com/images/sub/twins/img_emblem_';
const eras={
 SS:[2001,2008],BE:[2001,2010,2025],LG:[2001,2006,2017],LT:[2001,2003,2009,2018,2023],
 HT:[2001,2010,2017,2021],HH:[2001,2007,2025],HD:[2001],WO:[2008,2009,2010,2016,2019],
 SK:[2001,2006,2020,2021,2024],NC:[2013],KT:[2015]
};
const widths=[[360,800],[390,844],[412,915],[768,1024],[1440,900]];
const live=process.argv.includes('--live');
function checkYears(){
 const sandbox=vm.createContext({});
 for(const file of ['badges87.js','brand84.js'])vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),sandbox);
 const {crest84,badgeArt85,badgeURL87}=sandbox,links=new Set();
 for(const [team,seasons] of Object.entries(eras)){
  for(const start of seasons){
   const html=crest84(team,start,true);
   assert.match(html,/class="crest84 crestBig" aria-hidden="true"/);
   assert.match(html,/<svg[^>]+viewBox="0 0 100 100"/);
   assert.doesNotMatch(html,/NaN|undefined|Infinity/);
   if(start!==seasons[0])assert.notEqual(badgeArt85(team,start-1),badgeArt85(team,start),team+' '+start);
  }
  const url=badgeURL87(team,seasons.at(-1));
  if(team==='HD'){assert.equal(url,'');continue}
  assert.equal(badgeURL87(team,seasons.at(-1)-1),team==='LG'?history+'05.jpg':'');
  assert.ok(url.startsWith(source));assert.match(url,/\/\d+\.png$/);
  assert.equal(badgeURL87(team,2040),url);links.add(url)
 }
 assert.equal(links.size,10);
 for(const [year,file] of [[1990,'09'],[2001,'09'],[2005,'09'],[2006,'05'],[2016,'05']]){
  assert.equal(badgeURL87('LG',year),history+file+'.jpg');
  assert.match(crest84('LG',year),/data-cut="(round|ground)"/)
 }
 assert.equal(badgeURL87('LG',1989),'');
 assert.doesNotMatch(crest84('LG',2017),/data-cut/);
 assert.match(badgeArt85('WO',2008),/WOORI/);
 assert.doesNotMatch(badgeArt85('WO',2009),/WOORI|NEXEN|SEOUL|KIWOOM/);
 assert.doesNotMatch(crest84('SK',2020),/SSG|LANDERS/);
 assert.doesNotMatch(crest84('HD',2007),/HEROES|KIWOOM/);
 assert.equal(badgeURL87('__proto__',2026),'');
 assert.equal(badgeURL87('constructor',2026),'');
 const index=fs.readFileSync(path.join(dir,'index.html'),'utf8');
 assert.ok(index.includes('badges87.css')&&index.indexOf('badges87.js')>=0&&index.indexOf('badges87.js')<index.indexOf('brand84.js'));
 console.log('Era boundaries, two historic and ten current club links passed.');
}
async function measureArchive(page){
 // A detached profile is offline. Include markup, DOM parsing and layout,
 // exclude image transfer, jersey rendering, GPU work and page navigation.
 const times=await page.evaluate(()=>{
  const sample=[],years=[2001,2006,2010,2018,2021],box=document.createElement('div');
  document.body.append(box);
  for(let i=0;i<115;i++){
   const year=years[i%years.length],clubs=league(year),start=performance.now();
   box.innerHTML=clubs.map(team=>crest84(team,year,true)).join('');
   void box.offsetWidth;
   if(i>=5)sample.push(performance.now()-start)
  }
  box.remove();sample.sort((a,b)=>a-b);
  return [sample[55],sample[104]].map(ms=>ms.toFixed(2))
 });
 console.log('Offline 8–10 badges, 110 samples, median / p95 ms:',times.join(' / '))
}
async function open(browser,mode){
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 const errors=[],requests=new Set();page.setDefaultTimeout(12000);
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{
  const req=route.request(),s=req.url(),u=new URL(s);
  if(u.origin==='http://localhost'&&/^\/dynasty8\/[\w.-]+$/.test(u.pathname)){
   const file=path.join(dir,path.basename(u.pathname));
   if(fs.existsSync(file))return route.fulfill({path:file})
  }
  if((s.startsWith(source)||s.startsWith(history))&&req.resourceType()==='image'){
   requests.add(s);
   if(req.headers().referer)errors.push('Unexpected referrer');
   if(mode==='live')return route.continue();
   // Successful HTTP response with invalid PNG body must not hide the SVG.
   return route.fulfill({contentType:'image/png',body:''})
  }
  return route.fulfill({contentType:'text/css',body:''})
 });
 if(mode==='offline')await page.context().setOffline(true);
 await page.goto('http://localhost/dynasty8/index.html',{waitUntil:'domcontentloaded'});
 await page.waitForSelector('#startYear');
 if(mode==='offline')await measureArchive(page);
 const shot=name=>page.screenshot({path:path.join(out,'badge87-'+mode+'-'+name+'.png')});
 const choose=key=>page.locator('.club84[data-key='+key+']').tap();
 return {page,errors,requests,shot,choose}
}
async function lobby(browser,mode){
 const {page,errors,requests,shot,choose}=await open(browser,mode);
 const active=mode==='live';
 await page.selectOption('#startYear','2026');
 if(mode!=='offline')await page.waitForFunction(()=>[...document.querySelectorAll('.club84 .badge87')].every(img=>img.complete));
 if(active)await page.waitForFunction(()=>document.querySelectorAll('.club84 .loaded87').length===10);
 assert.equal(requests.size,mode==='offline'?0:10);
 for(const [width,height] of widths){
  await page.setViewportSize({width,height});
  const problems=await page.evaluate(expectPNG=>{
   const messages=[],tiles=[...document.querySelectorAll('.club84')];
   if(tiles.length!==10||document.documentElement.scrollWidth>innerWidth)messages.push('grid');
   for(const tile of tiles){
    const icon=tile.querySelector('.crest84'),svg=icon.querySelector('svg'),img=icon.querySelector('img');
    const t=tile.getBoundingClientRect(),g=icon.getBoundingClientRect(),n=tile.querySelector('b').getBoundingClientRect();
    if(t.height<44||g.width<32||g.right>n.left||n.right>t.right||g.bottom>t.bottom||g.top<t.top)messages.push('tile '+tile.dataset.key);
    if(expectPNG!==(getComputedStyle(svg).visibility==='hidden'))messages.push('fallback '+tile.dataset.key);
    if(expectPNG!==(getComputedStyle(img).opacity==='1'&&img.naturalWidth>0))messages.push('image '+tile.dataset.key)
   }
   return messages
  },active);
  assert.deepEqual(problems,[],mode+' '+width+' '+problems);
  await shot('lobby-'+width)
 }
 await choose('LT');
 if(active)await page.waitForSelector('.clubPreview84 .loaded87');
 await page.locator('[data-do=theme]:visible').first().tap();
 if(active)await page.waitForSelector('.clubPreview84 .loaded87');
 for(const [width,height] of widths){
  await page.setViewportSize({width,height});
  const inside=await page.evaluate(()=>{
   const q=s=>document.querySelector(s).getBoundingClientRect();
   const box=q('.cover84'),big=q('.clubPreview84 .crestBig'),start=q('.clubPreview84 .scout84'),kit=q('.cover84 .kit84');
   return big.top>=box.top&&big.bottom<=box.bottom&&big.right<=kit.left&&start.bottom<=box.bottom+1&&start.height>=42
  });
  assert.ok(inside,'preview bounds '+width);await shot('selected-'+width)
 }
 for(const [year,code] of [[2001,'09'],[2006,'05']]){
  await page.selectOption('#startYear',String(year));await choose('LG');
  const selector='.clubPreview84 .badge87';
  if(active)await page.waitForSelector(selector+'.loaded87');
  const state=await page.locator(selector).evaluate(img=>({
   src:img.dataset.src||img.src,width:img.naturalWidth,cut:getComputedStyle(img).clipPath,
   visible:getComputedStyle(img.nextElementSibling).visibility
  }));
  assert.equal(state.src,history+code+'.jpg');
  assert.equal(state.width,active?250:0);
  assert.notEqual(state.cut,'none');
  assert.equal(state.visible,active?'hidden':'visible');
  await shot('lg-'+year)
 }
 if(!active){
  for(const [year,team] of [[2001,'HD'],[2009,'WO'],[2011,'SK'],[2021,'SK']]){
   await page.selectOption('#startYear',String(year));await choose(team);
   await page.waitForSelector('.clubPreview84 .crest84>svg:visible');
   await shot('season-'+year)
  }
  await page.selectOption('#startYear','2026');
  await choose('SS');await page.locator('[data-do=start]').tap();
  await page.waitForSelector('.gm84 h1 .crest84 svg:visible');
  await shot('office')
 }
 assert.deepEqual(errors,[]);
 await page.close();console.log(mode+' lobby and selection passed at five widths.')
}
async function main(){
 checkYears();if(!live&&!process.argv.includes('--chrome'))return;
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||path.join(out,'package'));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  await lobby(browser,'offline');await lobby(browser,'missing');
  if(live)await lobby(browser,'live')
 }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
