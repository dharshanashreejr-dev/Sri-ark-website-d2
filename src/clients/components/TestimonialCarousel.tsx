import {useEffect,useState} from 'react';
import {ChevronLeft,ChevronRight,Star} from 'lucide-react';
import {testimonials} from '../content';
import {useInViewAnimation} from '../hooks/useInViewAnimation';
const N=testimonials.length,all=[...testimonials,...testimonials,...testimonials];
export function TestimonialCarousel(){
 const {ref,anim}=useInViewAnimation();
 const [i,setI]=useState(N);const [hover,setHover]=useState(false);const [move,setMove]=useState(true);
 const go=(d:number)=>{setMove(true);setI(x=>Math.max(0,Math.min(N*2+1,x+d)))};
 useEffect(()=>{if(hover)return;const t=setInterval(()=>go(1),3000);return()=>clearInterval(t)},[hover]);
 /* after the slide ends, jump back to the middle copy without animation */
 const end=()=>{if(i>=N*2||i<N){setMove(false);setI(N+i%N)}};
 return <section ref={ref} className="cs-car">
  <div {...anim(.1)}><div className="cs-head"><h2 className="cs-h">What <span className="serif">builders</span> say</h2>
   <div className="cs-stars">{[0,1,2,3,4].map(k=><Star key={k} size={20} fill="#000"/>)}<span>Sample rating</span></div></div></div>
  <div {...anim(.2)}><div onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
   <div className="cs-view"><div className="cs-track" onTransitionEnd={e=>{if(e.target===e.currentTarget)end()}} style={{transform:`translateX(calc(${-i} * (var(--w) + 24px)))`,transition:move?undefined:'none'}}>
    {all.map((t,k)=><article key={k} className={k<i?'gone':''}>
     <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><path fill="#0D212C" d="M0 22V12C0 5 4 1 11 0v4C7 5 5 7 5 11h6v11zm17 0V12C17 5 21 1 28 0v4c-4 1-6 3-6 7h6v11z"/></svg>
     <p>{t.text}</p><div className="cs-who"><span>{t.name.slice(-1)}</span><div><b>{t.name}</b><small>→ {t.role}</small></div></div></article>)}
   </div></div>
   <div className="cs-arrows"><button aria-label="Previous review" onClick={()=>go(-1)}><ChevronLeft/></button><button aria-label="Next review" onClick={()=>go(1)}><ChevronRight/></button></div>
  </div></div>
 </section>}
