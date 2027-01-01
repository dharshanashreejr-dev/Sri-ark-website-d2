import {Link} from 'react-router-dom';
import {wa} from './data';
import './scope.css';

const blocks:[string,string[]][]=[
 ['Who we partner with',['Industrial enterprises and defence / DRDO establishments','Bulk agri-logistics operators and commercial developers','Turnkey EPC contractors, from concept design to statutory commissioning']],
 ['Core value',['Zero-clash 3D Revit BIM coordination (LOD 100–500)','Accurate BOQ cost control and cost estimation','Safe, sustainable, code-compliant infrastructure','End-to-end CEIG and State DISCOM approvals']],
 ['Sectors served',['Manufacturing plants, PEB warehouses, cold storages, FCI-linked grain silos and rail terminals','IT / ITES parks, corporate offices, retail, server and data rooms','High-rise apartments, villa townships, hospitals, hotels and campuses','Highways, transit corridors, urban developments and defence facilities']],
 ['Scope of work',['MEP studies, designs, workshop drawings and Revit modelling','Design review, third-party validation and value engineering','Calculations, equipment selection, method statements and material submittals','Planning, coordination, as-built drawings and construction supervision']],
 ['Quality',['ISO 9001:2015 design verification in multiple stages','ISO 19650 BIM information management','Measurable quality objectives, reviewed for effectiveness and efficiency']]];
const stages:[string,string[]][]=[
 ['Concept & design',['Design Basis Report','Load, water and heat-load calculations','SLDs','Budgetary CAPEX']],
 ['Detailed engineering & BIM',['Coordinated Revit models','Navisworks clash reports','GFC drawings','Specifications']],
 ['Tendering, BOQ & billing audit',['Contract-ready BOQs to IS / IEC / IEEE / NBC 2016','Tender evaluation','Vendor GA drawing scrutiny','MB audit, RA and final bill certification']],
 ['Approvals & handover',['CEIG, DISCOM (TANGEDCO, TGSPDCL, TGNPDCL, KPDCL, BESCOM) and Fire NOC liaisoning','Pre-commissioning tests','As-built handover']]];

export function Scope(){
 return <section className="sc">
  <div className="cv">
   <div className="cv-side">
    <video autoPlay muted loop playsInline preload="metadata" aria-hidden="true" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4"/>
    <div className="cv-logo"><span>SA</span>Sri Ark</div>
    <p className="cv-tag">MEP and BIM engineering,<br/><span>from concept to commissioning.</span></p>
    <div className="cv-touch"><em>Stay in touch!</em><div><a href={wa}>WhatsApp</a><Link to="/contact">Contact</Link></div></div>
   </div>
   <div className="cv-main">
    <div className="cv-float" aria-hidden="true"><div className="cv-cube"><b>SA</b></div><span>↗ Design to handover</span></div>
    <h2>What we cover</h2>
    <div className="cv-cols">{blocks.map(([h,l])=><div key={h}><h3>{h}</h3><ol>{l.map(x=><li key={x}>{x}</li>)}</ol></div>)}</div>
    <div className="cv-cta"><p>Planning a new facility?<strong>Build it with Sri Ark.</strong></p><Link to="/contact">Discuss a project</Link></div>
   </div>
  </div>
  <svg className="cv-mark" viewBox="0 0 1000 200" aria-hidden="true"><text x="0" y="185" textLength="1000" lengthAdjust="spacingAndGlyphs">Sri Ark</text></svg>
  <div className="lc">
   <h2>Project lifecycle</h2>
   {stages.map(([h,l],i)=><article key={h} style={{top:110+i*66}}>
    <header><b>{i+1}</b><h3>{h}</h3><div className="lc-bar" aria-label={`Stage ${i+1} of 4`}>{stages.map((x,n)=><i key={x[0]} className={n<=i?'on':''}/>)}</div></header>
    <ol>{l.map((x,n)=><li key={x}><span>{i+1}.{n+1}</span>{x}</li>)}</ol>
   </article>)}
  </div>
 </section>}
