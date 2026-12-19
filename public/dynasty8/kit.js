function jerseyHTML(t,n,year=S?.y||yr){let col=TEAMCOL[t]||'#334155',word=teamWord(t,year),num=Number.isInteger(n)?n:'–';return '<div class="jersey-wrap" style="--jersey:'+col+'"><div class="jersey-fallback"><small>'+esc(word)+'</small><b>'+num+'</b></div><canvas class="jersey-canvas" width="380" height="380" data-color="'+col+'" data-word="'+esc(word)+'" data-num="'+num+'" aria-label="'+esc(word)+' '+num+'번 3D 유니폼"></canvas></div>'}
/* Actual extruded jersey geometry, texture and directional lighting. No external JS dependency. */
function initJersey(c){if(c.dataset.ready)return;c.dataset.ready='1';let gl;try{gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})}catch(e){}if(!gl)return;
const vs='attribute vec3 a;attribute vec3 n;attribute vec2 u;uniform float r;varying vec2 v;varying float l;void main(){float s=sin(r),c=cos(r);vec3 p=vec3(c*a.x+s*a.z,a.y,-s*a.x+c*a.z);vec3 nn=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);float pitch=-.13;vec3 q=vec3(p.x,cos(pitch)*p.y-sin(pitch)*p.z,sin(pitch)*p.y+cos(pitch)*p.z);gl_Position=vec4(q.xy*.99,-q.z*.42,1.);v=u;l=.69+.31*max(0.,dot(normalize(nn),normalize(vec3(-.35,.8,.95))));}';
const fs='precision mediump float;uniform sampler2D t;varying vec2 v;varying float l;void main(){vec4 tex=texture2D(t,v);gl_FragColor=vec4(tex.rgb*l,1.);}';
function shader(kind,src){let s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
try{let pr=gl.createProgram();gl.attachShader(pr,shader(gl.VERTEX_SHADER,vs));gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
const pts=[[-.38,.78],[-.24,.86],[-.14,.73],[0,.69],[.14,.73],[.24,.86],[.38,.78],[.93,.44],[.72,.05],[.48,.19],[.48,-.82],[-.48,-.82],[-.48,.19],[-.72,.05],[-.93,.44]];
// Ear clipping triangulates the concave outline including collar and sleeves.
let area=pts.reduce((s,p,i)=>{let q=pts[(i+1)%pts.length];return s+p[0]*q[1]-q[0]*p[1]},0),order=Array.from({length:pts.length},(_,i)=>area>0?i:pts.length-1-i),tris=[];
const cross=(a,b,d)=>(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
while(order.length>3){let found=false;for(let i=0;i<order.length;i++){let a=order[(i+order.length-1)%order.length],b=order[i],d=order[(i+1)%order.length],pa=pts[a],pb=pts[b],pd=pts[d];if(cross(pa,pb,pd)<=.00001)continue;let inside=order.some(j=>j!==a&&j!==b&&j!==d&&cross(pa,pb,pts[j])>=0&&cross(pb,pd,pts[j])>=0&&cross(pd,pa,pts[j])>=0);if(inside)continue;tris.push([a,b,d]);order.splice(i,1);found=true;break}if(!found)break}if(order.length===3)tris.push([...order]);
let V=[];function vert(p,z,n,back=false){V.push(p[0],p[1],z,...n,(back?-p[0]:p[0])*.5+.5,p[1]*.5+.5)}
function zz(p){return .09+.07*Math.max(0,1-Math.abs(p[0])*2.1)}

function mesh(a,b,d,depth){
 const mid=(x,y)=>[(x[0]+y[0])/2,(x[1]+y[1])/2]
 if(depth){let u=mid(a,b),v=mid(b,d),w=mid(d,a);for(let f of [[a,u,w],[u,b,v],[v,w,u],[w,v,d]])mesh(...f,depth-1);return}
 for(let side of [1,-1])for(let p of [a,b,d]){
 let [x,y]=p,fold=26*x+y*y*3+y, z=zz(p)+.015*Math.cos(fold)+.009*Math.sin(48*x-y*2)
 vert(p,side*z,[.35*x+.24*Math.sin(fold)-.12*Math.cos(48*x-y*2),.04+.08*Math.cos(fold),side],side<0)
 }}
for(let tri of tris)mesh(...tri.map(i=>pts[i]),4)

for(let i=0;i<pts.length;i++){let p=pts[i],q=pts[(i+1)%pts.length],dx=q[0]-p[0],dy=q[1]-p[1],N=[dy,-dx,0];for(let [x,z] of [[p,zz(p)],[q,zz(q)],[q,-zz(q)],[p,zz(p)],[q,-zz(q)],[p,-zz(p)]])vert(x,z,N)}
let texCanvas=document.createElement('canvas');texCanvas.width=512;texCanvas.height=512;let ctx=texCanvas.getContext('2d');if(!ctx)return;let color=c.dataset.color,word=c.dataset.word,num=c.dataset.num,g=ctx.createLinearGradient(0,0,512,0);g.addColorStop(0,'#aab5c5');g.addColorStop(.20,'#e0e6ee');g.addColorStop(.44,'#ffffff');g.addColorStop(.68,'#f6f8fa');g.addColorStop(1,'#adb9c9');ctx.fillStyle=g;ctx.fillRect(0,0,512,512);ctx.globalAlpha=.16;ctx.strokeStyle='#73839a';ctx.lineWidth=1;for(let i=3;i<512;i+=16){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,512);ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle=color;ctx.fillRect(0,88,127,13);ctx.fillRect(385,88,127,13);ctx.fillRect(0,123,94,10);ctx.fillRect(418,123,94,10);ctx.fillRect(251,73,10,120);ctx.fillRect(251,375,10,125);ctx.fillStyle='#fcfcfc';ctx.fillRect(254,74,4,119);ctx.fillRect(254,375,4,125);ctx.strokeStyle=color;ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(182,42);ctx.quadraticCurveTo(256,115,330,42);ctx.stroke();ctx.font='italic 900 46px Arial';ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.lineWidth=7;ctx.strokeText(word,256,226,240);ctx.fillStyle=color;ctx.fillText(word,256,226,240);ctx.font='900 112px Arial';ctx.lineWidth=8;ctx.strokeText(num,256,362,180);ctx.fillText(num,256,362,180);for(let i=0;i<5;i++){ctx.fillStyle='#b4beca';ctx.beginPath();ctx.arc(256,112+i*67,2.5,0,Math.PI*2);ctx.fill()}
let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texCanvas);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);for(let [key,n,off] of [['a',3,0],['n',3,12],['u',2,24]]){let loc=gl.getAttribLocation(pr,key);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,32,off)}let angle=gl.getUniformLocation(pr,'r');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.viewport(0,0,c.width,c.height);c.parentElement.classList.add('is3d');let rot=-.35,drag=false,last=0,start=performance.now(),manual=false;
function paint(){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(angle,rot);gl.drawArrays(gl.TRIANGLES,0,V.length/8)}
function animate(t){if(!c.isConnected){gl.getExtension('WEBGL_lose_context')?.loseContext();return}if(!manual){rot=-.35+Math.sin((t-start)/1800)*.34;paint();if(t-start<4800)requestAnimationFrame(animate)}}
paint();if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate);
c.addEventListener('pointerdown',e=>{drag=true;manual=true;last=e.clientX;c.setPointerCapture?.(e.pointerId)});c.addEventListener('pointermove',e=>{if(!drag)return;rot+=(e.clientX-last)*.018;last=e.clientX;paint()});c.addEventListener('pointerup',()=>drag=false);c.addEventListener('pointercancel',()=>drag=false);
}catch(e){console.warn('3D jersey fallback',e)}}
