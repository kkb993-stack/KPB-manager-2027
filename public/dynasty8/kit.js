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
  let collar=smooth((y-.58-1.2*w)/.039)*smooth(x/.24);
  let fold=(.45+.55*Math.min(1,1.4*w+.85*Math.max(0,-y)));
  // The lower half hangs free. Shoulder tension and the curved armholes
  // produce diagonal folds while keeping the chest mark comparatively flat.
  let front=.049+(.189-.037*smooth((y+.73)/.35))*Math.max(0,1-3.21*x*x);
  const pivot=y+1.15*w-.652;
  const armpit=.024*smooth((w-.462)/.135)*(smooth(pivot/.066)-.72*smooth((pivot+.09)/.071));
  const crease=.018*smooth((w-.36)/.168)*Math.sin(20*y+12*w+2*x)*smooth((y+.37)/.24);
  const drape=(.012*Math.cos(20*x+6*y*x+2.4*y*y)+.005*Math.sin(44*x-3*y+2*Math.sin(4*y)))*(.64+.37*smooth((y+.67)/.44));
  const sleeve=.062*smooth((w-.703)/.148)*smooth((y-.29+.56*(w-.68))/.235);
  return front+fold*drape+armpit+crease+sleeve+.014*collar+.006*smooth(x/.041)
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
  const x=u*(.53-.025*Math.sin(v*3.87)+.009*v);
  let w=Math.abs(x);
  const neck=.793+.137*Math.pow(Math.min(1,w/.214),2);
  const shoulder=.928-.45*(w-.214)-.15*(w-.214)**2;
  const y=j<=12?Math.min(neck,shoulder)*(1-j/12)+.13*j/12:
   .13-v*(1.055-.106*u*u)+.008*v*Math.sin(18*x);
  return [x,y]
 });
 function sleeve(side){
  let top=body[0][44].y;
  let g=grid(13,12,(i,j)=>{
   let u=i/13,v=j/12;
   // Share the first column with the exact positions of the torso.
   let x=.53+(.338-.224*v)*u;
   let y=(1-v)*(top-(top-.137)*u**1.55)+v*(.13-.128*u);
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
  const inside=y<-.78||(w>.643&&y<.138)||(w<.217&&y>.74);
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
  c.dataset.face90=rear?'back':'front';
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
 sideLabel(c.dataset.face90==='back'||wrap.closest('.spot')?.dataset.event==='HALL OF FAME');
 try{gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})}catch(e){}
 const {vertices,indices,rim}=uniform84();
 let texCanvas;
 function bitmap(){return texCanvas??=fabric84(c,px>512?2:1,roadKit85)}
 function flat(){
  wrap.classList.remove('is3d');
  const v=c.cloneNode(false);
  v.style.cursor='pointer';
  v.title='누르면 앞뒤 전환';
  const k=v.getContext('2d');
  if(!k){flip.hidden=venue.hidden=true;redrawKit85.delete(venue);return}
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
  light=vec3(.575,.581,.616)+vec3(.46,.46,.45)*key+vec3(.12,.127,.142)*fill+.085*rim+.048*satin;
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
  if(year<=2007){
   const cobalt='#1545a5',contrast=away?white:cobalt;
   return make('oldLions',cobalt,cobalt,{
    pullover:true,front:false,pin:away?0:21,pinInk:'#1a263ec4',
    shoulder:contrast,collar:[[15,cobalt],[10,white],[4,cobalt]],
    edge:away?cobalt:white,curve:true,digits:'plain',badges:['lionPatch','','','']
   })
  }
  return make('lions',blue,blue,{
   front:false,pin:year<=2015&&!away?20:0,pinInk:'#323a4b8a',
   shoulder:year<=2015?base:null,
   panel:year>=2016&&year<2024?'#aec0ce':null,
   cuffs:year>=2016&&year<2024?[[177,7,base],[180,2,'#ca2c3e']]:[[176,3,base],[186,3,base]],
   collar:[[15,base],[10,away?blue:white],[3,year>=2016&&year<2024?'#ca2c3e':base]],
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
  if(year>=2010)return make(away?'bearCircle':'doosan',red,navy,{
   piping:true,thread:away?white:navy,cuffs:[[177,5,away?white:navy]],
   edge:away?red:navy,digits:'square',number:away?white:red,rearName:away?white:navy,curve:true,
   front:away,numberLeft:away,partners:year>=2016?['',year>=2018?'T Station':'Hankook']:null,
   badges:['bearCircle','','DOOSAN','']
  });
  if(year>=2002)return make('bearPocket',navy,navy,{
   piping:true,thread:away?white:navy,cuffs:[[176,4,away?white:navy]],
   digits:'plain',numberLeft:true,curve:true,badges:['bearOval','','DOOSAN','']
  });
  return make('bearCrescent',navy,navy,{
   pullover:true,front:false,digits:'plain',curve:true,collar:[[8,away?white:navy]],
   cuffs:[[171,10,away?white:navy]],badges:['DOOSAN','','mountain','']
  });
 case 'LG':return twinsCut90(make,year,away);
 case 'LT':
  if(year>=2023)return make('giants','#dc2937','#181b2d',{
   rearName:away?white:navy,numberInlay:true,
   fabric:away?'#191b2d':'#faf6e9',ink:'#d72732',edge:away?'#f3b4ae':navy,
   front:false,number:away?'#ed3442':'#cf2536',stripes:true,partners:['BNK',''],maker:'arrows',
   badges:['GIANTS','부산','롯데',''],digits:'square',curve:true
  });
  if(year>=2018)return make('scriptGiants',red,navy,{ink:red,edge:away?red:navy,number:away?white:navy,front:false,partners:['BNK','Kappa'],
   cuffs:[[181,4,red]],badges:['LOTTE','','부산','']});
  if(year<2003)return make('classicLotte',black,black,{
   pullover:true,pin:away?0:22,pinInk:'#14151dcf',digits:'plain',curve:true
  });
  if(!away)return make('busanScript',black,black,{
   pin:21,pinInk:'#14151dc7',edge:'#f0511c',rearName:black,curve:true,plainFront:true,
   maker:year>=2010&&year<=2013?'bars':null,
   badges:year===2003?['busanMark','','lotteTag','']:[year===2008?'busan08':'busanPatch','','','']
  });
  if(year===2003)return make('classicLotte',black,black,{
   ink:'#f0511c',number:white,rearName:white,edge:'#f0511c',curve:true,frontNumber:'#f0511c',frontEdge:white,
   piping:true,yokePiping:true,thread:white,cuffs:[[178,9,white],[185,5,'#f0511c']],
   badges:['busanMark','','busanGreen','']
  });
  if(year<2009)return make('blackG',black,black,{
   ink:'#f0511c',number:year<2007?white:'#f0511c',edge:year<2007?'#f0511c':white,
   rearName:white,frontNumber:white,numberLeft:true,
   piping:true,yokePiping:true,thread:white,curve:true,cuffs:[[178,9,white],[185,5,'#f0511c']],
   badges:[year===2008?'busan08':'busanPatch','','','']
  });
  return make('busanRoad',black,black,{
   ink:'#f0511c',number:'#f0511c',edge:white,rearName:white,curve:true,
   piping:true,yokePiping:true,thread:'#ef481c',panel:'#ef481c',
   maker:year>=2010&&year<=2013?'bars':null,
   badges:['busanPatch','','','']
  });
 case 'HT':return tigersCut90(make,year,away);
 case 'HH':
  if(year<2007){
   const vest=year>=2005,tee=year<=2002,red='#be1330';
   return make('daejeon',red,red,{
    ink:away?white:red,edge:away?'#202030':white,number:away?white:navy,
    front:false,pullover:tee,vest,sleeve:vest?(away?'#fff':red):null,
    pin:vest&&!away?21:0,pinInk:'#c320358a',piping:!tee,thread:away?white:red,
    cuffs:tee?[[180,18,away?white:red],[180,7,navy]]:[],
    collar:tee?[[18,away?white:red],[8,navy]]:[],
    badges:null,curve:false,digits:'plain'
   })
  }
  if(year<2015)return make('wingEagles',orange,'#f45213',{
   edge:away?'#181a24':'#18181f',number:away?white:orange,front:false,
   sideFlash:away?'#20232b':'#f35516',curve:true,digits:'square'
  });
  if(year<2025){
   const road=away&&year>=2023;
   return make(road?'eagleCap':'oldEagles',black,gray,{
    ink:'#332320',edge:orange,number:away?black:orange,front:road,numberLeft:road,
    curve:true,digits:'square',pin:road?22:0,pinInk:'#1318264f',piping:road,thread:'#242637',
    cuffs:[[182,5,road?black:orange]],collar:[[5,road?black:orange]],
    partners:['한화생명','Hanwha'],badges:['EAGLES','한화','한화생명','']
   })
  }
  return make(away?'roadEagles':'eagles',orange,gray,{
   fabric:away?'#adb4c1':white,
   ink:away?'#22212c':'#f56016',edge:away?white:'#fff5e3',number:navy,frontNumber:away?orange:navy,
   pin:away?21:0,pinInk:'#11192683',partners:['한화생명','한화'],badges:['한화생명','한화','한화생명','한화솔루션'],
   curve:true,digits:'plain'
  });
 case 'SK':{
  if(year<2006){
   const early=year===2002||year===2003;
   const blue='#152269',contrast=away?white:blue;
   return make(early?'earlySK':'blueWyverns',blue,blue,{
    pullover:early,front:false,piping:!early,thread:contrast,yokePiping:!early,
    cuffs:[[181,4,contrast]],collar:early?[[15,blue],[10,white],[4,blue]]:[],
    badges:['skPatch','','skPatch',''],curve:true,digits:'plain'
   })
  }
  if(year<2021)return make('wyverns',white,year<2015?'#cc1426':gray,{
   omitName:!away&&year>=2015&&year<=2018,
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
  const silver=year>=2012&&year<=2014,accent=silver?'#bec1c8':year>=2015&&year<2019?'#d1b681':away?'#dd6fa5':'#ac8ca9';
  if(year===2009)return make('heroes09','#941636','#600e28',{
   front:false,thread:away?'#f9bb30':'#781531',edge:away?'#600e28':white,
   curve:true,digits:'plain',badges:['','','heroes09','']
  });
  return make(year>=2019?'kiwoom':year>=2010?'nexen':'woori',wine,year<2019?'#660c28':'#541329',{
   front:false,thread:year<2010?'#c38941':trim,piping:year<=2014,
   panel:year===2015?'#c7a05d':year>=2013&&year<=2014?trim:null,
   edge:year===2018?(away?wine:white):year<2012?'#d1b681':year<2019?accent:away?'#9a2245':'#dfaeae',
   cuffs:year<2010?[[178,4,'#c38941']]:year===2018?[[179,7,trim]]:[[179,12,trim],[179,3,accent]],
   collar:year<2010?[[5,'#bf9034']]:year===2018?[[8,trim]]:[[13,trim],[5,(year>=2019||year<2012)&&!away?'#af93a2':accent]],
   partners:year>=2019?['동광제약','미래엔']:null,
   badges:year>=2019?['SGC','','미래에셋','KB라이프']:['HEROES','','서울',''],digits:'square'
  })
 }
 case 'NC':
  return make('dinos','#143b62','#0a325a',{
   fabric:year<2019?(away?'#124571':'#faf9f1'):(away?'#0a325a':white),
   piping:year<2019,yokePiping:year<2019,thread:away?'#c69f6d':'#17436d',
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
 // Slab serifs on the 2010 home lettering and the smaller road roundel.
 function bearsBlock(x,y,width,height,road){
  g.save();g.translate(x,y);g.scale(width/230,height/52);
  const glyphs=[
   'M0 0H32L42 10V21L36 26L42 31V42L32 52H0V44H4V8H0ZM15 8V22H27L30 19V11L27 8ZM15 30V44H27L30 41V33L27 30Z',
   'M45 0H85V13H76V8H60V21H75V30H60V44H76V39H85V52H45V44H49V8H45Z',
   'M88 52V44H92L106 0H121L135 44H139V52H117V44H123L121 37H105L103 44H109V52ZM107 29H119L113 10Z',
   'M142 0H172L182 10V23L176 29L183 44H187V52H168V44H171L165 32H157V44H162V52H142V44H146V8H142ZM157 8V23H168L171 20V11L168 8Z',
   'M189 10L199 0H220L230 10V15H219V11L216 8H204L201 11V18L204 21H221L230 30V42L220 52H199L189 42V37H201V41L204 44H216L219 41V33L216 30H198L189 21Z'
  ];
  g.translate(4,5);
  sew(glyphs,road?'#0c1126':white,[['#10172d',7]]);
  g.translate(-4,-5);
  sew(glyphs,road?white:'#ef1e2d',road?[[white,10],['#10172d',8],[red,6]]:[['#10172d',6]]);
  g.restore()
 }
 switch(art){
 case 'lions':{
  // A broad L with a split foot, a bowl-shaped i dot and a tapered tail
  // underneath the o. The end of the s dips into the tail.
  g.translate(9,5);g.scale(.93,1);tilt(-.146,-.078);
  const rim=year>=2024?(away?'#a8c5ff':'#85b1f0'):edge;
  sew([
   'M5 63L13 57L22 7L18 3L47 1L43 7L34 54L49 53L58 46L52 63Z',
   'M60 63L65 57L71 24L68 20L91 18L83 57L87 63ZM74 8Q75 0 85 0Q96 0 92 9Q90 15 81 15Q72 15 74 8Z',
   'M94 50L97 33Q100 17 124 17Q148 17 145 33L141 50Q138 65 115 65Q91 65 94 50ZM112 52Q111 58 117 58Q122 58 124 52L129 30Q130 24 124 24Q118 24 117 30Z',
   'M144 63L150 56L156 24L152 19L175 18L174 23Q183 16 192 17Q204 17 201 30L195 56L199 62H176L183 29Q184 23 174 31L169 56L172 63Z',
   'M237 32L227 30Q228 20 220 24Q214 27 225 37Q245 57 226 69Q220 73 209 67Q195 59 202 48L212 51Q211 61 217 61Q227 60 212 45Q198 31 210 21Q221 13 240 20Z',
   'M5 79Q73 63 198 66L204 71Q92 71 40 97Q29 88 5 88Z'
  ],ink,[['#05183944',5.4],[rim,3.5],[fabric,1.35]]);
  label('SAMSUNG',52,-6,14,78,ink);
  break
 }
 case 'twins':
  g.translate(8,6);g.scale(.92,.92);
  // The W has two pointed feet. The S terminates in diagonal cuts.
  sew([
   'M4 13H49V24H34V70L19 74V24H4Z',
   'M53 12H67V53L75 59L82 53V12H96V53L104 59L112 53V12H125V58L104 73L89 62L75 73L53 58Z',
   'M131 12H145V68H131Z',
   'M152 12H168L186 41V12H197V71L185 69L166 38V68H152Z',
   'M204 12H243V24H218V28L243 49V75L204 70V57L230 60V56L204 35Z'
  ],ink,[[edge,3.6]]);
  label('LG',213,2,31,45,away&&d.dark?'#babac1':'#72737a');
  break;
 case 'giants':
  g.translate(12,-3);g.scale(.90,1.05);tilt(-.012,-.13);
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
  g.translate(11,10);g.scale(.91,.98);tilt(-.096,-.108);
  sew([
   'M2 11Q16 0 39 0Q65 0 64 16L61 43Q60 65 19 64H5L17 54L20 18L36 14L32 54Q45 52 46 44L49 18Q50 3 7 20Z',
   'M69 24L86 17L84 62H68Z',
   'M92 28Q107 17 136 18L134 62H119L121 29L108 32L107 62H91Z',
   'M143 32Q143 15 189 18L187 48Q186 63 141 63ZM157 51Q171 51 171 45L173 29Q159 29 159 34Z',
   'M198 25Q203 18 239 18L233 27Q190 29 219 35Q244 38 235 54Q230 64 191 63L197 53Q237 51 211 46Q188 43 198 25Z'
  ],ink,[['#19273c',6.4],['#c49c67',4.8],[away?'#d7c9ab':'#88a7c9',1.8]]);
  // The NC monogram sits on the rising baseline above the S.
  fill('M178 9V-8L186-13H197L207-5V-13H237L233-6H221V3H236L232 10H211L197-2V9H190V-6H187V9Z',ink);
  break;
 case 'wiz':
  g.translate(15,7);g.scale(.88,.95);tilt(-.11,-.205);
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
 case 'tigers':case 'kiaSlab':case 'kiaRoad':
  tigerLetters90(g,d,sew,label);break;
 case 'kiwoom':{
  g.translate(13,0);g.scale(.86,.93);tilt(-.055,-.36);
  const rim=away?'#ac3857':'#f3b8bb';
  sew([
   'M5 20L22 16V36L38 16H60L34 40L61 70L38 73L22 52V75L4 79V50L0 46L4 43Z',
   'M62 17H77V66H62Z',
   'M83 17H97L98 43L105 28H115L119 43L124 17H137L123 66H110L106 52L100 66H84Z',
   'M137 24L143 17H169L172 24V61L167 66H140L137 62ZM150 29V54H159V29Z',
   'M175 24L181 17H207L210 24V61L205 66H178L175 62ZM188 29V54H197V29Z',
   'M214 17H227L234 34L240 17H252L253 66H240V44L234 58L227 44V66H214Z'
  ],ink,[['#310a2380',5],[rim,3]]);
  break
 }
 case 'landers':{
  g.translate(10,1);g.scale(.91,.99);tilt(-.086,-.13);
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
  fill('M191 71L196 65L200 71L208 71L199 74L198 81L194 74L187 72Z','#124747');
  break
 }
 case 'bears':
  g.translate(11,0);g.scale(.902,1.06);tilt(-.075,.006);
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
  g.translate(180,31);g.scale(.395,.47);g.translate(-120,-40);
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
  g.translate(11,0);g.scale(.895,.937);tilt(-.176,-.105);
  // The second bowl of E and the dropped loop of g are open brush strokes.
  sew([
   'M2 27C-10 -3 45 -2 70 -10L68 12Q59 4 44 7L33 35L57 27L54 36L30 44L23 63L63 46L58 60L2 83L9 71L28 9Q0 13 12 29Z',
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
   let x=(i-2.5)*37;
   g.save();g.translate(104+x,3+x*x*.0014);
   g.transform(.85,x*.0028,0,1.18,0,0);
   fill(chestLetters85[c],ink);g.restore()
  }
  break;
 case 'unicorns':
  g.translate(8,-1);g.scale(.92,1);tilt(.018,-.06);
  sew([
   'M3 5L21 9L19 50Q18 83 38 68L31 60L33 8L49 5L48 53C82 104 -1 112 4 54Z',
   'M57 26L70 22V27Q91 11 89 37L88 62H75V36Q75 31 70 35V61H56Z',
   'M94 25L107 22L106 62H94ZM94 13Q100 5 107 13Q106 23 95 19Z',
   'M135 36Q123 24 123 45Q124 61 136 46L138 57C113 80 99 28 123 22Q135 20 139 27Z',
   'M142 33C148 13 172 19 170 38L169 50C168 67 141 69 140 50ZM153 37Q157 24 158 38V49Q155 57 153 49Z',
   'M174 24L185 22L186 27L198 20L197 33L187 36V62H173Z',
   'M201 25L211 22V26Q231 10 229 39L228 62H216V37Q216 30 211 35V62H200Z',
   'M255 35Q241 26 245 36Q265 53 246 63Q235 64 231 58L234 48Q249 60 243 49Q222 34 239 23Q247 19 258 26Z'
  ],ink,[[black,8],['#006140',5]]);
  label('HYUNDAI',190,8,16,89,away?'#8cb857':'#087556');
  break;
  case 'oldWiz':
  tilt(-.04,-.06);
  g.translate(10,0);g.scale(.89,1.03);
  sew(['M0 0L26 2L23 31L49 15L63 15L34 36L69 71L44 73L22 48L21 68L4 72L7 11Z',
   'M66 13L86 6L85 21L101 23L95 34H84L85 53L95 64L69 60L68 36L59 34L61 25L68 24Z',
   'M100 22L120 23L126 51L136 26L149 25L156 47L164 25L180 24L166 61L146 59L140 43L134 59L113 58Z',
   'M184 27L199 25L198 60L183 61ZM182 11L194 4L201 17L187 22Z',
   'M203 26L238 21L239 32L219 52L244 52L236 64L200 60V51L220 34H202Z'],
   '#da152b',[[away?'#cac8c6':'#151a21',5]]);
  fill('M27 83L63 66L232 66Q166 57 52 64Z',away?white:black);break;
 case 'archLetters':
  for(const [i,c] of Array.from(d.mark).entries()){
   const u=i-(d.mark.length-1)/2,x=u*(215/d.mark.length);
   g.save();g.translate(120+x,12+x*x*.0016);g.rotate(x*.002);
   g.scale(184/(36*d.mark.length),.96);
   g.translate(-18,0);sew([chestLetters85[c]],ink,[[edge,4]]);g.restore()
  }
  break;
 case 'seoulPocket':case 'oldTwins':
  twinsLetters90(g,d,sew,label);break;
 case 'blueWyverns':
 case 'earlySK':{
  const early=art==='earlySK';
  if(early||year>=2004){
   g.save();
   if(early){g.translate(56,-21);g.scale(1.18,1.21)}
   else{g.translate(171,-7);g.scale(.53,.54)}
   sew([
    'M48 0V12H18Q11 12 16 17H34Q53 17 50 33Q48 46 34 46H0V34H31Q38 34 34 29H16Q-2 29 1 13Q3 0 18 0Z',
    'M54 0H68V19L81 0H99L82 22L101 46H82L68 26V46H54Z'
   ],early&&!away?'#e21336':ink);
   g.restore()
  }
  if(early){g.translate(49,42);g.scale(.67,.62)}
  else g.translate(1,1);
  // Continuous y descender runs below the small letters.
  sew([
   'M0 15Q2 -4 13 1Q26 4 21 45L30 31Q21 -3 37 1Q50 5 38 30L41 42Q53 26 51 6L61 0Q66 22 36 64L31 41L12 69L13 30Q15 0 5 18Z M34 23Q40 8 35 8Q31 8 34 23Z',
   'M54 31Q70 18 67 32L60 51Q59 57 73 44L80 24H90L76 62Q135 57 210 71L212 76Q131 64 74 68Q65 94 39 88Q20 71 65 63L69 53Q43 71 51 49L58 32Z M62 69Q41 73 44 80Q54 87 62 69Z',
   'M97 24H108L99 50Q98 60 112 41Q117 33 114 26L124 22Q126 35 110 51Q81 73 90 43Z',
   'M129 46Q121 63 141 46L144 50Q115 76 117 48Q124 20 142 24Q156 32 129 46Z M130 41Q146 30 138 30Q134 30 130 41Z',
   'M154 25H164L161 34Q171 20 179 26L174 36Q163 31 158 45L151 60H141Z',
   'M182 27H192L190 32Q211 19 210 34L200 56L209 52L207 58Q184 73 191 53L199 36Q187 36 178 63L167 61Z',
   'M237 42L228 41Q231 33 224 36Q220 39 228 48Q243 71 217 66Q200 64 212 51L220 54Q214 61 222 61Q228 60 218 49Q203 28 228 30Q242 32 237 42Z'
  ],ink);
  break }
 case 'oldTigers':
  label('KIA',191,-1,18,49,ink);
  if(year>=2012)label('ZETT',54,-1,15,47,ink);
  {
   g.translate(11,6);g.scale(.84,1);tilt(-.035,-.12);
   sew(['M-2 10L105 1L100 -4L119 -4L104 12L100 7L85 20L59 22L57 71L30 80L36 23L14 27L16 42Z',
    'M72 28L92 21V62L71 63ZM74 14L93 12L91 18L73 23Z',
    'M132 23L150 19L144 68Q136 82 102 80L97 69Q126 72 126 59Q92 70 97 38Q107 12 132 23ZM117 43Q119 30 131 34L128 47Q113 57 117 43Z',
    'M158 56Q141 25 170 21Q199 18 195 44L166 45Q168 52 187 47L185 57Q164 65 158 56ZM167 37H180Q178 25 167 37Z',
    'M201 22H215L218 26L228 21L225 36L215 37L210 59H194Z',
    'M263 24L257 35Q240 27 241 35Q268 44 253 58Q239 68 219 58L226 48Q242 58 242 49Q211 36 234 24Q246 18 263 24Z'
   ],ink,[['#121925',11],[away?'#ac0f25':'#fff',5]])
  }
  break;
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
  g.translate(158,-7);g.rotate(-.08);
  sew(['M76 4V22Q28 8 22 40Q19 72 54 60V46H42V29H81V45H75V72Q-3 99 2 39Q10 -8 76 4Z'],ink,[[white,7],[fabric,3]]);
  break;
 case 'busanRoad':
  label('LOTTE',193,4,16,66,white);
  g.translate(8,2);g.scale(.95,.92);
  sew([
   'M36 34H23Q23 23 18 23Q12 23 12 45T18 66Q24 66 24 52H18V41H36V76H28L27 71Q23 77 14 77Q-1 77 0 45Q0 12 18 12Q36 12 36 34Z',
   'M41 13H53V76H41Z',
   'M57 76L69 13H85L97 76H84L82 62H71L69 76ZM73 51H81L77 29Z',
   'M101 76V13H114L127 49V13H138V76H126L112 39V76Z',
   'M144 13H186V25H171V76H159V25H144Z',
   'M231 32H219Q219 22 212 22Q205 22 205 29C205 41 232 35 232 57Q232 77 212 77Q191 77 191 55H204Q204 66 212 66Q219 66 219 59C219 45 192 53 192 31Q192 12 212 12Q231 12 231 32Z'
  ],ink,[[white,4]]);
  break;
 case 'busanScript':
  if(year>=2009)label('LOTTE',190,-4,16,66,ink);
  g.translate(5,3);g.scale(.94,1);tilt(-.076,-.08);
  sew([
   'M9 68Q56 60 209 61Q226 61 225 53Q225 48 217 46L219 39Q242 41 238 58Q236 71 208 71Q43 70 20 91L2 70Z',
   'M65 14Q49 -8 20 26Q0 52 25 48L42 37L26 38L36 30L68 26L55 36Q47 73 12 75Q-4 75 3 63Q11 66 24 61L36 49Q-8 70 3 34Q19 -5 57 0Q77 1 65 14Z',
   'M64 28L82 23L73 47L87 40L86 47Q54 68 60 47L68 31Z M74 15Q79 8 86 14Q89 22 78 22Q70 22 74 15Z',
   'M111 27L124 24L116 46L130 39L126 48Q107 64 103 52Q77 66 84 42Q94 19 111 27ZM108 33Q103 28 95 43Q92 56 106 42Z',
   'M130 25H142L140 31Q165 16 159 34L153 47L167 41L164 50Q135 64 141 47L147 34Q139 37 133 54H120Z',
   'M163 24H170L176 12L189 11L183 24H193L187 32H180Q164 58 190 39L191 47Q157 70 163 43L167 32H160Z',
   'M219 32L209 36Q214 25 202 30Q198 34 209 41Q225 55 198 56Q177 55 192 40L201 44Q193 52 204 49Q206 48 194 38Q181 23 206 21Q221 20 219 32Z'
  ],ink,[[ink,11],[edge,6]]);
  break;
 case 'classicLotte':{
  if(year===2003){
   sew([
    'M0 8H15V49H42V61H0Z',
    'M45 34C45 -4 97 -4 97 34C97 72 45 72 45 34ZM60 34C60 55 82 55 82 34C82 13 60 13 60 34Z',
    'M98 8H142V21H127V61H113V21H98Z',
    'M146 8H190V21H175V61H161V21H146Z',
    'M195 8H237V20H210V28H233V40H210V49H238V61H195Z'
   ],ink,[[white,4],[fabric,1.6]]);
   break
  }
  const letters=[
   'M0 0H25V9H20V39H33V31H43V49H0V40H5V9H0Z',
   'M0 24Q0 0 23 0T46 24Q46 50 23 50T0 24ZM15 24Q15 41 23 41T31 24Q31 9 23 9T15 24Z',
   'M0 0H43V16H34V9H29V40H34V49H9V40H14V9H9V16H0Z',
   'M0 0H43V16H34V9H29V40H34V49H9V40H14V9H9V16H0Z',
   'M0 0H43V15H33V9H19V20H32V29H19V40H34V34H44V49H0V40H5V9H0Z'
  ];
  for(let i=0;i<5;i++){
   const n=i-2;
   g.save();g.translate(120+n*48,27+4.5*n*n);g.rotate(.18*n);g.translate(-22,-25);
   sew([letters[i]],ink);
   g.restore()
  }
  break }
 case 'scriptGiants':
  tilt(-.095,-.12);g.font='bold italic 81px Georgia,serif';g.lineWidth=7;g.strokeStyle=white;
  g.strokeText('Giants',0,58,235);g.fillStyle=ink;g.fillText('Giants',0,58,235);
  sew(['M13 89Q41 63 227 65L219 71Q62 72 34 92Z'],ink,[[white,4]]);break;
 case 'bearCrescent':
 case 'bearPocket':{
  // In 2002 the crescent shrank to a chest patch. Retain the tapered
  // wing and the rising baseline of the five yellow letters in both.
  const full=art==='bearCrescent',gold='#ffda55',navy='#0e1932';
  if(full){
   sew(['M0 10C6 -1 80 55 120 55C157 55 227 -3 238 10C244 17 210 42 173 80Q119 136 67 80C41 54 -5 19 0 10Z'],ink);
   g.translate(120,16)
  }else{
   g.translate(138,20);g.scale(.82,.85);
   sew(['M-8 9Q0 5 54 31Q90 22 123 3Q128 5 125 10L82 56Q54 88 27 55L-8 15Z'],ink);
  }
  g.transform(1,-.034,-.092,1,0,0);
  label('DOOSAN',42,2,14,72,ink);
  const outlines=away?[[navy,8],[gold,4.5]]:[[navy,5]];
  sew([
   'M2 6H20Q36 7 26 24Q36 40 18 46L0 49ZM13 14L12 23Q23 18 16 14ZM12 30L11 38Q22 36 17 29Z',
   'M30 6H54L52 14H41L40 19H50L48 27H39L38 33L49 31L47 39L26 44Z',
   'M45 39L59 6H72L74 33L64 35V31L56 32L54 37ZM59 25L64 24L63 14Z',
   'M72 33L77 6H92Q106 7 95 20L99 29L89 30L85 22L82 32ZM85 12L84 18Q95 17 90 12Z',
   'M115 13Q105 13 112 17Q120 28 98 29L99 23Q108 22 102 18Q94 5 118 6Z'
  ],away?navy:gold,outlines);
  break
 }
 case 'bearCircle':{
  // The Seoul roundel worn on the road predates the new shield.
  const navy='#10192f';
  g.translate(186,40);g.scale(.81,.81);
  for(const [r,c] of [[54,white],[52,navy],[41,red],[39,white]]){
   g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fillStyle=c;g.fill()
  }
  label('DOOSAN',0,-20,12,50,navy);
  bearsBlock(-62,-15,124,28,true);
  label('SEOUL',0,30,11,34,navy);
  break
 }
 case 'doosan':
  bearsBlock(7,12,226,53,false);
  g.transform(1,0,-.26,1,0,0);
  label('DOOSAN',53,3,18,89,'#10192f');break;
 case 'heroes09':{
  const outline='#740d30';
  g.translate(12,-3);g.scale(.93,1);tilt(-.078);
  const H='M2 54H9L15 30L8 31L11 23H17L20 10Q26 -12 65 -10Q44 -4 41 13L39 21L64 20L68 13L84 13L73 58Q70 77 44 81Q52 73 55 61L62 29L37 30L31 53L37 52L35 60L0 62Z';
  const sweep='M78 61L230 59L222 69L73 71Z';
  sew([H,sweep],white,[[outline,13],['#987450',5],['#efca78',2.3]]);
  g.font='italic 900 68px Georgia,serif';g.textAlign='left';
  for(const [tone,width] of [[outline,12],['#987450',5],['#efca78',2.2]]){
   g.strokeStyle=tone;g.lineWidth=width;g.strokeText('eroes',76,52,149)
  }
  g.fillStyle=white;g.fillText('eroes',76,52,149);
  break
 }
 case 'woori':
  sew(['M3 18Q117 -18 237 18V69Q213 62 187 59V80Q116 72 54 80V58Q32 59 3 67Z'],'#6a1932',[[black,3]]);
  sew(['M8 17L27 14L31 38L36 14L47 13L55 36L59 10H75L62 51L49 52L43 36L39 53L26 55Z',
   'M76 50Q56 4 105 8Q134 3 145 13Q177 23 153 52L139 51Q152 19 127 20Q109 19 117 50L101 50Q113 17 89 20Q74 22 91 51Z',
   'M166 13H193Q221 19 202 39L216 54H195L181 39V53H166ZM181 23V31Q204 33 194 24Z',
   'M217 18H231V58L217 55Z'],'#f6ead8',[['#bf9752',4]]);
  label('HEROES',120,71,17,110,'#e8b963');
  break;
 case 'oldLions':
  // The L is taller than the adjacent letters on the old V-neck.
  g.translate(3,2);
  sew([
   'M0 8L33 4V10L28 13V60L36 59L44 47H48L46 68L0 74V68L6 64V16L0 14Z',
   'M49 14L80 11V17L75 19V58L80 59V65L49 68V62L54 59V21L49 20Z',
   'M82 39Q82 10 108 10Q135 10 135 37Q135 64 109 64Q82 64 82 39ZM102 37Q102 56 109 56Q115 56 115 37Q115 18 109 18Q102 18 102 37Z',
   'M138 10L162 11L180 41V21L175 19V12L198 14V20L193 22V68L174 66L155 34V56L160 59V65L137 64V58L142 56V19L138 16Z',
   'M235 20V37L230 36Q222 19 215 24Q210 28 224 37Q244 51 235 65Q228 77 200 67V49L205 50Q214 67 221 62Q227 57 210 47Q193 35 200 22Q206 11 235 20Z'
  ],ink,[[ink,7.8],[fabric,4.3]]);
  break;
 case 'daejeon':{
  g.translate(12,1);g.scale(.88,.89);tilt(-.068,-.046);
  const outline=away?[[black,8]]:[[white,5]];
  sew([
   'M4 22C4 0 34 1 68 0L62 18L57 9L40 10L33 33L57 29L53 37L30 41L23 61L50 58L61 50L54 67H6L14 59L27 10Q6 12 12 21Z',
   'M92 27Q73 17 62 43Q48 81 85 60Q92 74 108 59L108 51Q92 65 106 23H95ZM73 54Q75 32 91 32Q85 54 73 54Z',
   'M138 28Q119 12 109 38Q92 75 127 61Q128 65 119 69Q96 77 101 89Q114 111 137 68L156 58V50L141 58L150 22H141ZM117 55Q123 30 136 34Q131 54 117 55ZM121 75Q111 92 108 87Q107 81 121 75Z',
   'M158 27C163 1 174 -10 184 -3C196 10 179 26 166 39Q152 73 186 48L183 55Q142 88 152 46ZM170 27Q177 -3 179 7Q181 11 170 27Z',
   'M184 52Q220 42 208 25Q190 18 178 41Q161 84 211 59L218 46Q186 66 184 52ZM186 44Q199 21 200 35Q197 42 186 44Z',
   'M207 50Q219 41 224 18H234Q231 31 239 43C253 75 217 70 206 60L214 50Q236 67 225 39L223 36L213 50Z',
   'M3 78Q94 62 251 83L239 86Q60 76 5 87Z'
  ],ink,outline);
  label('한화',191,129,32,82,away?white:black);
  break
 }
 case 'wingEagles':
  g.translate(7,0);g.scale(.94,1);tilt(-.04,-.08);
  g.font='italic 900 74px Arial';g.lineWidth=12;g.strokeStyle=black;g.strokeText('Eagles',15,62,219);
  g.lineWidth=5;g.strokeStyle=away?'#29232a':white;g.strokeText('Eagles',15,62,219);g.fillStyle=ink;g.fillText('Eagles',15,62,219);
  sew(['M0 41C-3 3 68 23 95 0L85 15L47 20L27 35L19 30Q4 29 0 41Z',
   'M20 63Q80 59 234 65Q143 68 17 77Z'],black,[[white,2]]);
  fill('M2 32Q12 14 61 16L30 20L38 29L24 24Z',white);
  label('Hanwha',198,6,18,72,away?white:black);
  break;
 case 'eagleCap':
  g.translate(184,31);g.scale(.59,.67);g.translate(-108,-47);
  sew(['M-9 50Q-6 4 101 11Q187 20 216 0Q208 23 187 36L174 60L135 94H21L53 60Q10 29 -9 50Z'],'#525461',[[black,11],['#babac1',3]]);
  fill('M13 31Q50 4 143 28L160 24L130 42L102 40L95 53L136 52L124 64H86L79 77L116 78L108 84H49L84 32L34 35Z',black);
  fill('M13 32Q28 20 60 25L36 27L42 32L26 29Z','#d6d6d9');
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
  const level=art==='giants'?116:art==='kiwoom'?134:art==='tigers'?140:art==='landers'?124:art==='dinos'?128:122;
  if(art==='doosan'||art==='bearCircle'){
   g.fillStyle='#fff';
   g.strokeStyle='#141b31';g.lineWidth=2;
   g.fillRect(159,92,24,21);g.strokeRect(159,92,24,21);
   g.fillStyle='#cb2637';g.fillRect(163,96,16,4);
   g.fillStyle='#151d34';g.fillRect(163,102,12,3);g.fillRect(163,104,4,6);
   if(right==='Hankook'){
    patch(335,119,79,'Hankook','#181b24','#fff');
    g.fillStyle='#f49722';g.fill(new Path2D('M299 114L307 110L304 118Z'))
   }else{
    for(const [r,c] of [[12,'#fff'],[11,'#d1263a'],[9,'#1c1923']]){
     g.fillStyle=c;g.beginPath();g.arc(335,104,r,0,Math.PI*2);g.fill()
    }
    type('T',335,109,13,14,'#fa823e');
    type(right,335,132,71,13)
   }
  }else if(art==='eagleCap'){
   patch(172,108,73,left,'#fff','#16181f');
   type('LIFE PLUS',328,110,76,12,'#262733')
  }else if(art==='eagles'||art==='roadEagles'||art==='oldEagles'){
   patch(175,106,63,left,'#fdfbf7','#2d2e35');
   type('Hanwha',172,128,75,15,art==='eagles'?ink:darkInk);
   if(year>=2025){
    patch(174,258,68,'한화손보','#fcfbfa','#282832');
    if(year>=2026){
     // Black shoulder insect and stepped dash above the final loop.
     g.save();g.translate(348,95);
     g.fillStyle='#101627';g.beginPath();g.ellipse(0,0,3,6,0,0,7);g.fill();
     for(const sign of [-1,1]){
      g.save();g.scale(sign,1);
      g.strokeStyle='#161827';g.lineWidth=1.9;
      g.stroke(new Path2D('M0 -3L5 -6L10 -14M1 -1L7 -3L12 -8M1 1L7 2L12 7M1 3L4 6L8 12'));g.restore()
     }
     g.restore();
     g.fillStyle='#111323';g.fill(new Path2D('M302 121H323L316 130Z'));
     type('한화',344,129,34,13,'#151827')
    }
   }else patch(174,260,72,'한화손해보험',darkInk,away?'#f7f8fc':'#fafafa');
  }else if(art==='tigers'&&year>=2021){
   if(left)patch(175,134,75,left,'#171419','#fff');
   if(year>=2023){type('I A B',175,104,48,13);type('STUDIO',175,115,48,9)}
   // Sparse strokes for the small KIA text on the upper placket.
   g.beginPath();g.moveTo(304,137);g.lineTo(307,124);g.lineTo(321,136);g.lineTo(341,123);g.lineTo(338,137);g.lineTo(361,123);g.lineTo(358,137);
   g.lineWidth=4;g.strokeStyle=darkInk;g.stroke()
  }else{
   if(art==='dinos'&&year>=2026){
    type('Reebok',174,94,56,12);
    g.fillStyle=away?'#dbaf7a':'#101c34';g.fill(new Path2D('M150 98L179 99L193 96L179 102L191 109L166 101L157 105L164 100Z'))
   }
   if(art==='landers'){
    g.save();g.translate(172,89);
    g.fillStyle=away?'#fffbf4':'#202433';
    g.fill(new Path2D('M-19 -8Q-4 -16 17 -10L21 -6L13 7L4 14L-17 2Z'));
    g.fillStyle=away?'#a71129':'#f7f7f6';
    g.fill(new Path2D('M-16 -6Q-8 -11 16 -8L14 -3L7 1L4 8L-1 4L-6 7L-9 2H-15L-9 -2L-16 -1Z'));
    g.restore()
   }
   const accent=art==='kiwoom'?ink:art==='dinos'&&!away?'#236183':darkInk;
   type(left,176,level,76,art==='landers'?12:14,art==='giants'?'#cc1b29':accent);
   type(right,337,art==='dinos'?102:level,76,art==='dinos'?12:15,accent);
   if((art==='bearPatch'&&year>=2025)||art==='bears'){
    for(const [r,c] of [[13,'#fbf7ee'],[12,'#cf2836'],[10,'#1b1822']]){
     g.fillStyle=c;g.beginPath();g.arc(176,94,r,0,Math.PI*2);g.fill()
    }
    type('T',176,100,17,16,'#ee6732')
   }
  }
 }
 // Do not attribute a real-world championship to a fictional runner-up.
 if(art==='twins'&&year===2026&&(typeof S==='undefined'||!S?.career?.some(r=>r.y===2025&&r.champ!=='LG'))){
  g.save();g.translate(322,267);
  g.fillStyle='#241d1e';g.strokeStyle='#e7c86d';g.lineWidth=1.3;
  const trophy90=new Path2D('M-27 12V-5L-12 -11L-9 -20L-12 -27L0 -33L12 -27L9 -20L12 -11L27 -5V12L0 22Z');
  g.fill(trophy90);g.stroke(trophy90);
  g.fillStyle='#363d42';g.fill(new Path2D('M-32 0L-14 -7L0 -26L13 -6L34 1L0 13Z'));
  g.fillStyle='#d1aa5b';g.fill(new Path2D('M-16 -6L-23 -22L-9 -15L0 -29L10 -15L22 -22L17 -5Z'));
  type('CHAMPIONS',0,4,52,10,'#f6e3b2');g.restore()
 }
 if(art==='wiz')type(year>=2025?'K intelligence':'kt',329,241,84,12,dark?'#e1e5eb':'#50535e');
 if(art==='kiwoom')type('키움증권',321,231,79,18,ink);
 if(art==='lions'&&year>=2024){
  // Compact double arc on the upper chest.
  g.fillStyle=ink;
  g.fill(new Path2D('M316 99Q336 117 357 99V109Q337 118 316 109ZM316 121Q336 103 357 121V111Q336 102 316 111Z'),'evenodd')
 }
 if((art==='busanScript'||art==='busanRoad')&&(year===2012||year===2013)){
  patch(180,124,74,'NEXON','#171717','#fff')
 }
 if(maker){
  g.save();g.translate(d.team==='LG'?171:335,d.team==='LG'?123:94);
  g.fillStyle=darkInk;
  if(maker==='bars')for(let i=0;i<3;i++)g.fill(new Path2D('M'+(i*10-19)+' 8l-4 -'+(8+i*7)+' 7 -3 5 '+(11+i*7)+'Z'));
  if(maker==='arrows'){
   for(let i=0;i<3;i++)g.fill(new Path2D('M'+(i*9-16)+' -11h6l8 11 -8 11h-6l8 -11Z'));
   type('PLAY',0,20,33,8)
  }
  if(maker==='speed')g.fill(new Path2D('M-20 -2L-13 -2L-7 3L-3 2L-10 -4H-3L4 0L22 -8L-5 9L-12 8Z'));
  if(maker==='diamond90')g.fill(new Path2D('M-11 -2L0 -10L11 -2L5 -3L6 4L0 9L-6 4L-5 -3Z'));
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
 if(d.team==='HT')return tigerSleeve90(g,d,flip,side);
 if(d.team==='LG'){
  twinsSleeve90(g,d,flip,side);
  if(d.year<2008||!(flip^side)||d.year===2022||d.year===2018&&d.away)return
 }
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
 g.save();g.translate(84,149);g.rotate(.49);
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
 if(upper==='heroes09'){
  g.scale(1.07,1.07);ball(21,'#7c1236');ball(19,'#fff');ball(14,'#bfc0c4');
  g.rotate(-.08);g.font='italic 900 15px Georgia,serif';
  g.strokeStyle='#861437';g.lineWidth=4;g.strokeText('Heroes',0,4,47);
  g.fillStyle='#fff';g.fillText('Heroes',0,4,47);
  g.fillRect(-11,6,30,1.4)
 }else if(upper==='skPatch'){
  tag('SK',9,43,28,d.away?'#fff':'#e71234',true)
 }else if(upper==='lionPatch'){
  g.fillStyle='#fff';g.strokeStyle=tone;g.lineWidth=2.5;
  const crest=new Path2D('M-19 2Q-25 -15 -15 -20Q-7 -27 1 -22Q17 -23 18 -10L23 1L13 6L11 15L5 13L-2 22L-17 13Z');
  g.fill(crest);g.stroke(crest);
  g.fillStyle=tone;g.fill(new Path2D('M-14 10Q-22 -17 3 -18Q-12 -11 -7 10L-1 -4L2 9L-4 18Z M2 -11L15 -8L8 -5Z M11 -1H20L13 4Z'))
 }else if(upper==='lotteTag'){
  g.fillStyle='#d41c3e';g.fillRect(-25,-11,50,22);
  tag('롯데',6,40,17,'#fff')
 }else if(upper==='busanGreen'){
  g.fillStyle='#00614b';g.fillRect(-25,-11,50,22);
  g.fillStyle='#fff';g.fillRect(-22,4,44,4)
 }else if(upper==='busanMark'){
  tag('Giants',5,46,16,'#f0511c',true)
 }else if(upper==='busanPatch'||upper==='busan08'){
  ball(20,'#fff');ball(18,'#14151d');ball(15,'#f0511c');ball(12,'#fff');
  tag(upper==='busan08'?'2008':'LOTTE',-4,28,9,'#151620');
  g.fillStyle='#14151d';g.fillRect(-21,-1,42,13);
  tag(upper==='busan08'?'구도 부산':'Giants',9,40,12,'#ff6c27',true)
 }else if(upper==='mountain'){
  const peak=new Path2D('M-21 9L-16 -8L-7 1L0 -16L8 1L16 -8L21 9Q0 4 -21 9Z');
  g.strokeStyle='#fff';g.lineWidth=6;g.stroke(peak);
  g.strokeStyle='#08776e';g.lineWidth=4;g.stroke(peak)
 }else if(upper==='DOOSAN'&&d.team==='BE'){
  if(d.year<2010){
   g.transform(1,0,-.21,1,0,0);
   for(const [i,c] of ['#244899','#0174ac','#00a6b1'].entries()){
    g.fillStyle=c;g.fillRect(-24+i*16,-10,16,20)
   }
  }
  tag('DOOSAN',5,46,13,d.year<2010||d.away?'#fff':tone,true)
 }else if(upper==='bearOval'||upper==='bearCircle'){
  const old=upper==='bearOval';
  if(old)g.scale(.86,1.08);
  ball(22,'#fff');ball(21,tone);ball(16,'#fff');ball(14,old?tone:'#e6ded4');
  tag('DOOSAN',-7,24,6,old?'#fff':tone);
  if(!old)tag('SEOUL',12,21,5,tone);
  g.fillStyle=old?tone:'#ca1b39';g.fillRect(-24,-6,48,13);
  tag('BEARS',5,46,13,old?'#ffda55':'#fff',old)
 }else if(upper==='TIGERS'||upper==='BEARS'){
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
 const w=d.team==='HH'?digits.length===1?size*.53:size*1.1:digits.length===1?size*.64:size*(d.digits==='plain'?1.24:1.39);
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
  if(design.digits==='tigers')return tigerNumber90(g,design,digits,x,y,s*72,numberInk,numbers);
  if(design.digits!=='square'){
   const style=s<1&&design.plainFront?{...design,digits:'plain'}:s<1&&design.frontEdge?{...design,edge:design.frontEdge}:design;
   return number87(g,style,digits,x,y,s*72,numberInk)
  }
  g.save();g.translate(x,y);g.scale(s,s);g.translate(digits.length===2?-52:-24,-36);
  g.lineJoin='round';
  for(let char of digits){
   let p=new Path2D(numbers[char]);
   g.save();g.translate(.9,1.7);g.strokeStyle='#13213885';g.lineWidth=5;g.stroke(p);g.restore();
   g.strokeStyle=key;g.lineWidth=5;g.stroke(p);
   g.strokeStyle=trim;g.lineWidth=3.2;g.stroke(p);
   g.fillStyle=numberInk;g.fill(p,'evenodd');
   g.save();g.clip(p,'evenodd');
   if(design.numberInlay){
    g.strokeStyle=dark?'#6e1a2b':'#ffe6d8';g.lineWidth=3;g.stroke(p)
   }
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
 tile.fillStyle=design.mesh90?'#10142066':'#12203525';tile.fillRect(0,0,1.5,2);tile.fillRect(3,3,1.5,2);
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
   if(rag)path(design.vest?'M0 0H111 Q85 158 121 221L91 259H0Z':'M0 0H211 Q137 98 124 206 L99 247H0Z',rag);
   if(design.vest&&away&&design.team==='HH')for(let x=30;x<105;x+=18)path('M'+x+' 95l-29 166','#ba132cae',1.6);
   if(design.sideFlash){
    const slash='M0 0H219Q140 37 111 113L62 251H0Z';
    path(slash,design.sideFlash);path('M214 0Q140 37 111 113L62 251','#1f2029',5)
   }
   if(pin&&(design.team==='LT'||design.team==='LG'&&!design.vest)){
    // Pinstripes turn with the cut of the sleeve.
    g.save();
    const arm=new Path2D('M0 0H150L115 53Q143 139 120 223L93 267H0Z');
    g.clip(arm);g.fillStyle=fabric;g.fillRect(0,0,150,267);
    for(let x=-18;x<242;x+=pin)path('M'+x+' 0l-122 267',design.pinInk,1.65);
    g.restore()
   }
   if(design.shoulder90){
    const width90=design.pullover?7:5;
    path('M199 25C145 38 89 45 44 222',design.shoulder90,width90);
    path('M200 36C156 45 98 53 54 228',design.shoulder90,width90)
   }
   if(design.shoulder){
    path('M197 27Q119 45 42 103',design.shoulder,4);
    path('M197 36Q119 54 44 112',design.shoulder,3)
   }
   if(design.team==='NC'&&design.year<2019){
    path('M114 188Q165 240 126 455L113 470Q144 275 114 188Z',away?'#c7a470':'#164475');
    path('M118 203Q154 290 121 448',away?'#86b8cd':'#be986c',2.5)
   }
   if(design.wedge90)path('M114 212L123 216L184 474H114Z','#bf152c');
   if(design.panel){
    if(design.art==='busanRoad'){
     path('M162 34Q97 60 109 175Q122 223 114 475H141Q149 281 131 178Q113 95 181 29Z',design.panel)
    }else path('M108 165Q152 208 143 475H114V170Z',design.panel);
    if(design.sideBars)for(let x of [132,136,140])path('M'+x+' 222q8 122 3 247',fabric,1.65);
    if(design.team==='NC'&&away&&design.year>=2026){
     path('M121 208Q136 302 118 463','#f2c487',13);
     path('M129 210Q143 302 126 465','#77a2c0',8)
    }
    if(design.art==='lions'){
     const dye=g.createLinearGradient(0,190,0,449);
     dye.addColorStop(0,'#538bbc00');dye.addColorStop(1,away?'#114d9c':'#1764b3');
     path('M110 188L152 195L166 480H110Z',dye)
    }
   }
   if(design.raglan){
    const s='M198 36C80 85 161 175 101 205';
    path(s,design.raglan,5);stitch(s,'#ffffff3f')
   }
   if(design.art==='heroes09'&&!side)path('M81 242L113 178Q121 166 135 186L145 213Q126 329 138 469',band,3.2);
   sleeve87(g,design,flip,side);
   let seam=design.vest?'M111 56Q85 158 121 221':rag?'M211 0 Q137 98 124 222':'M115 53 Q143 139 120 223';
   path(seam,'#15285638',5);path(seam,'#ffffffa5',2);stitch(seam);
   path('M123 221Q137 307 120 464','#0611282b',5);
   stitch('M126 221Q140 307 123 464');
   const cuffs=design.cuffs;
   for(let [y,w,v] of cuffs)path('M0 '+(y+10)+'l99 59',v,w);
   stitch('M0 192l99 59');stitch('M0 186l99 59','#ffffff87');
   path('M197 32Q171 56 106 65','#14192a33',3);stitch('M197 36Q171 60 106 69');
   g.restore()
  }
  let grad=g.createLinearGradient(18,20,494,48);
  for(let [x,v] of [[0,'#12234462'],[.11,'#ffffff0f'],[.19,'#192d4524'],[.24,'#0e1c383e'],[.27,'#13284b18'],[.43,'#fcfcff05'],[.54,'#ffffff13'],[.69,'#0713260c'],[.76,'#07132638'],[.83,'#04102719'],[.905,'#ffffff12'],[1,'#11274c65']])grad.addColorStop(x,v);
  g.fillStyle=grad;g.fillRect(0,0,512,512);
  g.save();g.globalAlpha=dark?.42:.92;g.fillStyle=cloth;g.fillRect(0,0,512,512);g.restore();
  path('M116 449Q248 503 396 449','#19284050',4);
  path('M116 451Q248 505 396 451','#ffffff85',1.6);
  stitch('M116 445Q248 499 396 445');stitch('M116 454Q248 508 396 454');
  if(side){
   for(let [w,col] of design.collar)path('M190 19Q256 114 322 19',col,w);
   stitch('M190 35Q256 129 322 35');
   path('M123 93Q256 87 389 93','#13254322',2);stitch('M123 96Q256 90 389 96');
   if(design.art==='heroes09'){
    g.textAlign='center';g.font='italic 900 12px Arial';g.fillStyle='#ee9a2d';g.fillText('HEAD',256,83,50)
   }else if(design.team==='LG'&&(design.year===2007||design.year===2017)){
    g.fillStyle='#fafafa';g.fillRect(230,71,52,17);
    g.textAlign='center';g.font='900 11px Arial';g.fillStyle='#4a4451';g.fillText(design.year===2017?'LG U+':'KBO',256,84,48)
   }else if(design.team==='LT'&&design.year===2003){
    g.fillStyle='#fff';g.fillRect(233,71,46,16);
    g.textAlign='center';g.font='900 13px Arial';g.fillStyle='#1a3157';g.fillText('KBO',256,84,41)
   }else if(design.team==='SS'&&design.year>=2024){
    g.fillStyle='#f8f8f8';g.fillRect(226,71,60,18);
    g.textAlign='center';g.font='900 12px sans-serif';g.fillStyle='#164986';g.fillText('삼성카드',256,85,55)
   }else if(design.team==='HT'&&design.year>=2026){
    g.textAlign='center';g.font='700 15px Arial';g.fillStyle=color;g.fillText('Seltos',256,83,61)
   }else if(design.team==='HT'&&design.year>=2023){
    g.textAlign='center';g.font='900 11px Arial';g.fillStyle=color;g.fillText('I A B',256,78,36);
    g.font='700 7px Arial';g.fillText('S T U D I O',256,87,42)
   }
   if(!design.omitName)nameplate87(g,design,name||word,label,design.rearName||color,design.rearName?fabric:design.edge);
   // Keep the lower digit corners clear of KIA's rising back stripe.
   if(design.omitName)varsity(256,232,1.99);
   else if(design.chevron)varsity(256,249,1.73);
   else varsity(256,259,1.88)
  }else{
   const collar=design.team==='HT'&&design.pullover?'M197 13Q201 55 256 97Q311 55 315 13':design.team==='SK'&&design.year>=2021?'M196 9Q204 94 256 94Q308 94 316 9':design.team==='WO'?'M195 4Q192 89 256 105Q320 89 317 4':'M197 12Q198 71 256 101Q314 71 315 12';
   if(design.team==='HT'&&design.pullover)path(collar+'Z',away?'#151825':'#c81726');
   else path(collar+'Z',dark?'#0c1527':'#c3c7d1');
   if(design.team!=='HT'||!design.pullover){
   path('M199 10Q256 101 313 10',dark?'#12213c':'#e7edf6',13);
   path('M240 59H272L270 78H242Z',dark?'#f3f3ed':'#314054');
   path('M246 65H266M249 69H263',dark?'#1f2e3a':'#ddd',2);
   }
   for(let [w,tone] of [[20,'#071d3a36'],[17,fabric],...design.collar])path(collar,tone,w);
   stitch('M183 14Q186 73 256 115Q327 77 329 14');
   if(!design.pullover){
   path('M257 101V490','#0813224d',22);path('M256 99V490',fabric,20);
   for(let x of [246,266]){
    path('M'+x+' 99V500',design.piping&&!design.yokePiping&&!['HD','BE','HH','WO'].includes(design.team)?band:'#18233f1c',design.piping?3.4:1.5);
    stitch('M'+(x<256?249:263)+' 110V500',dark?'#ffffff50':'#21345240')
   }
   if(design.yokePiping||design.team==='HD'||['WO','HH','BE'].includes(design.team)&&design.piping){
    const lines='M184 15Q183 65 225 98Q246 110 246 133V488M328 15Q329 65 287 98Q266 110 266 133V488';
    path(lines,band,4);
    if(design.team==='HD')path(lines,away?'#947f29':'#f0d85b',1.4)
   }
   for(let y=115;y<462;y+=57){
    circle(257,y+1,5.7,'#12182257');circle(256,y,5,dark?'#ffffff60':'#b3bdc9');
    circle(255.4,y-.7,4.4,dark||design.art==='kiaRoad'?fabric:'#fff');circle(256,y,2.5,dark?'#ffffff29':'#cbd2d9');
    for(let i of [-1.3,1.3])circle(256+i,y,.75,dark?'#0c1220':'#3d4e60')
   }
   }
   if(design.art==='heroes09')path('M163 131Q180 93 193 123Q183 112 168 129ZM172 125Q181 116 185 125Z','#ee9a2d');
   details87(g,design);
   chest87(g,design);
   if(!design.pullover){
    path('M256 140V225','#09132530',1.5);
    path('M258 140V225','#ffffff3a',1)
   }
   if(design.front)varsity(design.numberLeft?180:326,design.team==='BE'?278:264,design.team==='HH'&&design.year>=2025?.73:.66,design.frontNumber)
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
