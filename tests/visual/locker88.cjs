'use strict';
// Isolated Chromium. Supply --live for official logos. No product pages opened.
const assert=require('node:assert/strict'),path=require('node:path'),root=path.resolve(__dirname,'../..');
const {chromium}=require(path.join(root,'audit-82','package'));
const live=process.argv.includes('--live');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const page=await browser.newPage({reducedMotion:'reduce'});
 page.setDefaultTimeout(16000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.hostname==='test.local'&&/^\/dynasty8\/[\w.-]+$/.test(u.pathname))return route.fulfill({path:path.join(root,'public',u.pathname)});
  if(live&&u.protocol==='https:'&&route.request().resourceType()==='image')return route.continue();
  return route.abort()
 });
 await page.goto('http://test.local/dynasty8/index.html');
 const l=page.locator('dialog.locker88'),go=sel=>page.locator(sel).first().click();
 let tests=0;const links=new Set();
 for(const [width,height] of [[360,800],[390,844],[412,915],[768,1024],[1440,900]]){
  await page.setViewportSize({width,height});
  for(const t of width===390?['SS','BE','LG','LT','HT','HH','SK','WO','NC','KT']:['HH']){
   await go('[data-do=choose][data-key='+t+']');
   await go('.cover84 .zoomKit88');
   await l.waitFor();
   const measure=async()=>{
    assert(await l.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
    assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth+1));
    assert.equal(await l.locator('.jersey-canvas').getAttribute('data-club'),t)
   };
   for(const venue of ['home','away']){
    await measure();
    assert.equal(await l.locator('.jersey-wrap').getAttribute('data-venue'),venue);
    const a=l.locator('.kitRef88 a');
    const ref=await a.getAttribute('href');
    assert.match(ref,/^https:\/\//);
    assert.equal(await a.getAttribute('rel'),'noopener noreferrer');
    assert.equal(ref,await page.evaluate(([t,k])=>kitLinks88[t][k],[t,venue]));
    links.add(ref);
    if(venue==='home'){
     if(t==='HH'&&width===390){
      await page.waitForTimeout(360);
      await page.screenshot({path:path.join(root,'audit-82','kitLive88-'+(live?'live':'local')+'.png')})
     }
     await l.locator('.venue85').click()
    }
   }
   const year=t==='NC'?'2013':t==='KT'?'2015':t==='WO'?'2008':'2001';
   await l.locator('select').selectOption(year);
   await measure();
   const archive=l.locator('.kitRef88 a');
   assert.equal(await archive.count(),1);
   {
    assert.match(await archive.getAttribute('href'),/^https:\/\//);
    assert.equal(await archive.getAttribute('rel'),'noopener noreferrer');
    assert.match(await archive.innerText(),/원정 참고 자료/);
    assert.notEqual(await archive.getAttribute('href'),await page.evaluate(t=>kitLinks88[t].away,t))
   }
   assert.equal(await l.locator('.jersey-canvas').getAttribute('data-num'),String(+year%100));
   await l.locator('.flip84').click();
   await page.keyboard.press('Escape');await l.waitFor({state:'detached'});
   assert.deepEqual(await page.evaluate(()=>[sel,yr,roadKit85]),[t,2026,false]);tests++
  }
 }
 assert.equal(links.size,19);
 await page.setViewportSize({width:360,height:800});
 await go('[data-do=start]');
 await go('.banner84 .zoomKit88');await l.locator('.closeKit88').click();await l.waitFor({state:'detached'});
 await page.evaluate(()=>profile(own().find(p=>p.jersey!=null).id));
 await go('#modal .venue85');await go('#modal .flip84');
 await go('#modal .zoomKit88');
 assert.equal(await l.locator('.jersey-canvas').getAttribute('data-face90'),'back');
 await l.locator('select').selectOption('2006');await l.locator('.kitLabel88').waitFor();
 assert.equal(await l.locator('.jersey-canvas').getAttribute('data-face90'),'back');
 await page.keyboard.press('Escape');await l.waitFor({state:'detached'});
 assert(await page.locator('#modal').isVisible());
 assert.equal(await page.locator('#modal .jersey-canvas').getAttribute('data-face90'),'back');
 assert.deepEqual(await page.evaluate(()=>[S.y,S.team]),[2026,'HH']);assert.deepEqual(errors,[]);
 console.log({tests,links:links.size,profile:true,live})
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


