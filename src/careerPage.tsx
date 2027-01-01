import {FormEvent,useState} from 'react';
import {motion,useScroll,useTransform} from 'motion/react';
import {email} from './data';
import './white.css';
import './career2.css';

const roles=[['Electrical Design Engineer','3+ years','HT/LT systems and substations'],['Revit MEP Modeller','2+ years','Revit and Navisworks'],['QS / BOQ Engineer','3+ years','MEP estimation']];
const perks=[['Learn from seniors','Work beside experienced engineers on live briefs.'],['Cross-discipline work','Contribute across electrical, HVAC, fire and BIM teams.'],['Buildable design','Turn complex requirements into drawings that get built.']];

export function Career(){
 const [role,setRole]=useState(''),[err,setErr]=useState('');
 const {scrollY,scrollYProgress}=useScroll(),drift=useTransform(scrollY,[0,800],[0,220]);
 const pick=(r:string)=>{setRole(r);document.getElementById('apply')?.scrollIntoView({behavior:'smooth'})};
 const check=(e:FormEvent<HTMLFormElement>)=>{const f=(e.currentTarget.elements.namedItem('attachment') as HTMLInputElement).files?.[0];if(f&&f.size>5e6){e.preventDefault();setErr('File is over 5 MB. Please attach a smaller one.')}};
 return <div className="wh cr">
  <motion.i className="cr-bar" style={{scaleX:scrollYProgress}}/>
  <section className="cr-hero"><motion.img style={{y:drift}} src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85" alt="Bright engineering office"/>
   <motion.div className="wh-wrap" initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:.9}}><h1>Do work that stands.</h1><p>Join an engineering and BIM team that values thoughtful design, shared learning and practical outcomes.</p><button className="wh-btn" onClick={()=>pick('')}>Apply now</button></motion.div></section>
  <section className="wh-wrap cr-sec"><h2>Grow with the work</h2><div className="cr-three">{perks.map(([h,p],n)=><motion.article key={h} initial={{opacity:0,y:70,rotate:n-1}} whileInView={{opacity:1,y:0,rotate:0}} viewport={{once:true,amount:.4}} transition={{duration:.7,delay:n*.12}}><h3>{h}</h3><p>{p}</p></motion.article>)}</div></section>
  <section className="wh-wrap cr-sec"><h2>Open roles</h2>{roles.map(([r,y,d])=><motion.div className="cr-role" key={r} initial={{opacity:0,x:-60}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><h3>{r}</h3><span>{y}</span><p>{d}</p><button className="wh-btn" onClick={()=>pick(r)}>Apply</button></motion.div>)}</section>
  <section className="cr-apply" id="apply"><i/><i/>
   <div className="cr-title"><h2>Introduce yourself</h2><p>All fields except the message are required.</p></div>
   <form className="cr-form" action={`https://formsubmit.co/${email}`} method="POST" encType="multipart/form-data" onSubmit={check}>
    <input type="hidden" name="_subject" value="Career application - sriark.com"/>
    <h3 className="full">Your details</h3><label>Full name<input name="Name" required/></label>    <label>Email<input name="Email" type="email" required/></label><label>Phone<input name="Phone" type="tel" required/></label>
    <h3 className="full">The role you want</h3><label className="full">Role<input name="Role" placeholder="Choose above or type a role" required value={role} onChange={e=>setRole(e.target.value)}/></label>
    <h3 className="full">About you and your resume</h3><label className="full">Message<textarea name="Message" rows={4}/></label>
    <label className="full">Resume (PDF or Word, max 5 MB)<input type="file" name="attachment" required accept=".pdf,.doc,.docx" onChange={()=>setErr('')}/></label>
    <button className="wh-btn full">Send application</button><output className="full">{err}</output>
   </form></section></div>}
