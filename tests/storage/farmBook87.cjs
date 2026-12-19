'use strict';
// node tests/storage/farmBook87.cjs ./audit-82/package
const assert=require('node:assert/strict'),path=require('node:path');
const {chromium}=require(process.argv[2]?path.resolve(process.argv[2]):'playwright-core');
const dir=path.resolve(__dirname,'../../public/dynasty8');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(9000);
  await page.route('**/*',route=>{
   const u=new URL(route.request().url());
   if(u.hostname==='dynasty.test'&&/^\/dynasty8\/[\w.-]+$/.test(u.pathname))
    return route.fulfill({path:path.join(dir,path.basename(u.pathname))});
   return route.abort()
  });
  await page.addInitScript(()=>{let s=26;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
  const btn=k=>page.locator('[data-do="'+k+'"]:visible').first().click();
  await page.goto('http://dynasty.test/dynasty8/index.html');
  await page.locator('#startYear').selectOption('2006');
  await page.locator('[data-do=choose][data-key=HH]').click();
  await page.locator('.setup84 summary').click();
  await page.selectOption('#eraChoice','2');
  await btn('start');
  await btn('assistant');
  await btn('doAuto');
  await btn('close');
  const d=await page.evaluate(()=>[S.y,S.team,myPicks().slice(0,2).map(p=>p.name)]);
  console.log(d);
  if(d[2][1]!=='류현진')throw Error('wrong draft');
  await page.locator('[data-do=go][data-key=market]:visible').first().click();
  if(await page.locator('[data-do=hold86][data-key=all]').count())await page.locator('[data-do=hold86][data-key=all]').click();
  await page.locator('[data-do=go][data-key=home]:visible').first().click();
  await btn('simulate');
  await btn('play');
  while(await page.locator('[data-do=receive8]').count())await page.locator('[data-do=receive8]').last().click();
  await btn('start86');
  await page.locator('[data-do=card]').first().waitFor();
  while(await page.locator('[data-do=card]').count())await btn('card');
  
  await page.evaluate(()=>writes);
  await page.reload();await btn('resume');
  for(const mode of ['club','league']){
   await page.locator('[data-do=tab][data-key='+mode+']').first().click();
   const f=page.locator('.farmBook87').first();
   await f.locator('summary').click();
   await f.locator('table').waitFor();
   const data=await page.evaluate(()=>farmRows87(year,tab==='league'?'':reviewTeam));
   const bats=data.filter(q=>q.pa),arms=data.filter(q=>q.ip);
   assert.equal(await f.locator('tbody tr').count(),bats.length);
   assert(bats.some(q=>!q.first));
   await f.locator('[data-farm-role="1"]').click();
   await f.locator('[data-farm-sort="era"]').click();
   assert.equal(await f.locator('tbody tr').count(),arms.length);
   const era=await f.locator('tbody td:nth-child(3)').allTextContents();
   assert.equal(+era[0],Math.min(...arms.map(q=>+q.era.toFixed(2))));
   for(const width of [360,390,412,768,1440]){
    await page.setViewportSize({width,height:900});
    const fits=await f.evaluate(e=>document.documentElement.scrollWidth<=innerWidth&&e.clientWidth+1>=e.scrollWidth);
    assert(fits,mode+width)
   }
   if(mode==='league'){
    await f.locator('tbody button').first().click();
    assert(await page.locator('dialog[open]').count())
   }
   console.log({mode,bats:bats.length,arms:arms.length})
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
