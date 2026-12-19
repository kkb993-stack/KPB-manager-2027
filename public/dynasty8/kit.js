function jerseyHTML(t,n,year=S?.y||yr,name=""){
 const word=teamWord(t,year),num=Number.isInteger(n)?n:'–';
 const col=uniformDesign85(t,year,false).ink;
 return '<div class="jersey-wrap" style="--jersey:'+col+'"><div class="jersey-fallback"><small>'+esc(word)+'</small><b>'+num+'</b></div>'+
  '<canvas class="jersey-canvas" width="540" height="540" data-club="'+esc(t)+'" data-year="'+esc(year)+'" data-name="'+esc(name||'')+'" data-color="'+col+'" data-word="'+esc(word)+'" data-num="'+num+'" aria-label="'+esc(word)+' '+num+'번 유니폼"></canvas></div>'
}

// A page-local viewing preference. No game state or saved player is mutated.
let roadKit85=false;
const redrawKit85=new WeakMap();
function switchKit85(){
 roadKit85=!roadKit85;
 for(const el of document.querySelectorAll('.jersey-wrap .venue85'))redrawKit85.get(el)?.()
}
// A curved seam with paired V stitches, mirrored on the other panel.
function cinemaPrize84(tag){
 const gold=tag==='KOREAN SERIES';
 let seam='<path d="M65 6Q165 120 65 234" stroke="#261507" stroke-opacity=".38" stroke-width="5"/><path d="M65 6Q165 120 65 234" stroke="#fff6da" stroke-width="1.4"/>';
 for(let i=0;i<26;i++){
  let t=(i+.5)/26;
  seam+='<path transform="translate('+(65+200*t*(1-t))+' '+(6+228*t)+') rotate('+(Math.atan2(400*t-200,228)*180/Math.PI)+')" d="M-7 -3L0 2 7 -3"/>'
 }
 return `<svg class="seriesBall" viewBox="0 0 320 320" aria-hidden="true">
 <defs>
  <radialGradient id="skin84" cx=".33" cy=".23" r=".82">
   <stop stop-color="#fffdf2"/><stop offset=".28" stop-color="${gold?'#ffedab':'#eeeef1'}"/>
   <stop offset=".58" stop-color="${gold?'#eab642':'#b4bfcf'}"/><stop offset=".85" stop-color="${gold?'#81451b':'#536580'}"/>
   <stop offset=".95" stop-color="${gold?'#4e2714':'#213051'}"/><stop offset="1" stop-color="${gold?'#e79a32':'#6e7c9b'}"/>
  </radialGradient>
  <pattern id="grain84" width="5" height="4" patternUnits="userSpaceOnUse">
   <path stroke="#492604" stroke-opacity=".25" d="M1 1h1m1 2h.8"/><path stroke="white" stroke-opacity=".32" d="M1 2h1m1 2h.7"/>
  </pattern>
  <clipPath id="sphere84"><circle r="119" cx="120" cy="120"/></clipPath>
 </defs>
 <circle cx="160" cy="160" r="119" fill="url(#skin84)"/>
 <circle cx="160" cy="160" r="119" fill="url(#grain84)"/>
 <g transform="translate(40 40) rotate(-33 120 120)" clip-path="url(#sphere84)" fill="none" stroke="${gold?'#783b13':'#9d1c21'}" stroke-linecap="round" stroke-width="3">
  <g transform="translate(-50 0)">${seam}</g><g transform="translate(290 0) scale(-1 1)">${seam}</g>
 </g>
 </svg>`
}
// The same topology is reused for all players. Sleeve panels meet the torso
// at row 12 and use the same UV projection as the offline 2D fallback.
let kitGeometry84;
function uniform84(){
 if(kitGeometry84)return kitGeometry84;
 let V=[],I=[],rim=[];
 const smooth=(x)=>Math.exp(-x*x);
 function depth(x,y){
  let w=Math.abs(x);
  let collar=smooth((y-.534-7.5*x*x)/.04)*smooth(x/.23);
  let fold=(.45+.55*Math.min(1,1.4*w+.85*Math.max(0,-y)));
  let front=.06+.177*Math.max(0,1-3.34*x*x);
  let armpit=.026*smooth((w-.48)/.16)*Math.sin(23*y-11*w)*smooth((y-.25)/.26);
  let drape=.018*Math.cos(23*x+5*y*x+2.8*y*y)+.006*Math.sin(45*x-3*y+2*Math.sin(3*y));
  let sleeve=.052*smooth((w-.717)/.19)*Math.sin(8*(y-.4*w+.18));
  return front+fold*drape+armpit+sleeve+.014*collar+.008*smooth(x/.049)
 }
 function vertex(x,y,z,nx,ny,nz,rear){
  V.push(x,y,z,nx,ny,nz,(rear?3-x:1+x)/4,(1+y)/2);
  return V.length/8-1
 }
 function pair(x,y){
  let z=depth(x,y),dx=(depth(x-.009,y)-depth(x+.009,y))/.018,dy=(depth(x,y-.009)-depth(x,y+.009))/.018;
  let a=vertex(x,y,z,dx,dy,1,false);
  vertex(x,y,-z,dx,dy,-1,true);
  return {a,x,y,z}
 }
 function grid(cols,rows,point){
  const result=[];
  for(let j=0;j<=rows;j++){
   const line=result[j]=[];
   for(let i=0;i<=cols;i++){
    line.push(pair(...point(i,j)));
    if(i&&j){
     const a=line[i-1].a,b=line[i].a,c=result[j-1][i-1].a,d=result[j-1][i].a;
     I.push(a,b,c,b,c,d,a+1,b+1,c+1,b+1,c+1,d+1)
    }
   }
  }
  return result
 }
 const body=grid(44,36,(i,j)=>{
  const u=i/22-1,v=Math.max(0,(j-12)/24);
  const x=u*(.53-.031*Math.sin(v*3.6)+.009*v);
  let w=Math.abs(x);
  const neck=.775+.155*Math.pow(Math.min(1,w/.214),2);
  const shoulder=.928-.45*(w-.214)-.15*(w-.214)**2;
  const y=j<=12?Math.min(neck,shoulder)*(1-j/12)+.216*j/12:
   .216-v*(1.118-.116*u*u)+.01*v*Math.sin(18*x);
  return [x,y]
 });
 function sleeve(side){
  let top=body[0][44].y;
  let g=grid(13,12,(i,j)=>{
   let u=i/13,v=j/12;
   let x=.541+(.385-.267*v)*u;
   let y=(1-v)*(top-(top-.205)*u**1.58)+v*(.216-.152*u);
   return [x*side,y]
  });
  return [...g[0],...g.slice(1).map(r=>r[13]),...g[12].slice(0,13).reverse()]
 }
 rim.push(...body[0].slice(1,-1),...sleeve(1),...body.slice(13,-1).map(r=>r[44]),
  ...body[36].slice().reverse(),...body.slice(13,-1).map(r=>r[0]).reverse(),...sleeve(-1).reverse());
 // Roll the side seam around the body. Inside faces use dedicated dark
 // swatches in the unused lower corner of the front texture.
 for(let i=0;i<rim.length;i++){
  const p=rim[i],q=rim[(i+1)%rim.length];
  const y=(p.y+q.y)/2,w=Math.abs(p.x+q.x)/2;
  const inside=y<-.78||(w>.645&&y<.206)||(w<.217&&y>.74);
  let a=V.length/8;
  for(let j of [i,(i+1)%rim.length]){
   const point=rim[j],prev=rim[(j+rim.length-1)%rim.length],next=rim[(j+1)%rim.length];
   const dx=prev.y-next.y,dy=next.x-prev.x,len=Math.hypot(dx,dy);
   const nx=dx/len,ny=dy/len;
   const roll=Math.min(.033,point.z*.42);
   for(let k=0;k<=6;k++){
    const t=k/6,bow=Math.sin(Math.PI*t)*roll;
    V.push(point.x+bow*nx,point.y+bow*ny,point.z*(1-2*t),nx,ny,(1-2*t)*.62,
     ((inside?60:4)+48*t)/1024,1-(376-112*point.y)/512)
   }
  }
  for(let k=a;k<a+6;k++)I.push(k,k+1,k+7,k+7,k+1,k+8)
 }
 return kitGeometry84={vertices:new Float32Array(V),indices:new Uint16Array(I),rim}
}
function initJersey(c){
 if(c.dataset.ready)return;
 c.dataset.ready='1';
 const wrap=c.parentElement,flip=document.createElement('button');
 const {name,word,num}=c.dataset;
 const desc=[word,name,num==='–'?'등번호 미정':num+'번'].filter(Boolean).join(' · ');
 const size=wrap.clientWidth||220;
 const px=Math.min(768,Math.max(256,Math.round(size*Math.max(2,window.devicePixelRatio||1))));
 c.width=c.height=px;
 c.setAttribute('role','img');
 flip.type='button';
 flip.className='flip84';
 flip.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8C4 9 2 10.3 2 12c0 3 4.5 5 10 5s10-2 10-5c0-2.8-4.8-5-10-5m3-3-3 3 3 3"/></svg><span></span>';
 const venue=document.createElement('button');
 venue.type='button';
 venue.className='venue85';
 venue.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8H21L17 4M21 16H3L7 20"/></svg><span></span>';
 venue.onclick=switchKit85;
 wrap.append(flip,venue);
 wrap.querySelector('.jersey-fallback').setAttribute('aria-hidden','true');
 let back,gl;
 function sideLabel(rear,force=false){
  if(!force&&back===rear)return;
  back=rear;
  const action=rear?'앞면':'뒷면',current=roadKit85?'원정':'홈',alternate=roadKit85?'홈':'원정';
  wrap.dataset.venue=roadKit85?'away':'home';
  venue.lastChild.textContent=alternate;
  venue.title=current+' 유니폼 · '+alternate+'으로 전환';
  venue.setAttribute('aria-label',desc+' '+alternate+' 유니폼 보기');
  flip.lastChild.textContent=action;
  flip.title=action+' 보기';
  flip.setAttribute('aria-label',desc+' '+current+' 유니폼 '+action+' 보기');
  c.setAttribute('aria-label',desc+' '+current+' 유니폼 '+(rear?'뒷면':'앞면'));
 }
 sideLabel(wrap.closest('.spot')?.dataset.event==='HALL OF FAME');
 try{gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})}catch(e){}
 const {vertices,indices,rim}=uniform84();
 let texCanvas;
 function bitmap(){return texCanvas??=fabric84(c,px>512?2:1,roadKit85)}
 function flat(){
  const v=c.cloneNode(false);
  v.style.cursor='pointer';
  v.title='누르면 앞뒤 전환';
  const k=v.getContext('2d');
  if(!k){flip.hidden=venue.hidden=true;redrawKit85.delete(venue);wrap.classList.remove('is3d');return}
  k.beginPath();
  for(let {x,y} of rim)k.lineTo((x+1)*px/2,(1-y)*px/2);
  k.closePath();k.clip();
  function paint(){
   const source=bitmap(),side=source.height;
   k.drawImage(source,back?side:0,0,side,side,0,0,px,px)
  }
  redrawKit85.set(venue,()=>{texCanvas=null;sideLabel(back,true);paint()});
  flip.onclick=()=>{sideLabel(!back);paint()};
  // A swipe just before context loss can suppress the next synthetic click.
  let tap;
  v.onpointerdown=e=>{if(e.isPrimary&&e.button===0)tap=e};
  v.onpointercancel=()=>{tap=null};
  v.onpointerup=e=>{
   if(tap?.pointerId!==e.pointerId)return;
   const hit=Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)<8;
   tap=null;
   if(hit)flip.click()
  };
  v.onclick=e=>{if(!e.detail)flip.click()};
  paint();
  wrap.querySelector('.jersey-fallback').style.display='none';
  c.replaceWith(v);c=v
 }
 if(!gl)return flat();
 const vs=`attribute vec3 a,n;
 attribute vec2 u;
 uniform float r;
 varying vec2 v;
 varying vec3 light;
 void main(){
  float s=sin(r),c=cos(r);
  mat3 turn=mat3(c,0.,-s, 0.,1.,0., s,0.,c);
  vec3 p=turn*a;
  vec3 N=normalize(turn*n);
  float pitch=-.08;
  vec3 q=vec3(p.x,cos(pitch)*p.y-sin(pitch)*p.z,sin(pitch)*p.y+cos(pitch)*p.z);
  gl_Position=vec4(q.xy,-q.z*.42,1.);
  v=u;
  vec3 K=normalize(vec3(-.58,.68,1.));
  float key=max(0.,dot(N,K));
  float fill=max(0.,dot(N,normalize(vec3(.92,.32,.34))));
  float rim=pow(1.-abs(N.z),3.);
  float satin=pow(max(0.,dot(N,normalize(K+vec3(0.,0.,1.)))),9.);
  light=vec3(.505,.52,.55)+vec3(.51,.50,.48)*key+vec3(.11,.13,.16)*fill+.11*rim+.095*satin;
 }`;
 const fs=`precision mediump float;
 uniform sampler2D t;
 varying vec2 v;
 varying vec3 light;
 void main(){gl_FragColor=vec4(texture2D(t,v).rgb*light,1.);}`;
 let frame,pr,tex,buf,idx,watch;
 function release(){
  watch?.disconnect();
  cancelAnimationFrame(frame);
  c.removeEventListener('webglcontextlost',lost);
  if(!gl.isContextLost()){
   gl.useProgram(null);
   if(buf)gl.deleteBuffer(buf);
   if(idx)gl.deleteBuffer(idx);
   if(tex)gl.deleteTexture(tex);
   if(pr)gl.deleteProgram(pr);
   gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
 }
 function lost(){release();if(c.isConnected)flat()}
 try{
  c.addEventListener('webglcontextlost',lost);
  pr=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const sh=gl.createShader(type);
   gl.shaderSource(sh,source);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(pr,sh);gl.deleteShader(sh)
  }
  gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){lost();return}
  gl.useProgram(pr);
  tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  texCanvas=null;
  buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  idx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  for(let [key,n,off] of [['a',3,0],['n',3,12],['u',2,24]]){
   let loc=gl.getAttribLocation(pr,key);
   gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,32,off)
  }
  let angle=gl.getUniformLocation(pr,'r');
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0,0,0,0);
  gl.viewport(0,0,px,px);
  if(gl.getError()!==gl.NO_ERROR){lost();return}
  wrap.classList.add('is3d');
  let rot=back?Math.PI-.09:-.12,drag=false,last=0,down=0;
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function paint(){
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform1f(angle,rot);
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   sideLabel(Math.cos(rot)<0)
  }
  // Upload only the new cloth. Keep the mesh, current orientation and animation.
  redrawKit85.set(venue,()=>{
   sideLabel(back,true);
   if(gl.isContextLost())return;
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,bitmap());
   gl.generateMipmap(gl.TEXTURE_2D);
   texCanvas=null;
   if(gl.getError()!==gl.NO_ERROR){lost();return}
   paint()
  });
  function rotateTo(target,time,entry=false){
   cancelAnimationFrame(frame);
   const start=performance.now(),from=rot;
   let prev=-100;
   function step(t){
    if(!c.isConnected)return;
    const f=reduced?.matches||document.hidden?1:Math.max(0,Math.min(1,(t-start)/time));
    if(f<1)frame=requestAnimationFrame(step);
    if(f<1&&t-prev<30)return;
    prev=t;
    rot=from+(target-from)*(entry?1-(1-f)**3:f*f*(3-2*f));
    paint()
   }
   step(start)
  }
  watch=new MutationObserver(()=>{if(!c.isConnected)release()});
  watch.observe(document.documentElement,{childList:true,subtree:true});
  if(!reduced?.matches&&wrap.closest('.prize')){
   rot-=.67;rotateTo(rot+.67,840,true)
  }else paint();
  flip.onclick=()=>{
   const target=Math.round(rot/Math.PI)*Math.PI+Math.PI-.09;
   rotateTo(target,450)
  };
  c.title='누르면 앞뒤 전환 · 좌우로 끌면 회전';
  c.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   cancelAnimationFrame(frame);
   down=last=e.clientX;drag=true;c.setPointerCapture?.(e.pointerId)
  });
  c.addEventListener('pointermove',e=>{
   if(!drag||!e.isPrimary)return;
   rot+=(e.clientX-last)*Math.PI/(size*.83);last=e.clientX;paint()
  });
  c.addEventListener('pointerup',e=>{
   if(!drag||!e.isPrimary)return;
   drag=false;
   if(Math.abs(e.clientX-down)<5)flip.click()
  });
  c.addEventListener('pointercancel',()=>drag=false)
 }catch(e){console.warn('3D jersey fallback',e);lost()}
}
// Regular-season pairs. Limited-edition and weekend kits are excluded.
// Body, front wordmark, rear type and trim can change independently.
function uniformDesign85(team,year,away){
 const white='#fcfcfc',navy='#10192f',black='#14151d',red='#c51636',orange='#f2601d',gray='#c6cbd5';
 const make=(art,homeInk,road,props={})=>({
  team,year,away,art,mark:teamWord(team,year),fabric:away?road:white,
  ink:away?white:homeInk,edge:away?homeInk:white,
  dark:away&&road!==gray,front:true,cuffs:[],collar:[],...props
 });
 switch(team){
 case 'SS':{
  const blue=year<2016?'#11459a':'#0753c0',base=away?white:blue;
  return make(year<=2007?'oldLions':'lions',blue,blue,{
   front:false,pin:year<=2007?22:0,pinInk:away?'#f8faffab':'#0f3a8296',
   panel:year>=2016&&year<2024?'#aec0ce':null,
   cuffs:[[176,3,base],[186,3,base]],collar:[[15,base],[10,away?blue:white],[3,base]],
   edge:year>=2024?(away?blue:white):'#90c6ee',
   badges:year>=2016?['LIONS','SAMSUNG','대구','삼성생명']:['SAMSUNG','','삼성',''],
   curve:true,digits:year<=2015?'plain':'square'
  })
 }
 case 'BE':
  if(year>=2025)return make(away?'bearPatch':'bears','#c71d38','#10192f',{
   panel:away?'#f1f1eb':navy,sideBars:true,number:away?white:navy,
   edge:red,front:away,numberLeft:away,curve:true,digits:'square',
   partners:['T Station',away?'':'DOOSAN'],maker:'bars',
   badges:['두산건설','','BEARS','두산에너빌리티']
  });
  if(year>=2021)return make(away?'bearPatch':'doosan',red,navy,{
   piping:true,thread:away?white:navy,collar:[[5,away?white:navy]],cuffs:[[177,5,away?white:navy]],
   edge:red,digits:'square',number:away?white:red,front:away,numberLeft:away,partners:['','T Station'],badges:['두산','', 'BEARS','']
  });
  return make(year>=2010?'archLetters':'block',navy,navy,{pin:year<2010&&!away?20:0,edge:year<2010?red:away?navy:white,
   cap:year<1999?'OB':'DOOSAN',partners:year>=2016?['','T Station']:null,collar:[[18,red],[11,navy],[5,red]],cuffs:[[175,13,red],[186,3,navy]]});
 case 'LG':{
  // LG changed away uniforms during 2011. Use that season's second half.
  const grayRoad=away&&year>=2011&&year<2019;
  return make(year<2017?'oldTwins':'twins','#b10c43',grayRoad?gray:'#101016',{
   ink:'#b91040',edge:away?'#c4c4c9':'#16161f',pin:away?0:22,pinInk:'#161322cc',
   shoulder:away&&!grayRoad?white:'#171821',number:away&&!grayRoad?white:'#111216',curve:true,front:false,
   partners:['',''],maker:year>=2022?'speed':null,badges:['LG','','LG',''],digits:'plain'
  })
 }
 case 'LT':
  if(year>=2023)return make('giants','#dc2937','#181b2d',{
   fabric:away?'#191b2d':'#faf6e9',ink:'#d72732',edge:away?'#f3b4ae':navy,
   front:false,number:away?'#ed3442':'#cf2536',stripes:true,partners:['BNK',''],maker:'arrows',
   badges:['GIANTS','부산','롯데',''],digits:'square',curve:true
  });
  if(year>=2018)return make('scriptGiants',red,navy,{ink:red,edge:away?red:navy,number:away?white:navy,
   cuffs:[[181,4,red]],badges:['LOTTE','','부산','']});
  return make(away?(year<2009?'blackG':'block'):'scriptGiants','#151d2a','#161922',{
   pin:away?0:21,cap:year>=2009?'LOTTE':null,ink:away?orange:'#c92f21',number:away?orange:black,edge:away?white:orange,piping:away,thread:year>=2009?orange:white,panel:away&&year>=2009?orange:null,
   front:!away||year>=2009,curve:true,cuffs:[[165,6,orange],[179,10,away?white:orange]],badges:['GIANTS','','부산','']
  });
 case 'HT':
  if(year<2021){
   const old=year<2017;
   return make(old?'oldTigers':'tigers',old?'#a10e24':'#c1112c','#b51024',{
    piping:year<2010,thread:away?white:red,panel:year>=2017?(away?white:red):null,
    edge:away?black:'#21202b',digits:'square',partners:old?null:['금호타이어','KIA'],
    shoulder:year>=2012&&year<2017?black:null,badges:['TIGERS','','TIGERS','금호타이어'],
    collar:year<2010?[[4,away?white:red]]:[],cuffs:year<2017?[[180,4,black]]:[]
   })
  }
  return make('tigers','#181923','#15151b',{
   ink:away?white:'#191821',edge:'#c1142b',number:away?white:'#171825',curve:true,
   chevron:true,cuffs:[],digits:'square',partners:['금호타이어','KIA'],badges:['TIGERS','현대카드','TIGERS','현대차증권']
  });
 case 'HH':
  if(year<2025)return make('oldEagles',black,gray,{ink:'#332320',edge:orange,number:away?black:orange,front:false,curve:true,digits:'square',
   sleeve:year<2015?'#26252c':null,cuffs:[[182,5,orange]],collar:[[5,orange]],
   partners:['한화생명','Hanwha'],badges:['EAGLES','한화','한화생명','']});
  return make(away?'roadEagles':'eagles',orange,gray,{
   ink:away?'#22212c':'#f56016',edge:away?white:'#fff5e3',number:navy,frontNumber:away?orange:navy,
   pin:away?21:0,pinInk:'#1119266b',partners:['한화생명','한화'],badges:['한화생명','한화','한화생명','한화솔루션'],
   curve:true,digits:'square'
  });
 case 'SK':{
  const blue='#121e80';
  if(year<2006)return make((year===2002||year===2003)?'earlySK':'blueWyverns',blue,blue,{
   front:false,piping:year!==2002&&year!==2003,thread:away?white:blue,edge:blue,
   cuffs:[[182,5,away?white:blue]],collar:[[5,away?white:blue]],badges:['SK','','SK텔레콤','']
  });
  if(year<2021)return make('wyverns',white,year<2015?'#cc1426':gray,{
   piping:year<2015,thread:away?white:'#c31526',ink:year<2015&&!away?'#e42e1a':white,edge:year<2015?'#652311':'#db852d',number:away&&year<2015?white:'#a41b24',
   front:false,partners:year>=2015?['SK telecom','']:null,badges:['SK텔레콤','','SK','']
  });
  const signal=away?white:'#c11d35';
  return make(year<2024?'archLetters':'landers','#c71e34','#c61c2d',{
   edge:year<2024?black:away?'#a0021f':'#f7ac33',
   front:false,cuffs:[[180,4,signal]],collar:[[5,signal]],curve:true,
   partners:['SHINSEGAE','SSG.COM'],badges:['emart','','SSG.COM','']
  })
 }
 case 'WO':{
  const wine=year<2019?'#710c32':'#771634',trim=away?white:wine;
  return make(year>=2019?'kiwoom':year>=2010?'nexen':year===2008?'woori':'block',wine,year<2019?'#660c28':'#541329',{
   front:false,thread:year<2010?'#c38941':trim,piping:year<2013,
   edge:year<2019?'#d1b681':away?'#9a2245':'#dfaeae',
   cuffs:year<2010?[[178,4,'#c38941']]:[[179,12,trim],[179,3,away?'#dd6fa5':'#ac8ca9']],
   collar:year<2010?[[5,'#bf9034']]:[[13,trim],[5,away?'#dd6fa5':'#af93a2']],
   partners:year>=2019?['동광제약','미래엔']:null,
   badges:year>=2019?['SGC','','미래에셋','KB라이프']:['HEROES','','서울',''],digits:'square'
  })
 }
 case 'NC':
  return make('dinos','#143b62','#0a325a',{
   front:false,ink:away?'#efbc89':'#164475',edge:'#b78e5e',number:away?white:'#0c3462',panel:year>=2019?(away?'#0b2543':'#0c3659'):null,
   cuffs:[[180,4,'#be986c']],partners:['NH올원뱅크','창원시'],badges:['NC','','경남','NH농협'],digits:'square'
  });
 case 'KT':
  return make(year<2024?'oldWiz':'wiz',black,'#121318',{panel:year<2020?'#d42036':null,edge:away?'#14151a':'#fff',
   front:year>=2020&&year<2024,partners:year>=2024?['경기도','']:null,badges:['kt','','BC카드','수원'],maker:year>=2024?'NB':null,digits:'sharp',cuffs:[[182,4,away?white:black]]
  });
 case 'HD':
  return make('unicorns','#f2b718','#15181b',{
   ink:'#f3bb1b',edge:'#006347',number:away?'#f3bd14':'#063f36',
   front:false,piping:true,thread:away?'#e7ce56':'#0e5139',collar:[[5,away?'#edcb37':'#015238']],
   cuffs:[[161,10,'#ffc733'],[171,8,'#153528'],[179,7,'#f8c432']],badges:['UNICORNS','','현대해상','']
  });
 case 'SB':return make('block',black,gray,{ink:black,edge:'#e9ac2e',cap:'쌍방울',collar:[[19,black],[10,'#eab639']],
  cuffs:[[173,18,'#e8ad26'],[173,10,black]],badges:['RAIDERS','','쌍방울','']});
 default:return make('block',navy,navy)
 }
}
// A compact, hand-cut alphabet. Coordinates are in a 36 x 52 grid.
// Outlines use odd-even fill so badges and individual counters remain crisp
// when the chest lettering is curved, sheared or condensed.
const chestLetters85={
 A:'M0 52L9 0H27L36 52H24L23 42H13L12 52ZM14 32H22L18 10Z',
 B:'M0 0H29L36 7V21L30 26L36 31V45L29 52H0ZM12 10V21H24V10ZM12 31V42H24V31Z',
 C:'M7 0H29L36 7V18H24V11H12V41H24V34H36V45L29 52H7L0 45V7Z',
 D:'M0 0H23Q36 0 36 14V38Q36 52 23 52H0ZM12 10V42H20Q24 42 24 37V15Q24 10 20 10Z',
 E:'M0 0H36V10H12V21H31V31H12V42H36V52H0Z',
 F:'M0 0H36V10H12V21H31V31H12V52H0Z',
 G:'M8 0H29L36 7V16H24V10H12V42H24V32H18V22H36V45L29 52H7L0 45V7Z',
 H:'M0 0H12V20H24V0H36V52H24V31H12V52H0Z',
 I:'M5 0H31V10H24V42H31V52H5V42H12V10H5Z',
 J:'M12 0H36V44L28 52H8L0 44V30H12V41H24V10H12Z',
 K:'M0 0H12V20L23 0H36L22 23L36 52H23L14 33L12 36V52H0Z',
 L:'M0 0H12V41H36V52H0Z',
 M:'M0 0H13L18 21L23 0H36V52H26V23L21 41H15L10 23V52H0Z',
 N:'M0 0H11L25 28V0H36V52H25L11 25V52H0Z',
 O:'M9 0H27L36 8V44L27 52H9L0 44V8ZM12 10V42H24V10Z',
 P:'M0 0H29L36 7V26L29 33H12V52H0ZM12 10V23H24V10Z',
 Q:'M9 0H27L36 8V43L33 46L37 52H25L23 49H9L0 41V8ZM12 10V39H17L14 33H24V10Z',
 R:'M0 0H29L36 7V25L29 31L36 52H23L17 32H12V52H0ZM12 10V22H24V10Z',
 S:'M7 0H29L36 7V16H24V10H12V19L30 23L36 29V45L29 52H7L0 45V36H12V42H24V32L6 28L0 22V7Z',
 T:'M0 0H36V11H24V52H12V11H0Z',
 U:'M0 0H12V41H24V0H36V44L28 52H8L0 44Z',
 V:'M0 0H12L18 36L24 0H36L26 52H10Z',
 W:'M0 0H10L11 30L15 12H21L25 30L26 0H36L32 52H22L18 35L14 52H4Z',
 X:'M0 0H13L18 16L23 0H36L26 25L36 52H23L18 35L13 52H0L10 25Z',
 Y:'M0 0H13L18 19L23 0H36L24 31V52H12V31Z',
 Z:'M0 0H36V10L14 42H36V52H0V42L22 10H0Z'
};
// Lettering is built from separate appliqué pieces. The local drawing board
// is 240 units wide. Counters stay open even at the smallest profile size.
function chest87(g,d){
 const {art,ink,edge,away,fabric,year}=d;
 const white='#fff',blue='#133364',black='#141624',red='#cf1737';
 g.save();
 g.translate(136,144);
 g.lineJoin='round';
 function fill(s,c){
  g.fillStyle=c;g.fill(new Path2D(s),'evenodd')
 }
 function sew(parts,c,borders=[]){
  const paths=parts.map(s=>new Path2D(s));
  for(const [tone,w] of borders){
   g.strokeStyle=tone;g.lineWidth=w;
   for(const p of paths)g.stroke(p)
  }
  for(const p of paths){
   g.fillStyle=c;g.fill(p,'evenodd');
   g.save();g.clip(p,'evenodd');g.setLineDash([1.6,1.25]);
   g.strokeStyle='#ffffff45';g.lineWidth=1.2;g.stroke(p);g.restore()
  }
 }
 function label(str,x,y,h,w,c,font='Arial'){
  g.save();g.font='900 '+h+'px '+font+',sans-serif';g.textAlign='center';
  g.fillStyle=c;g.fillText(str,x,y,w);g.restore()
 }
 function tilt(slope,shear=0){
  g.translate(120,40);g.transform(1,slope,shear,1,0,0);g.translate(-120,-40)
 }
 function square(str,x,y,w,h,c,borders=[],slant=0){
  g.save();g.translate(x,y);g.scale(w/(41*str.length-5),h/52);
  g.transform(1,0,-slant,1,slant*26,0);
  const glyphs=Array.from(str,(letter,i)=>{
   let p=new Path2D();p.addPath(new Path2D(chestLetters85[letter]),new DOMMatrix().translate(41*i,0));return p
  });
  for(const [stroke,width] of borders){
   g.lineWidth=width;g.strokeStyle=stroke;for(const p of glyphs)g.stroke(p)
  }
  for(const p of glyphs){g.fillStyle=c;g.fill(p,'evenodd')}
  g.restore()
 }
 switch(art){
 case 'lions':{
  // A broad L with a split foot, a bowl-shaped i dot and a tapered tail
  // underneath the o. The end of the s dips into the tail.
  tilt(-.175,-.075);
  const rim=year>=2024?(away?'#a8c5ff':'#85b1f0'):edge;
  sew([
   'M5 63L13 57L22 7L18 3L47 1L43 7L34 54L49 53L58 46L52 63Z',
   'M60 63L65 57L71 24L68 20L91 18L83 57L87 63ZM74 8Q75 0 85 0Q96 0 92 9Q90 15 81 15Q72 15 74 8Z',
   'M94 50L97 33Q100 17 124 17Q148 17 145 33L141 50Q138 65 115 65Q91 65 94 50ZM112 52Q111 58 117 58Q122 58 124 52L129 30Q130 24 124 24Q118 24 117 30Z',
   'M144 63L150 56L156 24L152 19L175 18L174 23Q183 16 192 17Q204 17 201 30L195 56L199 62H176L183 29Q184 23 174 31L169 56L172 63Z',
   'M237 32L227 30Q228 20 220 24Q214 27 225 37Q245 57 226 69Q220 73 209 67Q195 59 202 48L212 51Q211 61 217 61Q227 60 212 45Q198 31 210 21Q221 13 240 20Z',
   'M8 89Q91 61 202 65L211 70Q135 69 40 96Z'
  ],ink,[['#05183944',5.4],[rim,3.5],[fabric,1.35]]);
  label('SAMSUNG',54,-4,14,75,ink);
  break
 }
 case 'twins':
  // The W has two pointed feet. The S terminates in diagonal cuts.
  sew([
   'M4 13H49V24H34V70L19 74V24H4Z',
   'M53 12H67V53L75 59L82 53V12H96V53L104 59L112 53V12H125V58L104 73L89 62L75 73L53 58Z',
   'M133 12H148V69H133Z',
   'M157 12H172L188 43V12H201V71L188 69L170 38V68H157Z',
   'M209 12H240V25H223V29L240 50V75L208 70V57L227 60V56L209 35Z'
  ],ink,[[away?'#e1dfe6':'#0a1019',4.7]]);
  label('LG',211,3,25,46,'#757881');
  break;
 case 'giants':
  tilt(0,-.17);
  sew([
   'M1 63V13L12 2H51V14H14V51H37V36H26L30 24H50V63Z',
   'M60 17H73V63H60ZM60 6H73V12H60Z',
   'M82 18H126V63H113V29H95V52H109V63H82Z',
   'M136 18H179V63H166V29H149V63H136Z',
   'M188 8L201 3V19H215L210 30H201V63H188Z',
   'M216 20H242V31H225V36H242V64H208V53H229V47H211V25Z'
  ],ink,[[fabric,4.5],[away?'#bc2b3a':'#eb454a',2.1]]);
  for(const s of ['M43 8H11L7 12V57H43V30H31','M66 21V59','M103 57H88V23H119V59','M142 59V23H172V59','M194 12V59','M239 25H219V42H235V58H213']){
   g.lineWidth=2;g.strokeStyle=away?'#3a2331':'#ffc6a3';g.stroke(new Path2D(s))
  }
  break;
 case 'dinos':
  tilt(-.105,-.13);
  sew([
   'M2 11Q16 0 39 0Q65 0 64 16L61 43Q60 65 19 64H5L17 54L20 18L36 14L32 54Q45 52 46 44L49 18Q50 3 7 20Z',
   'M69 24L86 17L84 62H68Z',
   'M92 28Q107 17 136 18L134 62H119L121 29L108 32L107 62H91Z',
   'M143 32Q143 15 189 18L187 48Q186 63 141 63ZM157 51Q171 51 171 45L173 29Q159 29 159 34Z',
   'M198 25Q203 18 239 18L233 27Q190 29 219 35Q244 38 235 54Q230 64 191 63L197 53Q237 51 211 46Q188 43 198 25Z'
  ],ink,[['#19273c',6.4],['#c49c67',4.8],[away?'#d7c9ab':'#88a7c9',1.8]]);
  label('NC',215,7,24,46,ink);
  break;
 case 'wiz':
  tilt(-.11,-.22);
  sew([
   'M2 5H28L21 12V28L40 8L38 5H59L31 32L51 63H35L21 39V57L26 63H1L7 57V12Z',
   'M59 5H106L101 17L98 14H89V57L95 63H69L75 57V14H60L54 19Z',
   'M109 7L130 5L127 12V45L136 48L144 42V6H160L158 13V46L165 48L173 42V6H192L187 13V48L163 61L147 52L131 61L112 49V12Z',
   'M197 6H211L208 57H193Z',
   'M217 6H243L240 16L224 45H242L237 56H210L211 46L229 16H212Z',
   'M96 76L139 65H240L233 78Q180 65 96 76Z'
  ],ink,[['#10121c38',3]]);
  for(const [x,y] of [[85,74],[202,-7]]){
   g.save();g.translate(x,y);fill('M0 -12Q1 -2 11 0Q1 2 0 13Q-2 2 -12 0Q-2 -1 0 -12','#e31b38');g.restore()
  }
  break;
 case 'tigers':
  // A broad T and R extend above the remaining six letters.
  sew([
   'M1 10H112L108 17H39V73L24 76V20H9Z',
   'M49 24H63V69L49 71Z',
   'M72 24H109V36H86V55L96 54V49H91V41H110V65L72 67Z',
   'M118 24H150V35H131V40H149V50H131V55H152V66L118 65Z',
   'M116 10H239L231 19H169V24H200V44L193 49L203 71L186 69L179 52H172V68L158 67V18H111ZM172 34V43H187V34Z',
   'M208 24H239V36H222V40L239 50V76L208 71V59L226 62V56L208 46Z'
  ],ink,[[edge,3.8]]);
  break;
 case 'kiwoom':{
  g.translate(7,0);g.scale(.9,1);tilt(-.056,-.29);
  const rim=away?'#ac3857':'#f3b8bb';
  sew([
   'M5 20L22 16V36L38 16H60L34 40L61 70L38 73L22 52V75L4 79V50L0 46L4 43Z',
   'M62 27H76V66H62ZM62 17H76V24H62Z',
   'M84 27H97L98 47L104 34H114L117 47L122 27H135L123 66H110L106 53L100 66H85Z',
   'M137 31L141 27H169L172 31V61L167 66H140L137 62ZM150 39V54H159V39Z',
   'M175 31L179 27H207L210 31V61L205 66H178L175 62ZM188 39V54H197V39Z',
   'M214 27H227L234 40L240 27H252L253 66H240V50L234 62L227 50V66H214Z'
  ],ink,[['#310a2380',5],[rim,3]]);
  break
 }
 case 'landers':{
  tilt(-.105,-.23);
  const gold='#f6ae3f';
  const pieces=[
   'M2 4H24V71H199L191 77H16L5 83L10 9H0Z',
   'M30 26L36 21H64V57H32L30 54ZM44 31V47H51V31Z',
   'M71 21H105L107 25V57H93V31H85V57H71Z',
   'M139 0H151V57H117L114 53V26L119 21H138V6L134 2ZM128 31V47H138V31Z',
   'M157 26L161 21H187V43H169V48H186L182 57H157ZM169 30V36H177V30Z',
   'M193 21H215L211 32H205V57H193Z',
   'M217 26L222 21H245L242 31H229V35L244 38V51L239 57H216L219 48H232V44L217 41Z'
  ];
  sew(pieces,ink,[[away?'#ad182e':'#fcab73',3]]);
  sew(['M8 68H185L196 58L203 68L223 70L204 76L198 91L191 76L7 92Z'],ink,[[away?'#831931':'#b91a2f',3]]);
  fill('M8 74L191 70L196 63L200 71L212 71L200 74L198 83L194 73L7 87Z',gold);
  break
 }
 case 'bears':
  g.translate(1,-3);g.scale(.954,1.06);tilt(-.06,-.06);
  sew([
   'M18 73C-19 34 40 -16 74 8Q95 23 65 41Q104 59 40 80L21 84Q38 50 36 27L55 18L50 37Q75 27 62 19Q18 5 18 73ZM44 64Q76 56 60 48Q47 47 44 64Z',
   'M95 57C133 53 139 19 111 23C73 26 73 87 118 62L123 50Q96 65 95 57ZM98 48Q117 27 116 37Q117 43 98 48Z',
   'M154 30C126 4 103 75 141 64L149 58Q155 68 175 56L176 43L163 52L172 23H158ZM135 49C135 40 149 29 150 38Q139 57 135 49Z',
   'M168 30L181 22L189 26Q213 9 201 39L189 36L180 60H166L176 35Z',
   'M199 45Q209 39 214 18L228 19Q226 28 234 39Q248 63 212 65L195 58L201 50Q224 61 221 48L216 37L207 48Z',
   'M23 88Q77 58 203 72L230 66Q223 86 192 86Q68 75 44 101Z'
  ],ink,[['#101c34',14],[white,7]]);
  break;
 case 'bearPatch':{
  g.translate(178,31);g.scale(.43,.43);g.translate(-120,-40);
  const trim='#e4d5bb';
  sew(['M11 59L42 7L96 -17H147L191 9L226 59L186 113L124 134L45 107Z'],'#172037',[[white,10],[trim,5]]);
  fill('M35 30L96 -8H147L201 29L181 14H57Z',red);
  label('DOOSAN',121,20,18,92,white);
  g.save();tilt(-.08,-.15);g.font='900 italic 74px Georgia,serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle=white;
  g.strokeText('Bears',120,78,208);g.fillStyle='#162035';g.fillText('Bears',120,78,208);g.restore();
  fill('M40 92Q106 73 202 79L187 87Q101 85 61 103Z',red);
  label('BASEBALL',121,107,15,91,trim);break
 }
 case 'eagles':{
  tilt(-.17,-.19);
  // The second bowl of E and the dropped loop of g are open brush strokes.
  sew([
   'M62 18C91 -19 27 -21 14 12Q5 33 25 37C-41 70 22 104 61 59L58 51C12 88 -1 49 50 36L56 29C-4 30 66 -24 53 19Z',
   'M93 27C71 12 45 48 54 64Q62 77 83 60Q87 76 112 54L111 46Q90 66 109 22L96 22ZM68 55C67 47 81 30 89 35Q75 65 68 55Z',
   'M139 26Q125 14 109 34Q84 72 119 68L129 61C130 68 75 80 96 99Q117 118 141 68L157 52L154 45L143 54L156 22H142ZM116 54Q124 30 135 36Q120 64 116 54ZM125 75Q110 99 106 90Q102 84 125 75Z',
   'M162 31Q179 -26 196 0Q207 16 167 44Q158 71 188 47L190 55Q146 92 152 55ZM172 29Q184 2 185 10Q187 17 172 29Z',
   'M190 54Q222 39 210 26Q194 12 178 41Q163 82 205 63L217 47Q195 64 190 54ZM192 45Q201 28 203 35Q204 40 192 45Z',
   'M204 53Q218 36 221 21L237 18Q232 27 242 42Q252 74 211 68L203 62L212 51Q236 62 226 44L223 37L215 52Z'
  ],ink,[['#6f290e32',3]]);
  break
 }
 case 'roadEagles':
  for(const [i,c] of Array.from('EAGLES').entries()){
   let x=(i-2.5)*38;
   g.save();g.translate(104+x,8+x*x*.0013);
   g.transform(.89,x*.0026,0,1,0,0);
   fill(chestLetters85[c],ink);g.restore()
  }
  break;
 case 'unicorns':
  tilt(-.025);
  sew(['M4 10H23V66C23 80 51 84 37 59L33 55V9H53V49Q83 92 40 95Q4 95 4 66Z'],ink,[[black,10],['#006140',7]]);
  g.save();g.translate(56,53);g.scale(1,1.42);
  g.font='900 40px Arial,sans-serif';g.lineWidth=8;g.strokeStyle=black;g.strokeText('nicorns',0,0,180);
  g.lineWidth=5;g.strokeStyle='#006140';g.strokeText('nicorns',0,0,180);g.fillStyle=ink;g.fillText('nicorns',0,0,180);g.restore();
  label('HYUNDAI',181,7,16,89,'#087556');
  break;
  case 'oldWiz':
  tilt(-.04,-.06);
  g.font='900 91px Georgia,serif';g.textAlign='center';
  g.strokeStyle=away?'#ef1238':'#16181d';g.lineWidth=6;g.strokeText('kt wiz',120,61,228);
  g.fillStyle=away?'#19161d':'#d51a36';g.fillText('kt wiz',120,61,228);
  fill('M5 79L121 69L237 79Q186 59 121 64Q44 64 5 79Z',away?white:black);break;
 case 'archLetters':
  for(const [i,c] of Array.from(d.mark).entries()){
   const u=i-(d.mark.length-1)/2,x=u*(215/d.mark.length);
   g.save();g.translate(120+x,12+x*x*.0016);g.rotate(x*.002);
   g.scale(184/(36*d.mark.length),.96);
   g.translate(-18,0);sew([chestLetters85[c]],ink,[[edge,4]]);g.restore()
  }
  break;
 case 'oldTwins':
  tilt(-.075,-.18);
  sew(['M0 36Q0 2 48 10L128 8Q126 21 78 20H53L40 79L18 84L37 20Q5 19 0 36Z',
    'M43 91Q69 72 225 69Q118 85 78 98Z'],ink,[[edge,4]]);
  g.font='italic 900 58px Georgia,serif';g.lineWidth=4;g.strokeStyle=edge;
  g.strokeText('WINS',60,62,174);g.fillStyle=ink;g.fillText('WINS',60,62,174);
  label('LG',197,16,24,48,'#424b5d');
  break;
 case 'blueWyverns':
  tilt(-.068,-.12);
  g.font='bold italic 59px Georgia,serif';
  g.fillStyle=ink;g.fillText('Wyverns',2,54,233);
  fill('M45 80Q95 57 234 58L221 63Q108 65 52 85Z',ink);
  if(year>=2004)label('SK',206,9,24,46,ink);
  break;
 case 'oldTigers':
  label('KIA',191,-1,18,49,ink);
  if(year<2010){
   g.font='900 59px Georgia,serif';
   g.lineWidth=7;g.strokeStyle=away?'#161623':'#391827';g.strokeText('TIGERS',3,59,232);
   g.lineWidth=3;g.strokeStyle=away?'#ba1635':'#fff';g.strokeText('TIGERS',3,59,232);
   g.fillStyle=ink;g.fillText('TIGERS',3,59,232)
  }else{
   tilt(-.05,-.22);
   g.font='bold italic 72px Arial';g.lineWidth=6;g.strokeStyle='#151623';
   g.strokeText('Tigers',4,59,225);g.fillStyle=ink;g.fillText('Tigers',4,59,225);
   fill('M3 71Q74 54 225 68L210 74Q94 64 14 83Z',ink)
  }
  break;
 case 'earlySK':
  g.save();g.transform(1,0,-.08,1,0,0);label('SK',127,45,94,129,ink);
  label('Wyverns',144,83,49,198,ink,'Georgia');g.restore();break;
 case 'wyverns':
  tilt(-.015,-.14);
  g.font='bold italic 68px Georgia,serif';
  for(let [w,c] of [[9,'#c18646'],[6,'#241718']]){
   g.lineWidth=w;g.strokeStyle=c;g.strokeText('Wyverns',10,55,223)
  }
  g.fillStyle=ink;g.fillText('Wyverns',10,55,223);
  sew(['M5 34Q10 1 73 -3L42 4L24 19L21 30Z'],ink,[['#b46b36',6],[black,2]]);
  label('SK',197,0,27,61,away&&year<2015?white:red);break;
 case 'nexen':
  tilt(-.042,-.18);
  g.font='900 italic 71px Arial';g.lineWidth=4;g.strokeStyle=edge;
  g.strokeText('Nexen',4,56,234);g.fillStyle=ink;g.fillText('Nexen',4,56,234);
  label('넥센타이어',185,77,17,87,ink);break;
 case 'blackG':
  g.translate(115,-8);g.scale(.52,1.16);
  square('G',36,0,165,74,ink,[[white,8],['#151722',4]]);break;
 case 'scriptGiants':
  tilt(-.095,-.12);g.font='bold italic 81px Georgia,serif';g.lineWidth=7;g.strokeStyle=year>=2018?white:black;
  g.strokeText('Giants',0,58,235);g.fillStyle=ink;g.fillText('Giants',0,58,235);
  sew(['M13 89Q41 63 227 65L219 71Q62 72 34 92Z'],ink,[[white,4]]);if(year>=2009&&year<2018)label('LOTTE',184,3,13,62,black);break;
 case 'doosan':
  square('BEARS',6,12,228,51,ink,[[blue,7],[white,3.5]]);
  label('DOOSAN',57,3,18,82,away?white:blue);break;
 case 'woori':
  sew(['M3 18Q117 -18 237 18V69Q213 62 187 59V80Q116 72 54 80V58Q32 59 3 67Z'],'#6a1932',[[black,3]]);
  square('WOORI',11,14,219,38,'#fff5b9',[['#b4844e',3]]);
  label('HEROES',120,71,17,110,'#e8b963');
  break;
 case 'oldLions':
  g.font='900 66px Georgia,serif';g.lineWidth=9;g.strokeStyle=ink;g.strokeText('LIONS',4,61,231);
  g.lineWidth=4;g.strokeStyle=fabric;g.strokeText('LIONS',4,61,231);g.fillStyle=ink;g.fillText('LIONS',4,61,231);
  break;
 case 'oldEagles':
  tilt(.035,-.22);
  g.font='900 italic 71px Arial';g.lineWidth=10;g.strokeStyle=white;g.strokeText('Eagles',18,59,212);
  g.lineWidth=4;g.strokeStyle=edge;g.strokeText('Eagles',18,59,212);
  g.fillStyle=ink;g.fillText('Eagles',18,59,212);
  sew(['M-1 34Q10 3 72 9L99 2L85 14Q24 15 -1 34Z'],ink,[[white,6],[edge,3]]);
  break;
 case 'block':
  square(d.mark,6,12,228,49,ink,[[edge,4]],d.slant||0);
  if(d.cap)label(d.cap,51,3,17,81,ink);
  break;
 }
 g.restore()
}
// Small patches are part of the fabric texture, including the 2D renderer.
// The inserted type remains upright when the opposite sleeve is reflected.
function details87(g,d){
 const {art,away,partners,maker,dark,ink,year}=d;
 const darkInk=dark?'#fff':'#171c2c';
 function type(text,x,y,max,size,color=darkInk){
  if(!text)return;
  g.fillStyle=color;g.textAlign='center';g.font='900 '+size+'px Arial,sans-serif';g.fillText(text,x,y,max)
 }
 function patch(x,y,w,text,c,bg){
  g.fillStyle=bg;g.fillRect(x-w/2,y-11,w,16);
  g.strokeStyle='#06152444';g.lineWidth=.8;g.strokeRect(x-w/2,y-11,w,16);
  type(text,x,y+1,w-4,11,c)
 }
 g.save();
 if(partners){
  const [left,right]=partners;
  const level=art==='giants'?115:art==='kiwoom'?130:art==='tigers'?140:art==='landers'?116:122;
  if(art==='eagles'||art==='roadEagles'||art==='oldEagles'){
   patch(175,106,63,left,'#fdfbf7','#2d2e35');
   type('Hanwha',172,128,75,15,art==='eagles'?ink:darkInk);
   patch(174,260,72,'한화손해보험',darkInk,away?'#f7f8fc':'#fafafa');
  }else if(art==='tigers'&&year>=2021){
   patch(175,134,75,left,'#171419','#fff');
   if(year>=2023)type('I A B',175,112,48,13);
   // Sparse strokes for the small KIA text on the upper placket.
   g.beginPath();g.moveTo(304,137);g.lineTo(307,124);g.lineTo(321,136);g.lineTo(341,123);g.lineTo(338,137);g.lineTo(361,123);g.lineTo(358,137);
   g.lineWidth=4;g.strokeStyle=darkInk;g.stroke()
  }else{
   const accent=art==='kiwoom'?ink:art==='dinos'&&!away?'#236183':darkInk;
   type(left,176,level,76,art==='landers'?12:14,art==='giants'?'#cc1b29':accent);
   type(right,337,level,78,16,accent);
   if((art==='bearPatch'&&year>=2025)||art==='bears'){
    g.fillStyle='#ee6732';g.beginPath();g.arc(176,95,12,0,Math.PI*2);g.fill();
    type('T',176,101,17,17,'#171621')
   }
  }
 }
 // Do not attribute a real-world championship to a fictional runner-up.
 if(art==='twins'&&year===2026&&(typeof S==='undefined'||!S?.career?.some(r=>r.y===2025&&r.champ!=='LG'))){
  g.save();g.translate(324,250);
  g.fillStyle='#363d42';g.fill(new Path2D('M-32 0L-14 -7L0 -26L13 -6L34 1L0 13Z'));
  g.fillStyle='#d1aa5b';g.fill(new Path2D('M-16 -6L-23 -22L-9 -15L0 -29L10 -15L22 -22L17 -5Z'));
  type('CHAMPIONS',0,4,61,11,'#f6e3b2');g.restore()
 }
 if(art==='wiz')type(year>=2025?'K intelligence':'kt',329,241,84,12,dark?'#e1e5eb':'#50535e');
 if(art==='kiwoom')type('키움증권',329,232,81,17,ink);
 if(maker){
  g.save();g.translate(maker==='speed'?174:335,94);
  g.fillStyle=darkInk;
  if(maker==='bars')for(let i=0;i<3;i++)g.fill(new Path2D('M'+(i*10-19)+' 8l-4 -'+(8+i*7)+' 7 -3 5 '+(11+i*7)+'Z'));
  if(maker==='arrows')for(let i=0;i<3;i++)g.fill(new Path2D('M'+(i*9-16)+' -11h6l8 11 -8 11h-6l8 -11Z'));
  if(maker==='speed')g.fill(new Path2D('M-20 -2Q-5 4 24 -10L-4 8L-14 6L-8 3Z'));
  if(maker==='NB')type('NB',0,8,33,22);
  g.restore()
 }
 if(year>=2010&&art!=='lions'&&art!=='kiwoom'){
  const x=art==='giants'?152:316;
  g.fillStyle='#161e2e';g.fillRect(x,408,47,20);
  g.fillStyle='#e4e9ed';g.fillRect(x+2,410,17,15);
  type('KBO',x+10,420,14,7,'#141824');
  type('AUTHENTIC',x+32,417,25,6,'#f7f7ed');
  type('XL',x+32,424,16,7,'#f7f7ed')
 }
 g.restore()
}
function sleeve87(g,d,flip,side){
 const which=flip^side;
 if(d.stripes&&!which){
  // Only the player's right sleeve carries the three harbour stripes.
  g.save();
  g.clip(new Path2D('M0 0H125L118 202L94 255H0Z'));
  g.fillStyle=d.away?'#55586a':'#1a2037';
  for(let i=0;i<3;i++)g.fill(new Path2D('M-45 '+(36+i*58)+'q102 18 173 114v30q-92 -89 -173 -103Z'));
  g.restore()
 }
 if(!d.badges)return;
 const [upper,lower]=d.badges.slice(2*which,2*which+2);
 if(!upper)return;
 g.save();g.translate(77,138);g.rotate(.425);
 if(flip)g.scale(-1,1);
 const colors={SS:'#15438d',LG:'#b00e42',SK:'#253252',LT:'#be283b',BE:'#192238',WO:'#146b7d',HT:'#992135',NC:'#123264',KT:'#ba2036',HH:'#171b25',HD:'#005740'};
 const tone=colors[d.team]||'#172438';
 g.textAlign='center';
 function ball(r,c){
  g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()
 }
 function tag(text,y,w,h,color,italic=false){
  g.font=(italic?'italic ':'')+'900 '+h+'px Arial,sans-serif';
  g.fillStyle=color;g.fillText(text,0,y,w)
 }
 if(upper==='TIGERS'||upper==='BEARS'){
  const diamond=new Path2D('M0 -23L15 -14L26 0L13 14L0 22L-13 15L-26 0L-13 -14Z');
  g.lineWidth=4;g.strokeStyle='#fff';g.stroke(diamond);
  g.fillStyle='#191a23';g.fill(diamond);
  g.fillStyle=tone;g.fill(new Path2D('M-17 8H17L0 18Z'));
  tag(upper==='TIGERS'?'KIA':'DOOSAN',-7,21,6,'#fff');
  tag(upper==='TIGERS'?'TIGERS':'Bears',5,39,12,'#fff',upper==='BEARS')
 }else if(upper==='LIONS'||upper==='GIANTS'||upper==='UNICORNS'||upper==='RAIDERS'){
  ball(21,'#eeeef4');ball(20,tone);ball(15,'#fff');
  g.save();g.rotate(-.5);
  g.fillStyle=tone;g.fillRect(-24,-6,48,13);
  tag(upper,4,42,10,'#fff',true);g.restore();
  tag('★',-8,9,9,tone);tag('★',13,9,9,tone)
 }else if(upper==='LG'){
  g.fillStyle='#fff';g.fillRect(-25,-11,50,22);
  g.save();g.translate(-12,0);ball(10,tone);
  g.beginPath();g.arc(0,0,7,.03,5.23);g.lineTo(0,-7);g.moveTo(0,-4);g.lineTo(0,4);g.lineTo(3,4);
  g.strokeStyle='#fff';g.lineWidth=1.4;g.stroke();g.restore();
  g.translate(9,0);tag('LG',6,22,15,'#52515a')
 }else{
  g.fillStyle='#fdfbf6';g.fillRect(-27,-9,54,19);
  tag(upper,5,50,13,tone)
 }
 if(lower){
  const yellow=d.team==='WO';
  g.fillStyle=yellow?'#f4bf40':d.team==='HT'?'#234199':tone;g.fillRect(-27,23,54,16);
  tag(lower,35,50,10,yellow?'#292017':'#fff')
 }
 g.restore()
}
function number87(g,d,value,x,y,size,color){
 const digits=String(value);
 const outline=d.digits==='plain'?d.fabric:d.edge||d.fabric;
 g.save();g.translate(x,y);
 if(d.digits==='sharp')g.transform(1,0,-.065,1,0,0);
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 g.font=(d.digits==='plain'?'700 ':'900 ')+(size*1.33)+'px Arial,sans-serif';
 const w=digits.length===1?size*.64:size*(d.digits==='plain'?1.24:1.39);
 g.strokeStyle='#00112948';g.lineWidth=size*.094;g.strokeText(digits,1,size*.058,w);
 g.strokeStyle=outline;g.lineWidth=size*.061;g.strokeText(digits,0,size*.035,w);
 g.fillStyle=color;g.fillText(digits,0,size*.035,w);g.restore()
}
function nameplate87(g,d,name,label,color,trim){
 const words=name.split(' ');
 if(name.length>7&&words.length>1){
  const cut=Math.ceil(words.length/2);
  label(words.slice(0,cut).join(' '),256,130,29,218,'sans-serif',color,trim);
  label(words.slice(cut).join(' '),256,163,29,218,'sans-serif',color,trim);
  return
 }
 const chars=Array.from(name);
 if(chars.length>4||!d.curve&&chars.length<3){
  label(name,256,155,46,223,'sans-serif',color,trim);return
 }
 const step=chars.length===4?54:65;
 for(let i=0;i<chars.length;i++){
  const u=i-(chars.length-1)/2;
  g.save();g.translate(256+u*step,148+(d.curve?11:0)*u*u);g.rotate(d.curve?.22*u:0);
  label(chars[i],0,0,46,55,'sans-serif',color,trim);g.restore()
 }
}
function fabric84(c,scale,away=false){
 const cv=document.createElement('canvas');cv.width=1024*scale;cv.height=512*scale;
 const g=cv.getContext('2d'),{word,num,name}=c.dataset;
 const design=uniformDesign85(c.dataset.club,+c.dataset.year,away);
 const {fabric,ink,edge,pin,sleeve:rag}=design;
 const color=design.number||ink,trim=edge;
 const dark=design.dark;
 const key=dark?'#161f34':'#fffdfa';
 const band=design.thread||ink;
 const path=(d,color,w=0)=>{let p=new Path2D(d);if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=color;g.fill(p)}};
 function label(str,x,y,size,width,face,ink,outline){
  g.save();g.translate(x,y);g.font='900 '+size+'px '+face;g.textAlign='center';g.lineJoin='round';
  g.lineWidth=5.2;g.strokeStyle='#03112355';g.strokeText(str,1,2,width);
  g.lineWidth=4;g.strokeStyle=key;g.strokeText(str,0,0,width);
  g.lineWidth=2.5;g.strokeStyle=outline;g.strokeText(str,0,0,width);
  g.fillStyle=ink;g.fillText(str,0,0,width);g.restore()
 }
 const numbers=[
  'M9 0H39L48 9V63L39 72H9L0 63V9ZM15 13V59H33V13Z',
  'M3 12L18 0H32V59H44V72H4V59H17V17L3 25Z',
  'M0 9L9 0H39L48 9V31L15 53V59H33V52H48V72H0V46L33 24V13H15V22H0Z',
  'M0 9L9 0H39L48 9V30L42 36L48 42V63L39 72H9L0 63V51H15V59H33V43H15V30H33V13H15V21H0Z',
  'M23 0H42V43H48V56H42V72H27V56H0V41ZM27 18L13 43H27Z',
  'M0 0H47V13H15V28H39L48 37V63L39 72H9L0 63V52H15V59H33V41H0Z',
  'M9 0H39L48 9V21H33V13H15V29H39L48 38V63L39 72H9L0 63V9ZM15 42V59H33V42Z',
  'M0 0H48V13L24 72H8L32 13H15V23H0Z',
  'M9 0H39L48 9V30L42 36L48 42V63L39 72H9L0 63V42L6 36L0 30V9ZM15 13V30H33V13ZM15 42V59H33V42Z',
  'M9 0H39L48 9V63L39 72H9L0 63V51H15V59H33V43H9L0 34V9ZM15 13V30H33V13Z'
 ];
 function varsity(x,y,s,numberInk=color){
  const digits=String(num);
  if(!/^\d{1,2}$/.test(digits)){label(digits,x,y+20,56,94,'Arial',color,trim);return}
  if(design.digits!=='square')return number87(g,design,digits,x,y,s*72,numberInk);
  g.save();g.translate(x,y);g.scale(s,s);g.translate(digits.length===2?-52:-24,-36);
  g.lineJoin='round';
  for(let char of digits){
   let p=new Path2D(numbers[char]);
   g.save();g.translate(.9,1.7);g.strokeStyle='#13213885';g.lineWidth=5;g.stroke(p);g.restore();
   g.strokeStyle=key;g.lineWidth=5;g.stroke(p);
   g.strokeStyle=trim;g.lineWidth=3.2;g.stroke(p);
   g.fillStyle=numberInk;g.fill(p,'evenodd');
   g.save();g.clip(p,'evenodd');
   g.strokeStyle='#ffffff36';g.lineWidth=1;g.setLineDash([1.4,1.1]);g.stroke(p);
   for(let i=-70;i<48;i+=1.5)path('M'+i+' 0l72 72','#ffffff19',.42);
   g.restore();g.translate(56,0)
  }
  g.restore()
 }
 function stitch(d,ink='#14273f65'){
  g.save();g.setLineDash([3.5,2.5]);path(d,ink,1.2);g.restore()
 }
 function circle(x,y,r,ink){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=ink;g.fill()
 }
 // The weave is a repeated tiny tile rather than a per-frame texture pass.
 const weave=document.createElement('canvas');weave.width=weave.height=6;
 const tile=weave.getContext('2d');
 tile.fillStyle='#12203525';tile.fillRect(0,0,1.5,2);tile.fillRect(3,3,1.5,2);
 tile.fillStyle='#ffffff78';tile.fillRect(0,2,1.5,1);tile.fillRect(3,5,1.5,1);
 const cloth=g.createPattern(weave,'repeat');
 g.scale(scale,scale);
 for(let side=0;side<2;side++){
  g.save();g.translate(side*512,0);
  g.fillStyle=fabric;g.fillRect(0,0,512,512);
  if(pin)for(let x=256-pin*11;x<512;x+=pin)path('M'+x+' 0q-3 225 0 512',design.pinInk,1.65);
  if(design.chevron){
   const v=side?'M0 243L256 371L512 243V512H0Z':'M113 215H122L221 472H291L390 215H399V512H113Z';
   path(v,'#ce102f');
   if(side)path('M111 297L256 371 401 297',away?'#fefefe':'#191a1f',15)
  }
  for(let flip=0;flip<2;flip++){
   g.save();if(flip){g.translate(512,0);g.scale(-1,1)}
   if(rag)path('M0 0H211 Q137 98 124 206 L99 247H0Z',rag);
   if(design.shoulder){
    path('M197 27Q119 45 42 103',design.shoulder,4);
    path('M197 36Q119 54 44 112',design.shoulder,3)
   }
   if(design.panel){
    path('M108 165Q152 208 143 475H114V170Z',design.panel);
    if(design.sideBars)for(let x of [132,136,140])path('M'+x+' 222q8 122 3 247',fabric,1.65);
    if(design.art==='lions'){
     const dye=g.createLinearGradient(0,190,0,449);
     dye.addColorStop(0,'#538bbc00');dye.addColorStop(1,away?'#114d9c':'#1764b3');
     path('M110 188L152 195L166 480H110Z',dye)
    }
   }
   sleeve87(g,design,flip,side);
   let seam=rag?'M211 0 Q137 98 124 206':'M110 53 Q141 115 124 206';
   path(seam,'#15285638',5);path(seam,'#ffffffa5',2);stitch(seam);
   path('M122 204 Q143 227 132 464','#0611282b',6);
   stitch('M125 204 Q146 227 135 464');
   const cuffs=design.cuffs;
   for(let [y,w,v] of cuffs)path('M0 '+y+'l105 53',v,w);
   stitch('M0 182l100 51');stitch('M0 174l100 51','#ffffff87');
   path('M197 32Q171 56 106 65','#14192a33',3);stitch('M197 36Q171 60 106 69');
   g.restore()
  }
  let grad=g.createLinearGradient(18,20,494,48);
  for(let [x,v] of [[0,'#12234462'],[.11,'#ffffff0f'],[.19,'#192d4524'],[.24,'#0e1c383e'],[.27,'#13284b18'],[.43,'#fcfcff05'],[.54,'#ffffff13'],[.69,'#0713260c'],[.76,'#07132638'],[.83,'#04102719'],[.905,'#ffffff12'],[1,'#11274c65']])grad.addColorStop(x,v);
  g.fillStyle=grad;g.fillRect(0,0,512,512);
  g.save();g.globalAlpha=dark?.42:.92;g.fillStyle=cloth;g.fillRect(0,0,512,512);g.restore();
  path('M116 438Q248 502 396 438','#19284050',4);
  path('M116 441Q248 505 396 441','#ffffff85',1.6);
  stitch('M116 434Q248 498 396 434');stitch('M116 447Q248 511 396 447');
  if(side){
   for(let [w,col] of design.collar)path('M190 19Q256 114 322 19',col,w);
   stitch('M190 35Q256 129 322 35');
   path('M123 93Q256 87 389 93','#13254322',2);stitch('M123 96Q256 90 389 96');
   if(design.team==='SS'&&design.year>=2024){
    g.fillStyle='#f8f8f8';g.fillRect(226,71,60,18);
    g.textAlign='center';g.font='900 12px sans-serif';g.fillStyle='#164986';g.fillText('삼성카드',256,85,55)
   }else if(design.team==='HT'&&design.year>=2023){
    g.textAlign='center';g.font='900 11px Arial';g.fillStyle=color;g.fillText('I A B',256,78,36);
    g.font='700 7px Arial';g.fillText('S T U D I O',256,87,42)
   }
   nameplate87(g,design,name||word,label,color,design.edge);
   // Keep the lower digit corners clear of KIA's rising back stripe.
   if(design.chevron)varsity(256,249,1.73);
   else varsity(256,259,1.88)
  }else{
   const collar='M197 12Q198 71 256 101Q314 71 315 12';
   path(collar+'Z',dark?'#0c1527':'#c3c7d1');
   path('M199 10Q256 101 313 10',dark?'#12213c':'#e7edf6',13);
   path('M240 59H272L270 78H242Z',dark?'#f3f3ed':'#314054');
   path('M246 65H266M249 69H263',dark?'#1f2e3a':'#ddd',2);
   for(let [w,tone] of [[20,'#071d3a36'],[17,fabric],...design.collar])path(collar,tone,w);
   stitch('M183 14Q186 73 256 115Q327 77 329 14');
   path('M257 101V490','#0813224d',22);path('M256 99V490',fabric,20);
   for(let x of [246,266]){
    path('M'+x+' 99V500',design.piping?band:'#18233f1c',design.piping?3.4:1.5);
    stitch('M'+(x<256?249:263)+' 110V500',dark?'#ffffff50':'#21345240')
   }
   for(let y=115;y<462;y+=57){
    circle(257,y+1,5.7,'#12182257');circle(256,y,5,dark?'#ffffff60':'#b3bdc9');
    circle(255.4,y-.7,4.4,dark?fabric:'#fff');circle(256,y,2.5,dark?'#ffffff29':'#cbd2d9');
    for(let i of [-1.3,1.3])circle(256+i,y,.75,dark?'#0c1220':'#3d4e60')
   }
   details87(g,design);
   chest87(g,design);
   path('M256 140V225','#09132530',1.5);
   path('M258 140V225','#ffffff3a',1);
   if(design.front)varsity(design.numberLeft?184:325,262,.69,design.frontNumber)
  }
  for(let [x,y,dx,w] of [[138,238,16,31],[169,275,22,44],[219,320,-8,23],[286,291,11,30],[342,255,-23,41],[369,199,-13,24]]){
   let f=g.createLinearGradient(x,480,x+w,480-dx*w/(480-y));
   f.addColorStop(0,'#0a215400');f.addColorStop(.42,dark?'#03091a3e':'#0a215422');f.addColorStop(.78,dark?'#ffffff16':'#ffffff54');f.addColorStop(1,'#ffffff00');
   path('M'+x+' 480 Q'+(x+dx)+' 365 '+(x+dx+w/2)+' '+y+' Q'+(x+w+dx)+' 395 '+(x+w)+' 480Z',f)
  }
  if(!side){
   for(let [x,inks] of [[3,[fabric,design.panel||fabric,fabric]],[59,['#627389','#152132','#637282']]]){
    const f=g.createLinearGradient(x,0,x+50,0);
    inks.forEach((ink,i)=>f.addColorStop(i*.5,ink));
    g.fillStyle=f;g.fillRect(x,260,50,242);
    g.save();g.globalAlpha=.18;g.fillStyle=cloth;g.fillRect(x,260,50,242);g.restore()
   }
   path('M28 260V500','#1e283943',2.8);stitch('M24 260V500');stitch('M32 260V500');
   path('M3 458H53','#293f625c',2);stitch('M3 462H53')
  }
  g.restore()
 }
 return cv
}
