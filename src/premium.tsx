import {useEffect,useState,CSSProperties,PointerEvent} from 'react';
import {Link} from 'react-router-dom';
import {useScroll} from './redesign';
import {Hero,PageFooter,Pic} from './ui';
import {services,codes,projects} from './data';
import {Art} from './art';
import {Gl} from './gl';
import './premium.css';
import './projects.css';
import {Vision} from './vision';
import {Scope} from './scope';

const V=(o:Record<string,string|number>)=>o as CSSProperties;
const trades=[['electrical','Electrical','#E08A1E'],['hvac','HVAC','#2457D6'],['fire','Fire protection','#D1412F'],['bim','Revit BIM','#7248C8']];
const values=[['Clarity','We explain options in plain terms, state assumptions on drawings and flag open questions early.','#2457D6'],
 ['Coordination','Electrical, HVAC, plumbing and fire routes are modelled together and clash-checked in Navisworks.','#0B8A70'],
 ['Commitment','Reviews, revision control and construction support continue until as-builts are issued.','#E0661E']];
const glow=(e:PointerEvent<HTMLElement>)=>{const r=e.currentTarget.getBoundingClientRect();
 e.currentTarget.style.setProperty('--x',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--y',e.clientY-r.top+'px')};

export function About(){
 useScroll();
 const [i,set]=useState(0);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const id=setInterval(()=>set(n=>(n+1)%trades.length),2400);return()=>clearInterval(id)},[]);
 const [img,name,c]=trades[i];
 return <div className="rx pm">
  <Hero img="office" title="Engineers who think in systems." text="An ISO 9001:2015 and ISO 19650 aligned MEP and BIM consultancy in Chennai and Secunderabad."/>

  <section className="pm-scan" data-p="pin">
   <div className="pm-stick">
    <h2>From flat drawing to coordinated building.</h2>
    <div className="pm-frame">
     <div className="draft"><Pic name="electrical" alt="Building systems in a modern high-rise"/></div>
     <div className="built"><Pic name="office" alt="Coordinated engineering team at work"/></div>
     <i/>
    </div>
    <p>Scroll to run the coordination pass.</p>
   </div>
  </section>

  <section className="pm-morph" style={V({'--c':c})}>
   <div><h2>We design<span key={name}>{name}</span>as one system.</h2>
    <p>We Invent, Inspire, Innovate & Integrate. A multi-disciplinary Architectural, MEP, BIM, Design-Build and Project Management consultancy operating across India.</p></div>
   <div key={img} className="pm-art"><Pic name={img} alt={`${name} engineering design`}/></div>
  </section>

<h2 className="pm-title">The values we build on!</h2>
  <section className="pm-values">{values.map(([h,p,col])=><article key={h} tabIndex={0} style={V({'--c':col})} onPointerMove={glow}>
   <i/><h3>{h}</h3><p>{p}</p></article>)}</section>
<Vision/>
  <Scope/>

  <section className="pm-iso" data-r>
   {[['ISO 9001:2015','Defined reviews, checking and document control on every deliverable.'],['ISO 19650','Structured models, naming and revision control.']].map(([h,p])=><div key={h}><h3>{h}</h3><p>{p}</p></div>)}
   <Link to="/contact#project-inquiry">Bring us your drawings</Link>
  </section>
  <PageFooter page="About"/></div>}

export function Services(){
 useScroll();
 const tone=['#E08A1E','#2457D6','#D1412F','#7248C8','#0B8A70','#1F7A3A','#B03A6B'],img=['electrical','hvac','fire','bim','cost','silo','office'];
 return <div className="rx pm">
  <Hero img="electrical" title="Seven services. Zero silos." text="Scroll through each discipline and see what it covers."/>
  <nav className="sv-jump" aria-label="Services">{services.map(([n],k)=><a key={n} href={'#sv'+k} style={V({'--c':tone[k]})}>{n}</a>)}</nav>
  <div className="sv-riser" data-p>
   <div className="sv-pipe" aria-hidden="true"><i/></div>
   {services.map(([n,d,list],k)=><section key={n} id={'sv'+k} className="sv-floor" data-r style={V({'--c':tone[k]})}>
    <b className="sv-valve" aria-hidden="true"/>
    <div className="sv-shot"><Pic name={img[k]} alt={`${n} engineering work`}/>{[0,1,2,3,4].map(s=><i key={s} style={V({'--s':s})}/>)}</div>
    <div className="sv-copy"><h2>{n}</h2><p>{d}</p>
     <ul>{list.map((x,j)=><li key={x} style={V({'--j':j})}>{x}</li>)}</ul></div>
   </section>)}
  </div>
  <div className="sv-codes" aria-label="Design codes"><div>{[...codes,...codes,...codes,...codes].map((c,k)=><span key={k}>{c}</span>)}</div></div>
  <section className="pm-iso in"><div><h3>Have a scope ready?</h3><p>Send the drawings and we will map the disciplines you need.</p></div><Link to="/contact#project-inquiry">Discuss your scope</Link></section>
  <PageFooter page="Services"/></div>}

const sector:Record<string,string>={'Agri-Logistics':'silo',Industrial:'warehouse',Residential:'housing',Commercial:'office'};
const hue:Record<string,string>={'Agri-Logistics':'#0B8A70',Industrial:'#E08A1E',Residential:'#7248C8',Commercial:'#2457D6'};
export {Projects} from './projects';
