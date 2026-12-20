'use strict';
// node tests/visual/badges87.cjs [--chrome] [--live]
// --chrome uses an isolated Playwright profile without external traffic.
// --live also verifies current standings, KBO and official museum images.
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),dir=path.join(root,'public','dynasty8');
const out=path.join(root,'audit-82'),source='https://ep-prod-cdcqfmasbve4b4gv.a01.azurefd.net/team/';
const history='https://www.lgtwins.com/images/sub/twins/img_emblem_';
const kbo='https://6ptotvmi5753.edge.naverncp.com/KBO_IMAGE/emblem/regular/';
const museums=[
 ['HT',2001,2009,'https://tigers.co.kr/history/static/media/img_kia01.88a1c057.jpg','KIA 타이거즈',324,305,'tiger01'],
 ['HT',2010,2016,'https://tigers.co.kr/history/static/media/img_kia19.1dc84956.jpg','KIA 타이거즈',324,305,'tiger10'],
 ['BE',2001,2009,'https://www.doosanbears.com/_next/image?url=%2Fimages%2Fimg_emeblem3.png&w=1200&q=75','두산 베어스',1088,152,'bear99']
];
const isMuseum=url=>museums.some(row=>row[3]===url);
const archived=[
 ['HD',2001,2007,'2018/emblem_HD.png','현대 유니콘스'],
 ['BE',2010,2024,'2018/emblem_OB.png','두산 베어스'],
 ['HH',2007,2024,'2018/emblem_HH.png','한화 이글스'],
 ['LT',2018,2022,'2018/emblem_LT.png','롯데 자이언츠'],
 ['HT',2017,2020,'2018/emblem_HT.png','KIA 타이거즈'],
 ['WO',2016,2018,'2018/emblem_WO.png','넥센 히어로즈'],
 ['SK',2006,2019,'2018/emblem_SK.png','SK 와이번스'],
 ['SK',2020,2020,'2020/emblem_SK.png','SK 와이번스'],
 ['SK',2021,2023,'2021/emblem_SK.png','SSG 랜더스']
];
const eras={
 SS:[2001,2008],BE:[2001,2010,2025],LG:[2001,2006,2017],LT:[2001,2003,2009,2018,2023],
 HT:[2001,2010,2017,2021],HH:[2001,2007,2025],HD:[2001],WO:[2008,2009,2010,2016,2019],
 SK:[2001,2006,2020,2021,2024],NC:[2013],KT:[2015]
};
const widths=[[360,800],[390,844],[412,915],[768,1024],[1440,900]];
const live=process.argv.includes('--live');
function checkYears(){
 const sandbox=vm.createContext({});
 for(const file of ['base.js','badges87.js','brand84.js'])vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),sandbox);
 const {crest84,badgeArt85,badgeURL87}=sandbox,links=new Set();
 const coverage=[];
 for(let year=2001;year<=2026;year++)for(const team of sandbox.league(year))coverage.push(badgeURL87(team,year));
 assert.deepEqual([coverage.length,coverage.filter(Boolean).length,new Set(coverage.filter(Boolean)).size],[234,191,24]);
 assert.equal(sandbox.clubName('HT',2001),'KIA 타이거즈');
 assert.equal(badgeURL87('HT',2000),'');
 for(const [team,seasons] of Object.entries(eras)){
  for(const start of seasons){
   const html=crest84(team,start,true);
   assert.match(html,/class="crest84 crestBig" aria-hidden="true"/);
   assert.match(html,/<svg[^>]+viewBox="0 0 100 100"/);
   assert.doesNotMatch(html,/NaN|undefined|Infinity/);
   if(start!==seasons[0])assert.notEqual(badgeArt85(team,start-1),badgeArt85(team,start),team+' '+start);
  }
  const url=badgeURL87(team,seasons.at(-1));
  if(team==='HD'){assert.equal(url,kbo+archived[0][3]);continue}
  assert.ok(url.startsWith(source));assert.match(url,/\/\d+\.png$/);
  assert.equal(badgeURL87(team,2040),url);links.add(url)
 }
 assert.equal(links.size,10);
 for(const [team,seasons] of Object.entries(eras)){
  if(team==='LG')continue;
  for(let year=2000;year<=(team==='HD'?2040:seasons.at(-1)-1);year++){
   const row=archived.find(([club,from,to])=>team===club&&year>=from&&year<=to);
   const extra=museums.find(([club,from,to])=>team===club&&year>=from&&year<=to);
   assert.equal(badgeURL87(team,year),row?kbo+row[3]:extra?.[3]||'',team+' '+year);
   if(extra)assert.ok(crest84(team,year).includes('data-cut="'+extra[7]+'"'));
   if(row)assert.match(crest84(team,year),/data-cut="(compact|wide)"/)
  }
 }
 sandbox.location={protocol:'file:'};
 for(const [team,year] of [...archived,...museums,['LG',2001],['LG',2010],['SK',2026]]){
  const html=crest84(team,year);
  assert.doesNotMatch(html,/<img/);
  assert.match(html,/<svg/)
 }
 delete sandbox.location;
 for(const [year,file] of [[1990,'09'],[2001,'09'],[2005,'09'],[2006,'05'],[2016,'05']]){
  assert.equal(badgeURL87('LG',year),history+file+'.jpg');
  assert.match(crest84('LG',year),/data-cut="(round|ground)"/)
 }
 assert.equal(badgeURL87('LG',1989),'');
 assert.doesNotMatch(crest84('LG',2017),/data-cut/);
 assert.match(badgeArt85('WO',2008),/WOORI/);
 assert.doesNotMatch(badgeArt85('WO',2009),/WOORI|NEXEN|SEOUL|KIWOOM/);
 assert.doesNotMatch(badgeArt85('WO',2008),/<circle/);
 assert.match(badgeArt85('WO',2009),/The Heroes Baseball Club in Seoul/);
 assert.match(badgeArt85('WO',2009),/<circle/);
 let refs=0;
 sandbox.esc=s=>s.replaceAll('&','&amp;');
 for(let year=2001;year<=2026;year++)for(const team of sandbox.league(year)){
  const ref=sandbox.badgeRef90(team,year);
  if(badgeURL87(team,year))assert.equal(ref,'<span>UNIFORM</span>');
  else{
   assert.match(ref,/href="https:\/\//);assert.match(ref,/rel="noopener noreferrer"/);refs++
  }
 }
 assert.equal(refs,43);
 assert.match(sandbox.badgeRef90('WO',2009),/2009KBO_guide\.pdf#page=162/);
 assert.match(badgeArt85('WO',2010),/NEXEN/);
 assert.equal(badgeArt85('WO',2016),badgeArt85('WO',2018));
 assert.match(badgeArt85('LT',2009),/SINCE 1982/);
 assert.doesNotMatch(badgeArt85('LT',2008),/SINCE 1982/);
 assert.doesNotMatch(crest84('SK',2020),/SSG|LANDERS/);
 assert.doesNotMatch(crest84('HD',2007),/HEROES|KIWOOM/);
 assert.equal(badgeURL87('__proto__',2026),'');
 assert.equal(badgeURL87('constructor',2026),'');
 const index=fs.readFileSync(path.join(dir,'index.html'),'utf8');
 assert.ok(index.includes('badges87.css')&&index.indexOf('badges87.js')>=0&&index.indexOf('badges87.js')<index.indexOf('brand84.js'));
 console.log('Era boundaries, file mode, fourteen historic and ten current club links passed.');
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
  if((s.startsWith(source)||s.startsWith(history)||s.startsWith(kbo)||isMuseum(s))&&req.resourceType()==='image'){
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
 const shot=name=>page.screenshot({path:path.join(out,'emblem89-'+mode+'-'+name+'.png')});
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
 const checks=archived.map(([t,y,to,f,n])=>[t,y,to,kbo+f,n,64,41]);
 for(const [i,[team,year,,src,name,nw,nh,cut]] of [...checks,...museums].entries()){
  const [width,height]=widths[i%widths.length];
  await page.setViewportSize({width,height});
  await page.selectOption('#startYear',String(year));await choose(team);
  assert.equal(await page.locator('.clubPreview84 h1').innerText(),name);
  const tile='.club84[data-key='+team+']';
  const selected=page.locator(tile);
  assert.equal(await selected.getAttribute('aria-pressed'),'true');
  await selected.scrollIntoViewIfNeeded();
  for(const area of [tile,'.clubPreview84']){
   const selector=area+' .badge87';
   if(active)await page.waitForSelector(selector+'.loaded87');
   const state=await page.locator(selector).evaluate(img=>({
    src:img.dataset.src||img.src,width:img.naturalWidth,height:img.naturalHeight,
    visible:getComputedStyle(img.nextElementSibling).visibility,
    overflow:document.documentElement.scrollWidth>innerWidth
   }));
   assert.deepEqual(state,{src,width:active?nw:0,height:active?nh:0,
    visible:active?'hidden':'visible',overflow:false},mode+' '+area+' '+year)
   if(cut){
    const actual=await page.locator(selector).evaluate(img=>[img.dataset.cut,getComputedStyle(img).clipPath!=='none',getComputedStyle(img).objectFit]);
    assert.deepEqual(actual,[cut,true,cut==='bear99'?'cover':'contain'])
   }
  }
  if(active)await shot('archive-'+team+'-'+year+'-'+width)
  if(cut&&active)for(const [w,h] of widths){
   await page.setViewportSize({width:w,height:h});
   const checks=await page.evaluate(tile=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    const icon=rect(tile+' .badge87'),name=rect(tile+' b');
    const preview=rect('.clubPreview84 .badge87'),kit=rect('.cover84 .kit84');
    return [icon.right<=name.left,preview.right<=kit.left,document.documentElement.scrollWidth<=innerWidth];
   },tile);
   assert.deepEqual(checks,[true,true,true],cut+' '+w)
  }
 }
 assert.equal([...requests].filter(s=>s.startsWith(kbo)).length,mode==='offline'?0:9);
 assert.equal([...requests].filter(isMuseum).length,mode==='offline'?0:museums.length);
 for(const [i,[team,year]] of [
  ['SS',2001],['HH',2006],['SK',2005],['LT',2001],['LT',2003],
  ['LT',2009],['WO',2008],['WO',2009],['WO',2010],['WO',2016],['WO',2017]
 ].entries()){
  const [width,height]=widths[i%widths.length];
  await page.setViewportSize({width,height});
  await page.selectOption('#startYear',String(year));await choose(team);
  const remote=team==='WO'&&year>=2016;
  for(const root of ['.clubPreview84','.club84[data-key='+team+']']){
   const badge=page.locator(root+' .crest84');
   if(remote&&active)await badge.locator('.loaded87').waitFor();
   const result=await badge.evaluate(box=>{
    const svg=box.querySelector('svg'),rect=svg.getBoundingClientRect(),img=box.querySelector('img');
    return [rect.width>=32,Math.abs(rect.width-rect.height)<1,
      getComputedStyle(svg).visibility==='visible',!!img,
      document.documentElement.scrollWidth<=innerWidth]
   });
   assert.deepEqual(result,[true,true,!(remote&&active),remote,true],mode+' '+team+' '+year)
  }
  if(mode!=='missing')await shot('classic-'+year+'-'+team+'-'+width)
 }
 if(active){
  // A decoded but differently sized sprite must not displace the team's SVG.
  const retained=await page.evaluate(async cuts=>{
   const valid=[];
   for(const cut of cuts){
    const wrap=document.createElement('span');wrap.className='crest84';
    wrap.innerHTML='<img class="badge87"><svg></svg>';
    const img=wrap.firstChild;img.dataset.cut=cut;document.body.append(wrap);
    img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"/>');
    await img.decode();
    await new Promise(resolve=>requestAnimationFrame(resolve));
    valid.push(img.naturalWidth===32&&!img.classList.contains('loaded87')&&getComputedStyle(img.nextElementSibling).visibility==='visible');
    wrap.remove()
   }
   return valid
  },museums.map(row=>row[7]));
  assert.deepEqual(retained,museums.map(()=>true))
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
 }else{
  await page.setViewportSize({width:390,height:844});
  await page.selectOption('#startYear','2006');await choose('SK');
  await page.locator('[data-do=start]').tap();
  const selector='.gm84 h1 .crest84 img.loaded87';
  await page.waitForSelector(selector);
  assert.equal(await page.locator(selector).getAttribute('src'),kbo+'2018/emblem_SK.png');
  assert.ok((await page.locator('.gm84 h1').innerText()).includes('SK'));
  await shot('office-2006')
 }
 assert.deepEqual(errors,[]);
 await page.close();console.log(mode+' lobby and selection passed at five widths.')
}
async function fileMode(browser){
 const page=await browser.newPage({viewport:{width:390,height:844}}),images=[];
 await page.route(/^https?:/,route=>{
  if(route.request().resourceType()==='image')images.push(route.request().url());
  return route.abort()
 });
 await page.goto(require('node:url').pathToFileURL(path.join(dir,'index.html')).href);
 for(const year of [2001,2018,2026]){
  await page.selectOption('#startYear',String(year));
  await page.waitForSelector('.club84 .crest84 svg:visible');
  assert.equal(await page.locator('.club84 .badge87').count(),0)
 }
 assert.deepEqual(images,[]);await page.close();
 console.log('file: real Chrome, 2001/2018/2026, no remote images')
}
async function main(){
 checkYears();if(!live&&!process.argv.includes('--chrome'))return;
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||path.join(out,'package'));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  await fileMode(browser);await lobby(browser,'offline');await lobby(browser,'missing');
  if(live)await lobby(browser,'live')
 }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
