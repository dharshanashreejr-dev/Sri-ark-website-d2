import {useEffect,useRef,PointerEvent} from 'react';
import {motion,useScroll} from 'motion/react';
import {codes} from '../data';
import {Hero,Reel} from './Hero';
import {Services} from './Services';
import {Sectors} from './Sectors';
import {Process} from './Process';
import {Faq} from './Faq';
import {Cta} from './Cta';
import {Story} from './Story';
import './home.css';

const TARGETS='.h-band,.h-split figure,.h-row,.h-sec>h2,.h-dark h2,.h-faq h2,.h-cta h2,.h-idx li,.h-view,.h-bands a,.h-codes,.h-faq figure,.h-faq details,.h-cta .actions';

export function Home(){
 const root=useRef<HTMLDivElement>(null),{scrollYProgress}=useScroll();
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const o=new IntersectionObserver(all=>all.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  root.current!.querySelectorAll(TARGETS).forEach(el=>{el.classList.add('rv');o.observe(el)});
  return()=>o.disconnect()},[]);
 const tap=(e:PointerEvent)=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const r=document.createElement('i');r.className='h-tap';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
  r.onanimationend=()=>r.remove();root.current!.appendChild(r)};
 return <div className="home" ref={root} onPointerDown={tap}>
  <motion.div className="h-progress" style={{scaleX:scrollYProgress}}/>
  <Hero/><Story/><Reel/>
  <Services/><Sectors/><Process/>
  <p className="h-codes wrap">Designed to {codes.join(', ')}.</p>
  <Faq/><Cta/>
 </div>}
