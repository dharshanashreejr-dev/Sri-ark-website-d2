import {useRef,useState} from 'react';
import {motion,useScroll,useTransform,useMotionValueEvent,useReducedMotion,useMotionValue} from 'motion/react';

const steps=[['Brief','We study the RFQ, site data and architectural drawings.'],['Concept','Load calculations, system options and design direction.'],['Coordination','Revit modelling and clash reviews across disciplines.'],['Delivery','BOQ, approvals, construction support and as-builts.']];
const floors=[120,180,240,300,360];
const site=['M40 420H760','M180 40V450','M400 40V450','M620 40V450'];
const frame=['M180 420V100H620V420','M400 100V420',...floors.map(y=>`M180 ${y}H620`),'M160 100H640','M300 100V60H500V100'];
const services:[string,string][]=[['#f97316','M205 420V135H380'],['#2563eb','M425 420V195H600'],['#0d9488','M230 420V255H575V135'],['#dc2626','M595 420V315H215V195']];

export function Process(){
 const ref=useRef<HTMLElement>(null),[on,set]=useState(0),still=useReducedMotion(),full=useMotionValue(1);
 const {scrollYProgress:p}=useScroll({target:ref,offset:['start start','end end']});
 useMotionValueEvent(p,'change',v=>set(Math.min(3,Math.floor(v*4))));
 const a=useTransform(p,[0,.18],[.25,1]),b=useTransform(p,[.2,.46],[0,1]),c=useTransform(p,[.48,.72],[0,1]),d=useTransform(p,[.75,.95],[0,1]);
 const go=(i:number)=>{const el=ref.current!;scrollTo({top:el.getBoundingClientRect().top+scrollY+(el.offsetHeight-innerHeight)*(i*.25+.22),behavior:still?'auto':'smooth'})};
 return <section ref={ref} className="h-draw"><div className="h-pin"><div className="wrap">
  <h2>Drawn right, <em>before it is built.</em></h2>
  <svg viewBox="0 0 800 460" role="img" aria-label="A building drawing that develops from site grid to finished building">
   <motion.g fill="none" stroke="#9aa8c0" strokeDasharray="6 6">{site.map(d=><motion.path key={d} d={d} style={{opacity:still?full:a}}/>)}</motion.g>
   <motion.g style={{opacity:still?full:d}}>
    <rect x="180" y="100" width="440" height="320" fill="#0b2a5b"/>
    {floors.concat(420).map(y=>[0,1,2,3,4,5,6,7].map(k=><rect key={y+'-'+k} x={196+k*53} y={y-46} width="37" height="32" fill={(k+y/60)%3?'#fdba74':'#1d4480'}/>))}
   </motion.g>
   <g fill="none" stroke="#0b1426" strokeWidth="2.5">{frame.map(d=><motion.path key={d} d={d} style={{pathLength:still?full:b,opacity:b}}/>)}</g>
   <g fill="none" strokeWidth="7" strokeLinejoin="round">{services.map(([k,d])=><motion.path key={k} d={d} stroke={k} style={{pathLength:still?full:c,opacity:c}}/>)}</g>
  </svg>
  <div className="h-stages">{steps.map(([h,t],i)=><button key={h} className={i===on?'on':i<on?'done':''} aria-current={i===on?'step':undefined} onClick={()=>go(i)}><b>{h}</b><span>{t}</span></button>)}</div>
 </div></div></section>}
