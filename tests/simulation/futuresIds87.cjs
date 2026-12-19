'use strict';
// Run against the shipped script order, without app boot or persistent storage.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const base=path.resolve(__dirname,'../../public/dynasty8');
const read=file=>fs.readFileSync(path.join(base,file),'utf8');
const files=Array.from(read('index.html').matchAll(/<script src="\.\/([^"?]+\.js)/g),m=>m[1]);
assert.equal(files.pop(),'app.js');
const required=['roleFix87.js','draftees87.js','form26Data87.js','arrival26_87.js','futuresIds87.js','engine.js'];
assert.deepEqual(files.filter(f=>required.includes(f)),required);
const restore=read('app.js').match(/^function restore\(s\)\{[\s\S]*?^\}/m)?.[0];
assert(restore);
// Key, KBO number, birth year, actual recipient (including traded picks), role.
const records=[
 ["d2021_21","51462",2002,"SS","SP"],
 ["d2021_30","51796",2001,"HH","SP"],
 ["d2021_31","51466",2001,"SS","IF"],
 ["d2021_41","51468",2002,"SS","OF"],
 ["d2021_52","51605",2002,"HT","OF"],
 ["d2021_55","51103",2002,"LG","IF"],
 ["d2021_56","51860",2002,"SK","OF"],
 ["d2021_58","51295",2002,"BE","IF"],
 ["d2021_61","51408",2001,"SS","SP"],
 ["d2021_62","51666",2001,"HT","IF"],
 ["d2021_64","51904",2002,"NC","IF"],
 ["d2021_65","51104",2002,"LG","SP"],
 ["d2021_67","51304",2001,"WO","OF"],
 ["d2021_68","51296",2001,"BE","SP"],
 ["d2021_69","51592",2002,"LT","SP"],
 ["d2021_71","51409",2002,"SS","C"],
 ["d2021_72","51603",2001,"HT","IF"],
 ["d2021_73","51001",2001,"KT","SP"],
 ["d2021_74","51902",2002,"NC","SP"],
 ["d2021_75","51106",2003,"LG","IF"],
 ["d2021_77","51305",2001,"WO","IF"],
 ["d2021_78","51297",2002,"BE","SP"],
 ["d2021_79","51564",2002,"LT","SP"],
 ["d2021_82","51602",2002,"HT","IF"],
 ["d2021_85","51109",2001,"LG","SP"],
 ["d2021_86","51804",2002,"SK","SP"],
 ["d2021_87","51306",1998,"WO","SP"],
 ["d2021_89","51596",2001,"LT","SP"],
 ["d2021_90","51704",2002,"HH","C"],
 ["d2021_93","51002",1998,"KT","SP"],
 ["d2021_94","51905",2002,"NC","OF"],
 ["d2021_96","51805",2001,"SK","C"],
 ["d2021_98","51299",1999,"BE","SP"],
 ["d2021_99","51597",2001,"LT","SP"],
 ["d2021_100","51705",2002,"HH","SP"],
 ["d2021_101","51411",2001,"SS","SP"],
 ["d2021_102","51601",2002,"HT","SP"],
 ["d2021_103","51008",2002,"KT","IF"],
 ["d2021_104","51901",2002,"NC","SP"],
 ["d2021_105","51112",1998,"LG","C"],
 ["d2021_106","51807",1998,"SK","IF"],
 ["d2021_107","55010",2002,"WO","SP"],
 ["d2021_108","51200",2002,"BE","OF"],
 ["d2022_26","52163",2002,"LG","SP"],
 ["d2022_27","52065",2003,"KT","SP"],
 ["d2022_31","52864",2003,"SK","SP"],
 ["d2022_32","52400",2002,"SS","C"],
 ["d2022_34","52659",2003,"HT","SP"],
 ["d2022_35","52392",2003,"WO","SP"],
 ["d2022_38","52294",2003,"BE","IF"],
 ["d2022_40","52702",2003,"HH","SP"],
 ["d2022_42","52440",2003,"SS","SP"],
 ["d2022_43","52908",1999,"NC","IF"],
 ["d2022_44","52661",2003,"HT","SP"],
 ["d2022_46","52168",2003,"LG","SP"],
 ["d2022_48","52299",2003,"BE","OF"],
 ["d2022_49","52907",2003,"NC","IF"],
 ["d2022_53","52560",2003,"LT","SP"],
 ["d2022_54","52647",2003,"HT","C"],
 ["d2022_55","52396",2004,"WO","SP"],
 ["d2022_57","52006",2003,"KT","SP"],
 ["d2022_60","52703",1998,"HH","SP"],
 ["d2022_61","52895",2003,"SK","SP"],
 ["d2022_64","52650",1999,"HT","OF"],
 ["d2022_67","52008",2003,"KT","OF"],
 ["d2022_68","52203",2002,"BE","SP"],
 ["d2022_69","52901",2002,"NC","SP"],
 ["d2022_70","52714",2002,"HH","SP"],
 ["d2022_72","52416",2003,"SS","OF"],
 ["d2022_75","52398",2003,"WO","C"],
 ["d2022_77","52007",2004,"KT","SP"],
 ["d2022_78","52210",1999,"BE","OF"],
 ["d2022_79","52905",2003,"NC","SP"],
 ["d2022_81","52802",2001,"SK","SP"],
 ["d2022_83","52565",2003,"LT","C"],
 ["d2022_85","52301",1999,"WO","IF"],
 ["d2022_87","52003",2003,"KT","SP"],
 ["d2022_88","52205",2003,"BE","SP"],
 ["d2022_89","52909",1998,"NC","OF"],
 ["d2022_90","52716",2003,"HH","SP"],
 ["d2022_93","52564",2004,"LT","IF"],
 ["d2022_94","52642",2002,"HT","C"],
 ["d2022_95","52302",2003,"WO","C"],
 ["d2022_96","52123",2003,"LG","SP"],
 ["d2022_98","52211",2004,"BE","OF"],
 ["d2022_100","52717",2003,"HH","IF"],
 ["d2022_101","52805",2003,"SK","IF"],
 ["d2022_102","52407",2003,"SS","IF"],
 ["d2022_103","52566",2003,"LT","IF"],
 ["d2022_104","52649",1999,"HT","SP"],
 ["d2022_106","52124",2003,"LG","IF"],
 ["d2022_107","52004",1999,"KT","SP"],
 ["d2022_108","52207",2003,"BE","C"],
 ["d2022_109","52906",2003,"NC","IF"],
 ["d2023_22","53428",2004,"SS","SP"],
 ["d2023_28","53267",2004,"BE","SP"],
 ["d2023_30","53701",2003,"HH","SP"],
 ["d2023_31","53637",2003,"HT","SP"],
 ["d2023_34","53897",2004,"SK","SP"],
 ["d2023_36","53160",2004,"LG","OF"],
 ["d2023_37","53415",2004,"SS","SP"],
 ["d2023_38","53293",2004,"BE","IF"],
 ["d2023_39","53049",2004,"KT","SP"],
 ["d2023_40","53702",2004,"HH","OF"],
 ["d2023_43","53994",2003,"NC","SP"],
 ["d2023_46","53101",2004,"LG","SP"],
 ["d2023_49","53100",2004,"LG","SP"],
 ["d2023_50","53703",2003,"HH","SP"],
 ["d2023_51","53663",2004,"HT","SP"],
 ["d2023_54","53800",2004,"SK","OF"],
 ["d2023_55","53304",2004,"WO","IF"],
 ["d2023_56","53168",2003,"LG","OF"],
 ["d2023_57","53464",2003,"SS","SP"],
 ["d2023_58","53297",2003,"BE","SP"],
 ["d2023_59","53001",2004,"KT","C"],
 ["d2023_60","53704",2004,"HH","SP"],
 ["d2023_66","53102",2003,"LG","SP"],
 ["d2023_71","53629",2004,"HT","SP"],
 ["d2023_72","53504",2004,"LT","SP"],
 ["d2023_73","53995",2004,"NC","SP"],
 ["d2023_74","53806",2004,"SK","SP"],
 ["d2023_75","53306",2004,"WO","IF"],
 ["d2023_77","53421",2003,"SS","IF"],
 ["d2023_79","53003",2002,"KT","OF"],
 ["d2023_81","53618",2004,"HT","IF"],
 ["d2023_82","53559",2004,"LT","C"],
 ["d2023_84","53809",2004,"SK","SP"],
 ["d2023_85","53307",2004,"WO","C"],
 ["d2023_86","53106",2004,"LG","IF"],
 ["d2023_87","53409",2004,"SS","SP"],
 ["d2023_88","53205",2004,"BE","OF"],
 ["d2023_89","53004",2004,"KT","SP"],
 ["d2023_90","53707",2000,"HH","SP"],
 ["d2023_91","53619",2000,"HT","IF"],
 ["d2023_93","53988",2004,"NC","OF"],
 ["d2023_94","53803",2001,"SK","C"],
 ["d2023_95","53308",2004,"WO","C"],
 ["d2023_96","53104",2004,"LG","IF"],
 ["d2023_97","53416",2003,"SS","IF"],
 ["d2023_99","53005",2002,"KT","SP"],
 ["d2023_100","53708",2004,"HH","IF"],
 ["d2023_102","53598",2004,"LT","IF"],
 ["d2023_103","53993",2004,"NC","SP"],
 ["d2023_104","53805",2003,"SK","SP"],
 ["d2023_108","53201",2004,"BE","SP"],
 ["d2024_4","54959",2005,"NC","SP"],
 ["d2024_5","54667",2005,"HT","SP"],
 ["d2024_13","54466",2003,"SS","SP"],
 ["d2024_20","54794",2005,"HH","IF"],
 ["d2024_23","54301",2005,"WO","SP"],
 ["d2024_24","54901",2005,"NC","SP"],
 ["d2024_25","54644",2005,"HT","C"],
 ["d2024_26","54094",2005,"KT","SP"],
 ["d2024_31","54268",2004,"BE","OF"],
 ["d2024_34","54902",2005,"NC","SP"],
 ["d2024_35","54609",2004,"HT","SP"],
 ["d2024_36","54006",2003,"KT","SP"],
 ["d2024_40","54703",2005,"HH","SP"],
 ["d2024_43","54403",1999,"SS","SP"],
 ["d2024_45","54607",2000,"HT","SP"],
 ["d2024_46","54007",2004,"KT","OF"],
 ["d2024_48","54302",2003,"WO","SP"],
 ["d2024_50","54710",2000,"HH","OF"],
 ["d2024_52","54502",2005,"LT","SP"],
 ["d2024_55","54611",2004,"HT","SP"],
 ["d2024_56","54008",2005,"KT","IF"],
 ["d2024_58","54394",2005,"WO","IF"],
 ["d2024_61","54215",2005,"BE","SP"],
 ["d2024_63","54405",2004,"SS","SP"],
 ["d2024_66","54009",2005,"KT","IF"],
 ["d2024_67","54116",2005,"LG","C"],
 ["d2024_68","54397",2004,"WO","C"],
 ["d2024_71","54216",2005,"BE","OF"],
 ["d2024_72","54509",2005,"LT","IF"],
 ["d2024_73","54411",2001,"SS","IF"],
 ["d2024_74","54907",2005,"NC","IF"],
 ["d2024_76","54010",2001,"KT","SP"],
 ["d2024_77","54103",2005,"LG","SP"],
 ["d2024_79","54814",2005,"SK","OF"],
 ["d2024_81","54217",2005,"BE","SP"],
 ["d2024_82","54512",2005,"LT","OF"],
 ["d2024_83","54410",2001,"SS","IF"],
 ["d2024_85","54613",2005,"HT","IF"],
 ["d2024_86","54011",2005,"KT","C"],
 ["d2024_87","54104",2005,"LG","SP"],
 ["d2024_89","54809",2002,"SK","SP"],
 ["d2024_90","54708",2005,"HH","OF"],
 ["d2024_92","54505",2005,"LT","SP"],
 ["d2024_93","54407",2005,"SS","C"],
 ["d2024_94","54909",2005,"NC","C"],
 ["d2024_97","54107",2005,"LG","IF"],
 ["d2024_98","54350",2005,"WO","SP"],
 ["d2024_99","54810",2002,"SK","C"],
 ["d2024_100","54701",2005,"HH","SP"],
 ["d2024_101","56220",2004,"BE","SP"],
 ["d2024_102","54513",2003,"LT","OF"],
 ["d2024_103","54406",2005,"SS","SP"],
 ["d2024_106","54012",2005,"KT","SP"],
 ["d2024_107","54108",2001,"LG","OF"],
 ["d2025_19","55163",2006,"LG","IF"],
 ["d2025_23","55501",2006,"LT","SP"],
 ["d2025_29","55100",2006,"LG","C"],
 ["d2025_34","55659",2006,"HT","SP"],
 ["d2025_35","55258",2006,"BE","SP"],
 ["d2025_37","55890",2006,"SK","SP"],
 ["d2025_38","55002",2006,"KT","SP"],
 ["d2025_39","55165",2006,"LG","IF"],
 ["d2025_41","55704",2006,"HH","SP"],
 ["d2025_42","55441",2006,"SS","SP"],
 ["d2025_43","55160",2006,"LG","OF"],
 ["d2025_46","55925",2005,"NC","IF"],
 ["d2025_47","55893",2006,"SK","OF"],
 ["d2025_48","55004",2006,"KT","OF"],
 ["d2025_51","55705",2005,"HH","SP"],
 ["d2025_54","55628",2002,"HT","SP"],
 ["d2025_55","55214",2006,"BE","IF"],
 ["d2025_56","55997",2005,"NC","SP"],
 ["d2025_61","55706",2005,"HH","IF"],
 ["d2025_62","55412",2004,"SS","SP"],
 ["d2025_64","55629",2006,"HT","SP"],
 ["d2025_67","55895",2006,"SK","SP"],
 ["d2025_68","55006",2006,"KT","IF"],
 ["d2025_71","55707",2004,"HH","SP"],
 ["d2025_72","55414",2006,"SS","SP"],
 ["d2025_73","55505",2004,"LT","IF"],
 ["d2025_74","55630",2005,"HT","SP"],
 ["d2025_76","55917",2006,"NC","C"],
 ["d2025_77","55896",2006,"SK","SP"],
 ["d2025_78","55007",2004,"KT","SP"],
 ["d2025_79","55111",2006,"LG","IF"],
 ["d2025_81","55708",2006,"HH","SP"],
 ["d2025_82","55428",2005,"SS","SP"],
 ["d2025_85","55217",2006,"BE","OF"],
 ["d2025_86","55993",2000,"NC","IF"],
 ["d2025_88","55003",2006,"KT","C"],
 ["d2025_89","55109",2006,"LG","SP"],
 ["d2025_90","55383",2006,"WO","SP"],
 ["d2025_91","55709",2006,"HH","SP"],
 ["d2025_92","55427",2006,"SS","OF"],
 ["d2025_95","55218",2006,"BE","SP"],
 ["d2025_96","55920",2006,"NC","OF"],
 ["d2025_97","55801",2004,"SK","SP"],
 ["d2025_98","55008",1999,"KT","OF"],
 ["d2025_99","55116",2004,"LG","SP"],
 ["d2025_100","55385",2002,"WO","SP"],
 ["d2025_102","55415",2006,"SS","SP"],
 ["d2025_103","55504",2006,"LT","SP"],
 ["d2025_105","55219",2005,"BE","SP"],
 ["d2025_106","55927",2006,"NC","C"],
 ["d2025_107","55802",2001,"SK","SP"],
 ["d2025_108","55009",2006,"KT","IF"],
 ["d2025_109","55118",2006,"LG","SP"]
];
assert.equal(new Set(records.map(r=>r[1])).size,252);
assert.equal(new Set(records.map(r=>r[0])).size,252);

function conflicts(){
 const script=new vm.Script(read('futuresIds87.js'));
 for(const change of ['name','role','school','round','slot','id','person','event','reserved','claimed','team','entries','hitters','pitchers','birth']){
  const row=['엄상현','SP','경희대',8,'HH'],id='55707';
  const ctx={people:[],classes:{2025:[]},birth83:{},prospectIds84:{},form26Data87:{team:{},entries:{},hitters:{},pitchers:{}}};
  ctx.classes[2025][71]=row;
  const index=['name','role','school','round','slot','id'].indexOf(change);
  if(index>=0)row[index]='changed';
  else if(change==='person')ctx.people.push([id,'선점']);
  else if(change==='event')ctx.prospectIds84.d2025_71=['엄상현','경희대','99999'];
  else if(change==='reserved')ctx.prospectIds84.d2020_1=['다른선수','다른학교',id];
  else if(change==='claimed')ctx.classes[2025][1]=[...row,id];
  else if(change==='birth')ctx.birth83[id]=1999;
  else ctx.form26Data87[change][id]=true;
  const before=JSON.stringify(ctx);
  script.runInNewContext(ctx);
  assert.equal(JSON.stringify(ctx),before,'stale association '+change);
 }
}
function exceptions(){
 const script=new vm.Script(read('futuresIds87.js'));
 for(const isSong of [true,false]){
  const id=isSong?'54394':'55010',y=isSong?2024:2021,i=isSong?58:107,key='d'+y+'_'+i;
  for(const change of ['name','team','birth','sheet','secondEvent','secondDraft','unchanged']){
   const row=isSong?['송진형','IF','광주제일고',6,'WO']:['장민호','SP','배재고',10,'WO'];
   const form={team:{[id]:isSong?'WO':'KT'},entries:{},hitters:{},pitchers:{}};
   const ctx={people:[],classes:{[y]:[]},birth83:{},prospectIds84:{},form26Data87:form};
   ctx.classes[y][i]=row;
   if(isSong){ctx.people.push([id,'송지후',2005,0,[[2024,'WO']]]);form.hitters[id]=[1]}
   else{form.entries[id]=['장민호',2002,'RP'];form.pitchers[id]=[1]}
   if(change==='name'){if(isSong)ctx.people[0][1]='동명이인';else form.entries[id][0]='다른선수'}
   if(change==='team')form.team[id]='BE';
   if(change==='birth'){if(isSong)ctx.people[0][2]=2007;else form.entries[id][1]=2008}
   if(change==='sheet'){form.hitters={};form.pitchers={}}
   if(change==='secondEvent')ctx.prospectIds84.d2001_23=['중복','테스트고',id];
   if(change==='secondDraft')ctx.classes[y][1]=[...row,id];
   script.runInNewContext(ctx);
   assert.equal(ctx.prospectIds84[key]?.[2],change==='unchanged'?id:undefined,key+' '+change);
  }
 }
}
function boot(legacy){
 const document={getElementById(){return {value:'회귀',checked:false}},addEventListener(){}};
 const ctx=vm.createContext({assert,document,console});
 for(const f of files){
  if(legacy&&f==='futuresIds87.js')continue;
  vm.runInContext(read(f),ctx,{filename:f});
 }
 return vm.runInContext(restore+'\n('+game.toString()+')()',ctx);
}
function game(){
 save=()=>{};globalThis.render=()=>{};globalThis.dlg=()=>{};
 let seed;
 Math.random=()=>(seed=seed*16807%2147483647)/2147483647;
 const pool=()=>all().concat(draft().players);
 const get=key=>pool().find(p=>p.id===key);
 const fingerprint=p=>JSON.stringify([p.id,p.name,p.school,p.pos,p.entryRole83,p.draftYear,p.history,p.awards,p.salary,p.years]);
 return {
  start(y){
   seed=87000+y;yr=y;sel='SS';eraChoice=2;initial(true);
   return draft().players.map(p=>p.id).sort().join('|');
  },
  check(group,signed,legacy=false){
   const roster=pool();
   for(const [key,id,birth,team,role] of group){
    const [y,i]=key.slice(1).split('_'),row=classes[y][i];
    assert(!row[5]&&birth83[id]===birth);
    const event=events83[key];
    assert(event&&event[0]===row[0]&&event[1]===row[2]&&event[2]===id,key+' event');
    assert.equal(Object.values(events83).filter(e=>e[2]===id).length,1);
    if(id==='54394'){
     assert.equal(key,'d2024_58');assert.equal(form26Data87.team[id],'WO');
     assert.equal(people.find(p=>p[0]===id)[1],'송지후');
    }else if(id==='55010'){
     assert.equal(key,'d2021_107');assert.equal(form26Data87.team[id],'KT');
     assert.equal(form26Data87.entries[id][0],'장민호');
    }else assert(!people.some(p=>p[0]===id)&&!form26Data87.team[id]&&!form26Data87.entries[id]);
    const p=get(key);
    if(legacy&&key==='d2024_58'){
     // Older saves already contain the same real player under the later
     // name. Suppress the pending duplicate, retain any signed career.
     assert.equal(roster.filter(q=>identityKey84(q)==='54394').length,1);
     assert.equal(get('54394').name,'송지후');
     if(!signed)assert(!p);
     else{
      assert.equal(identityKey84(p),key);
      assert(S.teams.WO.includes(p)&&draft().history.some(h=>h.id===key&&h.team==='WO'));
     }
     continue;
    }
    assert(p&&p.name===row[0],key+' identity');
    if(signed){
     assert(S.teams[team].includes(p),key+' recipient');
     assert(draft().history.some(h=>h.id===key&&h.team===team),key+' history');
    }
    const correction={d2025_71:['경희대','홍익대'],d2023_57:['울곡고','율곡고'],d2022_108:['서울컨벤션교','서울컨벤션고']}[key];
    if(correction){
     assert.equal(row[2],correction[1]);
     if(legacy){
      assert.equal(p.school,correction[0]);assert.equal(identityKey84(p),key);
      continue;
     }
    }
    assert.equal(p.school,row[2],key+' school');
    assert.equal(p.sourceId,id,key+' KBO');
    assert.equal(roster.filter(q=>identityKey84(q)===id).length,1,key+' duplicate');
    assert.equal(p.age,S.y-birth,key+' age');
    assert.equal(p.ageEstimated,false,key+' estimated');
    if(!signed&&!legacy)assert.equal(p.pos,role,key+' role');
    assert.equal(statsHistory86(p,true).length,0,key+' invented first team record');
   }
  },
  sign(){delegateDraft();assert(draft().done)},
  snapshot(group,signed){
   S.watch=group.map(r=>r[0]);
   if(signed){
    this.sign();
    for(const key of S.watch){
     const p=get(key);
     p.history.push({y:S.y,war:.3});p.awards.push({y:S.y,code:'fixture'});
     p.salary=1.7;p.years=3;
     if(key==='d2025_56'){p.pos='IF';p.entryRole83='IF'}
    }
   }
   delete S.data87;
   return JSON.stringify(S);
  },
  reload(raw){
   const snapshot=JSON.parse(raw);
   const prior=Object.values(snapshot.teams).flat().concat(snapshot.draft.players);
   const saved=new Map(snapshot.watch.map(k=>[k,fingerprint(prior.find(p=>p.id===k))]));
   const history=JSON.stringify(snapshot.draft.history),watch=JSON.stringify(snapshot.watch);
   restore(snapshot);restore(JSON.parse(JSON.stringify(S)));
   assert.equal(JSON.stringify(S.watch.map(k=>k==='54394'?'d2024_58':k)),watch);
   assert.equal(JSON.stringify(draft().history),history);
   for(const [k,before] of saved){
    if(k==='d2024_58'&&!draft().done&&!get(k))continue;
    assert.equal(fingerprint(get(k)),before,k+' legacy');
   }
  },
  check2026(records){
   const ids=new Set(pool().map(identityKey84));
   for(const [,id] of records){
    const expected={'54394':['송지후','WO',2],'55010':['장민호','KT',0]}[id];
    if(!expected){assert(!ids.has(id),id+' phantom opening player');continue}
    const matches=pool().filter(p=>identityKey84(p)===id);
    assert.equal(matches.length,1,id+' duplicated in opening team');
    assert.equal(matches[0].name,expected[0]);assert(S.teams[expected[1]].includes(matches[0]));
    assert.equal(statsHistory86(matches[0],true).length,expected[2]);
   }
   for(const link of draft26Links87)assert(ids.has(link[6]),link[6]+' missing 2026 arrival');
  }
 };
}
conflicts();exceptions();
const live=boot(false),old=boot(true);
let saves=0;
for(let y=2021;y<=2025;y++){
 const group=records.filter(r=>r[0].startsWith('d'+y+'_'));
 assert.equal(live.start(y),old.start(y),y+' local keys');
 live.check(group,false);live.sign();live.check(group,true);
 for(const signed of [false,true]){
  live.reload(old.snapshot(group,signed));live.check(group,signed,true);saves++;
 }
}
live.start(2026);live.check2026(records);
console.log('futuresIds87 OK',{linked:records.length,saves,conflicts:27,tradePicks:5});
