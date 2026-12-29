/* Visual layer only: never touches routing, storage or app state */
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const SPOT='.ch,.sc,.cp,.thanks,.mx .card,.mx details.chap';
let px=0,py=0,last;
const reset=el=>{['--mx','--my','--rx','--ry'].forEach(p=>el.style.removeProperty(p))};
addEventListener('pointermove',e=>{
  px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;
  if(!fine.matches)return;
  const el=e.target.closest?.(SPOT);
  if(last&&last!==el)reset(last);
  last=el;if(!el)return;
  const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px');
  if(el.classList.contains('ch')&&!still.matches){
    el.style.setProperty('--rx',(0.5-y/r.height)*7+'deg');
    el.style.setProperty('--ry',(x/r.width-0.5)*7+'deg');
  }
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{if(last)reset(last)});

const c=document.createElement('canvas');c.id='cosmos';c.setAttribute('aria-hidden','true');
document.body.prepend(c);
const g=c.getContext('2d');if(!g)return;
let w,h,sx=0,sy=0,prev=0;
const dust=Array.from({length:innerWidth<700?35:70},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.6,s:.004+Math.random()*.012,p:Math.random()*6.3}));
const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)};
const draw=t=>{
  const gold=document.documentElement.dataset.theme==='light'?'138,106,15':'243,198,79';
  sx+=(px-sx)*.06;sy+=(py-sy)*.06;
  g.clearRect(0,0,w,h);
  const R=Math.max(w,h),cx=w*.5-sx*36,cy=h*.38-sy*36;
  [[.26,.34,-.35,.11],[.4,.3,.25,-.07],[.56,.36,-.12,.045]].forEach(([k,flat,tilt,speed],i)=>{
    const a=R*k,b=a*flat,rot=tilt+Math.sin(t*.05+i)*.08;
    g.beginPath();g.ellipse(cx,cy,a,b,rot,0,6.2832);g.strokeStyle=`rgba(${gold},.17)`;g.lineWidth=1;g.stroke();
    const u=t*speed+i*2,ex=a*Math.cos(u),ey=b*Math.sin(u),
      x=cx+ex*Math.cos(rot)-ey*Math.sin(rot),y=cy+ex*Math.sin(rot)+ey*Math.cos(rot);
    [[11,.1],[5,.25],[2.4,.9]].forEach(([r,o])=>{g.beginPath();g.arc(x,y,r,0,6.2832);g.fillStyle=`rgba(${gold},${o})`;g.fill()});
  });
  for(const d of dust){
    const y=((d.y-t*d.s)%1+1)%1;
    g.beginPath();g.arc(d.x*w-sx*d.r*22,y*h-sy*d.r*22,d.r,0,6.2832);
    g.fillStyle=`rgba(${gold},${.25+.3*Math.sin(t+d.p)**2})`;g.fill();
  }
};
const loop=now=>{
  requestAnimationFrame(loop);
  if(now-prev<32||document.getElementById('lvl'))return; /* ~30fps, idle inside lessons */
  prev=now;draw(still.matches?0:now/1000);
};
size();addEventListener('resize',size);requestAnimationFrame(loop);
})();
