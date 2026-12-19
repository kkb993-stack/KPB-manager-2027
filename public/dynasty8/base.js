const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, avg=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:60, pick=a=>a[rand(0,a.length-1)], esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), fmt=n=>(Math.abs(n)<1e-8?0:Number(n)).toFixed(1), uid=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
const CLUBS={SS:['삼성 라이온즈','#3d86ef',75],BE:['두산 베어스','#c7c8d3',72],LG:['LG 트윈스','#ec4267',73],LT:['롯데 자이언츠','#e95053',68],HT:['KIA 타이거즈','#f34b4b',74],HH:['한화 이글스','#ff8e32',65],HD:['현대 유니콘스','#32c4ab',77],SB:['쌍방울 레이더스','#b9a467',62],SK:['SSG 랜더스','#e94b4d',70],WO:['키움 히어로즈','#d16b99',67],NC:['NC 다이노스','#70a4e5',69],KT:['KT 위즈','#b7c2d2',67]};
function clubName(id,y){return id==='BE'&&y===1998?'OB 베어스':id==='HT'&&y<2001?'해태 타이거즈':id==='SK'&&y<2021?'SK 와이번스':id==='WO'&&y===2009?'히어로즈':id==='WO'&&y<2010?'우리 히어로즈':id==='WO'&&y<2019?'넥센 히어로즈':CLUBS[id][0]}
function league(y){let a=['SS','BE','LG','LT','HT','HH'];a.push(y<2008?'HD':'WO',y<2000?'SB':'SK');if(y>=2013)a.push('NC');if(y>=2015)a.push('KT');return a}
function games(y){return y>=2015?144:y>=2013?128:y>=2009?133:y>=2005?126:y>=2001?133:y===1998?126:132}
const prospectRaw=`
토드 밴 포펠|SP|1998|1971|72|88|2001
루벤 리베라|OF|1998|1973|75|92|2003
마크 뉴필드|OF|1998|1972|72|86|2000
벤지 길|SS|1998|1972|73|86|2003
브라이언 테일러|SP|1998|1971|58|90|1998
라이언 마이너|3B|2000|1974|73|86|2003
캘빈 피커링|1B|2001|1976|76|91|2006
맷 라일리|SP|2004|1979|72|89|2008
다넬 맥도널드|OF|2004|1978|74|86|2010
닉 뉴게바우어|SP|2003|1980|72|90|2005
드루 헨슨|3B|2004|1980|70|88|2004
그렉 밀러|SP|2007|1984|69|94|2009
바비 브라운리|SP|2007|1980|72|87|2009
애덤 밀러|SP|2010|1984|72|95|2015
척 로프그렌|SP|2010|1986|73|90|2012
라스팅스 밀리지|OF|2010|1985|76|94|2016
브랜든 우드|SS|2011|1985|74|96|2014
맷 라포타|1B|2011|1985|77|94|2014
앤디 라로시|3B|2011|1983|74|92|2015
이안 스튜어트|3B|2012|1985|78|93|2015
제레미 허미다|OF|2011|1984|77|94|2015
델몬 영|OF|2014|1985|81|95|2017
트래비스 스나이더|OF|2012|1988|77|95|2021
브라이언 마투스|SP|2013|1987|77|94|2019
헤수스 몬테로|C|2014|1989|75|95|2017
도모닉 브라운|OF|2016|1987|79|96|2019
페드로 알바레즈|1B|2017|1987|82|93|2019
대니 헐츤|SP|2017|1989|70|95|2020
잭 리|SP|2017|1991|73|91|2021
마크 애펠|SP|2017|1991|72|96|2023
존 싱글턴|1B|2017|1991|76|94|2022
딜런 번디|SP|2022|1992|79|94|2024
헨리 오웬스|SP|2017|1992|72|90|2021
블레이크 스와이하트|C|2019|1992|74|91|2022
타일러 콜렉|SP|2018|1995|67|95|2020
A.J. 콜|SP|2017|1992|76|89|2022
루이스 브린슨|OF|2021|1994|76|95|2025
클린트 프레이저|OF|2021|1994|78|94|2025
미키 모니악|OF|2022|1998|76|92|2022
닉 센젤|3B|2023|1995|78|93|2025
조 아델|OF|2022|1999|76|95|2023
크리스티안 파체|OF|2023|1998|74|95|2025
포레스트 휘틀리|SP|2023|1997|70|96|2025
카터 키붐|3B|2022|1997|75|94|2025
`;
const F=(n,d=0)=>{let x=Number(String(n??'').replace(/,/g,''));return Number.isFinite(x)?x:d},one=n=>Math.round(n*10)/10,nm=id=>clubName(id,S.y),P=p=>p.pos==='SP'||p.pos==='RP',ipn=s=>{let x=String(s??'0').trim().match(/^(\d+)?\s*(?:(\d)\/3)?$/);return x?F(x[1])+F(x[2])/3:F(s)};
function notify(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('toast').style.display='none',2500)}
function log(t){S.log.unshift({y:S.y,t});S.log=S.log.slice(0,150)}
function all(){return Object.values(S.teams).flat().concat(S.free,S.foreignFree,S.retired)}
const posLabels={SP:'선발',RP:'불펜',C:'포수','1B':'1루','2B':'2루','3B':'3루',SS:'유격',OF:'외야',LF:'좌익',CF:'중견',RF:'우익',DH:'지명타자',IF:'내야',B:'야수'};
function statePlus(){if(!S)return;S.awards??={};S.hall??=[];S.retiredNumbers??={};S.seasonAwardsSeen??={};for(let p of all()){p.awards??=[]}assignNumbers()}
function assignNumbers(){if(!S)return;for(let [id,a] of Object.entries(S.teams)){let reserved=new Set(S.retiredNumbers?.[id]||[]),used=new Set(reserved);for(let p of a){if(Number.isInteger(p.jersey)&&p.jersey>=0&&p.jersey<=99&&!used.has(p.jersey)){used.add(p.jersey);continue}p.jersey=undefined}for(let p of a){if(p.jersey!==undefined)continue;let opts=Array.from({length:100},(_,i)=>i).filter(n=>!used.has(n));if(!opts.length)continue;p.jersey=opts[rand(0,opts.length-1)];used.add(p.jersey)}
 if(typeof markNumbers87==='function')markNumbers87(id,a,reserved)
}}
function lineStat(p,h){
 if(!h?.g)return '시즌 출장 없음';
 if(h.ip!=null||h.outs!=null||h.pa==null&&P(p)){
  const primary=(h.role==='SP'||!h.role&&h.gs*2>=h.g)?h.w+'승 '+h.l+'패':h.sv+'세이브 '+h.hold+'홀드';
  return primary+' · ERA '+h.era.toFixed(2)+' · '+(h.outs!=null?ipText(h.outs):h.ip)+'이닝 · '+h.k+'K'
 }
 return [h.avg,h.obp,h.slg].map(n=>Number(n||0).toFixed(3).replace(/^0/, '')).join('/')+' · OPS '+h.ops.toFixed(3)+' · '+h.h+'안타 '+h.hr+'홈런'
}
function summaryPlayer(p,h){return {id:p.id,name:p.name,pos:p.pos,team:h.team,war:h.war,stats:lineStat(p,h),jersey:p.jersey,year:h.y}}
function hofThreshold(p){return p.pos==='RP'?35:p.pos==='SP'?45:50}
function eligibleLegend(p){let hist=(p.history||[]).filter(h=>h.g),teams=[...new Set(hist.map(h=>h.team))];if(teams.length!==1||p.moved)return null;let war=one(hist.reduce((a,h)=>a+(h.war||0),0));if(hist.length<10||war<hofThreshold(p))return honor88(p,hist,teams[0],war)||null;return {id:p.id,name:p.name,pos:p.pos,team:teams[0],war,seasons:hist.length,first:hist[0].y,last:hist.at(-1).y,jersey:p.jersey,awards:p.awards||[],retired:S.y}}
function induct(p){let e=eligibleLegend(p);if(!e||S.hall.some(h=>h.id===p.id))return null;let used=new Set(S.retiredNumbers[e.team]||[]),active=new Set((S.teams[e.team]||[]).map(p=>p.jersey));let n=e.jersey;if(!Number.isInteger(n)||used.has(n)){n=Array.from({length:100},(_,i)=>i).find(i=>!used.has(i)&&!active.has(i))}if(n===undefined)return null;e.jersey=n;S.retiredNumbers[e.team]=[...used,n];S.hall.push(e);log(e.name+' · '+nm(e.team)+' 영구결번 #'+n+' / WAR '+fmt(e.war));return e}
const ICONS={search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',home:'<path d="m3 10 9-7 9 7v10H15v-6H9v6H3z"/>',draft:'<path d="M8 3h8v3h3v15H5V6h3z"/><path d="M8 6h8M8 11h8M8 15h5"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z"/>',fa:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M16 15h2"/>',team:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="3"/><path d="M22 21v-2a4 4 0 0 0-3-3.8M16 4a3 3 0 0 1 0 6"/>',stats:'<path d="M4 20h16M6 16V9m6 7V4m6 12v-5"/>',cup:'<path d="M8 4h8v7a4 4 0 0 1-8 0zM8 6H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 15v5m-4 0h8"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',check:'<path d="m5 12 4 4L19 6"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>'};
function ico(k){return '<span class="icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[k]||ICONS.stats)+'</svg></span>'}
const TEAMCOL={SS:'#0758b7',BE:'#152d52',LG:'#a50034',LT:'#d71936',HT:'#c51629',HH:'#e95a13',HD:'#087c62',SB:'#80601e',SK:'#c21838',WO:'#820024',NC:'#245d99',KT:'#313944'};
const TEAMWORD={SS:'LIONS',BE:'BEARS',LG:'TWINS',LT:'GIANTS',HT:'TIGERS',HH:'EAGLES',HD:'UNICORNS',SB:'RAIDERS',SK:'LANDERS',WO:'HEROES',NC:'DINOS',KT:'WIZ'};
function teamWord(t,y){return t==='SK'&&y<2021?'WYVERNS':TEAMWORD[t]||t}
