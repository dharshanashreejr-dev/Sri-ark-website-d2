import {useEffect,useRef} from 'react';
import {Link} from 'react-router-dom';
import {services} from './data';
const imgs=['electrical','hvac','fire','bim','cost'];
const C=['#FF4A12','#FF5A1F','#FF6B2C','#FF8A3D','#FFB06A','#FFD9B5','#FFF3E6'];
const hash=(a:number,b:number,c:number)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};

export function Belt(){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{
  const el=root.current!,q=(s:string)=>el.querySelector(s) as HTMLElement;
  const belt=q('.bl-belt'),cv=q('canvas') as HTMLCanvasElement,ctx=cv.getContext('2d')!,num=q('.bl-n'),lab=q('.bl-q');
  const cards=[...el.querySelectorAll<HTMLElement>('.bl-card')],codes=[...el.querySelectorAll<HTMLElement>('.bl-code')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,cw=0,ch=0,gap=0,dpr=1,off=0,vel=0,hover=0,over=0,drag=false,lx=0,last=performance.now(),id=0;
  const sparks:{x:number;y:number;vx:number;vy:number;s:number;l:number;c:string}[]=[];
  const measure=()=>{W=el.clientWidth;H=belt.clientHeight;dpr=Math.min(2,devicePixelRatio||1);cw=cards[0].offsetWidth;ch=cards[0].offsetHeight;gap=W*(W<768?.07:.0475);cv.width=W*dpr;cv.height=H*dpr};
  measure();off=W*.5-cw*.62;addEventListener('resize',measure);
  belt.onpointerenter=()=>over=1;belt.onpointerleave=()=>over=0;
  belt.onpointerdown=e=>{drag=true;lx=e.clientX;vel=0;belt.setPointerCapture(e.pointerId)};
  belt.onpointermove=e=>{if(!drag)return;const d=e.clientX-lx;off+=d;vel=d*40;lx=e.clientX};
  belt.onpointerup=belt.onpointercancel=()=>{drag=false};
  const frame=(now:number)=>{
   const dt=Math.min(.05,(now-last)/1000),t=now/1000,Lx=W/2;last=now;
   hover+=(over-hover)*(1-Math.exp(-dt*4));
   if(!drag){vel+=((reduce?0:-W*.075)*(1-.65*hover)-vel)*(1-Math.exp(-dt*2.2));off+=vel*dt}
   const span=cw+gap,period=span*cards.length;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
   cards.forEach((card,i)=>{
    const x=(((off+i*span+span)%period)+period)%period-span,cut=Math.max(0,Math.min(cw,Lx-x)),code=codes[i];
    card.style.transform=code.style.transform=`translate3d(${x}px,0,0)`;
    card.style.clipPath=cut?`inset(0 0 0 ${cut}px round 0 20px 20px 0)`:'';
    card.style.maskImage=card.style.webkitMaskImage=cut?`linear-gradient(90deg,transparent ${cut}px,#000 ${cut+26}px)`:'none';
    code.style.clipPath=`inset(0 ${cw-cut}px 0 0)`;code.style.visibility=cut?'visible':'hidden';
    if(cut>0&&cut<cw){num.textContent=Math.round(cut/cw*100)+'%';lab.textContent=services[i][0]}
    if(!cut||x+cw<=Lx)return;
    const g=ctx.createLinearGradient(Lx,0,Lx+150,0);g.addColorStop(0,'rgba(255,96,40,.42)');g.addColorStop(1,'rgba(255,96,40,0)');
    ctx.fillStyle=g;ctx.fillRect(Lx,70,Math.min(150,x+cw-Lx),ch);
    const R=cw*.3,g0=Math.floor(cut/3),step=reduce?0:Math.floor(t*9);
    for(let j=0;j<=R/3+1;j++){const gx=g0+j,sx=x+gx*3,d=sx-Lx;if(d<-1||sx>x+cw)continue;
     const p=Math.pow(Math.max(0,1-d/R),1.7),rows=Math.ceil(ch/3);
     for(let r=-5;r<rows+5;r++){const pr=r<0||r>=rows?p*.08:p*.92,h=hash(gx,r,i);
      if(h>pr||(!reduce&&hash(gx,r,step+97)<.22))continue;
      const h2=hash(r,gx,i+31),s=1.1+h2*1.7;ctx.fillStyle=C[d<10?4+Math.floor(h2*3):Math.floor(h2*h2*7)];
      ctx.fillRect(sx+(h-pr/2)/pr*1.6,70+r*3+(h2-.5)*1.6,s,s)}}
    if(!reduce)for(let s=0;s<3;s++)sparks.push({x:Lx+Math.random()*30,y:60+Math.random()*(ch+20),vx:Math.random()*70-30,vy:Math.random()*50-25,s:.8+Math.random()*1.8,l:.3+Math.random()*.8,c:C[Math.random()*7|0]});
   });
   for(let k=sparks.length-1;k>=0;k--){const f=sparks[k];if((f.l-=dt)<=0){sparks.splice(k,1);continue}f.x+=(f.vx+vel*.6)*dt;f.y+=f.vy*dt;ctx.globalAlpha=Math.min(1,f.l*2.2);ctx.fillStyle=f.c;ctx.fillRect(f.x,f.y,f.s,f.s)}
   ctx.globalAlpha=1;id=requestAnimationFrame(frame)};
  id=requestAnimationFrame(frame);
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',measure)};
 },[]);
 return <section className="bl" ref={root}>
  <div className="bl-head"><div><small>ABOUT SRI ARK</small><h1>Built for site.<br/><em>Modelled before it.</em></h1></div>
   <div><p>Sri Ark is a multidisciplinary engineering consultancy. We turn design intent into coordinated, buildable information, from first brief through construction.</p><Link className="bl-cta" to="/contact">Talk to our team</Link></div></div>
  <div className="bl-badge"><small>Scanned into the model</small><div><span className="bl-n">0%</span><span className="bl-q"/></div></div>
  <div className="bl-belt">
   {services.map(([n,d,list],i)=><div key={n}>
    <pre className="bl-code">{`<!-- model data: ${n} -->\n\n<discipline name="${n}">\n  <scope>${d}</scope>\n${list.map(x=>`  <item>${x}</item>`).join('\n')}\n</discipline>`}</pre>
    <div className="bl-card" style={{backgroundImage:`linear-gradient(transparent 30%,#06171cee),url(/img/${imgs[i]}.svg)`}}><h3>{n}</h3><p>{d}</p></div></div>)}
   <canvas/>
  </div>
  <div className="bl-scan"/>
 </section>}
