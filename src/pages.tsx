import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Landing} from './landing';
import {services,projects,codes,phone,email,wa} from './data';
import {Tilt,Section,MailForm,Reveal,Pic,Hero,Split,Cards,Faq,PageFooter} from './ui';
import './contact.css';
const imgs=['electrical','hvac','fire','bim','cost'];
const sector:Record<string,string>={'Agri-Logistics':'silo',Industrial:'warehouse',Residential:'housing',Commercial:'office'};
const steps=[['Brief','We study the RFQ, site data and architectural drawings.'],['Concept','Load calculations, system options and design direction.'],['Coordination','Revit modelling and clash reviews across disciplines.'],['Delivery','BOQ, approvals, construction support and as-builts.']] as const;
const g3='grid gap-5 md:grid-cols-3',g2='grid gap-5 md:grid-cols-2';
const End=({name,note}:{name:string;note?:string})=><PageFooter page={name} note={note}/>;

export const Home=Landing;

export {About} from './premium';
export {Projects} from './projects';
export {Services} from './services';

export {Clients,Career} from './more';

export function Contact(){return <div className="contact-page">
 <section className="contact-hero">
  <img className="contact-hero-image" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=75" alt="Modern office interior"/>
  <div className="contact-hero-overlay"/>
  <div className="contact-hero-copy"><span className="contact-kicker">SRI ARK · CONTACT</span><h1>Good work<br/><i>starts here.</i></h1><p>Tell us what you’re planning. We’ll bring the right engineering minds to the conversation.</p><a className="contact-hero-link" href="#project-inquiry">Start a project inquiry <span>↓</span></a></div>
  <div className="contact-hero-bottom"><span>MEP · BIM · ENGINEERING</span><span>SCROLL TO CONNECT&nbsp; ↓</span></div>
 </section>
 <section className="contact-inquiry" id="project-inquiry"><div className="contact-section-head"><div><span className="contact-kicker">01 / PROJECT INQUIRY</span><h2>Let’s make<br/><i>it move.</i></h2></div><p>Share a few details and any drawings you have. Our team will follow up with a clear next step.</p></div><MailForm subject="Project inquiry - sriark.com" fileLabel="Drawings or tender documents, optional (PDF, Word, DWG, ZIP)" fileOptional accept=".pdf,.doc,.docx,.dwg,.zip" fields={['Name','Company','Email','Phone']}/></section>
 <section className="contact-offices"><div className="contact-office-layout"><aside className="contact-office-intro"><span className="contact-kicker">02 / FIND OUR TEAM</span><h2>Two offices.<br/><i>One team.</i></h2><p>Local knowledge at both ends. One coordinated team across every project.</p><div className="contact-direct"><span className="contact-kicker">PREFER A DIRECT LINE?</span><a href={'tel:'+phone.replace(/ /g,'')}>Call {phone} <b>↗</b></a><a href={wa} target="_blank" rel="noreferrer">WhatsApp <b>↗</b></a><a href={'mailto:'+email}>{email} <b>↗</b></a><a href="https://www.sriark.com">www.sriark.com <b>↗</b></a><p>Principal Consultant: S. Ramesh<br/>MSME: UDYAM-TS-20-0012633<br/>GST: 36BDMPS0563A1ZN</p></div><span className="contact-office-scroll">SCROLL TO EXPLORE <i/></span></aside><div className="contact-office-track">{[['Secunderabad','Head Office','Plot No. 38A & 39, Vikash Nagar Colony, 5th Street, Dammaiguda, Medchal-Malkajgiri, Secunderabad, Telangana – 500083','bim'],['Chennai','Regional Office','No. 4/54 B, Pillayar Koil Street, C. Pallavaram, Chennai – 600043, Tamil Nadu (near St. Sebastian Higher Secondary School)','office']].map(([city,kind,address,img],i)=><Reveal key={city} from={i===0?'right':'left'}><article className="contact-office"><div className="contact-office-top"><span>0{i+1} / {kind}</span><span>INDIA</span></div><Pic name={img} alt={`${city} office`}/><div className="contact-office-copy"><span className="contact-kicker">{city==='Chennai'?'TAMIL NADU':'TELANGANA'} / INDIA</span><h3>{city}</h3><p>{address}</p><a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer">Open directions <span>↗</span></a></div></article></Reveal>)}</div></div></section>
 <End name="Contact" note="Your next conversation starts here."/></div>}
