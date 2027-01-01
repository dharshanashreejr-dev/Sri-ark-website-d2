import {useEffect,useState,FormEvent,ReactNode} from 'react';
import {Link,NavLink,Routes,Route,useLocation} from 'react-router-dom';
import {services,projects,codes,phone,email,wa,sectors} from './data';
import {Home} from './home/Home';
import {motion} from 'motion/react';
import {Footer} from './footer';
import {Flow} from './flow';
import {Services} from './services';
import {Clients} from './clientsPage';
import {Contact} from './contactPage';
import {Career} from './careerPage';
import {AboutBanner} from './aboutBanner';
import {AboutDetails} from './aboutDetails';
import {Projects} from './projectsPage';

const NAV=[['/','Home'],['/about','About'],['/services','Services'],['/projects','Projects'],['/clients','Clients'],['/career','Career'],['/contact','Contact']];
const ids=['1486406146926-c627a92ad1ab','1497366754035-f200968a6e72','1487958449943-2429e8be8625','1497366811353-6870744d04b2','1497366216548-37526070297c','1581092921461-eab62e97a780','1600607687939-ce8a6c25118c','1586528116311-ad8dd3c8310d'];
const Img=({i,alt=''}:{i:number;alt?:string})=><img src={`https://images.unsplash.com/photo-${ids[i]}?auto=format&fit=crop&w=1200&q=80`} alt={alt} loading="lazy"/>;
const tel='tel:'+phone.replace(/ /g,'');
const offices=[['Secunderabad','Head Office','Plot No. 38A & 39, Vikash Nagar Colony, 5th Street, Dammaiguda, Medchal-Malkajgiri, Secunderabad, Telangana 500083'],['Chennai','Regional Office','No. 4/54 B, Pillayar Koil Street, C. Pallavaram, Chennai 600043, Tamil Nadu (near St. Sebastian Higher Secondary School)']];
type L=[string,string[]][];
const Up=({children,className=''}:{children:ReactNode;className?:string})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6}}>{children}</motion.div>;
const Head=({a,b,text}:{a:string;b:string;text?:string})=><Up className="head"><h2>{a}<span>{b}</span></h2>{text&&<p>{text}</p>}</Up>;
const Hero=({a,b,text,art}:{a:string;b:string;text:string;art:ReactNode})=><section className="hero"><div className="wrap split">
 <Up><h1>{a}<span>{b}</span></h1><p className="lead">{text}</p><div className="actions"><Link className="btn" to="/contact">Discuss your project</Link><Link className="btn ghost" to="/services">View services</Link></div></Up>
 <Up className="art">{art}</Up></div></section>;
const Strip=({items}:{items:string[]})=><div className="strip" aria-label={items.join(', ')}><div>{[...items,...items].map((x,i)=><span key={i}>{x}</span>)}</div></div>;
function Tabs({names,children}:{names:string[];children:(i:number)=>ReactNode}){const [i,set]=useState(0);
 return <><div className="seg">{names.map((n,k)=><button key={n} aria-pressed={i===k} onClick={()=>set(k)}>{n}</button>)}</div><motion.div key={i} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>{children(i)}</motion.div></>}
const Bullets=({l}:{l:readonly string[]})=><ul className="ticks">{l.map(x=><li key={x}>{x}</li>)}</ul>;
const Time=({items}:{items:[string,string,string[]][]})=><div className="time">{items.map(([h,p,l],i)=><Up key={h} className="step"><b>{i+1}</b><div><h3>{h}</h3><p>{p}</p><ul className="chips">{l.map(x=><li key={x}>{x}</li>)}</ul></div></Up>)}</div>;
const Cta=({a,b}:{a:string;b:string})=><section className="cta"><Up className="wrap"><h2>{a}<span>{b}</span></h2><div className="actions"><Link className="btn" to="/contact">Send RFQ</Link><a className="btn ghost" href={wa}>WhatsApp us</a></div></Up></section>;

const scope:L=[['Partners',['Industrial enterprises and defence / DRDO establishments','Bulk agri-logistics operators and commercial developers','Turnkey EPC contractors, from concept design to statutory commissioning']],['Core value',['Zero-clash 3D Revit BIM coordination (LOD 100–500)','Accurate BOQ cost control and cost estimation','Safe, sustainable, code-compliant infrastructure','End-to-end CEIG and State DISCOM approvals']],['Sectors',['Manufacturing plants, PEB warehouses, cold storages, FCI-linked grain silos and rail terminals','IT / ITES parks, corporate offices, retail, server and data rooms','High-rise apartments, villa townships, hospitals, hotels and campuses','Highways, transit corridors, urban developments and defence facilities']],['Scope of work',['MEP studies, designs, workshop drawings and Revit modelling','Design review, third-party validation and value engineering','Calculations, equipment selection, method statements and material submittals','Planning, coordination, as-built drawings and construction supervision']],['Quality',['ISO 9001:2015 design verification in multiple stages','ISO 19650 BIM information management','Measurable quality objectives, reviewed for effectiveness and efficiency']]];
const life:[string,string,string[]][]=[['Concept & design','',['Design Basis Report','Load, water and heat-load calculations','SLDs','Budgetary CAPEX']],['Detailed engineering & BIM','',['Coordinated Revit models','Navisworks clash reports','GFC drawings','Specifications']],['Tendering, BOQ & billing audit','',['Contract-ready BOQs to IS / IEC / IEEE / NBC 2016','Tender evaluation','Vendor GA drawing scrutiny','MB audit, RA and final bill certification']],['Approvals & handover','',['CEIG, DISCOM (TANGEDCO, TGSPDCL, TGNPDCL, KPDCL, BESCOM) and Fire NOC liaisoning','Pre-commissioning tests','As-built handover']]];
const drive=[['Mission','To be one of the premier technical solution providers in engineering design and turnkey projects, delighting customers through quality work, competitive pricing and on-time delivery.'],['Vision','To add value in every project through innovative, latest technology, ensuring reliability, sustainability and lasting customer confidence.'],['Objective','To deliver quality on time by involving our dedicated technical team from day one and retaining the same core team through handover.']];

function About(){return <>
 <AboutBanner/>
 <AboutDetails/>
 <Flow/>
</>}

const pages:[string,()=>ReactNode][]=[['/',Home],['/about',About],['/services',Services],['/projects',Projects],['/clients',Clients],['/career',Career],['/contact',Contact]];

export function App(){
 const {pathname}=useLocation(),[open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false);scrollTo(0,0);document.title=(NAV.find(n=>n[0]===pathname)?.[1]??'Home')+' | Sri Ark Engineering Consultants'},[pathname]);
 return <>
  <header><div className="wrap bar"><Link to="/" className="brand"><i>SA</i><span>Sri Ark<small>Engineering Consultants</small></span></Link>
   <button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
   <nav className={open?'open':''}>{NAV.map(([to,n])=><NavLink key={to} to={to} end>{n}</NavLink>)}</nav></div></header>
  <main><Routes>{pages.map(([p,P])=><Route key={p} path={p} element={<P/>}/>)}<Route path="*" element={<Home/>}/></Routes></main>
  <Footer key={pathname}/>
  <a className="wa" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
 </>}
