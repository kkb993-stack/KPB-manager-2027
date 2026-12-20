'use strict';
// node tests/storage/upgrade90.cjs ./audit-82/package ./audit-82/89/public/dynasty8
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(path.resolve(process.argv[2]));
const release=path.resolve(process.argv[3]),current=path.resolve(__dirname,'../../public/dynasty8');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  for(const result of [false,true]){
   const context=await browser.newContext({viewport:{width:360,height:800},reducedMotion:'reduce'});
   const page=await context.newPage();page.setDefaultTimeout(15000);
   page.on('pageerror',e=>errors.push(e.message));
   let root=release;
   await page.route('**/*',r=>{
    const url=new URL(r.request().url());
    if(url.hostname!=='local.test')return r.fulfill({body:''});
    if(!/^\/[a-zA-Z0-9_.-]+$/.test(url.pathname))return r.abort();
    return r.fulfill({path:path.join(root,url.pathname.slice(1))})
   });
   const button=async k=>page.locator('[data-do="'+k+'"]:visible').first().click();
   const boot=async()=>{await page.goto('http://local.test/index.html');await page.waitForSelector('#startYear')};
   await boot();
   const before=await page.evaluate(async done=>{
    yr=2025;sel='HH';eraChoice=2;slot=nextSlot();initial(true);
    if(done){delegateDraft();playYear()}
    await save();
    return [slot,S.y,S.phase,S.data90||false,S.data87,JSON.stringify(S.career)]
   },result);
   assert.deepEqual(before.slice(1,5),[2025,result?'result':'off',false,true]);
   root=current;await boot();await button('resume');
   await page.waitForFunction(()=>!!S);
   const state=async()=>page.evaluate(async()=>{
    const raw=await read8('eight-1');
    const orig=JSON.parse(raw);return [slot,S.y,S.phase,S.data90||false,orig.data90||false,JSON.stringify(S.career),JSON.stringify(orig.career)]
   });
   const original=await page.evaluate(()=>read8('eight-1'));
   await button('settings');await button('preview90');await button('copy90');
   await page.waitForFunction(()=>S?.data90&&slot===2);
   const x=await state();
   assert.deepEqual(x.slice(0,5),[2,2025,before[2],true,false]);
   assert.equal(x[5],before[5]);assert.equal(x[6],before[5]);
   assert.equal(await page.evaluate(()=>read8('eight-1')),original);
   await page.reload();await button('resume');await page.waitForFunction(()=>S?.data90);
   const replay=await page.evaluate(async done=>{
    if(done)rollover();
    delegateDraft();playYear();await save();
    const entries=seasonRows(S.y);
    return [slot,S.y,S.phase,entries.some(({h})=>h.np90),entries.some(({h})=>h.vs90),S.copied90]
   },result);
   const expected=result?2026:2025;
   assert.deepEqual(replay,[2,expected,'result',true,true,expected]);
   assert.equal(await page.evaluate(()=>read8('eight-1')),original);
   await page.evaluate(()=>load8('eight-1'));
   assert.equal((await state())[3],false);
   console.log('PASS',path.relative(process.cwd(),release),before[2],replay);
   await context.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
