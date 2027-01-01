import {useState} from 'react';
import {Link} from 'react-router-dom';
import {email,phone} from './data';
import './services-end.css';

const faqs=[
 ['What substation capacity do you design?','We design HT/LT substations and switchyards up to 66 kV AIS/GIS, including SLDs, load flow and relay coordination.'],
 ['What BIM level of detail can you deliver?','Coordinated Revit models from LOD 100 to 500, with Navisworks clash detection, GFC shop drawings and as-built models.'],
 ['Do you handle statutory approvals?','Yes. We support CEIG and State DISCOM approvals and the Fire & Rescue Services NOC.'],
 ['Do you prepare BOQs and cost estimates?','Yes. We prepare BOQs and cost estimates, and handle measurement book and bill certification.'],
 ['Can you audit an existing facility?','Yes. Our energy and water audits cover load profiling, power factor and harmonics, saving measures and payback.']];
const links:[string,[string,string][]][]=[
 ['Navigation',[['About Us','/about'],['Services','/services'],['Our Projects','/projects'],['Our Clients','/clients']]],
 ['Pages',[['Home','/'],['Career','/career'],['Contact Us','/contact']]]];

export function ServicesEnd(){
 const [open,set]=useState(0);
 return <>
  <div className="se-main">
   <div className="se-cta">
    <h2>Ready to build<br/>without clashes?</h2>
    <p>MEP design and Revit BIM from concept to handover</p>
    <Link to="/contact#project-inquiry">Discuss your scope</Link>
   </div>
   <div className="se-faq">{faqs.map(([q,a],i)=><div key={q} className={open===i?'se-item on':'se-item'}>
    <button aria-expanded={open===i} onClick={()=>set(open===i?-1:i)}>{q}<span>⌄</span></button>
    {open===i&&<p>{a}</p>}
   </div>)}</div>
  </div>
  <div className="se-foot" role="contentinfo">
   <div className="se-grid">
    <div><div className="se-logo"><b>SA</b>Sri Ark</div><p>Engineering consultants for coordinated MEP and BIM delivery. Secunderabad and Chennai.</p></div>
    {links.map(([h,l])=><div key={h}><h4>{h}</h4><ul>{l.map(([n,to])=><li key={to}><Link to={to}>{n}</Link></li>)}</ul></div>)}
    <div><h4>Get in touch</h4><p>Leave your email and we will get back to you.</p>
     <form action={`https://formsubmit.co/${email}`} method="POST">
      <input type="hidden" name="_subject" value="Callback request from Services page"/>
      <input type="email" name="Email" required aria-label="Email" placeholder="Enter your email..."/>
      <button>Send</button>
     </form>
     <p>{phone}<br/>{email}</p></div>
   </div>
   <div className="se-bottom"><span>All rights reserved. © 2026 Sri Ark Engineering Consultants</span><span>ISO 9001 &amp; 19650 aligned processes</span></div>
  </div>
 </>}
