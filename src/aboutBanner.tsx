import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import './aboutBanner.css';

const slides=[['1486406146926-c627a92ad1ab','Engineers who think in systems.','A multi-disciplinary Architectural, MEP, BIM, Design-Build and Project Management consultancy operating across India.'],
['1497366811353-6870744d04b2','One coordinated model.','Revit BIM coordination that resolves service clashes before site work.'],
['1586528116311-ad8dd3c8310d','Built for real operations.','Building services for industrial, agri-logistics, residential and commercial projects.']];

export function AboutBanner(){
 const [at,set]=useState(0),[hold,setHold]=useState(false);
 useEffect(()=>{if(hold||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setTimeout(()=>set((at+1)%slides.length),4500);return()=>clearTimeout(t)},[at,hold]);
 return <section className="ab" onFocus={()=>setHold(true)} onBlur={()=>setHold(false)}>
  <div className="ab-track" style={{transform:`translateX(-${at*100}%)`}}>{slides.map(([id,h,p],i)=><div key={id} className={'ab-slide'+(i===at?' on':'')} aria-hidden={i!==at}>
   <img src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=85`} alt=""/>
   <div className="wrap"><h1>{h}</h1><p>{p}</p><Link to="/contact" tabIndex={i===at?0:-1}>Discuss your project</Link></div></div>)}</div>
  <div className="ab-dots">{slides.map((s,i)=><button key={s[0]} aria-label={'Slide '+(i+1)} aria-current={i===at} onClick={()=>set(i)}/>)}<button className="ab-pause" onClick={()=>setHold(!hold)}>{hold?'Play':'Pause'}</button></div>
 </section>}
