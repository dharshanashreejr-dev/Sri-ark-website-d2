import {useEffect,useRef} from 'react';
import {Quote} from 'lucide-react';
import {logos,quoteImg} from '../content';
import {useInViewAnimation} from '../hooks/useInViewAnimation';
export function TestimonialSection(){
 const {ref,anim}=useInViewAnimation();const img=useRef<HTMLImageElement>(null);
 useEffect(()=>{const el=img.current!;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let raf=0,on=false;
  const move=()=>{raf=0;const r=el.parentElement!.getBoundingClientRect();const p=(innerHeight-r.top)/(innerHeight+r.height);
   el.style.translate=`0 ${(Math.min(1,Math.max(0,p))-.5)*-200}px`};
  const scroll=()=>{if(on&&!raf)raf=requestAnimationFrame(move)};
  const o=new IntersectionObserver(([e])=>{on=e.isIntersecting;scroll()});o.observe(el.parentElement!);
  addEventListener('scroll',scroll,{passive:true});
  return()=>{o.disconnect();removeEventListener('scroll',scroll);cancelAnimationFrame(raf)}},[]);
 return <section ref={ref} className="cs-quote">
  <div {...anim(.1)}><Quote size={24}/></div>
  <div {...anim(.2)}><h2 className="cs-h">We design every drawing as if we had to <span className="serif">build</span> it ourselves</h2></div>
  <div {...anim(.3)}><i>Sri Ark Engineering Consultants</i></div>
  <div {...anim(.4)}><ul className="cs-logos">{logos.map(l=><li key={l}>{l}</li>)}</ul></div>
  <div {...anim(.5)}><div className="cs-par"><img ref={img} src={quoteImg} alt=""/></div></div>
 </section>}
