import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {services,codes} from './data';
import {PageFooter,Reveal} from './ui';
import './about.css';
import {Belt} from './belt';
import {Model} from './model';

const imgs=['electrical','hvac','fire','bim','cost'];
const values=[['Clarity','Make complex systems understandable and practical.','We explain options in plain terms, state assumptions on the drawings and flag open questions early.'],
 ['Coordination','Resolve interfaces together before work reaches site.','Electrical, HVAC, plumbing and fire routes are modelled together and clash-checked in Navisworks.'],
 ['Commitment','Stay accountable from initial brief to final issue.','Reviews, revision control and construction support continue until as-builts are issued.']];
const stats:[number,string,string][]=[[66,' kV','substation design, AIS and GIS'],[500,'','highest BIM level of detail (LOD)'],[services.length,'','core service lines'],[2,'','offices: Chennai and Secunderabad']];

function Count({to,suffix}:{to:number;suffix:string}){
 const ref=useRef<HTMLElement>(null),[n,set]=useState(0);
 useEffect(()=>{let id=0;const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();let s=0;
  const run=(t:number)=>{s||=t;const p=Math.min(1,(t-s)/1400);set(Math.round(to*(1-(1-p)**3)));if(p<1)id=requestAnimationFrame(run)};id=requestAnimationFrame(run)});
  o.observe(ref.current!);return()=>{o.disconnect();cancelAnimationFrame(id)}},[to]);
 return <b ref={ref}>{n}{suffix}</b>}

export function About(){
 const [loading,setLoading]=useState(true),[v,setV]=useState(0),[s,setS]=useState(0);
 useEffect(()=>{const a=setTimeout(()=>setLoading(false),1100);return()=>clearTimeout(a)},[]);
 const [name,desc,list]=services[s];
 return <div className="ab">
  {loading&&<div className="ab-load" role="status"><span>Sri Ark</span><i/></div>}
  <div className="ab-progress"/>
  <Belt/>
  <div className="ab-marquee" aria-hidden="true"><div>{[...codes,...codes,...codes,...codes].map((c,i)=><span key={i}>{c}</span>)}</div></div>
  <section className="ab-sec ab-stats">{stats.map(([n,x,t])=><div key={t}><Count to={n} suffix={x}/><span>{t}</span></div>)}</section>
  <section className="ab-sec"><Reveal><h2>One team, shared purpose</h2><p>Sri Ark connects design intent with the realities of delivery. We listen closely, ask practical questions and bring disciplines together early, so every design decision leads to site-ready information.</p></Reveal>
   <div className="ab-tabs">{services.map(([t],i)=><button key={t} aria-pressed={i===s} onClick={()=>setS(i)}>{t}</button>)}</div>
   <div className="ab-swap" key={s}><div><h3>{name}</h3><p>{desc}</p><ul>{list.map((x,i)=><li key={x} style={{animationDelay:i*.1+'s'}}>{x}</li>)}</ul></div><img src={`/img/${imgs[s]}.svg`} alt={name}/></div>
  </section>
  <section className="ab-sec"><Reveal><h2>The principles behind the work</h2></Reveal>
   <div className="ab-acc">{values.map(([h,p,more],i)=><button key={h} aria-expanded={i===v} onClick={()=>setV(i)} onPointerEnter={()=>setV(i)}><h3>{h}</h3><p>{p}</p><span>{more}</span></button>)}</div>
  </section>
  <Model/>
  <section className="ab-sec ab-bento"><h2>What you work with</h2>
   {[['Direct collaboration','You talk to the people doing the design, with clear review milestones.'],['Site-grounded decisions','Choices are checked against real site conditions before they reach a drawing.'],['Revision control','Issues and revisions are numbered and tracked, so the site builds from the latest set.'],['Clear outputs','Calculations, coordinated models, shop drawings, BOQ and as-built models.'],['Where we work from','Offices in Chennai and Secunderabad.']].map(([h,p])=><Reveal key={h}><article><h3>{h}</h3><p>{p}</p></article></Reveal>)}</section>
  <section className="ab-sec ab-two">{[['ISO 9001:2015','Aligned quality management: defined reviews, checking and document control on every deliverable.'],['ISO 19650','Aligned BIM information management: structured models, naming and revision control.']].map(([h,p])=><Reveal key={h}><article><h3>{h}</h3><p>{p}</p></article></Reveal>)}</section>
  <section className="ab-sec ab-end"><Reveal><h2>Bring us your drawings.</h2><p>Share the location, scope and target programme, and we will take it from there.</p><Link className="btn" to="/contact">Start a conversation</Link></Reveal></section>
  <PageFooter page="About" note="People first. Engineering always."/>
 </div>}
