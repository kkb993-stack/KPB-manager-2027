'use strict';
// node tests/simulation/vote90.cjs [trials per year] [first seed]
// Historical IDs are used only for evaluation, never read by the game.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const scripts=[...read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g)].map(m=>m[1]);
assert.equal(scripts.pop(),'app.js');
function test(){
 save=()=>{};let seed=1;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const res=[];
 for(const [y,mvp,who,rook] of references90){
  const result={y,w:who,eligible:0,hit:0,rhit:0,sp:0,rp:0,win:0,multi:0,multi3:0,overlap:0,old:0,oldArm:0,runoff:0};
  for(let i=0;i<trials90;i++){
   seed=start90+i;yr=y;sel='HH';eraChoice=3;initial(true);doAuto();assert(playYear());
   const board=seasonRows(y).filter(x=>x.h.g).sort((a,b)=>b.h.war-a.h.war);
   const awards=S.career[0].ballot90;
   for(let [index,ballot] of awards.entries()){
    if(!ballot){assert(index===1);continue}
    const {ranked,runoff,top,n}=ballot;
    const a=top[0];assert.equal(S.awards[y].find(q=>q.type===(index?'신인왕':'MVP')).id,a.id);
    assert.equal(ranked,y>=2016&&y<=2021);assert.equal(n,99);
    if(runoff){assert.equal(y<2016,true);assert.equal(a.final+top[1].final,n);assert(a.final>n/2)}
    else assert(top.every(b=>b.points<=a.points));
    assert.equal(new Set(top.map(q=>q.id)).size,top.length);
    const match=board.find(row=>row.p.id===a.id);assert(match);
    const arm=+pitStat(match.h);
    if(!index){
     const names={'ERA':'평균자책점'};
     for(const cat of a.badges)assert(S.awards[y].some(q=>q.id===a.id&&q.type===(names[cat]||cat)+'왕'),y+' '+a.name+' '+cat);
     result.sp+=arm;result.hit+=+(importId87(match.p)===mvp);
     result.win+=+(a.badges.length>0);result.multi+=+(a.badges.length>=2);
     result.multi3+=+(a.badges.length>=3);result.runoff+=+runoff;
    }else{
     result.rp+=arm;result.rhit+=+(importId87(match.p)===rook);
     result.overlap+=+(a.id===awards[0].top[0].id);
     assert(!match.p.foreign)
    }
   }
   result.eligible+=+board.some(({p})=>importId87(p)===rook&&(p.awards?.some(a=>a.type==='신인왕')||rookieBallot90(p)));
   const old=board.slice(0,8).map(x=>({...x,score:x.h.war+(pitStat(x.h)?x.h.w*.04:x.h.hr*.018)+stable(x.p,'vote'+S.y)%80/100})).sort((a,b)=>b.score-a.score)[0];
   result.old+=+(importId87(old.p)===mvp);result.oldArm+=+pitStat(old.h)
  }
  res.push(result)
 }
 console.log(JSON.stringify({trials90,start90,res}))
}
const ids90=[[2001,"95436","이승엽","71752","김태균"],[2002,"95436","이승엽","72351","조용준"],[2003,"95436","이승엽","70356","이동학"],[2004,"70425","배영수","74359","오주원"],[2005,"97571","손민한","75421","오승환"],[2006,"76715","류현진","76715","류현진"],[2007,"72659","리오스","77251","임태훈"],[2008,"77829","김광현","72443","최형우"],[2009,"70646","김상현","77211","이용찬"],[2010,"71564","이대호","76232","양의지"],[2011,"75620","윤석민","79465","배영섭"],[2012,"75125","박병호","78168","서건창"],[2013,"75125","박병호","60263","이재학"],[2014,"78168","서건창","62907","박민우"],[2015,"64914","테임즈","62404","구자욱"],[2016,"61240","니퍼트","62937","신재영"],[2017,"77637","양현종","67341","이정후"],[2018,"78224","김재환","68050","강백호"],[2019,"65543","린드블럼","69159","정우영"],[2020,"67025","로하스","50030","소형준"],[2021,"51257","미란다","51648","이의리"],[2022,"67341","이정후","68242","정철원"],[2023,"53913","페디","52701","문동주"],[2024,"52605","김도영","54263","김택연"],[2025,"55730","폰세","52001","안현민"],[2026,"52605","김도영","52764","허인서"]];
new Function('document','assert','references90','trials90','start90',scripts.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')()')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,ids90,+process.argv[2]||4,+process.argv[3]||88);
