import {useRef} from 'react';
import {motion,useScroll,useTransform,useReducedMotion,MotionValue} from 'motion/react';
import {Photo} from './Photo';

function Word({w,i,n,p}:{w:string;i:number;n:number;p:MotionValue<number>}){
 const at=i/n*.8;
 const opacity=useTransform(p,[at,at+.08],[.08,1]);
 const color=useTransform(p,[at,at+.08,at+.2],['#f97316','#f97316','var(--end)']);
 return <motion.span className="word" style={{opacity,color}}>{w}</motion.span>}

function Reveal({text,p}:{text:string;p:MotionValue<number>}){
 const still=useReducedMotion(),words=text.split(' ');
 if(still)return <>{text}</>;
 return <><span className="sr">{text}</span><span aria-hidden>{words.map((w,k)=><span key={k}><Word w={w} i={k} n={words.length} p={p}/> </span>)}</span></>}

export function Story(){
 const a=useRef<HTMLElement>(null),b=useRef<HTMLElement>(null);
 const one=useScroll({target:a,offset:['start .6','end end']}).scrollYProgress;
 const two=useScroll({target:b,offset:['start .8','start .1']}).scrollYProgress;
 const glow=useTransform(one,[0,1],[.6,1.8]),zoom=useTransform(two,[0,1],[1.15,1]);
 return <>
  <section ref={a} className="h-say"><div>
   <motion.i style={{scale:glow}}/>
   <p><Reveal p={one} text="Sri Ark is your engineering partner that sizes loads, models in Revit, resolves clashes, prepares BOQs, supports approvals and stays with you until the building works."/></p>
  </div></section>
  <section ref={b} className="h-split">
   <div>
    <h2><Reveal p={two} text="Engineering that works the way you build"/></h2>
    <div className="h-row"><h3>Developers and EPC teams</h3><p><b>Fewer clashes. Clearer quantities. Smoother approvals.</b> We coordinate electrical, HVAC, plumbing and fire systems in one model, so your site team can focus on delivery.</p></div>
   </div>
   <figure><motion.div style={{scale:zoom}}><Photo name="tower" alt="High-rise buildings"/></motion.div></figure>
  </section>
 </>}
