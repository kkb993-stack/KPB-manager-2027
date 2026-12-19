'use strict';
// Run from the project root, using a fresh browser context and local scripts.
const assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),tmp=path.join(root,'audit-82');
const {chromium}=require(path.join(tmp,'package'));
const flat=process.argv.includes('--flat');
const before=process.argv.includes('--before');
const years=[2001,2002,2009,2010,2015,2020,2021,2024,2025,2026];
const label=before?'before':flat?'flat':'after';
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 const issues=[];
 try{
  const page=await browser.newPage({viewport:{width:1400,height:600},reducedMotion:'reduce'});
  page.setDefaultTimeout(45000);
  page.on('pageerror',e=>issues.push(e.message));
  page.on('console',m=>{if(m.type()==='error'||m.text().includes('3D jersey fallback'))issues.push(m.text())});
  await page.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.origin!=='http://localhost')return route.fulfill({body:'',contentType:'text/css'});
   assert(/^\/dynasty8\/[\w.-]+$/.test(url.pathname));
   return route.fulfill({path:path.join(root,'public',url.pathname)})
  });
  if(flat)await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl'?null:get.call(this,type,...args)}
  });
  await page.goto('http://localhost/dynasty8/index.html');
  await page.waitForSelector('#startYear');
  await page.evaluate(()=>document.fonts.ready);
  if(!before){
   await page.setViewportSize({width:360,height:800});
   for(const year of [2001,2002,2010,2024,2025]){
    await page.selectOption('#startYear',String(year));
    await page.locator('[data-do=choose][data-key=BE]').first().click();
    const j=page.locator('.jersey-canvas[data-club=BE][data-year="'+year+'"]:visible').first();
    await j.waitFor();
    for(const side of ['홈','원정']){
     assert((await j.getAttribute('aria-label')).includes(side+' 유니폼 앞면'));
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
     await page.screenshot({path:path.join(tmp,'doosan88-'+label+'-'+year+'-'+(side==='홈'?'home':'away')+'-360.png')});
     await page.locator('.venue85:visible').first().click()
    }
   }
   await page.setViewportSize({width:1400,height:600})
  }
  const renders=await page.evaluate(years=>{
   document.body.style.cssText='margin:0;padding:0;background:#142031;display:grid;grid-template-columns:repeat(5,280px);grid-auto-rows:300px;text-align:center;color:white;font:bold 14px sans-serif';
   document.body.replaceChildren();
   for(const year of years){
    const el=document.createElement('div');
    el.innerHTML='<div style="width:276px;margin:auto">'+jerseyHTML('BE',26,year,'테스트')+'</div>'+year+' · '+short('BE',year);
    document.body.appendChild(el)
   }
   document.querySelectorAll('.jersey-canvas').forEach(initJersey);
   const out=[];
   for(let year=2001;year<=2026;year++)for(const away of [false,true]){
    const sample=document.createElement('canvas');
    Object.assign(sample.dataset,{club:'BE',year,word:teamWord('BE',year),num:'26',name:'테스트'});
    const tex=fabric84(sample,1,away),ctx=tex.getContext('2d');
    const d=uniformDesign85('BE',year,away);
    const at=(x,y)=>Array.from(ctx.getImageData(x,y,1,1).data);
    const region=ctx.getImageData(129,137,253,112).data;
    let red=0,gold=0;
    for(let i=0;i<region.length;i+=4){
     if(region[i]>155&&region[i+1]<82&&region[i+2]<110)red++;
     if(region[i]>182&&region[i+1]>142&&region[i+2]<128)gold++
    }
    out.push({year,away,art:d.art,front:d.front,piping:d.piping,numberLeft:d.numberLeft,sponsor:d.partners?.[1],
     pin:d.pin,pullover:d.pullover,red,gold,chest:at(225,191),back:at(768,252)});
    tex.width=0
   }
   return out
  },years);
  assert.equal(renders.length,52);
  for(const d of renders){
   assert(d.chest[3]===255&&d.back[3]===255);
   if(before)continue;
   assert(!d.pin);
   if(d.year===2001){
    assert.equal(d.art,'bearCrescent');
    assert(d.pullover&&!d.front&&d.gold>140);
   }else if(d.year<2010){
    assert.equal(d.art,'bearPocket');
    assert(!d.pullover&&d.piping&&d.front&&d.numberLeft&&d.gold>110);
   }else if(d.year<2025){
    assert.equal(d.art,d.away?'bearCircle':'doosan');
    assert.equal(d.sponsor,d.year>=2018?'T Station':d.year>=2016?'Hankook':undefined);
    assert.equal(d.front,d.away);assert(d.piping&&d.red>(d.away?140:2400));
   }else{
    assert.equal(d.art,d.away?'bearPatch':'bears');
    assert.equal(d.front,d.away)
   }
  }
  const shot=n=>page.screenshot({path:path.join(tmp,'doosan88-'+label+'-'+n+'.png')});
  assert.equal(await page.locator('.jersey-wrap.is3d').count(),flat?0:years.length);
  for(const side of ['home','away']){
   if(side==='away')await page.locator('.venue85').first().click();
   for(const face of ['front','back']){
    if(face==='back')await page.evaluate(()=>document.querySelectorAll('.flip84').forEach(b=>b.click()));
    const desc=(side==='home'?'홈':'원정')+' 유니폼 '+(face==='front'?'앞면':'뒷면');
    assert.equal(await page.locator('.jersey-canvas[aria-label*="'+desc+'"]').count(),years.length);
    await shot(side+'-'+face)
   }
   await page.evaluate(()=>document.querySelectorAll('.flip84').forEach(b=>b.click()))
  }
  await page.evaluate(()=>document.body.replaceChildren());
  assert.deepEqual(issues,[]);
  console.log({label,textures:renders.length,displayed:years.length*4})
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
