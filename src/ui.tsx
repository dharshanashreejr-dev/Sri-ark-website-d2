import './footer.css';
import {useEffect,useRef,useState,ReactNode,PointerEvent,FormEvent} from 'react';
import {email} from './data';
import {Link} from 'react-router-dom';
export function Tilt({children,className=''}:{children:ReactNode;className?:string}){
 const move=(e:PointerEvent<HTMLDivElement>)=>{if(e.pointerType!=='mouse')return;const el=e.currentTarget,r=el.getBoundingClientRect();
  el.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`};
 return <Reveal><div className={'card h-full '+className} onPointerMove={move} onPointerLeave={e=>e.currentTarget.style.transform=''}>{children}</div></Reveal>}
export function Reveal({children,from=''}:{children:ReactNode;from?:string}){
 const ref=useRef<HTMLDivElement>(null),[on,set]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>e.isIntersecting&&set(true),{threshold:.1});o.observe(ref.current!);return()=>o.disconnect()},[]);
 return <div ref={ref} className={'reveal '+from+' '+(on?'in':'')}>{children}</div>}
export const Section=({title,sub,children}:{title:string;sub?:string;children:ReactNode})=>
 <section className="mx-auto max-w-6xl px-5 py-20"><h2 className="text-4xl md:text-5xl font-bold">{title}</h2>{sub&&<p className="mt-3 max-w-xl text-ivory/70">{sub}</p>}<div className="mt-10">{children}</div></section>;
export function MailForm({subject,fileLabel,fields,fileOptional,accept='.pdf,.doc,.docx'}:{subject:string;fileLabel:string;fields:string[];fileOptional?:boolean;accept?:string}){
 const [file,setFile]=useState(''),[error,setError]=useState('');
 const rfq=!!fileOptional;
 const check=(e:FormEvent<HTMLFormElement>)=>{const f=(e.currentTarget.elements.namedItem('attachment') as HTMLInputElement).files?.[0];if(f&&f.size>5e6){e.preventDefault();setError('File is over 5 MB. Please attach a smaller one.')}};
 const glow=(e:PointerEvent<HTMLDivElement>)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--y',e.clientY-r.top+'px')};
 return <div className="gx" onPointerMove={glow}><i className="gx-orb"/><i className="gx-orb"/><div className="gx-card">
  <aside className="gx-side"><small>SRI ARK</small><h3>{rfq?'Tell us about your project.':'Build your career with us.'}</h3><p>{rfq?'Share the scope, location and drawings you have.':'Send your details and resume for the role.'}</p>
   <ul><li><span>Call</span><a href="tel:+917416307738">+91 74163 07738</a></li><li><span>Email</span><a href={'mailto:'+email}>{email}</a></li><li><span>Offices</span>Chennai · Secunderabad</li></ul></aside>
  <form action={`https://formsubmit.co/${email}`} method="POST" encType="multipart/form-data" onSubmit={check} className="gx-form">
   <input type="hidden" name="_subject" value={subject}/>
   {fields.map(f=><label key={f} className="gx-field"><input name={f} required placeholder=" " type={f==='Email'?'email':f==='Phone'?'tel':'text'}/><span>{f}</span></label>)}
   <label className="gx-field gx-wide"><textarea name="Message" rows={4} placeholder=" "/><span>Message</span></label>
   <label className="gx-drop gx-wide"><input type="file" name="attachment" accept={accept} required={!fileOptional} onChange={e=>{setFile(e.target.files?.[0]?.name??'');setError('')}}/><b>{file||'Drop your file here or click to browse'}</b><span>{fileLabel} · max 5 MB</span></label>
   <button className="gx-send gx-wide">{rfq?'Send inquiry':'Send application'} ↗</button><output className="gx-wide">{error}</output>
  </form></div></div>}
export const Words=({text}:{text:string})=><>{text.split(' ').map((w,i)=><span key={i}><span className="word" style={{animationDelay:i*.08+'s'}}>{w}</span> </span>)}</>;
const photo:Record<string,string>={
 electrical:'photo-1486406146926-c627a92ad1ab',hvac:'photo-1497366754035-f200968a6e72',fire:'photo-1487958449943-2429e8be8625',bim:'photo-1497366811353-6870744d04b2',cost:'photo-1497366216548-37526070297c',
 housing:'photo-1600607687939-ce8a6c25118c',office:'photo-1497366754035-f200968a6e72',silo:'photo-1581092921461-eab62e97a780',warehouse:'photo-1586528116311-ad8dd3c8310d'
};
export const Pic=({name,alt}:{name:string;alt:string})=><div className="pic"><img src={`https://images.unsplash.com/${photo[name]??photo.office}?auto=format&fit=crop&w=1500&q=85`} alt={alt} loading="lazy"/></div>;
export const Hero=({title,text,img}:{title:string;text:string;img:string})=>
 <section className="lux-hero"><img className="lux-hero-image" src={`https://images.unsplash.com/${photo[img]??photo.office}?auto=format&fit=crop&w=2200&q=90`} alt=""/><div className="lux-hero-overlay"/><div className="lux-hero-copy"><Reveal><span className="lux-eyebrow">Sri Ark Engineering Consultants</span><h1><Words text={title}/></h1><p>{text}</p><a className="lux-cta" href="/contact#project-inquiry">Discuss your project <span>↗</span></a></Reveal></div><span className="lux-hero-index">01 / BUILT ENVIRONMENTS</span></section>;
export const Split=({img,title,text,items,flip}:{img:string;title:string;text:string;items:readonly string[];flip?:boolean})=>
 <div className="grid items-center gap-10 py-8 md:grid-cols-2"><div className={flip?'md:order-2':''}><Reveal from={flip?'right':'left'}><Pic name={img} alt={title}/></Reveal></div>
 <Reveal from={flip?'left':'right'}><h3 className="text-3xl font-bold">{title}</h3><p className="mt-3 opacity-70">{text}</p><ul className="mt-5 grid gap-2">{items.map(x=><li key={x} className="border-l-4 border-copper pl-3">{x}</li>)}</ul></Reveal></div>;
export const Cards=({items}:{items:readonly (readonly string[])[]})=><div className="grid gap-6 md:grid-cols-3">{items.map(([h,p],i)=><Tilt key={h}><span className="font-display text-5xl outline-text">{String(i+1).padStart(2,'0')}</span><h3 className="mt-3 text-xl font-bold">{h}</h3><p className="mt-2 opacity-70">{p}</p></Tilt>)}</div>;
export const Faq=({items}:{items:string[][]})=><div className="grid gap-3">{items.map(([q,a])=><details key={q} className="rounded-xl border border-ivory/20 p-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 opacity-70">{a}</p></details>)}</div>;
export const Band=()=><div className="dark-band px-5 py-16 text-center"><Reveal><h2 className="text-4xl font-bold">Share your drawings. Let’s scope it.</h2><a className="btn mt-7" href="/contact">Send RFQ</a></Reveal></div>;
const art='https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6e8f5228-3a76-453d-a3de-610a8f8cfc09.webp';
const cols:[string,string,string[][]][]=[['a','Explore',[['Home','/'],['About Us','/about'],['Services','/services'],['Our Projects','/projects']]],['b','Our Offices',[['Secunderabad (Head Office)'],['Chennai (Regional Office)']]],['c','Company',[['Our Clients','/clients'],['Career','/career'],['Contact Us','/contact']]]];
export function PageFooter(_:{page?:string;note?:string}){
 const ref=useRef<HTMLElement>(null),[on,set]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>e.isIntersecting&&set(true),{threshold:.25});o.observe(ref.current!);return()=>o.disconnect()},[]);
 return <footer ref={ref} className={'sf '+(on?'in':'')} aria-label="Site footer">
  <div className="sf-art" aria-hidden="true"><img alt="" src={art} loading="lazy"/></div>
  <h2 className="sf-title"><span>Buildings that</span><span>work as one.</span></h2>
  <div className="sf-left">
   {cols.map(([k,h,l])=><div key={k} className={'sf-col sf-'+k}><h3>{h}</h3><ul>{l.map(([n,to])=><li key={n}>{to?<Link to={to}>{n}</Link>:n}</li>)}</ul></div>)}
   <div className="sf-col sf-talk"><h3>Talk to us:</h3><ul><li><a href="tel:+917416307738">+91 74163 07738</a></li><li><a href={'mailto:'+email}>{email}</a></li></ul></div>
   <div className="sf-badge"><b>ISO 9001 &amp; 19650</b><span>ALIGNED PROCESSES</span><span>MSME: UDYAM-TS-20-0012633</span><span>GST: 36BDMPS0563A1ZN</span></div>
  </div>
  <div className="sf-cards">{[['a','MEP design and','coordination'],['b','Revit BIM','LOD 100 to 500'],['c','Substations','up to 66 kV']].map(([k,x,y])=><div key={k} className={'sf-card sf-card-'+k}>{x}<br/>{y}</div>)}</div>
 </footer>}
