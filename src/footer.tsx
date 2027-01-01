import {useRef} from 'react';
import {Link} from 'react-router-dom';
import {motion,useScroll,useTransform} from 'motion/react';
import {Facebook,Twitter,Instagram,Linkedin} from 'lucide-react';
import {phone,email} from './data';

const BG='https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260430_115327_3f256636-9e63-4885-8d0b-09317dc2b0a5.png&w=1280&q=85';
const TRUCK='https://roof-wish-40038865.figma.site/_components/v2/f31fd17907ce60745d45e83a61d44fd3810d5f25/truck_1.8c4bff83.png';
const cols:[string,[string,string][]][]=[
 ['Company',[['About Us','/about'],['Services','/services'],['Projects','/projects']]],
 ['Work with us',[['Clients','/clients'],['Career','/career']]],
 ['Contact',[['Send inquiry','/contact'],[phone,'tel:'+phone.replace(/ /g,'')],[email,'mailto:'+email]]]];
const item='font-medium text-gray-500 transition-colors hover:text-orange-600 break-all';

export function Footer(){
 const ref=useRef<HTMLElement>(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(scrollYProgress,[0,1],[-50,150]);
 return <footer>
  <section ref={ref} className="relative h-screen min-h-[640px] overflow-hidden bg-cover bg-center" style={{backgroundImage:`url("${BG}")`}}>
   <div className="absolute top-0 w-full px-4 pt-6">
    <motion.div initial={{opacity:0,y:-20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8,ease:'easeOut'}} className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white/95 shadow-xl backdrop-blur-sm lg:rounded-3xl">
     <div className="flex flex-col justify-between gap-6 p-6 md:flex-row md:p-10">
      <div className="flex items-center gap-3 self-start">
       <span className="h-10 w-10 rounded-lg bg-orange-500 p-2 shadow-inner md:h-12 md:w-12"><svg viewBox="0 0 256 256" aria-hidden="true"><path fill="#fff" d="M 228 0 C 172.772 0 128 44.772 128 100 L 128 0 L 0 0 L 0 28 C 0 83.228 44.772 128 100 128 L 0 128 L 0 256 L 28 256 C 83.228 256 128 211.228 128 156 L 128 256 L 256 256 L 256 228 C 256 172.772 211.228 128 156 128 L 256 128 L 256 0 Z"/></svg></span>
       <span className="text-2xl font-bold tracking-tighter text-gray-900 md:text-3xl">SRI ARK</span>
      </div>
      <div className="flex flex-wrap gap-6 md:gap-12">{cols.map(([h,list])=><div key={h} className="flex flex-col gap-2">
       <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900">{h}</h3>
       {list.map(([n,to])=>to.startsWith('/')?<Link key={n} to={to} className={item}>{n}</Link>:<a key={n} href={to} className={item}>{n}</a>)}
      </div>)}</div>
     </div>
     <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-white px-6 py-4 md:px-10">
      <p className="text-sm font-medium text-gray-500">© 2026 Sri Ark Engineering Consultants. All Rights Reserved<br/>MSME: UDYAM-TS-20-0012633 | GST: 36BDMPS0563A1ZN</p>
      <div className="flex gap-2">{[Facebook,Twitter,Instagram,Linkedin].map((Icon,i)=><a key={i} href="#" onClick={e=>e.preventDefault()} aria-label={['Facebook','Twitter','Instagram','LinkedIn'][i]} className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 text-gray-500 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white"><Icon className="h-5 w-5"/></a>)}</div>
     </div>
    </motion.div>
   </div>
   <motion.div style={{y}} className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-full">
    <img src={TRUCK} alt="" className="h-full w-full origin-bottom scale-[1.5] object-contain object-bottom sm:scale-110 md:scale-[2.0] lg:scale-105"/>
   </motion.div>
  </section>
 </footer>}
