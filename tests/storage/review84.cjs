// node tests/storage/review84.cjs [path to an unmodified 8.3 dynasty8 directory]
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
async function game(dir,seed=1){
 const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
 const files=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(x=>x[1]);
 const el={style:{setProperty(){}},dataset:{},classList:{toggle(){},contains(){}},addEventListener(){},querySelector(){return {}},close(){}};
 const ctx=vm.createContext({
  document:{documentElement:el,addEventListener(){},querySelectorAll:()=>[],
   getElementById(id){return {...el,checked:['autoD','autoF'].includes(id),value:id==='mgr'?'감독':''}}},
  localStorage:{getItem(){}},window:{scrollTo(){}},setTimeout(){},clearTimeout(){},
  random:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 });
 const run=s=>vm.runInContext(s,ctx);
 run('Math.random=random');
 for(const f of files)await vm.runInContext(read(f),ctx,{filename:f});
 run('save=()=>{};dlg=()=>{};render=()=>{}');
 return run
}
const play="doAuto();playYear()";
async function main(){
 const run=await game('public/dynasty8');
 const check=()=>{
  const before=run('JSON.stringify(S)');
  const html=run("(()=>{const old=Math.random;Math.random=()=>{throw Error('report changed RNG')};try{return review8(S.career[0])}finally{Math.random=old}})()");
  assert.equal(run('JSON.stringify(S)')===before,true,'reading a report mutated the save');
  assert.doesNotMatch(html,/undefined|NaN|Infinity|\[object Object\]|잠재치/);
  return html
 };
 run("yr=2001;sel='SK';initial();let first=take('d2001_3','OF');first.plan={role:'RF',level:'pick',until:2002}");
 let firstReport;
 for(let i=0;i<4;i++){
  if(i)run('rollover()');
  run(play);
  const html=check();
  assert.match(html,/추신수/);
  assert.match(html,/직접 지명/);
  assert.match(html,/부단장 위임 · 균형/);
  assert.equal((html.match(/\d{4} 지명/g)||[]).length,i+1);
  if(!i){
   firstReport=html;
   assert.match(html,/우익 요청 →/);
   assert.match(html,/단장 픽/);
  }
 }
 const four=check();
 assert.match(four,/2001 지명 · 3년 전/);
 const pa=run('sum(first.history,h=>h.pa)'),war=run('fmt(one(sum(first.history,h=>h.war)))');
 assert.ok(four.includes('2001~2004년 우리 팀 · '+pa+'타석 · WAR '+war));
 assert.equal(run('review8(S.career[3])')===firstReport,true,'future data changed an earlier report');
 assert.doesNotMatch(run('review8(S.career[2])'),/2003|2004/);
 assert.doesNotMatch(run("reviewTeam='LG';report()"),/단장 성적표/);
 run('restore(JSON.parse(JSON.stringify(S)))');
 assert.equal(check()===four,true,'round trip altered report');
 console.log('SK 2001–04',pa,'PA',war,'WAR',run('JSON.stringify(S.career.map(x=>x.decisions84)).length'),'decision JSON characters');
 run("yr=2026;sel='WO';initial();let oldGet=document.getElementById;document.getElementById=id=>({...oldGet(id),checked:true});"+play+";document.getElementById=oldGet");
 const market=check(),deal=run('S.career[0].decisions84.contracts.find(d=>d.from!==S.team)');
 assert.ok(deal,'expected an external FA for this sample');
 assert.ok(market.includes(deal.name)&&market.includes('연봉 '+deal.price.toFixed(1)+'억')&&market.includes('보장 '+(deal.years*deal.price+deal.bonus).toFixed(1)+'억'));
 run("own().filter(p=>p.deal?.group).forEach(p=>{p.deal.price=777;p.deal.y=2027})");
 assert.equal(check()===market,true,'overwriting p.deal leaked into historical report');
 console.log('WO 2026 FA',deal.name,deal.price,deal.years,deal.fee,deal.comp);
 // 한 선수의 기용·FA가 중복될 때 판정은 분리한다. 미출장 위치와 이후 계약은 소급하지 않는다.
 run(`S={y:2026,team:'LG',teams:{LG:[{id:'A',name:'선수',plan:{role:'SP',until:2027},signedYear:2026,
  deal:{y:2026,from:'LG',group:'A',years:2,price:5,bonus:1,option:2,earned:true,fee:0},
  history:[{y:2026,team:'LG',role:'RP',roleGames:{RP:27,SP:2},gs:2,g:29,outs:125,war:2.4},
           {y:2027,team:'LG',role:'SP',gs:0,g:0,outs:0,war:0}]}]},
  draft:{history:[]},free:[],foreignFree:[],retired:[],
  career:[{y:2026,team:'LG',picks:[{id:'A',name:'선수',level:'suggest',war:2.4}]}]};
  capture84(S.career[0]);own()[0].plan.role='CL';own()[0].deal.price=567`);
 const signed=check();
 assert.match(signed,/선발 요청 → 불펜 · 29경기 · 41 2\/3이닝/);
 assert.match(signed,/불펜 27경기 · 선발 2회/);
 assert.match(signed,/내부 잔류/);
 assert.match(signed,/보장 11\.0억 · 계약금 1\.0억 포함 · 옵션 2\.0억 지급/);
 assert.doesNotMatch(signed,/567|마무리|WAR 4\.8/);
 run("S.y=2027;S.career.unshift({team:'LG',y:2027,picks:[{id:'A',name:'선수',level:'pick',war:0}]});capture84(S.career[0])");
 const next=check();
 assert.match(next,/이전 FA 계약/);
 assert.match(next,/마무리 요청 → 미출장/);
 assert.doesNotMatch(next,/마무리 요청 → 선발|선발 0회/);
 assert.equal(run('review8(S.career[1])'),signed);
 // HD→WO, 타 구단, 미출장, 이력 없음, 동명이인, 구버전 1차 지명을 합성해 경계 조건 확인.
 run(`S={teams:{WO:[]},foreignFree:[],free:[],retired:[
  {id:'A',name:'동명이인',history:[
   {team:'HD',y:2007,g:1,outs:4,war:1.2},{team:'WO',y:2008,g:2,outs:5,war:-.1},
   {team:'SS',y:2009,g:1,outs:100,war:55.5},{team:'WO',y:2010,g:0,outs:0,war:0,role:'CL'}]},
  {id:'B',name:'동명이인',history:[{team:'HD',y:2007,g:2,outs:999,war:77}]}],
  career:[{y:2010,team:'WO'},{y:2009,team:'WO'},{y:2008,team:'WO'},
   {y:2007,team:'HD',added:[{id:'A',name:'동명이인',kind:'0R',war:1.2},{id:'C',name:'누락',kind:'2R'}]}]}`);
 let mixed=check();
 assert.match(mixed,/1차/);assert.match(mixed,/2007~2010년 우리 팀 · 3이닝 · WAR 1\.1/);
 assert.match(mixed,/누적 출전 1\/2명 · 올해 0명/);
 assert.match(mixed,/삼성 · 타 구단/);assert.match(mixed,/미출장/);assert.match(mixed,/기록 없음/);
 assert.doesNotMatch(mixed,/마무리|직접 지명|부단장 위임 · 균형|평가 |77\.0/);
 if(process.argv[2]){
  const old=await game(process.argv[2]);
  old("yr=2007;sel='HD';eraChoice=true;initial();"+play+";rollover();"+play);
  const raw=old('JSON.stringify(S)');
  assert.ok(!raw.includes('decisions84'));
  run('restore('+raw+')');
  const back=check();
  assert.match(back,/2007 지명 · 1년 전/);
  assert.doesNotMatch(back,/직접 지명|부단장 위임 · 균형|평가 |>0R[^0-9]/);
  run('rollover();'+play);
  assert.match(check(),/2007 지명 · 2년 전/);
  old("yr=2001;sel='SS';eraChoice=true;initial();"+play);
  assert.ok(old("S.career[0].added.some(x=>x.kind==='0R')"));
  run('restore('+old('JSON.stringify(S)')+')');
  assert.match(check(),/1차/);
  console.log('Restored 8.3 HD→WO and continued to 2009');
 }
 console.log('PASS: review84');
}
main().catch(e=>{console.error(e.stack);process.exitCode=1});
