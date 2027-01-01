import {useEffect,useRef,CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import {services,codes,wa} from './data';
import {Photo} from './home/Photo';
import './home/home.css';
import './services.css';

const VIDEO='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261218_054757_7cc3b215-2a5c-4425-8743-b8907a83989f.mp4';
const CHECK='https://cdn.prod.website-files.com/6720dd1ab6df0da205830ab1/686cc068490683bbb3377d04_bullet-list.svg';

/* change this one line to use another hero picture, e.g. '/images/services-hero.jpg' from public folder */
const HERO='https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80';

/* one line icon per service, same order as `services` in data */
const ICONS=[
 'M27 4 12 27h11l-2 17 15-24H25z',
 'M24 24m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M24 20C18 8 30 2 32 10s-4 11-8 10M28 24c12-6 18 6 10 8s-11-4-10-8M24 28c6 12-6 18-8 10s4-11 8-10M20 24C8 30 2 18 10 16s11 4 10 8',
 'M24 4C18 14 10 21 10 30a14 14 0 0 0 28 0C38 21 30 14 24 4zM24 40c-8-2-7-10 0-16 7 6 8 14 0 16',
 'M24 4 42 14v20L24 44 6 34V14zM6 14l18 10 18-10M24 24v20',
 'M10 4h20l8 8v32H10zM30 4v8h8M16 22h16M16 29h16M16 36l3 3 6-6',
 'M8 40C8 18 22 8 42 6c0 22-10 36-28 34M8 42c6-12 14-18 24-24',
 'M6 44h36M12 44V10h26M12 18l8-8M32 10v14M27 24h10v8H27z'];

/* adds .in to every [data-r] when it scrolls into view, and drives the hero parallax + progress bar */
function useScrollFx(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const root=ref.current!;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  root.classList.add('fx');
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.15});
  root.querySelectorAll('[data-r]').forEach(el=>o.observe(el));
  const scroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;
   root.style.setProperty('--py',Math.min(scrollY,1200)*.3+'px');
   root.style.setProperty('--prog',String(max>0?scrollY/max:0))};
  scroll();addEventListener('scroll',scroll,{passive:true});
  return()=>{o.disconnect();removeEventListener('scroll',scroll)}},[]);
 return ref}

const Badge=({children}:{children:string})=><div className="nc-badge"><i aria-hidden="true"/>{children}</div>;

/* the video plays only while its circle is on screen */
function Orb(){
 const ref=useRef<HTMLVideoElement>(null);
 useEffect(()=>{const v=ref.current!;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause()});
  o.observe(v);return()=>o.disconnect()},[]);
 return <div className="nc-center" data-r="zoom"><div className="nc-circle"><video ref={ref} src={VIDEO} loop muted playsInline preload="metadata" aria-hidden="true"/></div></div>}

const Col=({items,side}:{items:readonly string[];side:string})=>
 <ul className={'nc-col '+side}>{items.map((x,i)=><li key={x} className="nc-card" data-r={side} style={{'--d':i*80+'ms'} as CSSProperties}><img src={CHECK} alt="" aria-hidden="true"/><span>{x}</span></li>)}</ul>;

export function Services(){
 const fx=useScrollFx();
 return <div ref={fx} className="sv-page"><div className="sv-progress" aria-hidden="true"/><div className="home"><section className="h-hero">
   <div className="h-slide on sv-hero"><img src={HERO} alt="Engineering drawings being worked on"/></div>
   <div className="h-title">
    <h1>Seven services.<br/><em>Zero silos.</em></h1>
    <p>Scroll through each discipline and see what it covers.</p>
    <div className="actions"><Link className="btn" to="/contact">Discuss your project</Link><Link className="btn line" to="/projects">Our portfolio</Link></div>
   </div>
   <div className="h-tag one"><i/><div><Photo name="plant" w={300}/><p><b>66 kV</b>substation design</p></div></div>
   <div className="h-tag two"><i/><div><Photo name="studio" w={300}/><p><b>LOD 500</b>BIM models</p></div></div>
  </section></div>
  <div className="nc">
  <section className="sv-index" aria-labelledby="sv-title">
   <header data-r="up"><h2 id="sv-title">Pick your discipline</h2><p>Seven teams, one coordinated drawing set.</p></header>
   <nav className="sv-grid" aria-label="Services">{services.map(([n,d,list],k)=>
    <a key={n} href={'#sv'+k} data-r="up" style={{'--d':(k%4)*90+'ms','--hue':k*24+'deg'} as CSSProperties} onClick={e=>{e.preventDefault();document.getElementById('sv'+k)?.scrollIntoView({behavior:'smooth'})}}>
     <svg viewBox="0 0 48 48" aria-hidden="true"><path d={ICONS[k%ICONS.length]} pathLength={1}/></svg>
     <h3>{n}</h3><p>{d}</p>
     <small>See all {list.length} items</small>
    </a>)}</nav>
  </section>
  {services.map(([name,text,list],k)=>{const half=Math.ceil(list.length/2);
   return <section key={name} id={'sv'+k} className="nc-section" style={{'--turn':k*24+'deg'} as CSSProperties}>
    <div className="nc-head" data-r="up"><Badge>{name}</Badge><h2 className="nc-grad">{text}</h2></div>
    <div className="nc-grid"><Col side="left" items={list.slice(0,half)}/><Orb/><Col side="right" items={list.slice(half)}/></div>
   </section>})}
  <div className="nc-codes" aria-label="Design codes">{codes.map(c=><span key={c}>{c}</span>)}</div>
  <section className="nc-section nc-end" data-r="up">
   <h2>Have a scope ready?</h2>
   <p>Send the drawings and we will map the disciplines you need.</p>
   <div className="nc-actions"><Link className="nc-btn" to="/contact">Send RFQ</Link><a className="nc-btn alt" href={wa}>WhatsApp us</a></div>
  </section>
 </div></div>}
