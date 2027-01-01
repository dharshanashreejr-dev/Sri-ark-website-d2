import {useEffect,useState,CSSProperties} from 'react';
import './vision.css';

const items=[
 {t:'Mission',c:'#4f8cff',p:'To be one of the premier technical solution providers in engineering design and turnkey projects, delighting customers through quality work, competitive pricing and on-time delivery.',
  art:'M200 70a130 130 0 1 0 .1 0M200 125a75 75 0 1 0 .1 0M200 180a20 20 0 1 0 .1 0M200 30v90M200 280v90M30 200h90M280 200h90'},
 {t:'Vision',c:'#22d3a6',p:'To add value in every project through innovative, latest technology, ensuring reliability, sustainability and lasting customer confidence.',
  art:'M40 200Q200 40 360 200Q200 360 40 200ZM200 140a60 60 0 1 0 .1 0M200 178a22 22 0 1 0 .1 0M200 30v50M100 60l25 42M300 60l-25 42'},
 {t:'Objective',c:'#ff9142',p:'To deliver quality on time by involving our dedicated technical team from day one and retaining the same core team through handover.',
  art:'M40 340H130V260H220V180H310V80M310 80l70 25-70 28M40 325a15 15 0 1 0 .1 0M130 245a15 15 0 1 0 .1 0M220 165a15 15 0 1 0 .1 0'}
];

export function Vision(){
 const [i,set]=useState(0),[hover,setHover]=useState(false);
 // i is a dependency, so a manual click restarts the full wait before the next auto switch
 useEffect(()=>{if(hover||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const id=setTimeout(()=>set((i+1)%3),4000);return()=>clearTimeout(id)},[i,hover]);
 const {t,c,p,art}=items[i];
 return <section className="sld" style={{'--c':c} as CSSProperties}>
  <h2>Switch on what drives us</h2>
  <div className="sld-row">
   <div className="sld-bus">
    {items.map((x,k)=><button key={x.t} aria-pressed={k===i} style={{'--k':x.c} as CSSProperties} onClick={()=>set(k)}>
     <span className="sld-breaker"><b/></span>{x.t}</button>)}
   </div>
   <div className="sld-glass" key={t} onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)}>
    <svg viewBox="0 0 400 400" aria-hidden="true"><path className="draw" d={art} pathLength={1}/><path className="flow" d={art}/></svg>
    <div><h3>Our {t}</h3><p>{p}</p></div>
   </div>
  </div>
 </section>}
