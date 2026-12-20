'use strict';
// Additional 2026 roles. Same cutoff as 2001–25. These do not change
// the primary position, a manager's choice, or any stored career.
// See docs/team/runner90.md and docs/team/running90.md.
fieldOptions90[2026]={"50204":["1B"],"50208":["1B"],"50657":["SS"],"50707":["CF"],"50709":["3B"],"51203":["3B"],"51868":["3B"],"52348":["RF"],"53764":["CF"],"54730":["RF"],"55438":["SS"],"55636":["LF","RF"],"62802":["3B"],"62931":["1B"],"65898":["3B"],"66209":["RF"],"66657":["CF"],"68106":["RF"],"68362":["CF"],"69238":["RF"],"69403":["SS"],"78168":["2B"],"79608":["1B"]};

// 2026 foreign signings with a generic or obsolete listed role.
// Use the most frequent defensive start and a meaningful alternate.
const newImportPositions90={
 '54730':['페라자','RF'],'56034':['힐리어드','LF','CF'],'56626':['카스트로','1B','LF'],
 '56251':['카메론','RF'],'56305':['히우라','LF'],'56950':['블레인','1B'],
 '56632':['제리드 데일','SS','2B'],'56236':['세베리노','1B'],'56322':['브룩스','1B','LF'],
 '56613':['아데를린','1B'],'56813':['마드리스','LF']
};
function assignImport90(p){
 if(!S.data90||S.y!==2026||!p.foreign||p.replay||p.editor85||p.history?.length||p.plan||P(p))return;
 const rule=newImportPositions90[importId87(p)];
 if(!rule||p.name!==rule[0])return;
 p.pos=rule[1];p.defense87=rule.slice(1)
}
function assignment90(p,r){
 if(!S.data90||S.y!==2026||S.startYear!==2026||p.plan||p.replay||p.editor85||P(p))return 0;
 const f=fieldLeads90[importId87(p)];
 if(!f||!natural82(p,f))return 0;
 return f===r?17:r==='DH'?-3:field82.indexOf(f)>field82.indexOf(r)?-28:-6
}
const fieldLeads90={"50458":"CF","50500":"CF","50820":"1B","50854":"CF","51003":"SS","51203":"3B","51344":"3B","51528":"C","51551":"1B","51865":"C","51907":"SS","52001":"RF","52348":"RF","52415":"SS","52591":"RF","52605":"3B","52764":"C","53123":"1B","53296":"C","53312":"C","53554":"LF","53764":"LF","53827":"LF","54400":"1B","54529":"LF","54730":"RF","54812":"2B","54944":"1B","55252":"2B","55371":"SS","55636":"LF","56034":"LF","56251":"RF","56950":"1B","62234":"2B","62404":"LF","62415":"CF","62907":"2B","62947":"RF","63260":"LF","63722":"C","64004":"LF","64006":"SS","64646":"SS","65207":"2B","65586":"3B","65653":"CF","65703":"2B","65898":"3B","66108":"RF","66606":"RF","66704":"1B","67449":"RF","67893":"SS","68110":"LF","68205":"SS","68525":"3B","68646":"C","68912":"C","69102":"3B","69517":"2B","69737":"3B","69992":"CF","74540":"C","76232":"C","76267":"1B","76290":"1B","78122":"C","78168":"2B","78603":"2B","79109":"SS","79215":"RF","79231":"CF","79240":"3B","79365":"C","79402":"2B"};
