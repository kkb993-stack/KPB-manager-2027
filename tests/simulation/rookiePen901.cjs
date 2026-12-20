'use strict';
// node tests/simulation/rookiePen901.cjs [career count] [first seed]
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('public/dynasty8/'+f,'utf8');
const files=Array.from(read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g),m=>m[1]);
assert.equal(files.pop(),'app.js');
function test(n,first){
 save=()=>{};let seed;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let played=0;
 for(let i=0;i<n;i++){
  yr=2001;sel='HH';eraChoice=3;seed=first+i;initial(true);
  for(let y=2001;y<=2024;y++){
   if(y>2001)rollover();
   doAuto();assert.equal(S.y,y);assert(draft().done);
   if(y===2024){
    const p=all().find(x=>identityKey84(x)==='54263');
    assert(p&&p.draftYear===y);
    const calc=q=>{let m=new Map();openingArms90([q],m);return m.get(q)||0};
    const boost=calc(p);
    for(const q of [{plan:{level:'pick',role:'MR'}},{squad86:'farm'},{editor85:{}},{replay:true}])assert.equal(calc({...p,...q}),0);
    assert(boost>=calc({...p,draftYear:2023}));
   }
   assert(playYear());
  }
  const h=all().find(x=>identityKey84(x)==='54263').last;
  console.log(i+first,h.team,h.role,h.g,h.war);
  if(h.g)played++;
 }
 console.log('Played',played,'of',n);
 if(first===1051&&n>=3)assert(played>0)
}
new Function('document','assert','n','first',files.map(read).join('\n')+'\nvar render=()=>{},dlg=()=>{},close=()=>{};('+test.toString()+')(n,first)')(
 {addEventListener(){},getElementById:id=>({value:'',checked:['autoD','autoF','autoE','autoI'].includes(id)})},assert,+process.argv[2]||3,+process.argv[3]||1051);
