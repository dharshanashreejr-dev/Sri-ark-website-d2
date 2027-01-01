import {useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence,MotionConfig,motion,useMotionValueEvent,useScroll} from 'motion/react';
import {projects,sectors,wa} from './data';
import './projectsPage.css';

const pic=(id:string,w=900)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const photos=['1581092921461-eab62e97a780','1586528116311-ad8dd3c8310d','1553413077-190dd305871c','1581091226825-a6a2a5aee158','1600607687939-ce8a6c25118c','1487958449943-2429e8be8625','1486406146926-c627a92ad1ab','1497366216548-37526070297c'];
const all=projects.map(([name,sector],i)=>({name,sector,img:photos[i%photos.length]}));
const info=(s:string)=>sectors.find(v=>v[0]===s)!;

export function Projects(){
 const [tab,setTab]=useState('All');
 const list=all.filter(p=>tab==='All'||p.sector===tab);
 return <MotionConfig reducedMotion="user"><div className="pj">
  <section className="pj-hero">
   <img src={pic('1486406146926-c627a92ad1ab',2000)} alt=""/><i className="pj-grid"/><i className="pj-glow"/>
   <motion.div className="wrap" initial={{opacity:0,y:36}} animate={{opacity:1,y:0}} transition={{duration:.9}}>
    <h1>Built across four sectors.</h1>
    <p>Electrical, MEP and Revit BIM engineering for storage, industry, homes and workplaces.</p>
    <div className="pj-actions"><a className="pj-btn" href="#work">Explore projects</a><Link className="pj-btn line" to="/contact">Discuss your project</Link></div>
   </motion.div>
  </section>
  <div className="pj-band" aria-hidden="true"><div>{[0,1,2,3].map(k=>sectors.map(s=><span key={k+s[0]}>{s[0]}</span>))}</div></div>
  <section className="pj-work" id="work"><div className="wrap">
   <h2>Made for the real world.</h2>
   <div className="pj-tabs">{['All',...sectors.map(s=>s[0])].map(n=><button key={n} aria-pressed={tab===n} onClick={()=>setTab(n)}>
    {tab===n&&<motion.i layoutId="pj-pill"/>}<span>{n}</span></button>)}</div>
  </div><Stage key={tab} list={list}/></section>
  <section className="pj-cta"><div className="wrap"><h2>Let’s shape the next one.</h2><div className="pj-actions"><Link className="pj-btn" to="/contact">Send RFQ</Link><a className="pj-btn line" href={wa} target="_blank" rel="noreferrer">WhatsApp us</a></div></div></section>
 </div></MotionConfig>}

function Stage({list}:{list:typeof all}){
 const ref=useRef<HTMLDivElement>(null),[at,setAt]=useState(0),n=list.length;
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 useMotionValueEvent(scrollYProgress,'change',v=>setAt(Math.max(0,Math.min(n-1,Math.floor(v*n)))));
 const go=(i:number)=>{const el=ref.current!;scrollTo({top:el.getBoundingClientRect().top+scrollY+(el.offsetHeight-innerHeight)*(i+.5)/n,behavior:'smooth'})};
 const p=list[at],x=info(p.sector);
 return <div ref={ref} className="pj-track" style={{height:`${n*75+100}vh`}}><div className="pj-stage">
  <AnimatePresence initial={false}><motion.div key={p.name} className="pj-blinds" role="img" aria-label={p.name} exit={{opacity:.99,transition:{duration:1.1}}}>
   {[0,1,2,3,4,5].map(k=><motion.i key={k} style={{left:`${k*100/6}%`}} initial={{clipPath:k%2?'inset(100% 0 0 0)':'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0% 0 0% 0)'}} transition={{duration:.7,delay:k*.07,ease:[.76,0,.24,1]}}>
    <b style={{left:`${-k*100}%`,backgroundImage:`url(${pic(p.img,1600)})`}}/></motion.i>)}
  </motion.div></AnimatePresence>
  <div className="pj-tint"/>
  <motion.div key={p.name} className="pj-show" initial="a" animate="b" transition={{staggerChildren:.1,delayChildren:.35}}>
   {[<small>{p.sector}</small>,<h3>{p.name}</h3>,<p>{x[2]}</p>,<em>{x[1]}</em>,<Link className="pj-btn" to="/contact">Ask about this project</Link>].map((el,i)=>
    <div key={i} className="pj-mask"><motion.div variants={{a:{y:'110%'},b:{y:0}}} transition={{duration:.6}}>{el}</motion.div></div>)}
  </motion.div>
  <nav className="pj-rail" aria-label="Projects">{list.map((q,i)=><button key={q.name} aria-current={i===at} onClick={()=>go(i)}><span>{q.name}</span><i/></button>)}</nav>
  <motion.div className="pj-progress" style={{scaleX:scrollYProgress}}/>
 </div></div>}
