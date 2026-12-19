'use strict';
// Prior KBO seasons only. No game state or current roster is read here.
// IDs with a missing team in people. See docs/team/ledger87.md for sources.
// b: team, OBP (thousandths), BB, HBP, SO, R, SB. p: team, BF, H, HR, BB, HBP, ER.
// Rows with just the club have no independently transcribed extra fields.
const ledgerClubs87={
  b50357_2020:["WO",280,1,0,10,0,0],
  b50357_2021:["WO",250,9,0,21,4,1],
  b51359_2024:["WO",288,17,3,64,14,0],
  b51359_2025:["WO",250,2,0,7,1,1],
  b51417_2021:["SS",250,0,0,0,2,0],
  b60860_2014:["SK",null,0,0,0,0,0],
  b61962_2013:["SK"],
  b64793_2014:["HH",182,3,0,21,5,0],
  b64793_2017:["SS",182,1,0,8,2,0],
  b64793_2023:["SS",0,0,0,1,0,0],
  b64793_2024:["SS",250,0,0,1,1,0],
  b65040_2015:["KT",205,0,0,16,3,0],
  b65040_2020:["KT",0,0,0,1,0,0],
  b65040_2021:["KT",256,2,1,19,6,1],
  b65109_2017:["LG",379,5,1,6,2,0],
  b65109_2018:["LG",250,0,0,3,1,0],
  b65109_2019:["LG",167,0,0,10,1,1],
  b65109_2020:["LG",364,4,1,8,5,0],
  b65522_2020:["LT",250,1,0,2,0,0],
  b65707_2015:["HH",288,21,3,46,18,2],
  b65707_2016:["HH",250,0,0,1,0,0],
  b66928_2016:["NC",null,0,0,0,0,0],
  b67504_2019:["LT",297,1,2,14,0,0],
  b67504_2020:["LT",400,2,0,4,1,1],
  b67504_2021:["LT",312,18,3,62,19,0],
  b67539_2017:["LT",0,0,0,2,0,0],
  b67539_2018:["LT",201,12,5,85,15,0],
  b67539_2019:["LT",188,9,6,88,12,0],
  b67644_2017:["HT",333,0,1,1,0,0],
  b67644_2023:["LT",357,13,3,28,17,1],
  b67644_2024:["LT",374,13,0,21,10,0],
  b70738_2000:["HH"],
  b74215_2004:["BE",0,0,0,1,1,0],
  b74215_2005:["BE",0,0,0,1,0,0],
  b74215_2006:["BE",229,3,0,6,3,0],
  b74215_2007:["BE",107,1,0,7,1,0],
  b76869_2007:["SK",null,0,0,0,2,0],
  b76869_2008:["SK",0,0,0,1,0,0],
  b77466_2017:["SS",222,0,0,6,3,0],
  b77466_2018:["SS",385,1,1,5,1,0],
  b77869_2009:["SK",0,0,0,1,0,0],
  b78517_2009:["LT"],
  b78517_2021:["KT"],
  b78536_2012:["LT",0,0,0,4,1,0],
  b78536_2015:["LT",224,5,1,39,9,3],
  b79130_2018:["SK"],
  b91803_2000:["SS",410,57,2,56,69,5],
  b93626_2002:["HT",132,2,0,18,2,0],
  b94107_2005:["SK",445,80,16,59,63,2],
  b94107_2006:["SK",418,76,6,56,42,5],
  b94107_2007:["SK",337,43,1,40,26,4],
  b94107_2008:["SK",426,59,4,40,46,4],
  b94107_2010:["SK",404,52,2,42,41,7],
  p66928_2016:["NC",158,37,4,18,3,26],
  p67454_2022:["LT",34,9,1,5,2,6],
  p67454_2023:["LT",6,3,1,1,0,3],
  p67504_2021:["LT"],
  p71347_2001:["HD",7,0,0,1,0,0],
  p71347_2002:["HD",3,2,0,1,0,0],
  p71347_2003:["HD",1,0,0,0,0,0],
  p78135_2010:["LG",43,11,1,5,0,7],
  p78517_2009:["LT",54,7,1,11,1,10],
  p78517_2010:["LT",23,9,2,5,1,8],
  p78517_2020:["KT",189,38,1,27,2,28],
  p78517_2021:["KT",56,16,2,6,0,9],
  p78517_2022:["KT",77,16,2,16,1,15],
  p78517_2024:["KT",11,5,0,1,0,2],
  p79130_2018:["SK"],
  p79130_2019:["SK"],
  p79130_2020:["SK"],
  p79130_2021:["SK"],
  p79544_2015:["BE"],
  p79657_2016:["NC"]
};

const ledgerLine87=(()=>{
  const alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  const seasons=new Map();

  // Each game metric is an unsigned variable-length integer. Zero denotes
  // missing only in optional fields. Player IDs are positive deltas, per year.
  function decode(data,year,pitch){
    const lines=new Map();
    const book=baseline[year];
    let at=0,id=0;
    function take(){
      let value=0;
      for(let shift=0;shift<=20;shift+=5){
        const n=alphabet.indexOf(data[at++]);
        if(n<0)break;
        value+=(n&31)<<shift;
        if(n<32)return value;
      }
      throw Error('Invalid ledger87 data');
    }
    while(at<data.length){
      const delta=take();
      id+=delta;
      const key=(pitch?'p':'b')+id;
      const row=book[key];
      if(!delta||!row)throw Error('Mismatched ledger87 ID: '+year+' '+key);
      const line={};
      if(pitch){
        line.outs=take();
        line.ip=line.outs/3;
        if(line.outs){
          line.whip=take()/100;
          line.b9=take()/100;
          line.h9=take()/100;
          line.hr9=take()/100;
          line.fip=(take()-500)/100;
          const kb=take();
          if(kb)line.kb=(kb-1)/100;
        }
      }else{
        const abRate=take(),slg=take(),obp=take(),babip=take();
        // The generator checks that PA * AB% and AB * SLG round-trip exactly.
        line.ab=Math.round(row[5]*abRate/1000);
        line.tb=Math.round(line.ab*slg/1000);
        if(line.ab)line.slg=slg/1000;
        if(obp)line.obp=(obp-1)/1000;
        if(babip)line.babip=(babip-1)/1000;
        if(row[3]){
          line.doubleRate=take()/1000;
          line.tripleRate=take()/1000;
        }
      }
      const patch=ledgerClubs87[key+'_'+year];
      if(patch){
        line.team=patch[0];
        if(patch.length>1){
          if(pitch){
            [,line.bf,line.h,line.hr,line.bb,line.hbp,line.er]=patch;
          }else{
            [, ,line.bb,line.hbp,line.k,line.r,line.sb]=patch;
            if(patch[1]!=null)line.obp=patch[1]/1000;
          }
        }
      }
      if(line.slg!=null&&line.obp!=null)line.ops=Math.round((line.obp+line.slg)*1000)/1000;
      lines.set(id,line);
    }
    return lines;
  }
  return function ledgerLine87(id,y,isPitch){
    if(typeof isPitch!=='boolean'||!Number.isInteger(y)||y<2000||y>2025||
       (typeof id!=='number'&&typeof id!=='string')||!/^\d{5}$/.test(id)||
       typeof baseline==='undefined'||!baseline[y])return {};
    const tag=y*2+Number(isPitch);
    if(!seasons.has(tag)){
      const table=isPitch?(typeof ledgerPitch87!=='undefined'&&ledgerPitch87):
        (typeof ledgerBat87!=='undefined'&&ledgerBat87);
      if(!table?.[y])return {};
      seasons.set(tag,decode(table[y],y,isPitch));
    }
    return {...seasons.get(tag).get(+id)};
  };
})();
