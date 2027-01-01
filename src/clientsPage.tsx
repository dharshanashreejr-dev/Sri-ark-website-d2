import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {Building2,Factory,Wheat,HardHat,DraftingCompass,ClipboardCheck} from 'lucide-react';
import './white.css';

const who:[string,string,string,string][]=[['Developers','From early feasibility to coordinated construction information.','Scope clarity, programme, coordinated design','Engineering input from early planning through construction coordination.'],['Industrial owners','Engineering support for facilities built to perform.','Operations, utilities, maintainability','Plan electrical, HVAC, fire and utility systems around operational needs.'],['Agri & logistics','Integrated systems for storage and movement.','Storage, throughput, life safety','Coordinate building services for facilities that store and move materials.'],['EPC contractors','Clear packages that support confident delivery.','Defined packages, quantities, site coordination','Design packages, BOQ inputs and coordinated BIM information.'],['Architects','Thoughtful coordination that protects design intent.','Design intent, service integration, spatial clarity','Resolve service routes early with the architectural team.'],['Project managers','A responsive engineering partner across disciplines.','Milestones, reviews, revision status','Keep outputs, reviews and revisions aligned with the programme.']];

const icons=[Building2,Factory,Wheat,HardHat,DraftingCompass,ClipboardCheck];
const imgs=['1486406146926-c627a92ad1ab','1581092921461-eab62e97a780','1586528116311-ad8dd3c8310d','1581091226825-a6a2a5aee158','1487958449943-2429e8be8625','1497366811353-6870744d04b2'];

export function Clients(){
 return <div className="wh">
  <section className="kt"><div className="wh-wrap"><h1>Who builds with us?</h1><p>Tap a name to see how we work together.</p></div>
   {[0,1,2].map(r=><div className="kt-row" key={r}><div>{[0,1,2,3].map(c=>[r*2,r*2+1].map(k=><a key={c+'-'+k} href={'#c'+k} tabIndex={c?-1:0}><span>{who[k][0]}</span><img src={`https://images.unsplash.com/photo-${imgs[k]}?auto=format&fit=crop&w=400&q=80`} alt=""/></a>))}</div></div>)}
  </section>
  <section className="wh-wrap cl-list" id="clients"><h2>Who we work for</h2>
   <div className="kx-list">{who.map((w,i)=>{const I=icons[i];return <motion.article key={w[0]} id={'c'+i} className="kx" initial={{opacity:0,y:50}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.7}}>
    <div className="kx-photo"><img src={`https://images.unsplash.com/photo-${imgs[i]}?auto=format&fit=crop&w=800&q=80`} alt={w[0]} loading="lazy"/><b><I size={22}/>{w[0]}</b><p>{w[1]}</p></div>
    <div className="kx-side"><div className="kx-cols"><div><h4>Priorities</h4><ul>{w[2].split(', ').map(x=><li key={x}>{x}</li>)}</ul></div><div><h4>Our help</h4><p>{w[3]}</p></div></div>
     <div className="kx-foot"><h3>Planning something? Let’s talk.</h3><div><span>Share your drawings with us</span><Link to="/contact">Contact</Link></div></div></div>
   </motion.article>})}</div>
  </section></div>}
