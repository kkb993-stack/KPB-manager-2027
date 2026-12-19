// Run from the project root using audit-82/node.exe tests/visual/kits87.cjs
// --baseline routes only kit.js to the unchanged 8.6 reference snapshot.
// --flat exercises the actual no-WebGL code path. No user profiles are read.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),output=path.join(root,'audit-82');
const {chromium}=require(path.join(output,'package'));
const baseline=process.argv.includes('--baseline'),flat=process.argv.includes('--flat');
const label=process.argv.find(s=>s.startsWith('--label='))?.slice(8)||((baseline?'before':'after')+(flat?'-flat':''));
assert.match(label,/^[a-z0-9-]+$/);
const teams=['SS','BE','LG','LT','HT','HH','SK','WO','NC','KT'];
const presets={
 modern:teams.map(t=>[t,2026]),
 legacy:[['SK',2001],['SK',2008],['SK',2016],['HD',2007],['WO',2008],
  ['WO',2015],['LT',2005],['LT',2019],['HH',2019],['HT',2009]],
 classic:[['SS',2001],['SS',2020],['BE',2004],['BE',2020],['LG',2001],
  ['KT',2015],['NC',2013],['HT',2001],['HH',2001],['SB',1999]],
 transitions:[['SK',2002],['SK',2004],['SK',2022],['LT',2010],['LG',2016],
  ['BE',2023],['KT',2020],['HT',2012],['HT',2017],['WO',2009]]
};
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 const problems=[];
 try{
  const page=await browser.newPage({viewport:{width:1450,height:620},reducedMotion:'reduce'});
  page.on('pageerror',e=>problems.push(e.message));
  page.on('console',e=>{if(e.type()==='error'||e.text().includes('3D jersey fallback'))problems.push(e.text())});
  await page.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.origin!=='http://localhost')return r.fulfill({body:'',contentType:'text/css'});
   if(!/^\/dynasty8\/[\w.-]+$/.test(u.pathname))return r.fulfill({status:404,body:''});
   const base=baseline&&u.pathname==='/dynasty8/kit.js'?path.join(output,'86'):root;
   const file=path.join(base,'public',u.pathname);
   return fs.existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404,body:''})
  });
  if(flat)await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){
    return type==='webgl'?null:get.call(this,type,...args)
   }
  });
  await page.goto('http://localhost/dynasty8/index.html');
  await page.waitForSelector('#startYear');
  await page.evaluate(()=>document.fonts.ready);
  if(baseline)assert.ok(fs.existsSync(path.join(output,'86/public/dynasty8/kit.js')));
  async function shot(name){
   await page.screenshot({path:path.join(output,'kit87-'+label+'-'+name+'.png')})
  }
  if(!process.argv.includes('--quick')){
   const sizes=[[360,800,'SK',2001],[390,844,'WO',2026],[412,915,'BE',2026],[768,1024,'HT',2026],[1440,900,'SS',2026]];
   for(const [width,height,t,y] of sizes){
    await page.setViewportSize({width,height});
    await page.selectOption('#startYear',String(y));
    await page.locator('[data-do=choose][data-key='+t+']').first().click();
    const kit=page.locator('.jersey-wrap:visible').first();
    await kit.scrollIntoViewIfNeeded();
    const check=await kit.evaluate(el=>{
     const c=el.querySelector('canvas');
     return {
      club:c.dataset.club,year:+c.dataset.year,
      fit:document.documentElement.scrollWidth<=innerWidth,
      touches:['.venue85','.flip84'].map(s=>{
       const b=el.querySelector(s),r=b.getBoundingClientRect();
       return b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))&&r.width>=44&&r.height>=44
      })
     }
    });
    console.log(width,check);
    assert.deepEqual(check,{club:t,year:y,fit:true,touches:[true,true]});
    await shot('start-'+width);
    await kit.locator('.venue85').click();
    await kit.locator('.flip84').click();
    assert.match(await kit.locator('canvas').getAttribute('aria-label'),/원정 유니폼 뒷면/);
    await kit.locator('.venue85').click();
    await kit.locator('.flip84').click();
    assert.match(await kit.locator('canvas').getAttribute('aria-label'),/홈 유니폼 앞면/);
   }
   if(!flat){
    await page.emulateMedia({reducedMotion:'no-preference'});
    const kit=page.locator('.jersey-wrap:visible').first();
    await kit.locator('.flip84').click();
    await kit.locator('.venue85').click();
    await page.waitForSelector('.jersey-wrap canvas[aria-label*="원정 유니폼 뒷면"]');
    const rect=await kit.boundingBox();
    await page.mouse.move(rect.x+rect.width*.9,rect.y+rect.height*.4);
    await page.mouse.down();
    await page.mouse.move(rect.x+rect.width*.1,rect.y+rect.height*.4,{steps:10});
    await page.mouse.up();
    assert.match(await kit.locator('canvas').getAttribute('aria-label'),/원정 유니폼 앞면/);
    await page.emulateMedia({reducedMotion:'reduce'})
   }
   await page.setViewportSize({width:1450,height:620})
  }
  for(const [name,items] of Object.entries(presets)){
   if(name!=='modern'&&process.argv.includes('--quick'))continue;
   await page.evaluate(rows=>{
    document.body.innerHTML='';
    document.body.style.cssText='margin:0;padding:0;background:#142031;display:grid;grid-template-columns:repeat(5,290px);grid-auto-rows:310px;text-align:center;color:white;';
    roadKit85=false;
    for(const [team,year] of rows){
     const el=document.createElement('div');
     el.innerHTML='<div style="width:286px;margin:auto">'+jerseyHTML(team,26,year,'김야구')+'</div>'+team+' · '+year;
     document.body.appendChild(el)
    }
   },items);
   // Allow removal observers from the preceding gallery to release contexts.
   await page.evaluate(()=>document.querySelectorAll('.jersey-canvas').forEach(initJersey));
   assert.equal(await page.locator('.jersey-wrap.is3d').count(),flat?0:items.length);
   await shot(name+'-home');
   await page.locator('.venue85').first().press('Enter');
   await page.locator('.venue85').first().evaluate(el=>el.blur());
   assert.equal(await page.locator('.jersey-wrap[data-venue="away"]').count(),items.length);
   await shot(name+'-away');
   await page.locator('.flip84').first().press('Space');
   await page.locator('.flip84').first().evaluate(el=>el.blur());
   await page.evaluate(()=>document.querySelectorAll('.flip84').forEach((b,i)=>{if(i)b.click()}));
   assert.equal(await page.locator('.jersey-canvas[aria-label*="뒷면"]').count(),items.length);
   await shot(name+'-back');
   await page.locator('.venue85').first().click();
   assert.equal(await page.locator('.jersey-canvas[aria-label*="홈 유니폼 뒷면"]').count(),items.length);
   console.log(name,items.length,flat?'canvas':'webgl')
  }
  const timing=await page.evaluate(rows=>{
   const source=document.createElement('canvas'),samples=[];
   Object.assign(source.dataset,{num:'26',name:'김야구'});
   for(let round=0;round<3;round++)for(const [club,year] of rows){
    Object.assign(source.dataset,{club,year,word:teamWord(club,year)});
    const t=performance.now(),cv=fabric84(source,1,round===2);
    cv.getContext('2d').getImageData(256,190,1,1);
    if(round)samples.push(performance.now()-t);
    cv.width=0
   }
   samples.sort((a,b)=>a-b);
   return {count:samples.length,medianMs:(samples[9]+samples[10])/2,p90Ms:samples[17]}
  },presets.modern);
  console.log('texture + pixel readback',timing);
  await page.evaluate(()=>document.body.replaceChildren());
  assert.equal(await page.locator('.jersey-canvas').count(),0);
  assert.deepEqual(problems,[])
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
