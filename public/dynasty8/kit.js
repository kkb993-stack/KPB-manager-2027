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
   let x=.53+(.407-.285*v)*u;
   let y=(1-v)*(top-(top-.205)*u**1.95)+v*(.216-.152*u);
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
// Original game cuts, grouped by major changes in colour and team identity.
// Home and road share the construction unless a team has a contrasting panel.
function uniformDesign85(team,year,away){
 const white='#f9fafc',ivory='#fff7e5',navy='#142342',black='#171d2a',gray='#cbd1d8';
 const base=(ink,accent,road,props={})=>({
  fabric:away?road:white,ink:away?white:ink,accent,edge:away?ink:accent,
  mark:teamWord(team,year),style:'block',piping:false,...props
 });
 switch(team){
  case 'SS':{
   const blue=year<2016?'#114fb2':'#075ccd';
   return base(blue,year>=2024?white:'#8bcbf5',blue,{
    style:'script',cap:'SAMSUNG',piping:year<2016,
    panel:year>=2016&&year<2024?'#a8bad1':null,
    edge:year>=2024?(away?'#083f90':'#f9fcff'):'#73b9ea'
   })
  }
  case 'SK':
   if(year<2006)return base('#1948a2','#63b7e7','#174189',{cap:'SK',style:'speed',pin:away?0:19,piping:true});
   if(year<2021){
    const red='#cc2032';
    return base(red,'#f68d2d',gray,{ink:red,edge:away?white:'#ed923f',cap:'SK',style:'speed',piping:year<2015,clean:year>=2015})
   }
   return base('#c11e3a','#efa67e','#bf1230',{style:'speed',cap:'SSG',edge:away?'#5b1632':navy,piping:true});
  case 'WO':{
   const early=year<2010;
   return base(early?'#762848':'#831a38',early?'#edb94b':'#20222d',early?'#772947':'#801735',{
    mark:early?'HEROES':year<2019?'NEXEN':'KIWOOM',
    cap:early?'SEOUL':'HEROES',style:early?'arch':'cut',edge:year<2022?'#d3b579':away?'#481125':white,piping:true
   })
  }
  case 'BE':
   return base(navy,'#e32641',navy,{style:'arch',cap:year<1999?'OB':'DOOSAN',
    pin:year<2010&&!away?20:0,panel:year>=2025?(away?white:navy):null,clean:year>=2010});
  case 'LG':
   return base('#be0945','#171c25','#171b24',{style:'twins',cap:'LG',pin:away?0:16,
    shoulder:away?'#e0e3ed':'#151c2a',
    ink:'#c71047',edge:away?white:black,number:away?white:'#b60942'});
  case 'LT':
   if(year<2018)return base('#171f30','#e46622','#191b22',{
    style:'arch',cap:'LOTTE',ink:away?'#ff812f':'#152446',edge:away?ivory:'#ed6928',piping:true});
   return base('#c72034',navy,navy,{style:'arch',cap:'LOTTE',
    fabric:away?navy:year>=2023?ivory:white,edge:away?'#db3440':year>=2023?ivory:navy,piping:true});
  case 'HT':
   if(year<2021)return base('#ce1931','#222636','#c32230',{cap:year<2001?'HAITAI':'KIA',style:'speed',piping:true});
   return base(black,'#cd1532','#161c26',{cap:'KIA',style:'cut',chevron:true,edge:away?'#d22236':white});
  case 'HH':
   if(year<2025)return base('#e95013','#28252a',gray,{ink:'#e95013',sleeve:'#24232a',style:'speed',cap:'HANWHA',piping:true});
   return base('#ef5913',navy,gray,{ink:away?navy:'#e75006',edge:white,number:navy,frontNumber:away?'#ed5305':navy,pin:away?17:0,
    style:away?'arch':'wing',cap:'HANWHA',piping:away,clean:!away});
  case 'HD':
   return base('#006b4d','#ffbf29','#141b1e',{style:'speed',cap:'HYUNDAI',edge:away?'#128758':black,piping:true});
  case 'SB':
   return base(black,'#ffc93e',gray,{style:'arch',ink:black,piping:true});
  case 'NC':
   return base('#123865','#c09b59','#123762',{style:'cut',cap:'NC',fabric:away?'#123762':ivory,
    ink:away?'#edcb87':'#123865',panel:year>=2019?'#b69a69':null,piping:true});
  case 'KT':
   return base(black,'#ec253a','#14151c',{mark:'kt wiz',style:'wiz',panel:year<2020?'#d42036':null,clean:year>=2020});
  default:return base(navy,'#d4b15b',navy)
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
function chest85(g,design){
 const {style,mark,cap,ink,edge,accent,dark}=design;
 const arch=style==='arch',speed=style==='speed',eagle=style==='wing';
 const cream='#fffdf4',key=dark?'#131a2c':cream;
 const outline=new Path2D();
 function panel(d,color){
  g.fillStyle=color;g.fill(new Path2D(d))
 }
 g.save();
 g.translate(256,207);
 if(style==='script'){
  g.transform(1,-.1,-.14,1,0,0);
  // A single-pen baseball script with a rising underline.
  const line=new Path2D('M-111 12C-89 16 -78 -32 -79 -42C-83 -67 -118 -22 -94 -13M-112 12Q-93 9 -74 15M-59 -17L-66 4Q-71 19 -49 3M-54 -34l-1 3M-24 -19C-51 -29 -62 21 -38 13C-15 5 -22 -27 -31 -14Q-32 -6 -10 -14M-6 -17L-14 13Q17 -37 23 -14L17 6Q17 21 39 2L55 -22Q55 -10 62 -2C75 13 42 22 42 12Q41 -5 57 7Q77 11 98 -10');
  g.lineJoin=g.lineCap='round';
  for(const [width,tone] of [[19,'#091b394d'],[17,key],[14,edge],[10,ink]]){
   g.lineWidth=width;g.strokeStyle=tone;g.stroke(line)
  }
  panel('M101 1Q92 40 -99 39Q-3 18 101 1',ink)
 }else if(eagle){
  g.transform(.98,-.11,-.17,1,0,0);
  const pen=new Path2D('M-82 -20C-66 -38 -110 -48 -110 -19Q-110 -8 -93 -9C-130 1 -108 40 -69 11M-44 -5C-63 -25 -91 29 -64 21Q-52 16 -43 -6L-48 16Q-50 28 -34 15M-10 -3C-27 -25 -53 30 -27 20Q-16 15 -9 -5L-14 28C-21 62 -52 39 -13 23Q3 18 14 1C46 -52 17 -49 10 -10Q-1 40 38 12M29 11C59 0 52 -23 34 -3C10 34 57 28 72 -6Q96 19 71 21C51 22 72 6 87 14Q100 13 110 -4');
  g.lineJoin=g.lineCap='round';
  for(const [width,tone] of [[16,'#091b3938'],[14,key],[10,ink]]){
   g.lineWidth=width;g.strokeStyle=tone;g.stroke(pen)
  }
  panel('M112 16Q85 41 0 43Q46 29 112 16',ink)
 }else if(style==='wiz'){
  g.transform(1,-.03,-.08,1,0,0);
  g.font='900 83px Arial';g.textAlign='center';g.lineJoin='round';
  g.strokeStyle=key;g.lineWidth=7;g.strokeText(mark,0,20,219);
  g.fillStyle=ink;g.fillText(mark,0,20,219);
  panel('M37 -46L56 -53L45 -39H53L36 -23L40 -36H33Z',accent)
 }else{
  const length=mark.length,dx=227/length;
  const base=arch?13:0,italic=arch?0:style==='cut'?-.06:-.19;
  const tilt=arch||style==='cut'?0:speed?-.12:-.072;
  g.transform(1,tilt,italic,1,0,0);
  for(let i=0;i<length;i++){
   const u=(2*i+1-length)/length,x=dx*(i+.5)-113.5;
   const rise=arch?u*u*22:0;
   const sy=length>=7?.87:1;
   const m=new DOMMatrix().translate(x,rise-base).rotate(arch?u*17:0).scale(dx/41,sy).translate(-18,-26);
   outline.addPath(new Path2D(chestLetters85[mark[i]]),m)
  }
  g.lineJoin='round';
  g.save();g.translate(1.5,3);g.lineWidth=8;g.strokeStyle='#03152764';g.stroke(outline);g.restore();
  g.lineWidth=7.4;g.strokeStyle=key;g.stroke(outline);
  g.lineWidth=4.5;g.strokeStyle=edge;g.stroke(outline);
  g.fillStyle=ink;g.fill(outline,'evenodd');
  g.save();g.clip(outline,'evenodd');
  g.lineWidth=1.7;g.strokeStyle='#ffffff61';g.setLineDash([1.3,1.7]);g.stroke(outline);
  g.setLineDash([]);g.lineWidth=.7;g.strokeStyle='#ffffff21';
  g.beginPath();
  for(let q=-160;q<166;q+=2){g.moveTo(q,-48);g.lineTo(q+51,47)}
  g.stroke();g.restore();
  if(speed)panel('M114 30L69 40H-110L-73 35Z',ink);
  if(style==='twins')panel('M-111 33H113L99 39H-92Z',accent);
 }
 if(cap){
  g.font='900 15px Arial';g.textAlign='center';
  const x=style==='script'?2:arch?0:eagle?76:-62,y=style==='script'?-38:arch?-47:-35;
  g.lineWidth=3;g.strokeStyle=key;g.strokeText(cap,x,y,86);
  g.fillStyle=design.shoulder&&dark?'#e0e3ed':ink;g.fillText(cap,x,y,86)
 }
 g.restore()
}
function fabric84(c,scale,away=false){
 const cv=document.createElement('canvas');cv.width=1024*scale;cv.height=512*scale;
 const g=cv.getContext('2d'),{word,num,name}=c.dataset;
 const design=uniformDesign85(c.dataset.club,+c.dataset.year,away);
 const {fabric,ink,accent,edge,mark,pin,sleeve:rag}=design;
 const color=design.number||ink,trim=edge;
 const dark=design.dark=away&&!['#cbd1d8','#f9fafc','#fff7e5'].includes(fabric);
 const key=dark?'#161f34':'#fffdfa';
 const band=design.chevron?accent:ink;
 const path=(d,color,w=0)=>{let p=new Path2D(d);if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=color;g.fill(p)}};
 function label(str,x,y,size,width,face,ink,outline){
  g.save();g.translate(x,y);g.font='900 '+size+'px '+face;g.textAlign='center';g.lineJoin='round';
  g.lineWidth=9;g.strokeStyle='#0311236b';g.strokeText(str,1,2,width);
  g.lineWidth=8;g.strokeStyle=key;g.strokeText(str,0,0,width);
  g.lineWidth=4;g.strokeStyle=outline;g.strokeText(str,0,0,width);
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
  if(pin)for(let x=0;x<512;x+=pin)path('M'+x+' 0q-5 225 0 512',word==='WYVERNS'?'#1548a699':word==='EAGLES'?'#15233840':'#2332559e',1.5);
  if(design.chevron){
   if(away)path('M0 0H512V153L256 96 0 153Z',accent);
   path('M0 153L256 96 512 153',away?'#fff':accent,6)
  }
  for(let flip=0;flip<2;flip++){
   g.save();if(flip){g.translate(512,0);g.scale(-1,1)}
   if(rag)path('M0 0H211 Q137 98 124 206 L99 247H0Z',rag);
   if(design.shoulder){
    path('M197 28L90 64Q67 72 44 103',design.shoulder,10);
    path('M197 37L90 73Q67 81 44 112',ink,4)
   }
   if(design.panel)path('M107 165Q167 199 133 475H114V170Z',design.panel);
   let seam=rag?'M211 0 Q137 98 124 206':'M110 53 Q141 115 124 206';
   path(seam,'#15285638',5);path(seam,'#ffffffa5',2);stitch(seam);
   path('M122 204 Q143 227 132 464','#0611282b',6);
   stitch('M125 204 Q146 227 135 464');
   const cuffs=design.clean?[[170,6,band],[181,3,accent]]:[[166,17,band],[151,5,accent],[157,2,key],[178,4,accent],[187,2,'#29395955']];
   for(let [y,w,v] of cuffs)path('M0 '+y+'l105 53',v,w);
   stitch('M0 182l100 51');stitch('M0 174l100 51','#ffffff87');
   path('M197 32Q171 56 106 65','#14192a33',3);stitch('M197 36Q171 60 106 69');
   g.translate(85,132);g.rotate(.43);
   for(let [r,v] of [[21,'#10283958'],[20,key],[18,ink],[15,accent],[13,key]])circle(0,0,r,v);
   if(flip)g.scale(-1,1);
   g.font='900 italic 21px Arial';g.textAlign='center';g.fillStyle=ink;g.fillText(mark[0],0,8);g.restore()
  }
  let grad=g.createLinearGradient(18,20,494,48);
  for(let [x,v] of [[0,'#12234462'],[.11,'#ffffff0f'],[.19,'#192d4524'],[.24,'#0e1c383e'],[.27,'#13284b18'],[.43,'#fcfcff05'],[.54,'#ffffff13'],[.69,'#0713260c'],[.76,'#07132638'],[.83,'#04102719'],[.905,'#ffffff12'],[1,'#11274c65']])grad.addColorStop(x,v);
  g.fillStyle=grad;g.fillRect(0,0,512,512);
  g.save();g.globalAlpha=dark?.42:.92;g.fillStyle=cloth;g.fillRect(0,0,512,512);g.restore();
  path('M116 438Q248 502 396 438','#19284050',4);
  path('M116 441Q248 505 396 441','#ffffff85',1.6);
  stitch('M116 434Q248 498 396 434');stitch('M116 447Q248 511 396 447');
  if(side){
   path('M190 20Q256 114 322 20',band,design.clean?6:18);path('M190 26Q256 120 322 26',accent,3);
   stitch('M190 35Q256 129 322 35');
   if(design.chevron){
    path('M84 40L256 106 428 40',away?'#fff':ink,9)
   }else{
    path('M123 107Q256 97 389 107','#13254330',3);stitch('M123 110Q256 100 389 110')
   }
   const full=name||word,parts=full.split(' ');
   if(full.length>7&&parts.length>1){
    const cut=Math.ceil(parts.length/2);
    label(parts.slice(0,cut).join(' '),256,141,29,218,'sans-serif',color,key);
    label(parts.slice(cut).join(' '),256,176,29,218,'sans-serif',color,key)
   }else label(full,256,172,50,221,'sans-serif',color,key);
   varsity(256,279,1.94)
  }else{
   path('M192 10 Q197 77 256 123Q315 77 320 10Z','#0c1726');
   path('M198 9Q253 103 314 9',band,21);
   path('M234 62H278L273 79H239Z','#e3e6ec');
   path('M245 68H267M248 72H264','#283952',2.25);
   const collar=design.clean?[[19,'#09132133'],[15,fabric],[4,band]]:[[24,'#071d3a55'],[19,band],[9,accent],[5,band],[1,'#ffffff8a']];
   for(let [w,tone] of collar)path('M196 12Q198 84 256 121Q314 84 316 12',tone,w);
   stitch('M180 16Q189 90 256 136Q323 90 332 16');
   path('M258 121V490','#06142866',25);path('M256 119V490',fabric,23);
   for(let x of [245,267]){
    path('M'+x+' 118V500',design.piping?band:'#11223433',design.piping?3.2:1.5);
    stitch('M'+(x<256?249:263)+' 124V500',dark?'#ffffff68':'#21345257')
   }
   for(let y=142;y<471;y+=56){
    circle(257.5,y+1.8,7,'#12182273');circle(256,y,6.5,dark?'#ffffff70':'#afb6c1');
    circle(255.4,y-.7,5.8,dark?fabric:'#fff');circle(256,y,3.8,dark?'#ffffff35':'#cad4de');
    for(let i of [-1.5,1.5])circle(256+i,y,1,dark?'#0c1220':'#3d4e60')
   }
   chest85(g,design);
   varsity(320,292,.81,design.frontNumber);
   g.fillStyle='#1b365d';g.fillRect(163,402,46,24);g.fillStyle='#efc887';g.fillRect(167,406,38,3);
   g.font='bold 10px Arial';g.fillStyle='#fff';g.fillText('PRO',173,421)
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
