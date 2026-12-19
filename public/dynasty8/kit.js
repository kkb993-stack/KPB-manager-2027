function jerseyHTML(t,n,year=S?.y||yr,name=""){let col=TEAMCOL[t]||'#334155',word=teamWord(t,year),num=Number.isInteger(n)?n:'–';return '<div class="jersey-wrap" style="--jersey:'+col+'"><div class="jersey-fallback"><small>'+esc(word)+'</small><b>'+num+'</b></div><canvas class="jersey-canvas" width="540" height="540" data-name="'+esc(name||'')+'" data-color="'+col+'" data-word="'+esc(word)+'" data-num="'+num+'" aria-label="'+esc(word)+' '+num+'번 3D 유니폼"></canvas></div>'}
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
 wrap.append(flip);
 wrap.querySelector('.jersey-fallback').setAttribute('aria-hidden','true');
 let back,gl;
 function sideLabel(rear){
  if(back===rear)return;
  back=rear;
  const action=rear?'앞면':'뒷면';
  flip.lastChild.textContent=action;
  flip.title=action+' 보기';
  flip.setAttribute('aria-label',desc+' 유니폼 '+action+' 보기');
  c.setAttribute('aria-label',desc+' 유니폼 '+(rear?'뒷면':'앞면'));
 }
 sideLabel(wrap.closest('.spot')?.dataset.event==='HALL OF FAME');
 try{gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})}catch(e){}
 const {vertices,indices,rim}=uniform84();
 let texCanvas;
 function bitmap(){return texCanvas??=fabric84(c,px>512?2:1)}
 function flat(){
  const v=c.cloneNode(false);
  v.style.cursor='pointer';
  v.title='누르면 앞뒤 전환';
  const k=v.getContext('2d');
  if(!k){flip.hidden=true;wrap.classList.remove('is3d');return}
  k.beginPath();
  for(let {x,y} of rim)k.lineTo((x+1)*px/2,(1-y)*px/2);
  k.closePath();k.clip();
  const source=bitmap(),side=source.height;
  function paint(){k.drawImage(source,back?side:0,0,side,side,0,0,px,px)}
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
function fabric84(c,scale){
 const cv=document.createElement('canvas');cv.width=1024*scale;cv.height=512*scale;
 const g=cv.getContext('2d'),{word,num,name}=c.dataset;
 const color=c.dataset.color,trim=({LIONS:'#79c7ff',TWINS:'#161930',BEARS:'#cf2947',GIANTS:'#091d39',EAGLES:'#222432',TIGERS:'#182641',DINOS:'#c2a06a',WIZ:'#de1634',UNICORNS:'#103c39',WYVERNS:'#ff9d38',LANDERS:'#342337'})[word]||'#ebd1ac';
 const pin=['TWINS','BEARS','WIZ'].includes(word),rag=['EAGLES','GIANTS','DINOS','UNICORNS'].includes(word);
 const path=(d,color,w=0)=>{let p=new Path2D(d);if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=color;g.fill(p)}};
 function label(str,x,y,size,width,face,ink,outline){
  g.save();g.translate(x,y);g.font='900 '+size+'px '+face;g.textAlign='center';g.lineJoin='round';
  g.lineWidth=9;g.strokeStyle='#0311236b';g.strokeText(str,1,2,width);
  g.lineWidth=8;g.strokeStyle='#fff';g.strokeText(str,0,0,width);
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
 function varsity(x,y,s){
  const digits=String(num);
  if(!/^\d{1,2}$/.test(digits)){label(digits,x,y+20,56,94,'Arial',color,trim);return}
  g.save();g.translate(x,y);g.scale(s,s);g.translate(digits.length===2?-52:-24,-36);
  g.lineJoin='round';
  for(let char of digits){
   let p=new Path2D(numbers[char]);
   g.save();g.translate(.9,1.7);g.strokeStyle='#13213885';g.lineWidth=5;g.stroke(p);g.restore();
   g.strokeStyle='#fff';g.lineWidth=5;g.stroke(p);
   g.strokeStyle=trim;g.lineWidth=3.2;g.stroke(p);
   g.fillStyle=color;g.fill(p,'evenodd');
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
  let grad=g.createLinearGradient(18,20,494,48);
  for(let [x,v] of [[0,'#aab6c9'],[.11,'#f3f5f8'],[.196,'#d8dce2'],[.24,'#b7c2d4'],[.27,'#e0e6f0'],[.43,'#f6f7f9'],[.54,'#ffffff'],[.69,'#edeff3'],[.76,'#bac1ce'],[.83,'#dadddf'],[.905,'#f7f9fe'],[1,'#a2aec3']])grad.addColorStop(x,v);
  g.fillStyle=grad;g.fillRect(0,0,512,512);
  if(pin)for(let x=0;x<512;x+=16)path('M'+x+' 0q-5 225 0 512','#23325596',1.45);
  for(let flip=0;flip<2;flip++){
   g.save();if(flip){g.translate(512,0);g.scale(-1,1)}
   if(rag)path('M0 0H211 Q137 98 124 206 L99 247H0Z',trim);
   let seam=rag?'M211 0 Q137 98 124 206':'M110 53 Q141 115 124 206';
   path(seam,'#15285638',5);path(seam,'#ffffffa5',2);stitch(seam);
   path('M122 204 Q143 227 132 464','#0611282b',6);
   stitch('M125 204 Q146 227 135 464');
   for(let [y,w,v] of [[166,19,color],[151,5,trim],[157,2,'#fff'],[178,4,trim],[187,2,'#29395955']])path('M0 '+y+'l105 53',v,w);
   stitch('M0 182l100 51');stitch('M0 174l100 51','#ffffff87');
   path('M197 32Q171 56 106 65','#14192a33',3);stitch('M197 36Q171 60 106 69');
   g.translate(85,132);g.rotate(.43);
   for(let [r,v] of [[21,'#10283958'],[20,'white'],[18,color],[15,trim],[13,'#fff']])circle(0,0,r,v);
   if(flip)g.scale(-1,1);
   g.font='900 italic 21px Arial';g.textAlign='center';g.fillStyle=color;g.fillText(word[0],0,8);g.restore()
  }
  g.fillStyle=cloth;g.fillRect(0,0,512,512);
  path('M116 438Q248 502 396 438','#19284050',4);
  path('M116 441Q248 505 396 441','#fff',1.6);
  stitch('M116 434Q248 498 396 434');stitch('M116 447Q248 511 396 447');
  if(side){
   path('M190 20Q256 114 322 20',color,19);path('M190 26Q256 120 322 26',trim,3);
   stitch('M190 35Q256 129 322 35');
   path('M123 107Q256 97 389 107','#13254330',3);stitch('M123 110Q256 100 389 110');
   const full=name||word,parts=full.split(' ');
   if(full.length>7&&parts.length>1){
    const cut=Math.ceil(parts.length/2);
    label(parts.slice(0,cut).join(' '),256,141,29,218,'sans-serif',color,'white');
    label(parts.slice(cut).join(' '),256,176,29,218,'sans-serif',color,'white')
   }else label(full,256,172,50,221,'sans-serif',color,'white');
   varsity(256,279,1.94)
  }else{
   path('M192 10 Q197 77 256 123Q315 77 320 10Z','#0c1726');
   path('M198 9Q253 103 314 9',color,21);
   path('M234 62H278L273 79H239Z','#e3e6ec');
   path('M245 68H267M248 72H264','#283952',2.25);
   for(let [w,ink] of [[26,'#071d3a55'],[21,color],[11,trim],[7,color],[1,'#ffffff8a']])path('M196 12Q198 84 256 121Q314 84 316 12',ink,w);
   stitch('M180 16Q189 90 256 136Q323 90 332 16');
   path('M258 121V490','#1d354a66',25);path('M256 119V490','#e5ebf2',23);
   for(let x of [245,267]){path('M'+x+' 118V500',color,3.2);stitch('M'+(x<256?249:263)+' 124V500')}
   for(let y=142;y<471;y+=56){
    circle(257.5,y+1.8,7,'#12182273');circle(256,y,6.5,'#afb6c1');
    circle(255.4,y-.7,5.8,'#fff');circle(256,y,3.8,'#cad4de');
    for(let i of [-1.5,1.5])circle(256+i,y,1,'#3d4e60')
   }
   g.save();g.translate(256,218);g.transform(1,-.105,-.18,1,0,0);
   if(word==='LIONS'){
    let script='M-113 4C-93 15 -83 -34 -84 -48C-88 -73 -120 -34 -98 -18M-114 4Q-95 0 -72 6M-58 -26L-66 -5Q-67 8 -48 -5M-54 -43l-1 3M-24 -28C-51 -38 -62 12 -38 4C-15 -4 -22 -36 -31 -23Q-32 -15 -10 -23M-6 -26L-14 4Q17 -46 23 -23L17 -3Q17 12 39 -7L55 -31Q55 -19 62 -11C75 4 42 13 42 3Q41 -4 57 -2Q77 2 92 -18';
    g.lineCap='round';g.lineJoin='round';g.scale(1.06,1.1);
    path(script,'#fff',19);path(script,trim,14);path(script,color,10);
    path('M95 -8Q84 30 -94 26Q-10 9 95 -8',color)
   }else{
    label(word,0,0,63,220,'Arial',color,trim);
    path('M107 4Q89 19 -96 19L-46 11Z',trim)
   }
   g.restore();
   varsity(320,292,.81);
   g.fillStyle='#1b365d';g.fillRect(163,402,46,24);g.fillStyle='#efc887';g.fillRect(167,406,38,3);
   g.font='bold 10px Arial';g.fillStyle='#fff';g.fillText('PRO',173,421)
  }
  for(let [x,y,dx,w] of [[138,238,16,31],[169,275,22,44],[219,320,-8,23],[286,291,11,30],[342,255,-23,41],[369,199,-13,24]]){
   let f=g.createLinearGradient(x,480,x+w,480-dx*w/(480-y));
   f.addColorStop(0,'#0a215400');f.addColorStop(.42,'#0a215422');f.addColorStop(.78,'#ffffff54');f.addColorStop(1,'#ffffff00');
   path('M'+x+' 480 Q'+(x+dx)+' 365 '+(x+dx+w/2)+' '+y+' Q'+(x+w+dx)+' 395 '+(x+w)+' 480Z',f)
  }
  if(!side){
   for(let [x,inks] of [[3,['#f2f4f8','#d5dfe9','#edf0f3']],[59,['#80899a','#222d41','#7c879c']]]){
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
