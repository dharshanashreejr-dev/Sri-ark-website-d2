import {useEffect,useRef,useState,CSSProperties} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {services,projects,codes} from './data';
import {PageFooter,Hero} from './ui';
import './redesign.css';
import {Gl} from './gl';

const LINKS=[['/','Home'],['/about','About Us'],['/services','Services'],['/projects','Our Projects'],['/clients','Our Clients'],['/career','Career'],['/contact','Contact Us']];
const V=(o:Record<string,string|number>)=>o as CSSProperties;

export function Nav(){
 const {pathname}=useLocation(),[open,setOpen]=useState(false),[solid,setSolid]=useState(false),bar=useRef<HTMLElement>(null);
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{const f=()=>{setSolid(scrollY>30);const m=document.documentElement.scrollHeight-innerHeight;bar.current!.style.transform=`scaleX(${m?scrollY/m:0})`};
  f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[pathname]);
 return <div role="banner" className={'nx'+(solid?' solid':'')+(open?' open':'')}>
  <Link to="/" className="nx-brand"><i>SA</i><span>SRI ARK<small>Engineering Consultants</small></span></Link>
  <nav aria-label="Main">{LINKS.map(([to,n],i)=><NavLink key={to} to={to} end style={V({'--i':i})}><span data-t={n}>{n}</span></NavLink>)}</nav>
  <Link to="/contact#project-inquiry" className="nx-cta">Discuss a project</Link>
  <button className="nx-burger" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><b/><b/></button>
  <em ref={bar} className="nx-bar"/>
 </div>}

/* one scroll driver: [data-r] reveals once, [data-p] gets --p (0 to 1) */
export function useScroll(dep?:unknown){
 useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
  document.querySelectorAll('[data-r]').forEach(e=>io.observe(e));
  const f=()=>document.querySelectorAll<HTMLElement>('[data-p]').forEach(el=>{const r=el.getBoundingClientRect(),pin=el.dataset.p==='pin';
   const p=pin?-r.top/(r.height-innerHeight):(innerHeight-r.top)/(innerHeight+r.height);el.style.setProperty('--p',String(Math.max(0,Math.min(1,p))))});
  f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);
  return()=>{io.disconnect();removeEventListener('scroll',f);removeEventListener('resize',f)}},[dep]);
}
const Img=({n,alt}:{n:string;alt:string})=><figure className="rx-img" data-r data-p><img src={`/img/${n}.svg`} alt={alt}/></figure>;
export const Head=({a,b,text}:{a:string;b:string;text:string})=><div className="rx-head" data-r><h1><span>{a}</span><span>{b}</span></h1><p>{text}</p></div>;

export function About(){
 useScroll();
 const values=[['Clarity','We explain options in plain terms, state assumptions on drawings and flag open questions early.','#1F4FD8'],
  ['Coordination','Electrical, HVAC, plumbing and fire routes are modelled together and clash-checked in Navisworks.','#087A62'],
  ['Commitment','Reviews, revision control and construction support continue until as-builts are issued.','#14171C']];
 return <div className="rx">
  <Hero img="office" title="Engineers who think in systems." text="An ISO 9001:2015 and ISO 19650 aligned MEP and BIM consultancy in Chennai and Secunderabad."/>
  <div className="rx-zoom" data-p><img src="/img/office.svg" alt="Engineering studio"/></div>
  <div className="rx-marq" data-p aria-hidden="true"><div>{[...codes,...codes].map((c,i)=><span key={i}>{c}</span>)}</div></div>
  <section className="rx-stack">{values.map(([h,p,c],i)=><article key={h} style={V({'--c':c,'--i':i})}><h2>{h}</h2><p>{p}</p></article>)}</section>
  <section className="rx-duo"><Img n="bim" alt="BIM model"/><Img n="electrical" alt="Substation design"/></section>
  <PageFooter page="About"/></div>}

const imgs=['electrical','hvac','fire','bim','cost'],tint=['#FFF1DC','#E3EBFF','#FDE5E3','#EEE6FC','#DFF4EC'];
export function Services(){
 const [on,setOn]=useState(0);useScroll();
 useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setOn(Number((e.target as HTMLElement).dataset.k))),{rootMargin:'-45% 0px -45%'});
  document.querySelectorAll('[data-k]').forEach(e=>io.observe(e));return()=>io.disconnect()},[]);
 return <div className="rx">
  <Hero img="electrical" title="Five services. Zero silos." text="Scroll through each discipline and see what it covers."/>
  <section className="rx-story" style={{background:tint[on]}}>
   <div className="rx-screen">{imgs.map((n,i)=><img key={n} className={i===on?'on':''} src={`/img/${n}.svg`} alt={services[i][0]}/>)}</div>
   <div>{services.map(([n,d,l],i)=><article key={n} data-k={i} className={i===on?'on':''}><h2>{n}</h2><p>{d}</p><ul>{l.map((x,j)=><li key={x} style={V({'--i':j})}>{x}</li>)}</ul></article>)}</div>
  </section>
  <div className="rx-end"><Link className="nx-cta" to="/contact#project-inquiry">Discuss your scope</Link></div>
  <PageFooter page="Services"/></div>}

const art:Record<string,string>={'Agri-Logistics':'silo',Industrial:'warehouse',Residential:'housing',Commercial:'office'};
export function Projects(){
 const [f,setF]=useState('All'),list=projects.filter(p=>f==='All'||p[1]===f);useScroll(f);
 return <div className="rx">
  <div className="rx-top"><Hero img="silo" title="Built across four sectors." text="Keep scrolling and the gallery moves sideways."/><Gl kind="city"/></div>
  <section className="rx-pin" data-p="pin" style={V({'--n':list.length})}>
   <div className="rx-view">
    <div className="rx-tabs">{['All',...Object.keys(art)].map(x=><button key={x} aria-pressed={x===f} onClick={()=>setF(x)}>{x}</button>)}</div>
    <div className="rx-track" key={f}>{list.map(([n,s],i)=><article key={n} style={V({'--i':i})}><img src={`/img/${art[s]}.svg`} alt={n}/><div><h3>{n}</h3><p>{s}</p></div></article>)}</div>
   </div>
  </section>
  <PageFooter page="Projects"/></div>}
