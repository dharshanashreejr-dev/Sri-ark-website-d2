import {useEffect,useState,CSSProperties} from 'react';
import './values.css';

const items=[
 {h:'Clarity',c:'#6f9dff',p:'We explain options in plain terms, state assumptions on drawings and flag open questions early.',
  art:'M28 8a20 20 0 1 0 .1 0M43 43l15 15M20 24h16M20 32h12'},
 {h:'Coordination',c:'#35cfa4',p:'Electrical, HVAC, plumbing and fire routes are modelled together and clash-checked in Navisworks.',
  art:'M24 14a16 16 0 1 0 .1 0M40 14a16 16 0 1 0 .1 0M32 30a16 16 0 1 0 .1 0'},
 {h:'Commitment',c:'#ff9a57',p:'Reviews, revision control and construction support continue until as-builts are issued.',
  art:'M32 6l22 9v16c0 14-9 23-22 28C19 54 10 45 10 31V15ZM22 32l7 7 14-15'}];
export function Values(){
 const [on,set]=useState(1),[held,setHeld]=useState(false);
 useEffect(()=>{if(held||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const id=setInterval(()=>set(n=>(n+1)%3),3200);return()=>clearInterval(id)},[held]);
 return <section className="vx" onPointerLeave={()=>setHeld(false)}>
  {items.map((x,i)=><button key={x.h} aria-pressed={i===on} style={{'--c':x.c} as CSSProperties}
    onPointerEnter={()=>{set(i);setHeld(true)}} onClick={()=>{set(i);setHeld(true)}} onFocus={()=>{set(i);setHeld(true)}}>
   <span className="vx-orbit"><svg viewBox="0 0 64 64" aria-hidden="true"><path d={x.art} pathLength={1}/></svg></span>
   <span className="vx-copy"><strong>{x.h}</strong><span>{x.p}</span></span></button>)}
 </section>}
