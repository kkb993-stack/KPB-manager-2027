'use strict';
// node tests/storage/editor85.cjs [playwright-core directory] [8.4 game directory]
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'../../public/dynasty8');
const read=file=>fs.readFileSync(path.join(dir,file),'utf8');
function rules(){
 const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
 assert.ok(files.includes('editor85.js'));
 const ctx=vm.createContext({assert,document:{getElementById:()=>({value:'단장'}),addEventListener(){}}});
 for(const f of files)if(f!=='app.js')vm.runInContext(read(f),ctx,{filename:f});
 vm.runInContext(`{
  let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  save=()=>{};
  for(const [year,team] of [[2001,'SK'],[2006,'LT'],[2026,'WO']]){
   yr=year;sel=team;initial();
   const before=JSON.stringify(S),state=seed;
   const {rows}=editorIndex85();
   assert.equal(rows.length,all().length+draft().players.length);
   if(year===2001)assert.equal(rows.find(x=>x.p.id==='d2001_3').kbo,'51817');
   if(year===2006){
    const {p}=rows.find(x=>x.kbo==='76232');
    assert.equal(p.name,'양의지');assert.equal(p.pot,98);
    assert.equal(editorProposal85(p,'fixed',p.ov-1),null);
    assert.equal(editorProposal85(p,'fixed',100),null);
    assert.equal(editorProposal85(p,'fixed',78.5),null);
    assert.equal(editorProposal85(p,'fixed',91).pot,91);
    assert.equal(editorProposal85(p,'restore'),null);
    const older={...p,ov:85,editor85:{original:{pot:74,talent85:{tier:-7,low:60,high:74,roll:74}}}};
    const back=editorProposal85(older,'restore');assert.equal(back.pot,85);assert.equal(back.talent85.roll,85);
    assert.equal(older.editor85.original.talent85.roll,74)
   }
   for(const {p,recommendation} of rows){
    for(const [mode,[min,max]] of Object.entries(talentRanges85)){
     const q=editorProposal85(p,mode,0,1),t=q.talent85;
     assert.equal(t.tier,+mode);assert.equal(t.low,Math.max(min,p.ov));assert.equal(t.high,Math.max(max,p.ov));
     assert.equal(t.roll,q.pot);assert.ok(q.pot>=t.low&&q.pot<=t.high);
     assert.equal(publicRating85({...p,...q}),recommendation)
    }
   }
   assert.equal(seed,state);assert.ok(JSON.stringify(S)===before)
  }
 }`,ctx)
}
async function browserTest(){
 const {chromium}=require(path.resolve(process.argv[2]));
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 try{
  const page=await browser.newPage({viewport:{width:360,height:800},reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  let source=dir;
  await page.route('**/*',route=>{
   const file=new URL(route.request().url()).pathname.slice(1)||'index.html';
   const local=path.join(source,file);
   return /^[\w.-]+$/.test(file)&&fs.existsSync(local)?route.fulfill({path:local}):route.abort()
  });
  const click=action=>page.locator('button[data-do="'+action+'"]:visible').first().click();
  const enter=async()=>{await click('settings');await click('editor85');assert.equal(await page.locator('.ed85').count(),0);await click('edOpen85')};
  const find=async q=>{await page.fill('#edQuery85',q);await click('edInspect85')};
  const start=async()=>{
   await page.waitForSelector('#mgr',{state:'attached'});
   await page.evaluate(()=>{let s=1;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
   await page.selectOption('#startYear','2006');
   await page.locator('[data-do=choose][data-key=LT]').click();await click('start');
   assert.ok(await page.evaluate(()=>writes))
  };
  const resume=async()=>{
   await page.reload();await click('resume');await page.waitForFunction(()=>!!S);await page.evaluate(()=>writes)
  };
  const yang=()=>page.evaluate(()=>{
   const p=lookup('76232');return {pot:p.pot,scout:p.scout,grade:scoutGrade85(p),opinion:scoutReport85(p),history:p.history,tier:p.talent85,editor:p.editor85}
  });
  const apply=async()=>{
   await click('edApply85');await page.waitForSelector('.edMessage85');
   return page.locator('.edMessage85').innerText()
  };
  const overflow=()=>page.evaluate(()=>Math.max(0,modal.scrollWidth-modal.clientWidth,...[...modal.querySelectorAll('.ed85,.edGrid85,.edConfirm85')].map(el=>el.scrollWidth-el.clientWidth)));
  await page.goto('http://editor85.test/');
  await start();
  const original=await yang();
  await page.evaluate(()=>profile('76232'));
  const publicBefore=await page.locator('dialog').innerText();
  await click('close');
  const saved=await page.evaluate(()=>JSON.stringify(S));
  for(const [width,height] of [[360,800],[390,844],[412,915],[768,1024],[1440,900]]){
   await page.setViewportSize({width,height});
   await enter();assert.equal(await overflow(),0);
   await page.selectOption('#edGroup85','draft');
   await page.fill('#edQuery85','진흥고 양의지');
   await click('edInspect85');
   assert.match(await page.locator('.edCard85').innerText(),/KBO ID 76232/);
   await page.selectOption('#edMode85','-10');await click('edPreview85');await click('edPreview85');
   assert.equal(await overflow(),0);await click('edCancel85');await click('edPin85');
   await page.fill('#edQuery85','류현진');
   assert.match(await page.locator('.edPinned85').innerText(),/양의지/);
   assert.equal(await page.locator('.edPlayer85').count(),2);
   await click('close');
   assert.equal(await page.locator('.ed85').count(),0)
  }
  assert.ok((await page.evaluate(()=>JSON.stringify(S)))===saved);
  await enter();await find('76232');
  await page.fill('#edValue85','100');await click('edPreview85');assert.equal(await page.locator('.edConfirm85').count(),0);
  await page.fill('#edValue85','91');await click('edPreview85');
  assert.match(await apply(),/저장했습니다/);
  await page.keyboard.press('Escape');await resume();
  const fixed=await yang();
  assert.equal(fixed.pot,91);assert.equal(fixed.tier.tier,91);assert.equal(fixed.editor.original.pot,98);
  assert.equal(fixed.opinion,original.opinion);
  await page.evaluate(()=>profile('76232'));
  assert.equal(await page.locator('dialog').innerText(),publicBefore);
  assert.doesNotMatch(await page.locator('dialog').innerText(),/실제 포텐|관찰 원점수|성장 상한|적용 범위/);
  await page.keyboard.press('Escape');
  await enter();await find('양의지');await page.selectOption('#edMode85','-8');await click('edPreview85');
  assert.match(await apply(),/저장했습니다/);await resume();
  const rolled=await yang();assert.ok(rolled.pot>=70&&rolled.pot<=84);assert.equal(rolled.tier.roll,rolled.pot);
  assert.equal(rolled.opinion,original.opinion);assert.equal(rolled.editor.original.pot,98);
  await enter();await page.selectOption('#edGroup85','edited');await click('edInspect85');await click('edRestore85');
  assert.match(await apply(),/복원했습니다/);await resume();
  const {editor,...restored}=await yang();assert.equal(editor.restored,true);
  assert.deepEqual({...restored,editor:undefined},original);
  await page.evaluate(()=>{lookup('76232').school='<b id="sample85">테스트</b>'});
  await enter();await find('76232');assert.equal(await page.locator('#sample85').count(),0);
  assert.match(await page.locator('.edCard85').innerText(),/테스트/);
  await click('close');await resume();
  await enter();await find('양의지');
  await page.evaluate(()=>{window.saveOriginal85=save;save=async()=>false});
  await page.fill('#edValue85','89');await click('edPreview85');assert.match(await apply(),/실패/);
  assert.equal((await yang()).pot,98);
  await page.evaluate(()=>{save=window.saveOriginal85;close()});
  assert.equal(await page.evaluate(()=>{
   const out=[];
   for(const [key,value] of [['pending',{}],['receiving',[1]],['phase','result']]){
    const old=S[key];S[key]=value;settings();out.push(!!modal.querySelector('[data-do=editor85]'));close();S[key]=old
   }
   return out.some(Boolean)
  }),false);
  const roster=await page.evaluate(async()=>{
   delegateDraft();playYear();rollover();navigate('home');await writes;
   const p=own().find(x=>x.history.some(h=>h.y===2006&&h.team==='LT')&&x.ov<99);
   const rows=editorIndex85().rows;
   return {id:p.id,name:p.name,pot:p.pot,history:p.history,deal:p.deal,
    retired:rows.filter(x=>x.kind==='retired').length,
    lt:rows.filter(x=>x.p.history.some(h=>h.y===2006&&h.team==='LT')).length}
  });
  await enter();await page.selectOption('#edTeam85','LT');await page.selectOption('#edYear85','2006');
  assert.equal(await page.locator('#edCount85').innerText(),roster.lt+'명');
  await find(roster.id);await page.fill('#edValue85',roster.pot===99?'98':'99');await click('edPreview85');
  assert.match(await apply(),/저장했습니다/);
  await resume();
  const updated=await page.evaluate(id=>{const p=lookup(id);return {history:p.history,deal:p.deal,pot:p.pot}},roster.id);
  assert.deepEqual(updated.history,roster.history);assert.deepEqual(updated.deal,roster.deal);assert.notEqual(updated.pot,roster.pot);
  if(roster.retired){
   await enter();await page.selectOption('#edGroup85','retired');await click('edInspect85');
   assert.equal(await page.locator('#edMode85').count(),0);
   await click('close')
  }
  console.log('Prior team',roster.lt,'retired or abroad',roster.retired,'edited',roster.name);
  if(process.argv[3]){
   source=path.resolve(process.argv[3]);await page.reload();await start();
   await page.evaluate(()=>{take('76232');return writes});
   const oldYang=await page.evaluate(()=>lookup('76232').pot);
   const old=await page.evaluate(()=>{const p=own()[0];return {id:p.id,pot:p.pot,ov:p.ov,history:p.history}});
   source=dir;await resume();
   const signed=await yang();assert.equal(signed.pot,oldYang);
   await enter();await find('76232');await click('edDatabase85');
   assert.equal((await yang()).pot,oldYang);
   assert.match(await apply(),/저장했습니다/);
   await resume();const revised=await yang();
   assert.equal(revised.pot,98);assert.equal(revised.opinion,signed.opinion);
   await enter();await find('76232');await click('edRestore85');assert.match(await apply(),/복원했습니다/);
   await resume();assert.equal((await yang()).pot,oldYang);
   console.log('Imported 8.4 Yang preset and restore',oldYang,revised.pot);
   await enter();await page.selectOption('#edGroup85','active');await page.selectOption('#edTeam85','LT');
   await find(old.id);assert.match(await page.locator('.edCard85').innerText(),new RegExp('게임 ID '+old.id));
   await page.fill('#edValue85','99');await click('edPreview85');assert.match(await apply(),/저장했습니다/);
   await click('edRestore85');assert.match(await apply(),/복원했습니다/);await resume();
   assert.equal(await page.evaluate(id=>lookup(id).talent85,old.id),undefined);
   assert.deepEqual(await page.evaluate(id=>{const p=lookup(id);return {id:p.id,pot:p.pot,ov:p.ov,history:p.history}},old.id),old)
  }
  assert.deepEqual(errors,[]);
  console.log('Chrome',browser.version(),'5 viewports · original',original.pot,'fixed',fixed.pot,'rolled',rolled.pot,'restored',restored.pot)
 }finally{await browser.close()}
}
(async()=>{rules();if(process.argv[2])await browserTest();console.log('PASS editor85')})().catch(e=>{console.error(e);process.exitCode=1});
