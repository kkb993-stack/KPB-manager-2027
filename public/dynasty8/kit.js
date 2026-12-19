function jerseyHTML(t,n,year=S?.y||yr,name=""){let col=TEAMCOL[t]||'#334155',word=teamWord(t,year),num=Number.isInteger(n)?n:'–';return '<div class="jersey-wrap" style="--jersey:'+col+'"><div class="jersey-fallback"><small>'+esc(word)+'</small><b>'+num+'</b></div><canvas class="jersey-canvas" width="540" height="540" data-name="'+esc(name||'')+'" data-color="'+col+'" data-word="'+esc(word)+'" data-num="'+num+'" aria-label="'+esc(word)+' '+num+'번 3D 유니폼"></canvas></div>'}
/* Actual extruded jersey geometry, texture and directional lighting. No external JS dependency. */
function initJersey(c){
 if(c.dataset.ready)return;
 c.dataset.ready='1';
 const wrap=c.parentElement, flip=document.createElement('button');
 const {name,word,num}=c.dataset;
 const desc=[word,name,num==='–'?'등번호 미정':num+'번'].filter(Boolean).join(' · ');
 flip.type='button';
 flip.style.cssText='position:absolute;right:0;bottom:0;z-index:1;min-height:24px;margin:0;padding:3px 6px;border:1px solid #ffffff99;border-radius:12px;background:#132541;color:white;font:600 11px/1.2 sans-serif;white-space:nowrap';
 wrap.append(flip);
 wrap.querySelector('.jersey-fallback').setAttribute('aria-hidden','true');
 let back,gl;
 function sideLabel(rear){
  if(back===rear)return;
  back=rear;
  const action=rear?'앞면':'뒷면';
  flip.textContent='↻ '+action;
  flip.title=action+' 보기';
  flip.setAttribute('aria-label',desc+' 유니폼 '+action+' 보기');
  c.setAttribute('aria-label',desc+' 유니폼 '+(rear?'뒷면':'앞면'));
 }
 sideLabel(false);
 try{gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})}catch(e){}
 let texCanvas=fabric82(c);
 const pts=[[0,.757],[.093,.78],[.195,.92],[.245,.89],[.45,.82],[.66,.737],[.743,.655],[.946,.228],[.932,.19],[.659,.055],[.626,.066],[.53,.245],[.516,-.12],[.552,-.735],[.537,-.787],[.40,-.829],[.23,-.879],[0,-.893]];
 pts.push(...pts.slice(1,-1).reverse().map(([x,y])=>[-x,y]));
 function flat(){
 let v=c.cloneNode(false);v.width=v.height=512;v.style.touchAction='pan-y pinch-zoom';v.style.cursor='pointer';
 v.title='누르면 앞뒤 전환';
 let k=v.getContext('2d');k.beginPath();for(let [x,y] of pts)k.lineTo((x+1)*256,(1-y)*256);k.closePath();k.clip();
 function paint(){k.drawImage(texCanvas,back?1024:0,0,1024,1024,0,0,512,512)}
 v.onclick=flip.onclick=()=>{sideLabel(!back);paint()};
 paint();wrap.querySelector('.jersey-fallback').style.display='none';c.replaceWith(v);c=v
 }
 if(!gl)return flat();
const vs=`attribute vec3 a,n;
attribute vec2 u;
uniform float r;
varying vec2 v;
varying float l;
void main(){
 float s=sin(r),c=cos(r);
 vec3 p=vec3(c*a.x+s*a.z,a.y,-s*a.x+c*a.z);
 vec3 nn=normalize(vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z));
 float pitch=-.13;
 vec3 q=vec3(p.x,cos(pitch)*p.y-sin(pitch)*p.z,sin(pitch)*p.y+cos(pitch)*p.z);
 gl_Position=vec4(q.xy*.99,-q.z*.42,1.);
 v=u;
 float key=max(0.,dot(nn,normalize(vec3(-.62,.66,1.))));
 float fill=max(0.,dot(nn,normalize(vec3(.8,.3,.55))));
 l=.60+.43*key+.10*fill;
}`;
const fs='precision mediump float;uniform sampler2D t;varying vec2 v;varying float l;void main(){vec4 tex=texture2D(t,v);gl_FragColor=vec4(tex.rgb*l,1.);}';
function shader(kind,src){let s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
let frame,pr,tex,buf,watch;
function release(){
 watch?.disconnect();
 cancelAnimationFrame(frame);
 c.removeEventListener('webglcontextlost',lost);
 if(!gl.isContextLost()){
  gl.useProgram(null);
  if(buf)gl.deleteBuffer(buf);
  if(tex)gl.deleteTexture(tex);
  if(pr)gl.deleteProgram(pr);
  gl.getExtension('WEBGL_lose_context')?.loseContext();
 }
}
function lost(){release();if(c.isConnected)flat()}
try{
 c.addEventListener('webglcontextlost',lost);
 pr=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const sh=shader(type,source);gl.attachShader(pr,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){lost();return}
 gl.useProgram(pr);
// Ear clipping triangulates the concave outline including collar and sleeves.
let area=pts.reduce((s,p,i)=>{let q=pts[(i+1)%pts.length];return s+p[0]*q[1]-q[0]*p[1]},0),order=Array.from({length:pts.length},(_,i)=>area>0?i:pts.length-1-i),tris=[];
const cross=(a,b,d)=>(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
while(order.length>3){let found=false;for(let i=0;i<order.length;i++){let a=order[(i+order.length-1)%order.length],b=order[i],d=order[(i+1)%order.length],pa=pts[a],pb=pts[b],pd=pts[d];if(cross(pa,pb,pd)<=.00001)continue;let inside=order.some(j=>j!==a&&j!==b&&j!==d&&cross(pa,pb,pts[j])>=0&&cross(pb,pd,pts[j])>=0&&cross(pd,pa,pts[j])>=0);if(inside)continue;tris.push([a,b,d]);order.splice(i,1);found=true;break}if(!found)break}if(order.length===3)tris.push([...order]);
let V=[];function vert(p,z,n,back=false){V.push(p[0],p[1],z,...n,(back?.5:0)+((back?-p[0]:p[0])+1)*.25,p[1]*.5+.5)}
function zz(p){return .052+.17*Math.max(0,1-Math.pow(p[0]*1.79,2))}

function mesh(a,b,d,depth){
 const mid=(x,y)=>[(x[0]+y[0])/2,(x[1]+y[1])/2]
 if(depth){let u=mid(a,b),v=mid(b,d),w=mid(d,a);for(let f of [[a,u,w],[u,b,v],[v,w,u],[w,v,d]])mesh(...f,depth-1);return}
 for(let side of [1,-1])for(let p of [a,b,d]){
 let [x,y]=p,fold=22*x+5*x*y+2*y*y,crease=43*x-4*y+Math.sin(5*y);
 let drape=.45+.55*Math.min(1,Math.abs(x)*1.6+Math.max(0,-y));
 let z=zz(p)+drape*(.014*Math.cos(fold)+.005*Math.sin(crease));
 vert(p,side*z,[.78*x+drape*(.31*Math.sin(fold)-.15*Math.cos(crease)),.04+.07*Math.cos(fold),side],side<0)
 }}
for(let tri of tris)mesh(...tri.map(i=>pts[i]),4)

for(let i=0;i<pts.length;i++){let p=pts[i],q=pts[(i+1)%pts.length],dx=q[0]-p[0],dy=q[1]-p[1],N=[dy,-dx,0];for(let [x,z] of [[p,zz(p)],[q,zz(q)],[q,-zz(q)],[p,zz(p)],[q,-zz(q)],[p,-zz(p)]])vert(x,z,N)}
tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texCanvas);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);for(let [key,n,off] of [['a',3,0],['n',3,12],['u',2,24]]){let loc=gl.getAttribLocation(pr,key);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,32,off)}let angle=gl.getUniformLocation(pr,'r');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.viewport(0,0,c.width,c.height);c.parentElement.classList.add('is3d');
let rot=-.18,drag=false,last=0,start=performance.now(),down=0;
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function paint(){
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniform1f(angle,rot);
 gl.drawArrays(gl.TRIANGLES,0,V.length/8);
 sideLabel(Math.cos(rot)<0)
}
function animate(t){
 if(reduced?.matches||!c.isConnected)return;
 rot=-.18+Math.sin((t-start)/1800)*.34;
 paint();
 if(t-start<4800)frame=requestAnimationFrame(animate)
}
watch=new MutationObserver(()=>{if(!c.isConnected)release()});
watch.observe(document.documentElement,{childList:true,subtree:true});
paint();
if(!reduced?.matches)frame=requestAnimationFrame(animate);
flip.onclick=()=>{
 cancelAnimationFrame(frame);
 rot=back?-.14:Math.PI-.14;
 paint()
};
c.style.touchAction='pan-y pinch-zoom';
c.title='누르면 앞뒤 전환 · 좌우로 끌면 회전';
c.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 cancelAnimationFrame(frame);
 down=last=e.clientX;drag=true;c.setPointerCapture?.(e.pointerId)
});
c.addEventListener('pointermove',e=>{
 if(!drag||!e.isPrimary)return;
 rot+=(e.clientX-last)*.018;last=e.clientX;paint()
});
c.addEventListener('pointerup',e=>{
 if(!drag||!e.isPrimary)return;
 drag=false;if(Math.abs(e.clientX-down)<5)flip.click()
});
c.addEventListener('pointercancel',()=>drag=false);
}catch(e){console.warn('3D jersey fallback',e);lost()}}
function fabric82(c){
 const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;
 const g=cv.getContext('2d'),{word,num,name}=c.dataset;
 const color=c.dataset.color,trim=({LIONS:'#79c7ff',TWINS:'#161930',BEARS:'#cf2947',GIANTS:'#091d39',EAGLES:'#222432',TIGERS:'#182641',DINOS:'#c2a06a',WIZ:'#de1634'})[word]||'#ebd1ac';
 const pin=['TWINS','BEARS','WIZ'].includes(word),rag=['EAGLES','GIANTS','DINOS','UNICORNS'].includes(word);
 const path=(d,color,w=0)=>{let p=new Path2D(d);if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=color;g.fill(p)}};
 function label(str,x,y,size,width,face,ink,outline){
  g.save();g.translate(x,y);g.font='900 '+size+'px '+face;g.textAlign='center';g.lineJoin='round';
  g.lineWidth=6;g.strokeStyle='#ffffff';g.strokeText(str,0,0,width);
  g.lineWidth=3.6;g.strokeStyle=outline;g.strokeText(str,0,0,width);
  g.fillStyle=ink;g.fillText(str,0,0,width);g.restore()
 }
 g.scale(2,2);
 for(let side=0;side<2;side++){
  g.save();g.translate(side*512,0);
  let grad=g.createLinearGradient(86,20,420,75);
  for(let [x,v] of [[0,'#d6dfed'],[.26,'#f5f7ff'],[.52,'#ffffff'],[.85,'#edf2fe'],[1,'#c0cce0']])grad.addColorStop(x,v);
  g.fillStyle=grad;g.fillRect(0,0,512,512);
  if(pin)for(let x=0;x<512;x+=16)path('M'+x+' 0q-5 225 0 512','#23325596',1.45);
  for(let flip=0;flip<2;flip++){
   g.save();if(flip){g.translate(512,0);g.scale(-1,1)}
   if(rag)path('M0 0H208 Q145 98 139 206 L0 277Z',trim);
   let seam='M112 53 Q141 115 138 202 Q150 245 132 464';
   path(seam,'#15285638',4);path(seam,'#ffffffa5',1.4);
   for(let [y,w,v] of [[159,14,color],[146,5,trim],[171,2,trim]])path('M0 '+y+'l130 64',v,w);
   g.translate(85,137);g.rotate(.4);
   for(let [r,v] of [[22,trim],[19,color],[15,'#fff']]){g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=v;g.fill()}
   label(word[0],0,9,25,25,'Arial',color,'white');g.restore()
  }
  g.save();g.globalAlpha=.095;g.fillStyle='#142748';
  for(let i=0;i<512;i+=4)for(let j=i%8?0:2;j<512;j+=4)g.fillRect(i,j,1.6,2);
  g.restore();
  path('M127 444Q245 510 390 445','#293f6240',4);
  path('M128 440Q245 506 389 441','#fff',1.6);
  if(side){
   path('M190 20Q256 114 322 20',color,13);path('M190 24Q256 118 322 24',trim,3);
   label(name||word,256,159,43,217,'sans-serif',color,'white');
   label(num,256,361,211,208,'Arial',color,trim)
  }else{
   path('M192 10 Q197 77 256 123Q315 77 320 10Z','#0a1730');
   for(let [w,ink] of [[18,color],[7,trim],[4,color]])path('M196 12Q198 84 256 121Q314 84 316 12',ink,w);
   path('M257 119V490','#35466c55',19);path('M256 119V490','#f3f7fc',17);
   for(let x of [246,266])path('M'+x+' 114V500',color,2.8);
   for(let y=141;y<471;y+=55){g.beginPath();g.arc(256,y,5,0,7);g.fillStyle='white';g.fill();g.strokeStyle='#97a6bd';g.lineWidth=2;g.stroke()}
   g.save();g.translate(256,218);g.transform(1,-.105,-.18,1,0,0);
   if(word==='LIONS'){
    let script='M-113 4C-93 15 -83 -34 -84 -48C-88 -73 -120 -34 -98 -18M-114 4Q-95 0 -72 6M-58 -26L-66 -5Q-67 8 -48 -5M-54 -43l-1 3M-24 -28C-51 -38 -62 12 -38 4C-15 -4 -22 -36 -31 -23Q-32 -15 -10 -23M-6 -26L-14 4Q17 -46 23 -23L17 -3Q17 12 39 -7L55 -31Q55 -19 62 -11C75 4 42 13 42 3Q41 -4 57 -2Q77 2 92 -18';
    g.lineCap='round';g.lineJoin='round';g.scale(1.06,1.1);
    path(script,'#fff',19);path(script,trim,14);path(script,color,10);
    path('M95 -8Q84 30 -94 26Q-10 9 95 -8',color)
   }else{
    label(word,0,0,61,226,'Arial',color,trim);
    path('M107 4Q89 19 -96 19L-46 11Z',trim)
   }
   g.restore();
   label(num,319,314,73,87,'Arial',color,trim);
   g.fillStyle='#1b365d';g.fillRect(163,402,46,24);g.fillStyle='#efc887';g.fillRect(167,406,38,3);
   g.font='bold 10px Arial';g.fillStyle='#fff';g.fillText('PRO',173,421)
  }
  for(let [x,y,dx,w] of [[138,238,16,31],[169,275,22,44],[219,320,-8,23],[286,291,11,30],[342,255,-23,41],[369,199,-13,24]]){
   let f=g.createLinearGradient(x,480,x+w,480-dx*w/(480-y));
   f.addColorStop(0,'#0a215400');f.addColorStop(.42,'#0a215422');f.addColorStop(.78,'#ffffff54');f.addColorStop(1,'#ffffff00');
   path('M'+x+' 480 Q'+(x+dx)+' 365 '+(x+dx+w/2)+' '+y+' Q'+(x+w+dx)+' 395 '+(x+w)+' 480Z',f)
  }
  g.restore()
 }
 return cv
}
