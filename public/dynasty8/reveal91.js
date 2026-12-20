'use strict';
// Always show the front of the new home shirt, independent of the locker
// room's last selection. Reuse the kit's flat projection, without a new
// WebGL context, event listeners or per-frame work on each announcement.
if(typeof customElements!=='undefined'&&!customElements.get('home-shirt91')){
 customElements.define('home-shirt91',class extends HTMLElement{
  connectedCallback(){
   if(this.querySelector('canvas'))return;
   const c=document.createElement('canvas'),side=440;
   c.width=c.height=side;
   const ctx=c.getContext('2d');
   if(!ctx)return;
   const source=fabric84(this,1,false);
   ctx.beginPath();
   for(const {x,y} of uniform84().rim)ctx.lineTo((x+1)*side/2,(1-y)*side/2);
   ctx.closePath();ctx.clip();
   ctx.drawImage(source,0,0,source.height,source.height,0,0,side,side);
   this.replaceChildren(c)
  }
 })
}
function revealHero91({from,to,year,kind}){
 const y=Number(year),old=from&&kind!=='expand'?from:null;
 const next=club84(to,y),previous=old?club84(old,y-1):next;
 const name=clubName(to,y),label=(old?clubName(old,y-1)+'에서 ':'')+name+' · '+y+' 홈 유니폼';
 const badge=(t,v,role)=>'<div class="revealBadge91 '+role+'"><span class="revealYear91">'+v+'</span>'+
  crest84(t,v,true)+'<span class="revealName91">'+esc(clubName(t,v)).replace(' ','<br> ')+'</span></div>';
 const before=old?badge(old,y-1,'was91')+
  '<svg class="revealArrow91" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M2 3l7 7-7 7" opacity=".46"/><path d="M11 3l7 7-7 7"/></svg>':'';
 const shirt='<home-shirt91 data-club="'+esc(to)+'" data-year="'+y+'" data-name="" data-word="'+esc(teamWord(to,y))+
  '" data-num="'+(y%100)+'">'+crest84(to,y,true)+'</home-shirt91>';
 return '<div class="reveal91" role="img" aria-label="'+esc(label)+'" style="--past91:'+previous.color+';--new91:'+next.color+';--rim91:'+next.hi+'">'+
  '<div class="revealStage91'+(old?'':' debut91')+'" aria-hidden="true"><div class="revealMarks91">'+before+badge(to,y,'now91')+
  '</div>'+shirt+'</div></div>'
}
