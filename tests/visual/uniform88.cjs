'use strict';
// Run at repository root. Separate from the user's browser, saves and game state.
// node tests/visual/uniform88.cjs [--flat] [--baseline]
const assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),tmp=path.join(root,'audit-82');
const {chromium}=require(path.join(tmp,'package'));
const flat=process.argv.includes('--flat'),baseline=process.argv.includes('--baseline');
const label=baseline?'before':flat?'flat':'after';
const gallery=[
 ['HH',2001,52,'김태균'],['HH',2006,99,'류현진'],['HH',2007,99,'류현진'],['HH',2023,8,'노시환'],['HH',2026,99,'류현진'],
 ['SS',2001,36,'이승엽'],['HD',2006,26,'테스트'],['WO',2008,26,'테스트'],['HT',2012,26,'테스트'],['LT',2018,10,'이대호']
];
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 const issues=[];
 try{
  const page=await browser.newPage({viewport:{width:1450,height:620},reducedMotion:'reduce'});
  page.on('pageerror',e=>issues.push(e.message));
  page.on('console',m=>{if(m.type()==='error'||m.text().includes('3D jersey fallback'))issues.push(m.text())});
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!=='http://localhost')return route.fulfill({body:'',contentType:'text/css'});
   assert(/^\/dynasty8\/[\w.-]+$/.test(u.pathname));
   const base=baseline?path.join(tmp,'87'):root;
   return route.fulfill({path:path.join(base,'public',u.pathname)})
  });
  if(flat)await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl'?null:get.call(this,type,...args)}
  });
  await page.goto('http://localhost/dynasty8/index.html');await page.waitForSelector('#startYear');await page.evaluate(()=>document.fonts.ready);
  const result=await page.evaluate(({gallery,baseline})=>{
   const {indices,vertices}=uniform84();
   if(!vertices.every(Number.isFinite)||!indices.every(i=>i<vertices.length/8))throw Error('invalid mesh attribute');
   const points=new Set();
   for(let i=0;i<vertices.length;i+=8){
    const key=vertices.slice(i,i+3).join(',');
    if(points.has(key))continue;
    points.add(key)
   }
   const body=45*37*2;
   let maxGap=0;
   for(let s=0;s<2;s++)for(let row=0;row<=12;row++)for(let xyz=0;xyz<3;xyz++){
    const a=(body+2*(s*14*13+row*14))*8+xyz;
    const b=(row*45+(1-s)*44)*16+xyz;
    maxGap=Math.max(maxGap,Math.abs(vertices[a]-vertices[b]))
   }
   const times=[],sample=document.createElement('canvas');
   document.body.style.cssText='margin:0;padding:0;background:#142031;display:grid;grid-template-columns:repeat(5,290px);grid-auto-rows:310px;text-align:center;color:white;font:bold 14px sans-serif';
   document.body.replaceChildren();
   let clubs=0;
   for(let year=2001;year<=2026;year++)for(const team of league(year)){
    clubs++;
    for(const away of [false,true]){
     Object.assign(sample.dataset,{club:team,year,word:teamWord(team,year),num:'26',name:'테스트'});
     const t=performance.now(),tex=fabric84(sample,1,away),ctx=tex.getContext('2d');
     if(!ctx.getImageData(256,208,1,1).data[3]||!ctx.getImageData(768,252,1,1).data[3])throw Error('missing surface '+year+'/'+team);
     tex.width=0;times.push(performance.now()-t)
    }
   }
   times.sort((a,b)=>a-b);
   for(const [club,year,num,name] of gallery){
    const el=document.createElement('div');
    el.innerHTML='<div style="width:286px;margin:auto">'+jerseyHTML(club,num,year,name)+'</div>'+year+' · '+short(club,year)+' · '+name;
    document.body.appendChild(el)
   }
   document.querySelectorAll('.jersey-canvas').forEach(initJersey);
   return {maxGap,points:points.size,clubs,renders:times.length,p50:times[Math.floor(times.length*.5)],p90:times[Math.floor(times.length*.9)]}
  },{gallery,baseline});
  console.log(label,result);
  assert.equal(result.clubs,234);if(!baseline)assert(result.maxGap<1e-7);
  const shot=n=>page.screenshot({path:path.join(tmp,'uniform88-'+label+'-'+n+'.png')});
  assert.equal(await page.locator('.jersey-wrap.is3d').count(),flat?0:gallery.length);
  await shot('home');
  await page.locator('.venue85').first().click();
  await shot('away');
  await page.locator('.venue85').first().click();
  await page.evaluate(()=>document.querySelectorAll('.flip84').forEach(b=>b.click()));
  await shot('back');
  assert.equal(await page.locator('.jersey-canvas[aria-label*="홈 유니폼 뒷면"]').count(),10);
  if(!flat&&!baseline){
   const lost=await page.evaluate(()=>{
    const ext=document.querySelector('.jersey-canvas').getContext('webgl').getExtension('WEBGL_lose_context');
    ext?.loseContext();return !!ext
   });
   if(lost){
    await page.waitForSelector('.jersey-wrap:not(.is3d) canvas');
    await page.locator('.flip84').first().click();await page.locator('.venue85').first().click();
    assert.match(await page.locator('.jersey-canvas').first().getAttribute('aria-label'),/원정 유니폼 앞면/);
    console.log('context loss and redraw OK')
   }
  }
  await page.evaluate(()=>document.body.replaceChildren());
  assert.deepEqual(issues,[])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
