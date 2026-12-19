// node tests/storage/run.cjs — 원본 저장소에 접근하지 않는 직렬 트랜잭션 대역
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'../../public/dynasty8',file),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
const rows=new Map(),meta='rtd8-index';
let queue=Promise.resolve(),legacy;
const database={
 transaction(){
  let aborted=false,requests=[],changes=new Map();
  function request(fn){
   let req={};
   requests.push(()=>{req.result=fn();req.onsuccess?.()});
   return req
  }
  const store={get:key=>request(()=>rows.get(key)),getAllKeys:()=>request(()=>[...rows.keys()]),put:(v,k)=>changes.set(k,v)};
  const tx={objectStore:()=>store,abort(){aborted=true}};
  queue=queue.then(()=>{
   for(const run of requests)if(!aborted)run();
   if(aborted)return tx.onabort();
   for(const [k,v] of changes)rows.set(k,v);
   tx.oncomplete?.()
  });
  return tx
 }
};
async function tab(){
 let seed=1;
 const node={style:{setProperty(){}},dataset:{},classList:{contains(){},toggle(){}},querySelector(){return {}},value:'단장',addEventListener(){},close(){}};
 const ctx=vm.createContext({
  document:{documentElement:node,addEventListener(){},getElementById(){return node},querySelectorAll(){return []}},
  window:{scrollTo(){}},localStorage:{getItem:key=>key==='road-kbo-real-v6'?legacy:null},
  indexedDB:{open(){let r={result:database};queueMicrotask(()=>r.onsuccess());return r}},
  random:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 });
 const run=code=>vm.runInContext(code,ctx);
 run('Math.random=random');
 for(const file of scripts)await vm.runInContext(read(file),ctx,{filename:file});
 run("var warning='',reportText='';notify=s=>warning=s;dlg=(title,body)=>reportText=body");
 return run
}
async function main(){
 const [a,b]=await Promise.all([tab(),tab()]);
 const status=await Promise.all([a("sel='SS';slot=nextSlot();initial();S.name='삼성';save()"),b("sel='LG';slot=nextSlot();initial();writes")]);
 assert.deepEqual(status,[true,true]);
 const sa=a('slot'),sb=b('slot');
 assert.deepEqual([sa,sb].sort(),[1,2]);
 assert.equal(JSON.parse(rows.get('eight-'+sa)).name,'삼성');
 assert.equal(JSON.parse(rows.get('eight-'+sb)).team,'LG');
 assert.equal(JSON.parse(rows.get(meta)).length,2);
 const c=await tab();
 await c("load8('eight-"+sa+"')");
 assert.equal(c('slot'),sa);
 assert.equal(await a("S.name='원본';save()"),true);
 assert.equal(await c("S.name='오래된 탭';save()"),false);
 assert.match(c('warning'),/다른 창/);
 assert.equal(JSON.parse(rows.get('eight-'+sa)).name,'원본');
 const normal=rows.get(meta);
 rows.set(meta,'{');
 assert.equal(await b('save()'),false);
 assert.equal(rows.get(meta),'{');
 rows.set(meta,JSON.stringify(JSON.parse(normal).map(({rev,...e})=>e)));
 const d=await tab();
 await d("load8('eight-"+sb+"')");
 assert.equal(await d('save()'),true);
 assert.equal(d('slot'),sb);
 rows.set('eight-3','보존');
 legacy=JSON.stringify({...JSON.parse(rows.get('eight-'+sb)),v:6});
 await d("load8('old')");
 assert.equal(d('slot'),4);
 assert.equal(JSON.parse(rows.get('eight-4')).v,8);
 assert.equal(rows.get('eight-3'),'보존');
 assert.equal(await d('delegateDraft();playYear();writes'),true);
 const backup=rows.get('review-4');
 assert.equal(JSON.parse(backup).phase,'result');
 assert.equal(backup,rows.get('eight-4'));
 await d("load8('review-4')");
 assert.equal(d('slot'),5);
 assert.equal(rows.get('review-4'),backup);
 assert.equal(JSON.parse(rows.get('eight-5')).phase,'result');
 for(const mode of ['future','now','']){
  d("slot=0;sel='SS';initial();document.getElementById=id=>({value:'"+mode+"',checked:['autoD','autoI','autoE'].includes(id)});render=()=>{};doAuto()");
  assert.equal(d('draft().done'),true);
  assert.equal(d('draft().history.find(x=>x.team===S.team).strategy'),mode||'balanced');
  assert.match(d('reportText'),/국내 FA 전후 가용 예산/);
  assert.match(d('reportText'),/국내 가용 예산/);
 }
 console.log('PASS: concurrent slots, queued writes, stale tab, invalid index, legacy import, orphan key, result copy, 3 draft styles, FA budget');
}
main().catch(error=>{console.error(error);process.exitCode=1});
