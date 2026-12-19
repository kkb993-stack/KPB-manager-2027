'use strict';
// Offline reproducible builder. Reads local inputs only. The default is a
// byte-for-byte verification of the game metrics, never a network request.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'../public/dynasty8');
const read = file => fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';

function loadGame(){
  const ctx=vm.createContext({});
  for(const name of ['history','identity83','identity84','intake84','class85','baseline','archive86','ledger87']){
    vm.runInContext(read(path.join(root,name+'.js')),ctx,{filename:name+'.js'});
  }
  return vm.runInContext('({people,baseline,archiveBat86,archivePitch86,ledgerClubs87})',ctx);
}
function encode(n){
  assert(Number.isSafeInteger(n)&&n>=0&&n<0x1000000,'Unencodable metric '+n);
  let s='';
  while(n>=32){s+=alphabet[32+(n&31)];n>>>=5}
  return s+alphabet[n];
}
function outs(ip){
  const match=/^(?:(\d+)(?: ([12])\/3)?|([12])\/3)$/.exec(ip);
  assert(match,'Invalid inning fraction '+ip);
  return 3*Number(match[1]||0)+Number(match[2]||match[3]||0);
}
function integer(r,k){
  assert(/^\d+$/.test(r[k]),r.playerId+' '+r.year+' missing '+k);
  return Number(r[k]);
}
function parseRows(data,isPitch,game){
  const prefix=isPitch?'p':'b';
  const fields=isPitch?['G','W','L','ERA','SO','SV','HLD']:['G','AVG','HR','H','RBI','PA'];
  const ids=new Map(game.people.map(r=>[r[0],r]));
  const unique=new Set(),years={},patched=new Set();
  const expected=Object.values(game.baseline).reduce((s,book)=>s+Object.keys(book).filter(k=>k[0]===prefix).length,0);
  assert.equal(data.length,expected,prefix+' source row count');
  for(const r of data){
    const {year,playerId:id}=r, key=prefix+id, ref=key+'_'+year;
    assert(Number.isInteger(year)&&year>=2000&&year<=2025&&/^\d{5}$/.test(id),ref);
    assert(!unique.has(ref),'Duplicate '+ref);
    unique.add(ref);
    const base=game.baseline[year][key], person=ids.get(id);
    assert(base&&person,ref);
    assert.equal(person[1],r.선수명,ref+' name');
    for(const [i,k] of fields.entries()){
      assert(r[k]!==null&&r[k]!==undefined&&r[k]!=='',ref+' empty '+k);
      assert.equal(r[k]==='-'?null:Number(r[k]),base[i],ref+' '+k);
    }
    const team=r.teamCode==='OB'?'BE':r.teamCode;
    const teams=new Set(person[4].filter(v=>v[0]===year).map(v=>v[1]));
    const patch=game.ledgerClubs87[ref];
    if(!teams.size){
      assert.equal(patch?.[0],team,ref+' missing club');
      patched.add(ref);
    }else{
      assert(teams.size===1&&teams.has(team),ref+' ambiguous club');
      if(patch){assert.equal(patch[0],team,ref+' club correction conflict');patched.add(ref)}
    }
    for(const k of (isPitch?['SO','H','HR','BB','HBP','ER']:['AB','PA','H','2B','3B','HR'])){
      integer(r,k);
    }
    const archive=(isPitch?game.archivePitch86:game.archiveBat86)[id]?.[year];
    (years[year]??=[]).push({r,base,patch,archive,ref});
  }
  assert.equal(patched.size,Object.keys(game.ledgerClubs87).filter(k=>k[0]===prefix).length,'Unused team patches');
  return years;
}

function batting({r,base,archive,patch,ref}){
  const [,avg,hr,h,,pa]=base;
  const ab=+r.AB, doubles=+r['2B'], triples=+r['3B'];
  const tb=h+doubles+2*triples+3*hr;
  assert(pa>=ab&&ab>=h&&h>=doubles+triples+hr,ref+' batting totals');
  if(r.TB!==undefined)assert.equal(integer(r,'TB'),tb,ref+' TB');
  assert.equal(ab?Math.round(1000*h/ab)/1000:null,avg,ref+' AVG');
  const abRate=pa?Math.round(1000*ab/pa):0, slg=ab?Math.round(1000*tb/ab):0;
  assert.equal(Math.round(abRate*pa/1000),ab,ref+' AB rounding');
  assert.equal(Math.round(slg*ab/1000),tb,ref+' TB rounding');

  // An unaccounted plate appearance may be catcher interference. Never treat
  // every remainder as a walk, HBP or sacrifice fly.
  let obp=null,sf=null,so=null;
  if(r.year>=2002){
    sf=integer(r,'SF');
    const remainder=pa-ab-sf-integer(r,'SAC');
    assert(remainder>=0,ref+' PA balance');
    if(!remainder&&ab+sf>0)obp=Math.round(1000*h/(ab+sf));
  }else{
    const walks=integer(r,'BB')+integer(r,'HBP');
    so=integer(r,'SO');
    assert(pa>=ab+walks,ref+' 2000–01 PA balance');
    if(pa===ab+walks&&pa){sf=0;obp=Math.round(1000*(h+walks)/pa)}
  }
  if(archive){
    assert.equal(archive[1],tb,ref+' archive TB');
    assert.equal(archive[2],ab,ref+' archive AB');
    if(obp!==null)assert.equal(obp,archive[0],ref+' archive OBP');
    so=archive[4];
  }
  if(patch?.length>1){
    const [,official,bb,hbp,k,runs,steals]=patch;
    so=k;
    if(obp!==null)assert.equal(obp,official,ref+' official OBP');
    if(r.R!==undefined)assert.equal(+r.R,runs,ref+' runs');
    if(r.SB!==undefined)assert.equal(+r.SB,steals,ref+' steals');
    if(sf!=null){
      const den=ab+bb+hbp+sf;
      assert.equal(den?Math.round(1000*(h+bb+hbp)/den):null,official,ref+' OBP formula');
    }
  }
  const denominator=so!=null&&sf!=null?ab-so-hr+sf:0;
  const babip=denominator>0?Math.round((h-hr)*1000/denominator):null;
  const values=[abRate,slg,obp===null?0:1+obp,babip===null?0:1+babip];
  if(h)values.push(Math.round(doubles*1000/h),Math.round(triples*1000/h));
  return values;
}

// FIP constant uses this season's entire league, including zero-out outings.
const fipTerms=r=>13*r.HR+3*(+r.BB+ +r.HBP)-2*r.SO;
function leagueConstant(rows){
  let total=0,adjustment=0;
  for(const {r} of rows){
    total+=outs(r.IP);
    adjustment+=27*r.ER-3*fipTerms(r);
  }
  assert(total>0);
  return adjustment/total;
}
function pitching({r,base,patch,archive,ref},constant){
  const n=outs(r.IP),bb=+r.BB,h=+r.H,hr=+r.HR;
  assert(h>=hr,ref+' allowed homers');
  assert.equal(n?Math.round(2700*r.ER/n)/100:null,base[3],ref+' ERA');
  if(archive){
    assert.deepEqual(Array.from(archive),[n,h,bb,hr,+r.ER],ref+' archive');
  }
  if(patch?.length>1){
    assert.deepEqual(Array.from(patch).slice(2),[h,hr,bb,+r.HBP,+r.ER],ref+' official');
    if(r.TBF!==undefined)assert.equal(patch[1],+r.TBF,ref+' BF');
  }
  if(!n)return [0];
  const whip=Math.round((h+bb)*300/n);
  if(r.WHIP!==undefined)assert.equal(whip/100,+r.WHIP,ref+' WHIP');
  const perNine=x=>Math.round(x*2700/n);
  const fip=Math.round(100*(3*fipTerms(r)/n+constant));
  return [n,whip,perNine(bb),perNine(h),perNine(hr),fip+500,bb?1+Math.round(r.SO*100/bb):0];
}
function build(data,isPitch,game){
  const years=parseRows(data,isPitch,game);
  const name=isPitch?'ledgerPitch87':'ledgerBat87';
  const lines=["'use strict';",'// Derived KBO season metrics. See docs/team/ledger87.md and scripts/dynasty8-ledger87.cjs.', 'const '+name+'={'];
  for(const [year,rows] of Object.entries(years)){
    const c=isPitch?leagueConstant(rows):0;
    let prev=0,body='';
    for(const entry of rows.sort((a,b)=>+a.r.playerId- +b.r.playerId)){
      const id=+entry.r.playerId,values=isPitch?pitching(entry,c):batting(entry);
      body+=encode(id-prev)+values.map(encode).join('');
      prev=id;
    }
    lines.push('  '+year+':"'+body+'",');
  }
  return lines.concat(['};','']).join('\n');
}

if(require.main===module){
  const args=process.argv.slice(2);
  if(args.length<2||args.length>3||(args.length===3&&args[2]!=='--write')){
    throw Error('Usage: node scripts/dynasty8-ledger87.cjs <hitter.json> <pitcher.json> [--write]');
  }
  const game=loadGame();
  const files=['ledgerBat87.js','ledgerPitch87.js'].map((file,i)=>{
    const {data}=JSON.parse(read(args[i]));
    return {file,content:build(data,!!i,game),rows:data.length};
  });
  for(const {file,content,rows} of files){
    const target=path.join(root,file);
    if(args.includes('--write'))fs.writeFileSync(target,content);
    else assert(read(target)===content,file+' differs from verified metrics');
    console.log(file,rows,'rows',Buffer.byteLength(content),'bytes');
  }
}
module.exports={loadGame,build,outs};
