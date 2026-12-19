'use strict';
// node tests/storage/recap87.cjs [playwright-core directory] [8.6 game directory]
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const game=path.resolve(__dirname,'../../public/dynasty8');
async function rules(){
 const read=file=>fs.readFileSync(path.join(game,file),'utf8');
 const order=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
 assert.ok(order.includes('recap87.js'));
 const el={style:{setProperty(){}},dataset:{},classList:{toggle(){},contains(){}},addEventListener(){},querySelector(){return {}},close(){}};
 const env=vm.createContext({assert,console,
  document:{documentElement:el,addEventListener(){},querySelectorAll:()=>[],getElementById:id=>({...el,checked:true,value:id==='mgr'?'GM':''})},
  localStorage:{getItem(){}},window:{scrollTo(){}},setTimeout(){},clearTimeout(){}});
 for(const file of order)await vm.runInContext(read(file),env,{filename:file});
 vm.runInContext(`{
  save=()=>{};dlg=()=>{};render=()=>{};
  const reset=(t,first=1)=>{
   let seed=first;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   yr=2026;sel=t;initial()
  };
  // Cover constrained signing cash before exercising both sides of a compensation deal.
  reset('LG');doAuto();assert.ok(finances().cash>=0);
  assert.ok(own().some(p=>p.deal?.group&&p.deal.from==='LG'));
  reset('LG',5);doAuto();playYear();
  const r=S.career[0],external=r.deals86.find(d=>d.t===r.team&&d.compId),inside=r.deals86.find(d=>d.t===r.team&&d.from===r.team);
  assert.ok(external&&inside);
  assert.equal(external.compId,r.decisions84.contracts.find(d=>d.id===external.id).compId);
  const comp=lookup(external.compId);
  assert.equal(comp.name,external.comp);assert.equal(comp.history.at(-1).team,external.from);
  assert.ok(compensationProfile87(comp).includes('data-key="'+external.id+'"'));
  assert.ok(compensationProfile87(lookup(external.id)).includes('data-key="'+external.compId+'"'));
  const report=()=>frontReport84(r)+marketRecap86(r);
  const state=JSON.stringify(S),rng=Math.random;
  Math.random=()=>{throw Error('report consumed RNG')};
  const first=report();
  assert.equal(JSON.stringify(S)===state,true);
  assert.ok(first.includes('외부 FA 영입')&&first.includes('내부 FA 잔류')&&first.includes('보상 이적'));
  assert.ok(first.includes('data-key="'+external.compId+'"'));
  assert.doesNotMatch(first,/undefined|NaN|잠재치|포텐/);
  comp.history.push({y:2027,g:99,war:888,team:external.from});lookup(external.id).deal={y:2027,price:999};
  assert.ok(report()===first,'later seasons leaked into the original report');
  Math.random=rng;
  console.log('outbound compensation',external.name,external.comp,external.compId);

  // A name, source team or single candidate cannot stand in for an ID.
  const same=id=>({id,name:'동명이인',history:[{g:83,team:'SS',y:2026,pa:310,war:8.2}]});
  const deal={id:'main',name:'FA',t:'WO',from:'SS',fee:7,years:3,comp:'동명이인'};
  const index=new Map([['one',same('one')],['two',same('two')]]);
  const test=(d,map=index)=>faLine87(d,true,2026,map,true);
  assert.equal(test(deal).war,null);assert.equal(test(deal).link,'동명이인');
  assert.equal(test(deal,new Map([['one',same('one')]])).war,null);
  assert.equal(test({...deal,compId:'one'}).war,8.2);
  assert.equal(test({...deal,compId:'one',from:'HH'}).war,null);
  assert.equal(test({...deal,compId:'one'},new Map([['one',null]])).war,null);
  assert.doesNotMatch(test({...deal,comp:'<이름>'}).link,/<이름>/);
  const old=faReview87({team:'SS',y:2026,deals86:[deal]},index);
  assert.ok(old.includes('선수 ID 미기록')&&!old.includes('8.2'));
  reset('SS');delegateDraft();
  for(const q of undecided86())S.holds86[q.id]=true;
  const losses=rivals(true),cash=losses.find(x=>x.fee&&protectCount(x.p));
  assert.ok(cash);const amount=cash.fee;
  assert.ok(collectComp87(cash,'cash'));
  const cashDeal=signedList86().find(d=>d.id===cash.p.id);
  assert.equal(cashDeal.fee,amount);assert.ok(!cashDeal.compId);assert.equal(cashDeal.compMode87,'cash');
  assert.equal(collectComp87(cash,'auto'),false)
 }`,env)
}

async function chrome(){
 const {chromium}=require(path.resolve(process.argv[2]));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
  page.setDefaultTimeout(12000);
  page.on('pageerror',error=>errors.push(error.stack));
  let source=game;
  await page.route('**/*',route=>{
   const file=new URL(route.request().url()).pathname.slice(1)||'index.html',local=path.join(source,file);
   return /^[\w.-]+$/.test(file)&&fs.existsSync(local)?route.fulfill({path:local}):route.abort()
  });
  const button=act=>page.locator('button[data-do="'+act+'"]:visible').first();
  const click=act=>button(act).click();
  const key=(act,id)=>page.locator('button[data-do="'+act+'"][data-key="'+id+'"]:visible').first().click();
  const resume=async()=>{
   await page.evaluate(()=>writes);
   await page.reload();await click('resume')
  };
  const overflow=async css=>assert.deepEqual(await page.evaluate(sel=>[...document.querySelectorAll(sel)]
    .filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1).map(el=>[el.className,el.clientWidth,el.scrollWidth]),css),[]);
  const start=async(pause=false)=>{
   await page.goto('http://recap87.test/');
   await page.waitForSelector('#mgr',{state:'attached'});
   await page.evaluate(()=>{let s=1;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
   await page.selectOption('#startYear','2026');await key('choose','SS');await click('start');
   await page.evaluate(()=>assistant8());await click('doAuto');await click('close');
   await page.evaluate(()=>simulate());
   if(await button('deferOpen86').count())await click('deferOpen86');
   await click('play');
   if(pause)return;
   const pick=await page.locator('.compLine86 [data-do=receive8]').first().getAttribute('data-key');
   await key('receive8',pick);
   const remaining=await page.evaluate(()=>S.receiving?.length||0);
   for(let i=0;i<remaining;i++)await key('receive8','auto');
   await page.waitForSelector('.dealsShow86');return pick
  };
  const finish=async()=>{
   await click('start86');await page.waitForSelector('.rv84');
   if(await button('close').count())await click('close');
   await page.evaluate(()=>writes)
  };
  const pick=await start();
  const signings=await page.evaluate(()=>S.announcements86.filter(d=>d.from===S.team));
  assert.ok(signings.some(d=>d.compMode87==='pick'&&d.compId===pick));
  assert.ok(signings.some(d=>d.compMode87==='auto'&&d.compId));
  await resume();await page.waitForSelector('.dealsShow86');
  assert.deepEqual(await page.evaluate(()=>S.announcements86.filter(d=>d.from===S.team)),signings);
  const actual=signings.find(d=>d.compId===pick),preview=async id=>{
   await key('signer87',id);
   await overflow('#modal,.faPreview87,.faBio87,.ceremonyScroll86,.s86history');
   assert.equal(await page.locator('.faPreview87 [data-do=release]').count(),0);
   assert.doesNotMatch(await page.locator('.faPreview87').innerText(),/잠재치|포텐/);
   return page.locator('.faBio87 h2').innerText()
  };
  const beforePlay=await page.evaluate(()=>JSON.stringify(S));
  assert.equal(await preview(actual.id),actual.name);await click('returnMarket87');
  assert.equal(await preview(pick),actual.comp);await page.keyboard.press('Escape');
  assert.ok(await button('start86').isVisible());assert.ok(beforePlay===await page.evaluate(()=>JSON.stringify(S)));
  await finish();
  const before=await page.evaluate(()=>JSON.stringify(S));
  const original=await page.locator('.faReview87').innerText();
  const person=async(sel,id,name)=>{
   const link=page.locator(sel+' [data-do=profile][data-key="'+id+'"]').first();
   assert.equal(await link.innerText(),name);
   await link.click();assert.equal(await page.locator('#modal h2.gap').first().innerText(),name);
   await click('close')
  };
  for(const d of signings){
   for(const [id,name,team] of [[d.id,d.name,d.t],[d.compId,d.comp,d.from]]){
    if(!id)continue;
    const row=page.locator('.faPlayer87:has([data-key="'+id+'"])');
    const expected=await page.evaluate(([id,t])=>fmt(lookup(id).history.find(h=>h.y===2026&&h.team===t).war),[id,team]);
    assert.equal(await row.locator('.faWar87').innerText(),'WAR '+expected);
    await person('.faReview87',id,name)
   }
  }
  await click('faLedger87');assert.equal(await page.locator('.marketRecap86[open]').count(),1);
  await person('.marketRecap86',actual.id,actual.name);await person('.marketRecap86',pick,actual.comp);
  await page.locator('.marketRecap86 .faName87[data-key="'+actual.id+'"]').click();
  for(const [id,name] of [[pick,actual.comp],[actual.id,actual.name]]){
   await page.locator('#modal .faRelated87 [data-do=profile][data-key="'+id+'"]').click();
   assert.equal(await page.locator('#modal h2.gap').first().innerText(),name);
   await overflow('#modal,.faRelated87,.faRelated87>div')
  }
  await click('close');
  await click('faReturn87');assert.equal(await page.evaluate(()=>document.activeElement.dataset.do),'faLedger87');
  for(const [width,height] of [[360,800],[390,844],[412,915],[768,1024],[1440,900]]){
   await page.setViewportSize({width,height});
   await overflow('html,.faReview87,.faPlayer87,.faName87,.faDeal87,.faHead87,.signing86,.ledgerStat87')
  }
  assert.ok(before===await page.evaluate(()=>JSON.stringify(S)));
  await page.setViewportSize({width:390,height:844});
  await resume();await page.waitForSelector('.faReview87');
  assert.equal(await page.locator('.faReview87').innerText(),original);
  console.log('new career',signings.map(x=>[x.name,x.compId,x.comp,x.compMode87,x.fee]));
  if(process.argv[3]){
   source=path.resolve(process.argv[3]);await start();await finish();
   const snapshot=()=>page.evaluate(()=>({slot,contracts:JSON.stringify(S.career[0].deals86)}));
   const old=await snapshot();
   assert.ok(JSON.parse(old.contracts).some(d=>d.from==='SS'&&d.comp&&!d.compId));
   source=game;await resume();await page.waitForSelector('.faReview87');
   assert.deepEqual(await snapshot(),old);
   const review=await page.locator('.faReview87').innerText();
   assert.match(review,/선수 ID 미기록/);
   assert.equal(await page.locator('.faReview87 .faHome87 .faName87').count(),0);
   await click('faLedger87');assert.equal(await page.locator('.marketRecap86 .payment86 .faName87').count(),0);
   await overflow('html,.faReview87,.faPlayer87,.ledgerStat87');
   console.log('8.6 restored with unchanged slot and announcement, no inferred IDs')
   source=path.resolve(process.argv[3]);await start(true);
   await page.waitForSelector('.compLine86');
   const pending=await page.evaluate(()=>({slot,remaining:S.receiving.length}));
   source=game;await resume();await page.waitForSelector('.compLine86');
   assert.deepEqual(await page.evaluate(()=>({slot,remaining:S.receiving.length})),pending);
   const chosen=await page.locator('.compLine86 [data-do=receive8]').first().getAttribute('data-key');
   await key('receive8',chosen);
   for(let i=1;i<pending.remaining;i++)await key('receive8','cash');
   await page.waitForSelector('.dealsShow86');
   assert.equal(await page.evaluate(id=>S.announcements86.filter(d=>d.compId===id&&d.compMode87==='pick').length,chosen),1);
   await finish();await person('.faReview87',chosen,await page.evaluate(id=>lookup(id).name,chosen));
   console.log('8.6 pending selection resumed in 8.7',pending.remaining,chosen)
  }
  assert.deepEqual(errors,[]);console.log('Chrome',browser.version(),'page errors',errors.length)
 }finally{await browser.close()}
}
(async()=>{await rules();if(process.argv[2])await chrome();console.log('PASS recap87')})().catch(e=>{console.error(e);process.exitCode=1});
