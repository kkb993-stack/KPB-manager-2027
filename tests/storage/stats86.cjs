'use strict';
// node tests/storage/stats86.cjs [playwright-core directory] [8.5 game directory]
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'../../public/dynasty8');
const read=file=>fs.readFileSync(path.join(dir,file),'utf8');
async function rules(){
 const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
 assert(files.includes('stats86.js'));
 const node={style:{setProperty(){}},dataset:{},classList:{toggle(){},contains(){}},addEventListener(){},querySelector(){return {}},value:'GM'};
 const ctx=vm.createContext({assert,window:{scrollTo(){}},setTimeout(){},clearTimeout(){},
  document:{documentElement:node,getElementById:()=>node,querySelectorAll:()=>[],addEventListener(){}},
  localStorage:{getItem(){}},console});
 for(const f of files)await vm.runInContext(read(f),ctx,{filename:f});
 vm.runInContext(`{
  S={y:2024,team:'BE',phase:'off',startYear:2024,career:[]};
  const yang={id:'76232',pos:'C',history:[]};
  let old=statsHistory86(yang);
  assert.equal(old.length,3);assert.equal(old[0].h.team,'BE');assert.equal(old[1].h.team,'NC');
  assert.equal(team86('SK',2020),'SK');assert.equal(team86('SK',2021),'SSG');
  assert.match(compactHistory86(yang),/원장에 WAR가 없어/);
  assert.match(miniHistory86(yang),/22 NC/);
  assert.equal(statsHistory86({...yang,replay:true}).length,0);
  S.y=2026;S.startYear=2024;
  yang.history=[{y:2024,team:'SS',g:7,role:'C',pa:24,ab:20,h:8,avg:.4,obp:.5,slg:.6,hr:1,ops:1.1,k:6,bb:4,war:1.7}];
  const mixed=statsHistory86(yang);
  assert.equal(mixed.length,2);assert.equal(mixed[0].h.team,'SS');assert.equal(mixed[1].h.y,2023);
  assert.doesNotMatch(compactHistory86(yang),/2025/);
  S.y=2030;
  assert.match(compactHistory86(yang),/마지막 출전 시즌/);
  assert.match(compactHistory86(yang),/세이버 보기/);
  S.y=2026;
  assert.equal(statText86(yang.history[0],'iso'),'.200');assert.equal(statText86(yang.history[0],'kr'),'25.0');
  const arm={id:'76715',name:'류현진',pos:'SP'};
  const line={role:'SP',team:'HH',y:2024,g:2,gs:2,outs:31,k:10,bb:2,h:9,hr:1,era:1.73,war:.6};
  assert.equal(statText86(line,'ip'),'10⅓');assert.equal(statText86(line,'k9'),'8.71');
  assert.equal(statText86(line,'kb'),'5.00');assert.equal(statText86({...line,bb:0},'kb'),'—');
  assert.equal(statText86({...line,outs:0},'era'),'—');
  assert.doesNotMatch(playerStats86([{p:arm,h:line}]),/홀드|세이브/);
  for(const role of ['SU','MR','LR','CL','RP']){
   const h={...line,role,team:'SS',g:32,gs:0,hold:8,sv:4};
   assert.equal(type86(arm,h),'rp');
   const html=playerStats86([{p:arm,h},{p:arm,h:line}]);
   assert.match(html,/홀드/);assert.match(html,/세이브/);assert.match(html,/삼성 · /);assert.match(html,/한화 · SP/)
  }
  const bad={name:'<이름>',id:'x',age:21,pos:'SP'};
  assert.doesNotMatch(sheet86([{p:bad,h:line}],'sp',false,false),/<이름>/);
  let seed=1;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  yr=2006;sel='LT';slot=0;initial();
  const state=JSON.stringify(S),rng=seed,rows=searchIndex86();
  const target=searchFilter86(rows,{query:'양의지 진흥고',position:'C',status:'지명 후보'});
  assert.equal(target.length,1);assert.equal(target[0].p.id,'76232');
  assert.equal(searchFilter86(rows,{query:'양의지',min:50}).length,0);
  assert.equal(searchFilter86(rows,{team:S.team,status:'현역'}).length,own().length);
  for(const row of rows)compactHistory86(row.p);
  assert.equal(rng,seed);assert.ok(JSON.stringify(S)===state)
 }`,ctx)
}
async function browserTest(){
 const {chromium}=require(path.resolve(process.argv[2]));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:360,height:800},reducedMotion:'reduce'});
  page.setDefaultTimeout(6000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.stack));
  let source=dir;
  await page.route('**/*',route=>{
   const file=new URL(route.request().url()).pathname.slice(1)||'index.html';
   const local=path.join(source,file);
   return /^[\w.-]+$/.test(file)&&fs.existsSync(local)?route.fulfill({path:local}):route.abort()
  });
  const button=act=>page.locator('button[data-do="'+act+'"]:visible').first();
  const click=act=>button(act).click();
  const dialogButton=act=>page.locator('#modal button[data-do="'+act+'"]:visible');
  const key=(act,id)=>page.locator('button[data-do="'+act+'"][data-key="'+id+'"]:visible').first().click();
  const openMarket=async()=>{
   await page.evaluate(()=>navigate('fa'));
   if(await button('hold86').count())await key('hold86','all');
   await page.waitForSelector('.mini86:visible');
  };
  const start=async(y,t)=>{
   await page.waitForSelector('#mgr',{state:'attached'});
   await page.evaluate(()=>{let s=1;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
   await page.selectOption('#startYear',String(y));await key('choose',t);await click('start');
   await page.evaluate(()=>writes)
  };
  const sizes=[[360,800],[390,844],[412,915],[768,1024],[1440,900]];
  const overflow=async selector=>page.evaluate(sel=>[...document.querySelectorAll(sel)].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1)
   .map(e=>[e.className,e.clientWidth,e.scrollWidth,e.innerText.slice(0,24)]).slice(0,4),selector);
  const check=async selector=>assert.deepEqual(await overflow(selector),[]);
  await page.goto('http://stats86.test/');
  await start(2026,'BE');
  await page.evaluate(()=>navigate('draft'));
  const canPick=await page.evaluate(()=>!rivalTurn85()&&!draft().done);
  await click('search86');await page.selectOption('#scope86','지명 후보');await click('findProfile86');
  assert.equal(await dialogButton('take').count(),Number(canPick));await click('findBack86');await click('close');
  if(!canPick)await click('relaySkip85');
  await click('search86');await page.selectOption('#scope86','지명 후보');await click('findProfile86');
  const pick=await dialogButton('take').getAttribute('data-key');
  await dialogButton('take').click();
  if(await dialogButton('path83').count())await dialogButton('path83').first().click();
  assert.equal(await page.evaluate(()=>myPicks().at(-1)?.id),pick);await click('card');
  await openMarket();
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height});
   await check('html,.listTable,.mini86');
   await click('search86');await page.selectOption('#scope86','FA');
   await check('dialog,.s86finder,.s86findRow');
   await click('findProfile86');
   assert.equal(await dialogButton('offer').count(),1);await click('findBack86');
   await click('resetFind86');await page.fill('#q86','양의지');await page.selectOption('#position86','C');
   await page.fill('#min86','18');await page.fill('#max86','45');
   assert.equal(await page.locator('.s86finder [data-do=findProfile86]').count(),1);
   assert.doesNotMatch(await page.locator('.s86finder').innerText(),/포텐|관찰 원점수/);
   await click('findProfile86');await check('dialog,.s86history,.s86metrics');
   assert.match(await page.locator('.s86history').innerText(),/실제/);
   await click('close')
  }
  await click('search86');await page.selectOption('#scope86','FA');await click('findProfile86');
  const candidate=await dialogButton('offer').getAttribute('data-key');
  await dialogButton('offer').click();assert.equal(await page.evaluate(()=>offerState.p.id),candidate);await click('close');
  await page.evaluate(async()=>{delegateDraft();playYear();navigate('report');await writes;await document.fonts.ready});
  const before=await page.evaluate(()=>JSON.stringify(S));
  const labels=()=>page.locator('.s86season .s86head').innerText();
  const sheet='html,.s86sheet,.s86row,.s86row [role=cell],.s86row [role=columnheader] button';
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height});await key('statRole86','bat');
   for(const word of ['타율','출루율','장타율','OPS','안타','홈런','WAR'])assert.ok((await labels()).includes(word));
   await check(sheet);await key('statOrder86','hr');
   await key('statRole86','sp');assert.doesNotMatch(await labels(),/홀드|세이브/);
   await check(sheet);await click('saber86');assert.match(await labels(),/K\/9/);await check(sheet);await click('saber86');
   await key('statRole86','rp');assert.match(await labels(),/세이브/);await check(sheet);
   await page.locator('.s86season [data-do=profile]').first().click();
   await page.locator('.s86history .s86toggle').click();assert.match(await page.locator('.s86history').innerText(),/K\/9/);
   await page.locator('details:has(.s86player)>summary').first().click();await check(sheet);
   await page.locator('.s86player .s86toggle').click();await check(sheet);
   await click('close');console.log('PASS',width,height)
  }
  await key('tab','league');await key('statRole86','sp');
  assert.doesNotMatch(await labels(),/홀드|세이브/);
  await key('statOrder86','era');
  assert.equal(await page.locator('.s86season [aria-sort=ascending]').innerText(),'ERA');
  await key('statRole86','rp');await check(sheet);
  assert.ok(before===await page.evaluate(()=>JSON.stringify(S)));
  if(process.argv[3]){
   source=path.resolve(process.argv[3]);await page.reload();await start(2022,'SK');
   const old=await page.evaluate(async()=>{delegateDraft();playYear();await writes;return {slot,history:JSON.stringify(lookup('51817').history)}});
   source=dir;await page.reload();await click('resume');await page.waitForSelector('.s86season');
   assert.deepEqual(await page.evaluate(()=>({slot,history:JSON.stringify(lookup('51817').history)})),old);
   await click('search86');await page.fill('#q86','추신수');await click('findProfile86');
   const text=await page.locator('.s86history').innerText();
   for(const word of ['게임','실제','2022','2021','SSG'])assert.ok(text.includes(word))
   await click('close');await page.setViewportSize({width:360,height:800});
   await page.evaluate(async()=>{rollover();delegateDraft();playYear();rollover();await writes});
   await openMarket();
   await check('html,.listTable,.mini86');
   const mixed=await page.locator('.mini86').allInnerTexts();
   assert.ok(mixed.some(x=>x.includes('실제')&&x.includes('게임')));
   assert.equal(await page.evaluate(()=>searchIndex86().filter(x=>lookup(x.p.id)!==x.p).length),0);
   await click('search86');await key('findPage86','1');await click('findProfile86');await click('findBack86');
   assert.match(await page.locator('.s86pages b').innerText(),/^2 /);
   await page.selectOption('#scope86','은퇴');await click('findProfile86');await dialogButton('close').click();
   await page.evaluate(()=>navigate('report'));await page.selectOption('#year','2022');
   await page.selectOption('#reportTeam','HH');await key('statRole86','sp');
   assert.equal(await page.locator('.s86season').getAttribute('data-y'),'2022');
   const hanwha=await page.locator('.s86season .s86name small').allInnerTexts();
   assert.ok(hanwha.length&&hanwha.every(x=>x.includes('한화')));
   await check(sheet);console.log('PASS 8.5 save, 2022 and 2023 seasons, 2024 market and 2022 historical filters')
  }
  assert.deepEqual(errors,[]);console.log('Chrome',browser.version(),'errors',errors.length)
 }finally{await browser.close()}
}
(async()=>{await rules();if(process.argv[2])await browserTest();console.log('PASS stats86')})().catch(e=>{console.error(e);process.exitCode=1});
