'use strict';
// A view over simulated seasons only. Never join to real records or reconstruct missing OVR.
function curveFields84(p){
 return [['ov','OVR'],['war','WAR'],...(P(p)?[['outs','이닝'],['era','ERA'],['k','탈삼진']]:[['pa','타석'],['avg','타율'],['hr','홈런']])]
}
function curveValue84(h,k){
 if(!Number.isFinite(h[k])||k==='avg'&&!h.ab||k==='era'&&!h.outs)return null;
 return k==='outs'?h.outs/3:h[k]
}
function curveText84(h,k){
 const v=curveValue84(h,k);
 if(v==null)return '–';
 if(k==='outs')return Math.floor(v)+(['','⅓','⅔'][h.outs%3]||'');
 return k==='avg'?v.toFixed(3).replace(/^0/,''):k==='era'?v.toFixed(2):k==='war'?fmt(v):String(v)
}
function curveGraph84(rows,key,index){
 const first=rows[0].y,last=rows.at(-1).y;
 const data=rows.map(h=>curveValue84(h,key)),values=data.filter(v=>v!=null);
 if(!values.length)return '<p class="subline">이 지표의 기록이 없습니다.</p>';
 const lo=Math.min(...values),hi=Math.max(...values);
 const lower=key==='ov'?Math.max(0,Math.floor((lo-3)/5)*5):Math.min(0,lo);
 const upper=key==='ov'?Math.ceil((hi+3)/5)*5:Math.max(0,hi);
 const x=h=>14+272*(h.y-first)/Math.max(1,last-first);
 const y=v=>upper===lower?40:70-58*(v-lower)/(upper-lower);
 let marks='',line='',prev=null;
 for(const [i,h] of rows.entries()){
  const v=data[i];if(v==null){prev=null;continue}
  const a=x(h),b=y(v);
  line+=(prev&&prev.y+1===h.y?'L':'M')+a+' '+b;
  marks+='<circle cx="'+a+'" cy="'+b+'" r="'+(i===index?5:2.6)+'" class="'+(i===index?'active':'')+'"/>';
  prev=h
 }
 const at=rows[index],peak=rows[data.indexOf(hi)],bottom=rows[data.indexOf(lo)];
 const anchor=key==='era'?bottom:peak;
 const label=(key==='era'?'최저 ':'최고 ')+curveText84(anchor,key)+' · '+anchor.y;
 const base=lower<0&&upper>=0?'<path class="zero" d="M4 '+y(0)+'H296"/>':'';
 return '<div class="plot84"><svg aria-hidden="true" viewBox="0 0 300 80">'+
  '<path class="grid" d="M4 12H296 M4 41H296 M4 70H296"/>'+base+
  '<path class="cursor" d="M'+x(at)+' 3v76"/><path class="series" d="'+line+'"/>'+marks+
  '</svg></div><div class="axis84"><span>'+first+'</span><span>'+label+'</span><span>'+last+'</span></div>'
}
function curveContent84(p,key,index){
 const rows=p.history,h=rows[index],fields=curveFields84(p);
 const title=fields.find(([k])=>k===key)[1];
 const summary=fields.filter(([k])=>k!==key).map(([k,name])=>'<span>'+name+' <b>'+curveText84(h,k)+'</b></span>').join('');
 return '<div class="year84"><select aria-label="성장 기록 시즌" data-curve-year>'+rows.map((r,i)=>'<option value="'+i+'"'+(i===index?' selected':'')+'>'+r.y+' '+esc(short(r.team,r.y))+'</option>').join('')+'</select><span>'+title+' <strong>'+curveText84(h,key)+'</strong></span></div>'+
  curveGraph84(rows,key,index)+'<div class="curveStats84">'+summary+'</div>'
}
function growthCurve84(p){
 const a=p.history;
 if(!a||a.length<2||a.some(h=>!Number.isInteger(h.y)||!CLUBS[h.team]))return '';
 const key=a.some(h=>Number.isFinite(h.ov))?'ov':'war';
 const controls=curveFields84(p).map(([k,name])=>'<button type="button" data-curve="'+k+'" aria-pressed="'+(k===key)+'">'+name+'</button>').join('');
 return '<section class="curve84" data-player="'+esc(p.id)+'"><div class="spread"><h3>시즌별 성장</h3>'+muted('게임 기록 · '+a.length+'시즌')+'</div><div class="curveKeys84">'+controls+'</div><div class="curveBody84" aria-live="polite">'+curveContent84(p,key,a.length-1)+'</div></section>'
}
function curvePick84(svg,clientX){
 const el=svg.closest('.curve84'),rows=lookup(el.dataset.player)?.history;
 const matrix=svg.getScreenCTM();
 if(!matrix||!rows?.length)return;
 const x=(clientX-matrix.e)/matrix.a;
 const year=rows[0].y+(x-14)/272*(rows.at(-1).y-rows[0].y);
 const nearest=rows.reduce((j,h,i)=>Math.abs(h.y-year)<Math.abs(rows[j].y-year)?i:j,0);
 const menu=el.querySelector('select');
 menu.value=String(nearest);
 updateCurve84(el.querySelector('[aria-pressed=true]'))
}
function updateCurve84(control){
 const el=control.closest('.curve84'),p=lookup(el.dataset.player);
 if(!p?.history?.length)return;
 const menu=el.querySelector('select'),rows=p.history;
 const index=clamp(Number(menu.value),0,rows.length-1);
 const key=control.dataset.curve||el.querySelector('[aria-pressed=true]').dataset.curve;
 for(const b of el.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.curve===key));
 el.querySelector('.curveBody84').innerHTML=curveContent84(p,key,index);
 if(control===menu)el.querySelector('select').focus({preventScroll:true})
}
