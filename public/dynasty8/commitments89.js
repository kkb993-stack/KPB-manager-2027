'use strict';
// Selected pre-existing contracts. Unit: 100 million won. Only signed
// contracts already in force when taking over a team can set future pay.
// The agreement maximum and the annual salary are separate figures.
// see docs/team/guarantees89.md
const commitments89=[
 ["79231","정수빈","BE","FA",2021,2026,6,56,36,52,{"2021":6,"2022":6,"2023":6,"2024":6,"2025":6,"2026":6}],
 ["60841","박종훈","SK","nonFA",2022,2026,5,65,56,56,{"2022":18,"2023":5,"2024":11,"2025":11,"2026":11}],
 ["62869","문승원","SK","nonFA",2022,2026,5,55,47,47,{"2022":16,"2023":7,"2024":8,"2025":8,"2026":8}],
 ["62895","한유섬","SK","nonFA",2022,2026,5,60,56,56,{"2022":24,"2023":5,"2024":9,"2025":9,"2026":9}],
 ["62404","구자욱","SS","nonFA",2022,2026,5,120,90,90,{"2022":25,"2023":20,"2024":20,"2025":20,"2026":5}],
 ["77829","김광현","SK","return",2022,2025,4,151,131,131,{"2022":81,"2023":10,"2024":10,"2025":30}],
 ["78288","최재훈","HH","FA",2022,2026,5,54,33,49,{"2022":10,"2023":8,"2024":6,"2025":5,"2026":4}],
 ["79215","박건우","NC","FA",2022,2027,6,100,54,94,{"2022":19,"2023":9,"2024":8,"2025":7,"2026":6}],
 ["62947","나성범","HT","FA",2022,2027,6,150,60,120,{"2022":20,"2023":8,"2024":8,"2025":8,"2026":8}],
 ["76290","김현수","LG","FA",2022,2025,6,115,40,90,{"2022":15,"2023":10,"2024":10,"2025":5}],
 ["64021","박세웅","LT","nonFA",2023,2027,5,90,70,70,{"2023":15,"2024":13.5,"2025":13.5,"2026":21}],
 ["65933","구창모","NC","nonFA",2023,2028,7,132,88,88,{"2023":6,"2025":1,"2026":9}],
 ["75566","이원석","WO","nonFA",2024,2025,3,10,7,7,{"2024":4,"2025":3}],
 ["78122","김태군","HT","nonFA",2024,2026,3,25,20,20,{"2024":7,"2025":7,"2026":6}],
 ["72443","최형우","HT","nonFA",2024,2025,2,22,20,10,{"2024":10,"2025":10}],
 ["76802","김성현","SK","nonFA",2024,2026,3,6,null,6,{"2026":2.5}],
 ["64001","고영표","KT","nonFA",2024,2028,5,107,95,95,{"2024":20,"2025":20,"2026":26}],
 ["76430","김상수","LT","nonFA",2024,2025,2,6,4,4,{}],
 ["76715","류현진","HH","return",2024,2031,8,170,null,170,{"2024":25,"2025":20,"2026":21}],
 ["76267","최주환","WO","nonFA",2025,2026,4,12,6,6,{"2025":3,"2026":3}],
 ["62332","김재현","WO","nonFA",2025,2030,6,10,6,6,{"2026":1}],
 ["77829","김광현","SK","nonFA",2026,2027,2,36,30,30,{"2026":15}],
 ["78224","김재환","SK","nonFA",2026,2027,2,22,10,16,{"2026":5}]
];
function obligation89(p,t){
 if(p.replay||p.foreign||p.draftYear||p.group||p.status!=='signed')return;
 const y=S.y,id=identityKey84(p);
 const v=commitments89.find(a=>a[0]===id&&a[1]===p.name&&a[2]===t&&a[4]<=y&&a[5]>=y);
 if(!v)return;
 const [,,,kind,year,end,span,max,salaries,guarantee,annual]=v;
 if(kind==='FA'&&year===y)return;
 const length=end-year+1,total=salaries??guarantee;
 let balance=total,unknown=length;
 for(const [season,amount] of Object.entries(annual)){
  if(+season<year||+season>end)continue;
  balance-=amount;unknown--
 }
 const estimated=unknown>0&&balance>0?balance/unknown:total/length;
 const price=annual[y]??money89(estimated);
 return {year,span,max,left:end-y+1,price,kind,end,guarantee,known:annual[y]!=null,disclosed:salaries!=null,id,team:t,estimated:money89(estimated)}
}
function obligationYear89(p){
 const v=p.priorFA89;
 if(!S.data89||!v?.kind||p.deal?.y>=S.startYear||S.y>v.end||p.released>=S.startYear)return;
 const data=commitments89.find(a=>a[0]===v.id&&a[4]===v.year);
 if(!data)return;
 const announced=data[10][S.y];
 v.known=announced!=null;
 v.price=Math.max(floor89(),announced??v.estimated);
 p.salary=v.price
}
function obligationLabel89(v){
 return v.kind==='return'?'해외 복귀':v.kind==='nonFA'?'다년 계약':'FA'
}
function kimReturn89(){
 // The 2022 KBO payroll survey predated the signing of Kim Kwang-hyun.
 return S.data89&&S.y===2022&&S.startYear===2022&&S.teams.SK?.some(p=>p.priorFA89?.id==='77829'&&p.priorFA89.year===2022)
}
function signedAdvance89(t){
 return t==='SK'&&S.data89&&S.y===2022?S.signedAdvance89||0:0
}
