'use strict';
// Regular season only. 144 starts per club. See docs/team/armUsage87.md.
// Only the 118 pitchers with a start need an entry. The 296-player season
// ledger distinguishes zero starts from a missing record.
const starts26_87={
 // SSG
 51867:28, 68856:21, 56823:20, 56840:17, 56841:16, 56801:14, 56855:8, 55855:6, 53892:5, 56800:4, 69839:2, 52809:1, 51702:1, 52868:1,
 // 롯데
 56531:29, 64021:27, 56523:27, 51516:26, 67539:26, 52530:5, 56540:2, 55507:2,
 // 두산
 55239:30, 68220:27, 55268:27, 51264:25, 52043:24, 56212:3, 68249:3, 50234:2, 66291:1, 77211:1, 53259:1,
 // LG
 61101:31, 55130:30, 55348:19, 51111:16, 56103:11, 55121:9, 55146:8, 69134:8, 63950:5, 50157:4, 51154:1, 63248:1, 69168:1,
 // 한화
 56719:26, 76715:25, 56724:25, 56712:16, 56709:12, 54729:11, 52731:9, 52701:6, 56799:5, 55743:4, 65117:2, 56769:2, 56760:1,
 // NC
 65933:29, 56911:27, 56966:23, 55903:22, 68902:8, 50992:7, 56928:6, 56939:5, 69962:5, 60263:4, 54906:4, 53919:1, 66920:1, 54910:1, 53973:1,
 // 키움
 69045:25, 64350:24, 68341:23, 56318:19, 51761:13, 54362:11, 55322:7, 56334:5, 55394:4, 54319:4, 67116:3, 51301:2, 55377:2, 55313:1, 54368:1,
 // KIA
 54640:31, 55633:30, 77637:26, 54843:17, 52641:17, 55610:13, 51648:10,
 // KT
 64001:29, 50030:23, 56032:18, 50859:18, 55912:17, 65516:14, 56036:11, 56002:10, 67419:2, 56011:1, 51058:1,
 // 삼성
 69446:26, 53375:24, 65320:24, 56464:17, 68415:17, 56459:12, 56460:9, 56402:6, 51454:6, 55420:2, 56474:1
};
function roleEvidence26_87(id){
 const row=form26Data87.pitchers[id];
 if(!row)return;
 const g=row[1],gs=starts26_87[id]||0;
 if(!g||gs>g)return;
 const den=Math.max(g,12);
 return {g,gs,startShare:gs/g,sv:Math.round(row[8]*den),hold:Math.round(row[9]*den)}
}
function verifiedArm26_87(p){
 if(!S?.data87||S.y!==2026||!P(p)||p.replay||p.editor85||p.entryRole83||p.paths83)return;
 const id=importId87(p),name=form26Data87.entries[id]?.[0]||master.get(id)?.[1];
 if(name!==p.name&&!(id!==p.id&&p.foreign))return;
 return roleEvidence26_87(id)
}
function applyArmRole87(p){
 if(!p||p.plan||p.squad86||S?.startYear!==2026||S.career?.length||p.history?.length)return p;
 const a=verifiedArm26_87(p);
 if(!a)return p;
 // Only change the opening roster for a sustained role. A spot start or an
 // injured starter's handful of games is not enough to establish a switch.
 if(a.gs>=4&&a.startShare>=.5)p.pos='SP';
 else if(a.g>=18&&a.startShare<.2)p.pos='RP';
 return p
}
