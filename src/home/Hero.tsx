import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Photo,PhotoName} from './Photo';

const slides:PhotoName[]=['tower','facade','warehouse'];
export function Hero(){
 const [i,set]=useState(0);
 useEffect(()=>{const t=setInterval(()=>set(n=>(n+1)%slides.length),5000);return()=>clearInterval(t)},[]);
 return <section className="h-hero">
  {slides.map((s,n)=><div key={s} className={n===i?'h-slide on':'h-slide'}><Photo name={s} w={2000} eager/></div>)}
  <div className="h-title">
   <h1>We design<br/><em>the future.</em></h1>
   <p>MEP engineering, Revit BIM and substation design up to 66 kV, from Chennai and Secunderabad.</p>
   <div className="actions"><Link className="btn" to="/projects">Our portfolio</Link><Link className="btn line" to="/contact">Send RFQ</Link></div>
  </div>
  <div className="h-tag one"><i/><div><Photo name="plant" alt="" w={300}/><p><b>66 kV</b>substation design</p></div></div>
  <div className="h-tag two"><i/><div><Photo name="studio" alt="" w={300}/><p><b>LOD 500</b>BIM models</p></div></div>
 </section>}

const reel:[PhotoName,string][]=[['office','Commercial'],['plant','Industrial'],['home','Residential'],['warehouse','Warehousing'],['studio','Coordination'],['desk','Design']];
export const Reel=()=><div className="h-band"><div className="h-reel">{[...reel,...reel].map(([n,t],i)=><figure key={i} aria-hidden={i>=reel.length}><Photo name={n} alt={t} w={700}/><figcaption>{t}</figcaption></figure>)}</div></div>;

