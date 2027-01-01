import {ReactNode} from 'react';
import {Eye,Target,Flag} from 'lucide-react';
import {motion} from 'motion/react';
import {codes,services} from './data';
import './aboutDetails.css';

const Up=({children,className}:{children:ReactNode;className?:string})=><motion.div className={className} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.7}}>{children}</motion.div>;
const drive=[['Vision','Bringing value addition through innovative and the latest technological solutions in every project, ensuring reliability, sustainability and lasting customer confidence.'],
['Mission','To be one of the premier technical solution providers in engineering design and turnkey projects by delighting customers through quality work, competitive pricing and on-time delivery.'],
['Objective','To ensure quality deliverables on time by involving our dedicated technical team from day one of project discussions and retaining the same core team through completion and handover.']];
const stages=[['Concept & Design','Design Basis Report (DBR), load, water and heat-load calculations, Single Line Diagrams and budgetary CAPEX estimates.'],
['Detailed Engineering & BIM','Coordinated 3D Revit BIM models, Navisworks clash reports, Good-For-Construction drawings and technical specifications.'],
['Tendering, BOQ & Billing Audit','Contract-ready BOQs to IS / IEC / IEEE / NBC 2016, tender evaluation, vendor GA drawing scrutiny, MB audit and RA / final bill certification.'],
['Statutory Clearances & Handover','Drawings and inspection liaisoning for CEIG, State DISCOMs (TANGEDCO / TGSPDCL / TGNPDCL / KPDCL / BESCOM) and Fire NOC, pre-commissioning witness and as-built handover.']];
const sectors=[['Industrial & Bulk Agri-Logistics','Manufacturing plants, PEB warehouses, cold storages, and FCI-linked grain silo and rail terminals.'],['Commercial & Corporate','IT/ITES parks, corporate offices, retail complexes, and server and data rooms.'],['Residential & Institutional','High-rise apartments, gated villa townships, hospitals, hotels and educational campuses.']];

const Wave=()=><svg className="wv-lines" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:22},(_,i)=><path key={i} pathLength={1} d={`M0 ${150+i*2} C150 ${215-i*2} 220 ${105+i*3} 350 ${120+i} S560 ${205-i*2} 700 ${120+i} S860 ${45+i*2} 950 ${55+i} S1100 ${95-i*2} 1200 ${10+i*3}`} fill="none" stroke={['#f97316','#fb923c','#fdba74','#ea580c'][i%4]} strokeWidth="1" vectorEffect="non-scaling-stroke" style={{animationDelay:i*.03+"s"}}/>)}</svg>;
const Stairs=()=><>{[services.slice(0,4),services.slice(4)].map((row,r)=><div className="wv" key={r}><div className="wv-cols" style={{gridTemplateColumns:`repeat(${row.length},minmax(0,1fr))`}}>{row.map(([n,,l],i)=><motion.div key={n} className="wv-col" style={{marginTop:(row.length-1-i)*38}} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.7,delay:i*.12}}><h3><i/>{n}</h3><ul>{l.map(x=><li key={x}>{x}</li>)}</ul></motion.div>)}</div><Wave/></div>)}</>;

export const AboutDetails=()=><div className="ad">
 <section className="wrap ad-sec ad-intro"><Up><h2>We Invent, Inspire, Innovate & Integrate.</h2></Up>
  <Up><p>Sri Ark Engineering Consultants is a specialized, multi-disciplinary Architectural, MEP, BIM, Design-Build and Project Management Engineering Consultancy operating across India.</p>
   <p>We partner with industrial enterprises, defence / DRDO establishments, bulk agri-logistics operators, commercial developers and turnkey EPC contractors to deliver safe, cost-optimized and code-compliant infrastructure, from concept design through statutory commissioning.</p></Up></section>
 <section className="wrap ad-sec"><h2>What drives us</h2><div className="vg">{drive.map(([h,p],n)=>{const I=[Eye,Target,Flag][n];return <motion.article key={h} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.7,delay:n*.15}}><I size={n?34:52}/><div><h3>Our {h}</h3><p>{p}</p></div></motion.article>})}</div></section>
 <section className="ad-band"><div className="wrap"><h2>Four pillars of our work</h2><div className="ad-four">{['Precision MEP Engineering','3D Revit BIM Modelling','Cost Control','Statutory Compliance'].map(x=><Up key={x}><h3>{x}</h3></Up>)}</div>
  <p>Core value: zero-clash 3D Revit BIM coordination (LOD 100–500), accurate BOQ cost control, and end-to-end CEIG and State DISCOM approvals.</p></div></section>
 <section className="wrap ad-sec"><h2>What we do</h2><Stairs/></section>
 <section className="wrap ad-sec"><h2>Project lifecycle</h2><ol className="ad-line">{stages.map(([h,p])=><li key={h}><Up><h3>{h}</h3><p>{p}</p></Up></li>)}</ol></section>
 <section className="wrap ad-sec"><h2>Sectors we serve</h2><div className="ad-three">{sectors.map(([h,p])=><Up key={h} className="ad-card"><h3>{h}</h3><p>{p}</p></Up>)}</div></section>
 <section className="wrap ad-sec ad-intro"><Up><h2>Quality and compliance</h2><ul className="ad-codes">{['ISO 9001:2015','ISO 19650',...codes].map(x=><li key={x}>{x}</li>)}</ul></Up>
  <Up><p>Structured multi-stage design verification, aligned with ISO 9001:2015 for quality and ISO 19650 for BIM information management.</p>
   <p>Our scope covers MEP studies and designs, workshop drawings, Revit modelling, design review and third-party validation, value engineering, calculations, equipment selection, method statements, material submittals, planning, as-built drawings and construction supervision, from individual residences to highways, transit corridors, urban developments, defence facilities and large industrial infrastructure.</p>
   <p>We keep measurable quality objectives and review them for relevance, effectiveness and efficiency on every project.</p></Up></section>
</div>;
