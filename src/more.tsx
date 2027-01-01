import {CSSProperties} from 'react';
import {email} from './data';
import {MailForm,PageFooter,Hero,Pic} from './ui';
import {Gl} from './gl';
import {useScroll} from './redesign';
import './clients.css';
import './career.css';

const V=(o:Record<string,string|number>)=>o as CSSProperties;
export function Clients(){
 useScroll();
 const who=[['Developers','From early feasibility to coordinated construction information.','office','01','Scope clarity · programme · coordinated design','Engineering input from early planning through construction coordination.'],['Industrial owners','Engineering support for facilities built to perform.','warehouse','02','Operations · utilities · maintainability','Plan electrical, HVAC, fire and utility systems around operational needs.'],['Agri & logistics','Integrated systems for storage and movement.','silo','03','Storage · throughput · life safety','Coordinate building services for facilities designed to store and move materials.'],['EPC contractors','Clear packages that support confident delivery.','electrical','04','Defined packages · quantities · site coordination','Support delivery with design packages, BOQ inputs and coordinated BIM information.'],['Architects','Thoughtful coordination that protects design intent.','housing','05','Design intent · service integration · spatial clarity','Resolve service routes early alongside the architectural design team.'],['Project managers','A responsive engineering partner across disciplines.','bim','06','Milestones · reviews · revision status','Keep engineering outputs, reviews and revisions aligned with the project programme.']];
 const circles=['Developers','Industrial owners','Agri & logistics','EPC contractors','Architects','Project managers'];
 return <div className="rx rx-clients">
  <div className="rx-top"><Hero img="warehouse" title="Teams we build with." text="We work alongside the people shaping industrial, commercial, residential and infrastructure projects."/><Gl kind="network"/></div>
  <section className="cl-audience"><div className="cl-heading" data-r><span>WHO WE WORK WITH / 06 PARTNER TYPES</span><h2>Good projects<br/><i>bring people together.</i></h2><p>Every brief has its own mix of expertise. Explore what matters to each partner type and how Sri Ark can contribute.</p></div><div className="cl-partner-list">{who.map(([h,p,i,num,focus,contribution],k)=><article className={'cl-partner '+(k%2?'reverse':'')} key={h} data-r style={V({'--i':k})}><figure className="cl-partner-visual" data-p><Pic name={i} alt={`${h} project setting`}/><span>{num} / PARTNER PROFILE</span><b>{String(k+1).padStart(2,'0')}</b></figure><div className="cl-partner-copy"><span className="cl-partner-kicker">SRI ARK / {h.toUpperCase()}</span><h3>{h}</h3><p className="cl-partner-summary">{p}</p><div className="cl-partner-details"><div><small>WHAT MATTERS</small><p>{focus}</p></div><div><small>HOW WE CONTRIBUTE</small><p>{contribution}</p></div></div><span className="cl-partner-rule">PARTNERSHIP IN PRACTICE <i>↗</i></span></div></article>)}</div></section>
  <section className="cl-collab"><div className="cl-collab-head" data-r><span>ONE PROJECT / MANY PERSPECTIVES</span><p>Connected from the first brief to the final issue.</p></div><div className="cl-ribbon" data-p data-r><div>{[...circles,...circles,...circles].map((name,i)=><span key={i}><i>✳</i>{name}</span>)}</div></div><div className="cl-collab-foot" data-r><span>LISTEN CLOSELY</span><i/><span>COORDINATE EARLY</span><i/><span>DELIVER TOGETHER</span></div></section>
  <section className="cl-cta" data-r><div><span>HAVE A PROJECT IN MIND?</span><h2>Let’s bring<br/>the right team in.</h2></div><a href="/contact#project-inquiry">Start a conversation <b>↗</b></a><small>SRI ARK / CHENNAI · SECUNDERABAD</small></section>
  <PageFooter page="Clients"/></div>}

export function Career(){
 useScroll();
 const roles=[['Electrical Design Engineer','3+ years · HT/LT systems and substations','#1F4FD8'],['Revit MEP Modeller','2+ years · Revit and Navisworks','#6A3FC0'],['QS / BOQ Engineer','3+ years · MEP estimation','#087A62']];
 return <div className="rx">
  <div className="rx-top"><Hero img="housing" title="Do work that stands." text="Join an engineering and BIM team that values thoughtful design, shared learning and practical outcomes."/><Gl kind="wave"/></div>
  <section className="career-curiosity" data-r><div className="career-orbit" aria-hidden="true"><i/><i/><i/><b/><b/><span/><span/></div><div className="career-curiosity-copy"><span>GROW WITH THE WORK / GROW WITH THE TEAM</span><h2>Curiosity<br/>belongs here.</h2><p>You’ll learn from experienced engineers, contribute across teams and help turn complex requirements into buildable design.</p><small><i/> ENGINEERING WITH ROOM TO GROW</small></div><div className="career-blueprint" aria-hidden="true"/></section>
  <section className="rx-roles" data-p>{roles.map(([r,d,c],i)=><a key={r} data-r style={V({'--c':c,'--i':i})} href={`mailto:${email}?subject=${encodeURIComponent('Application - '+r)}`}><h3>{r}</h3><p>{d}</p><span>Apply by email</span></a>)}</section>
  <section className="rx-form"><h2>Introduce yourself</h2><MailForm subject="Career application - sriark.com" fileLabel="Resume" fields={['Name','Email','Phone','Role']}/></section>
  <PageFooter page="Careers"/></div>}
