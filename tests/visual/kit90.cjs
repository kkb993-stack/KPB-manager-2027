'use strict';
// Uses a fresh local browser and the 8.9 reference snapshot. No user data.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../..'),tmp=path.join(root,'audit-82');
const original=path.join(tmp,'89','public'),current=path.join(root,'public');
const {chromium}=require(path.join(tmp,'package'));
const twins=process.argv.includes('--lg');
const examples=twins?[
 ['LG',2001,9,'이병규'],['LG',2002,9,'이병규'],['LG',2004,9,'이병규'],['LG',2006,9,'이병규'],['LG',2008,33,'박용택'],
 ['LG',2011,33,'박용택'],['LG',2017,33,'박용택'],['LG',2019,33,'박용택'],['LG',2022,2,'오지환'],['LG',2026,2,'오지환']
]:[
 ['HT',2001,7,'이종범'],['HT',2004,14,'심재학'],['HT',2009,29,'나지완'],['HT',2010,13,'테스트'],['HT',2011,10,'테스트'],
 ['HT',2012,54,'양현종'],['HT',2016,9,'테스트'],['HT',2017,16,'테스트'],['HT',2021,62,'정해영'],['HT',2026,5,'김도영']
];
async function compare(page){
 const baseline=fs.readFileSync(path.join(original,'dynasty8/kit.js'),'utf8');
 const audit=await page.evaluate(src=>{
  const old=new Function(src+'\nreturn fabric84')();
  const clubs={SS:[2001,2026],LT:[2001,2026],SK:[2001,2026],BE:[2001,2026],LG:[2001,2026],HT:[2001,2026],HH:[2001,2026],HD:[2001,2007],WO:[2008,2026],NC:[2013,2026],KT:[2015,2026]};
  const result={changed:0,unchanged:0,fail:[]};
  for(const [club,[first,last]] of Object.entries(clubs)){
   for(let year=first;year<=last;year++)for(const away of [false,true]){
    const id=club+' '+year+' '+(away?'away':'home');
    const sample={dataset:{club,year,word:teamWord(club,year),num:'10',name:'테스트'}};
    function render(fn){
     const cv=fn(sample,1,away);
     const data=cv.getContext('2d').getImageData(0,0,1024,512).data;
     cv.width=0;
     return new Uint32Array(data.buffer)
    }
    const a=render(old),b=render(fabric84);
    let equal=true;
    for(let i=0;i<a.length;i++)if(a[i]!==b[i]){equal=false;break}
    const targeted=club==='HT'||club==='LG'||club==='SS'&&year>=2008&&year<=2023||
     club==='SK'&&!away&&year>=2015&&year<=2018||club==='NC'&&year<2019||club==='WO'&&(year===2009||year>=2012&&year<2019);
    if(targeted===equal)result.fail.push(id+' unexpected texture');
    result[equal?'unchanged':'changed']++;
    if(club!=='HT'&&club!=='LG')continue;
    const d=uniformDesign85(club,year,away);
    if(club==='LG'){
     if(d.art!==(year<2006?'seoulPocket':year<2017?'oldTwins':'twins'))result.fail.push(id+' art');
     if(!!d.vest!==(year===2004)||!!d.pullover!==(year===2001)||!!d.pin===away)result.fail.push(id+' cut');
     if(!!d.shoulder90===(year===2004))result.fail.push(id+' shoulder');
     if(!!d.dark!==(away&&(year<=2010||year>=2019)))result.fail.push(id+' dark');
     continue
    }
    const expected=year<2010?away&&year<=2004?'kiaRoad':'kiaSlab':year<2017?'oldTigers':'tigers';
    if(d.art!==expected||!d.front)result.fail.push(id+' art');
    if(!!d.pullover!==(year===2010||year===2011||away&&year>=2005&&year<=2009))result.fail.push(id+' cut');
    if(!!d.chevron!==(year>=2021))result.fail.push(id+' panel');
    if(!!d.raglan!==(year>=2012&&year<=2016))result.fail.push(id+' raglan');
    if(!!d.wedge90!==(year>=2017&&year<2021&&!away))result.fail.push(id+' side');
   }
  }
  return result
 },baseline);
 assert.deepEqual(audit.fail,[]);
 assert.equal(audit.changed,168);
 assert.equal(audit.unchanged,300);
 console.log(audit)
}
async function suite(browser,mode){
 const flat=mode==='flat',before=mode==='before',errors=[];
 const page=await browser.newPage({viewport:{width:360,height:800},reducedMotion:'reduce'});
 const shot=(key)=>page.screenshot({path:path.join(tmp,'kit90-'+mode+'-'+(twins?'lg-':'')+key+'.png')});
 page.setDefaultTimeout(30000);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'||m.text().includes('3D jersey fallback'))errors.push(m.text())});
 await page.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin==='http://localhost'&&/^\/dynasty8\/[\w.-]+$/.test(u.pathname))return route.fulfill({path:path.join(before?original:current,u.pathname)});
  return route.fulfill({body:'',contentType:'text/css'})
 });
 if(flat)await page.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl'?null:get.call(this,type,...args)}
 });
 await page.goto('http://localhost/dynasty8/index.html');
 await page.waitForSelector('#startYear');
 await page.evaluate(()=>document.fonts.ready);
 const locker=page.locator('dialog.locker88');
 for(const [team,year] of examples){
  await page.locator('[data-do=choose][data-key='+team+']').first().click();
  await page.locator('.cover84 .zoomKit88').first().click();
  await locker.waitFor();
  await locker.locator('select').selectOption(String(year));
  for(const venue of ['home','away']){
   if(venue==='away')await locker.locator('.venue85').click();
   assert.equal(await locker.locator('.jersey-wrap').getAttribute('data-venue'),venue);
   assert.equal(await locker.locator('.jersey-canvas').getAttribute('data-year'),String(year));
   assert.equal(await locker.locator('.jersey-canvas').getAttribute('data-club'),team);
   assert.equal(await locker.locator('.jersey-wrap.is3d').count(),flat?0:1);
   assert(await locker.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.body.scrollWidth<=innerWidth+1));
   if(!before){
    const link=locker.locator('.kitRef88 a');
    assert.equal(await link.count(),1);
    if(await link.count())assert((await link.getAttribute('href')).startsWith('https://'))
   }
   if([2001,2002,2004,2006,2009,2010,2026].includes(year))await shot(team+'-'+year+'-'+venue)
  }
  await page.keyboard.press('Escape');
  await locker.waitFor({state:'detached'});
  assert.deepEqual(await page.evaluate(()=>[sel,yr,roadKit85]),[team,2026,false])
 }
 await page.setViewportSize({width:1400,height:600});
 await page.evaluate(examples=>{
  document.body.style.cssText='margin:0;padding:0;background:#142031;display:grid;grid-template-columns:repeat(5,280px);grid-auto-rows:300px;text-align:center;color:white;font:bold 14px sans-serif';
  document.body.replaceChildren();
  for(const [club,year,num,name] of examples){
   const el=document.createElement('div');
   el.innerHTML='<div style="width:276px;margin:auto">'+jerseyHTML(club,num,year,name)+'</div>'+year+' · '+short(club,year);
   document.body.appendChild(el)
  }
  document.querySelectorAll('.jersey-canvas').forEach(initJersey)
 },examples);
 assert.equal(await page.locator('.jersey-wrap.is3d').count(),flat?0:examples.length);
 const flip=()=>page.evaluate(()=>document.querySelectorAll('.flip84').forEach(b=>b.click()));
 for(const side of ['home','away']){
  if(side==='away')await page.locator('.venue85').first().click();
  for(const face of ['front','back']){
   if(face==='back')await flip();
   const desc=(side==='home'?'홈':'원정')+' 유니폼 '+(face==='front'?'앞면':'뒷면');
   assert.equal(await page.locator('.jersey-canvas[aria-label*="'+desc+'"]').count(),examples.length);
   await shot(side+'-'+face)
  }
  await flip()
 }
 const released=await page.evaluate(async ()=>{
  const contexts=Array.from(document.querySelectorAll('.is3d .jersey-canvas'),el=>el.getContext('webgl'));
  document.body.replaceChildren();
  await new Promise(resolve=>requestAnimationFrame(resolve));
  return contexts.filter(gl=>gl.isContextLost()).length
 });
 assert.equal(released,flat?0:examples.length);
 if(mode==='after')await compare(page);
 await page.close();
 assert.deepEqual(errors,[]);
 console.log({mode,gallery:examples.length*4,mobile:20,released})
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 try{for(const mode of ['before','after','flat'])if(process.argv.filter(x=>x!=='--lg').length===2||process.argv.includes('--'+mode))await suite(browser,mode)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});


