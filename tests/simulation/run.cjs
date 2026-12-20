// node tests/simulation/run.cjs <dynasty8> [시즌 수/구단=100] [첫 시드=1]
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const [dir, n = "100", first = "1", mode="draft"] = process.argv.slice(2);
if (!dir || !Number.isSafeInteger(+n) || +n < 1 || !Number.isSafeInteger(+first))
  throw new Error("usage: run.cjs <dynasty8> [N] [firstSeed]");
const ctx = vm.createContext(vm.constants.DONT_CONTEXTIFY);
Object.assign(ctx,{
  document: {getElementById: id=>({value:"",checked:["autoD","autoF"].includes(id)}),addEventListener(){}},
  console, n:+n, first:+first, mode, output:x=>process.stdout.write(JSON.stringify(x)+"\n")
});
const load = file=>fs.readFileSync(path.join(dir,file),"utf8");
for (const [,file] of load("index.html").matchAll(/<script src="\.\/([^"?]+\.js)/g)) {
  if (file !== 'app.js') vm.runInContext(load(file),ctx,{filename:file});
}
vm.runInContext(`
  save=()=>{};
  var render=()=>{}, dlg=()=>{};
  if(!['draft','delegate','checks'].includes(mode))throw Error('unknown mode');
  if(mode==="checks"){
    S={y:2024,startYear:2022,salt:7,team:'SS',teams:{SS:[]}};
    let expect=(ok,k)=>{if(!ok)throw Error(k)};
    let p={id:'51817',ov:83,pos:'DH'};
    let q=traits(p);
    expect(q.eye>15,'verified walk rate');
    S.y=2030;
    expect(JSON.stringify(q)===JSON.stringify(traits(p)),'historical cutoff');
    expect(!battingPrior83({...p,draftYear:2022}),'future rookie data');
    expect(traits({...p,draftYear:2022,amateur83:{slug:12,eye:-3,durability:91}}).slug===12,'rookie traits');
    let pool=S.teams.SS=['1B','DH','C','SS','2B','3B','RF','LF','CF','SP','SP','SP','SP','SP','RP'].map((pos,i)=>({pos,ov:i<2||pos==='RP'?99:52,id:''+i}));
    let lineup=lineup82('SS');
    expect(lineup.field[0].pos==='C'&&lineup.roles.get(pool[0])==='1B'&&lineup.roles.get(pool[1])==='DH','defensive assignment');
    expect(lineup.arms.slice(0,5).every(p=>p.pos==='SP'),'rotation');
    pool[0].plan={role:'C',level:'pick'};
    expect(lineup82('SS').roles.get(pool[0])==='C','explicit pick');
    delete pool[0].plan;pool[2].pos='B';
    expect(lineup82('SS').field.length===9,'emergency coverage');
    output({checks:'passed'})
  }else
  for(const [y,t] of [[2001,"SS"],[2022,"SK"]]){
    for(let seed=first; seed<first+n; seed++){
      let u = seed;
      Math.random=()=>{
        u=(u+0x6D2B79F5)|0;
        let a=Math.imul(u^(u>>>15),u|1);
        a^=a+Math.imul(a^(a>>>7),a|61);
        return ((a^(a>>>14))>>>0)/4294967296;
      };
      yr=y; sel=t; initial();
      if(mode==="delegate") doAuto(); else delegateDraft();
      if(!playYear() || S.phase!=="result")throw Error("playYear failed");
      let rows=[];
      for(const club of ids()){
        const {field,arms,roles}=lineup82(club);
        if(typeof battingPrior83==='function'){
          if(field.some(p=>p.pos==='C')&&field[0].pos!=='C')throw Error('catcher bypassed');
          for(let p of S.teams[club]){
            if(Object.values(p.last.roleGames||{}).reduce((a,b)=>a+b,0)!==p.last.g)throw Error('role count');
          }
          const clubRows=typeof yearPlayers86==='function'?yearPlayers86(club):S.teams[club];
          if(sum(clubRows,p=>p.last.gs||0)!==games(y))throw Error('rotation total');
          if(sum(clubRows,p=>P(p)?0:S.data90?p.last.starts90||0:p.last.g)!==9*games(y))throw Error('field total');
        }
        for(const p of S.teams[club]){
          const h=p.last, q=traits(p);
          const r={...p,last:{...h},age:p.age+1};
          rows.push({id:p.id,name:p.name,pos:p.pos,age:p.age,pot:p.pot,
            slot:(P(p)?arms:field).indexOf(p),assigned:roles.has(p),dur:q.durability,
            slug:q.slug,eye:q.eye,field:q.field,delta:advanceRating(r)-p.ov,...h});
        }
      }
      output({y,t,seed,standings:S.standings,rows});
    }
  }
`,ctx);
