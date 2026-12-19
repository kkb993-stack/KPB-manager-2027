'use strict';
// node tests/simulation/draftBoard87.cjs
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='public/dynasty8/',read=f=>fs.readFileSync(dir+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function verify(){
 save=()=>{};
 let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const checks={
  2001:{1:'SK김희걸',2:'SK조형식',3:'SK김동건',4:'LT이대호',11:'SS조영훈'},
  2002:{1:'SK제춘모',2:'SK윤길현',3:'SK박창근',4:'HH유혜정'},
  2006:{1:'LT나승현',2:'HH류현진',59:'BE양의지'},
  2007:{14:'LG김태식',16:'HT김연훈'},2012:{10:'NC나성범',19:'NC김태우'},
  2013:{10:'NC손정욱',19:'NC윤강민',20:'NC김정수',21:'NC박으뜸'},
  2014:{16:'KT조현우'},2015:{11:'KT김민수',14:'KT정성곤'},
  2016:{11:'SS이케빈'},2017:{11:'KT이종혁'}
 };
 let links=0,positions=0;
 for(let y=2001;y<=2026;y++){
  seed=y;yr=y;sel='HH';eraChoice=2;initial(true);
  const ids=draft().guide86.slice();
  assert.equal(ids.length,classes[y].length);
  doAuto();const history=draft().history;
  let serial=0;
  for(const [i,q] of history.entries()){
   assert.equal(q.id,ids[i]);assert.equal(q.no,i+1);
   if(q.round){
    assert.equal(q.overall87,++serial);positions++;
    const check=checks[y]?.[serial];
    if(check)assert.equal(q.team+q.name,check)
   }else assert(!q.overall87);
   if(y===2013&&q.overall87>=19&&q.overall87<=21)assert.equal(q.stage87,'특별 지명');
   if(y===2015&&q.overall87>=11&&q.overall87<=13)assert.equal(q.stage87,'특별 지명');
   assert(!selectionLabel87(q).includes('undefined'));links++
  }
  assert.equal(history.length,ids.length);
  if(y===2013||y===2015){
   seed=y;yr=y;sel='LT';eraChoice=1;initial(true);doAuto();
   assert.equal(draft().players.length,0);
   assert(draft().history.slice(0,2).every(q=>q.team===(y===2013?'NC':'KT')&&q.stage87==='우선 지명'));
   assert.equal(draft().history.filter(q=>q.stage87==='특별 지명').length,3)
  }
 }
 console.log({links,positions});
}
new Function('document','assert','count','offset',scripts.map(read).join('\n')+'\n'+read('app.js').match(/^const grade=.*roundName=.*$/m)[0]+'\nvar render=()=>{},dlg=()=>{};('+verify.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoI','autoE'].includes(id)})},assert,+(process.argv[2]||100),+(process.argv[3]||0));
