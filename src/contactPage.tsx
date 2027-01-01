import {FormEvent,useState} from 'react';
import {motion} from 'motion/react';
import {email,phone,wa} from './data';
import {Globe,Mail,MessageCircle,Phone} from 'lucide-react';
import './white.css';

const offices=[['Secunderabad','Head Office','Plot No. 38A & 39, Vikash Nagar Colony, 5th Street, Dammaiguda, Medchal-Malkajgiri, Secunderabad, Telangana 500083'],['Chennai','Regional Office','No. 4/54 B, Pillayar Koil Street, C. Pallavaram, Chennai 600043, Tamil Nadu (near St. Sebastian Higher Secondary School)']];
const ways=[['Call',phone,'tel:'+phone.replace(/ /g,'')],['WhatsApp','Chat with us',wa],['Email',email,'mailto:'+email],['Website','www.sriark.com','https://www.sriark.com']];

export function Contact(){
 const [err,setErr]=useState('');
 const check=(e:FormEvent<HTMLFormElement>)=>{const f=(e.currentTarget.elements.namedItem('attachment') as HTMLInputElement).files?.[0];if(f&&f.size>5e6){e.preventDefault();setErr('File is over 5 MB. Please attach a smaller one.')}};
 const icons=[Phone,MessageCircle,Mail,Globe];
 return <div className="wh">
  <section className="wh-wrap ct-head"><h1>Good work starts here.</h1><p>Tell us what you’re planning. We’ll bring the right engineering minds to the conversation.</p></section>
  <div className="wh-wrap ct-ways">{ways.map(([k,v,h],i)=>{const I=icons[i];return <a key={k} href={h}><I/><span><b>{k}</b>{v}</span></a>})}</div>
  <motion.div className="wh-wrap ct-box" initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
   <aside><h2>What happens next</h2><ol><li><b>You send the brief</b>Share the scope, location and any drawings.</li><li><b>We review it</b>Our team looks at what you need.</li><li><b>We follow up</b>You get a clear next step.</li></ol><p>Principal Consultant: S. Ramesh</p></aside>
   <form className="ct-form" action={`https://formsubmit.co/${email}`} method="POST" encType="multipart/form-data" onSubmit={check}>
    <h2>Send your inquiry</h2><input type="hidden" name="_subject" value="Project inquiry - sriark.com"/>
    {['Name','Company','Email','Phone'].map(n=><label key={n}>{n}<input name={n} required type={n==='Email'?'email':n==='Phone'?'tel':'text'}/></label>)}
    <label className="full">Message<textarea name="Message" rows={4}/></label>
    <label className="full">Drawings or tender documents, optional (max 5 MB)<input type="file" name="attachment" accept=".pdf,.doc,.docx,.dwg,.zip" onChange={()=>setErr('')}/></label>
    <button className="wh-btn full">Send inquiry</button><output className="full">{err}</output>
   </form>
  </motion.div>
  <section className="wh-wrap br"><h2>Two branches. One team.</h2>{offices.map(([c,k,a],n)=><motion.article key={c} initial={{opacity:0,x:n?80:-80}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.3}} transition={{duration:.8}}>
   <div className="br-photo"><img src={`https://images.unsplash.com/photo-${n?'1497366216548-37526070297c':'1497366811353-6870744d04b2'}?auto=format&fit=crop&w=1200&q=85`} alt={c+' office'} loading="lazy"/></div>
   <div className="br-info"><small>{k}</small><h3>{c}</h3><p>{a}</p><div><a className="wh-btn" href={'https://maps.google.com/?q='+encodeURIComponent(a)} target="_blank" rel="noreferrer">Open directions</a><a href={'tel:'+phone.replace(/ /g,'')}>{phone}</a></div></div></motion.article>)}</section>
 </div>}
