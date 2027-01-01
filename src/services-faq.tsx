import {useState} from 'react';
import {Link} from 'react-router-dom';
import {services} from './data';
import './services-faq.css';

// [question, indexes of that service's items in data.ts]
const groups:[string,number[]][][]=[
 [['Which substations do you design?',[0,1,4]],['How do you handle protection and safety?',[2,6,7]],['What about panels and backup power?',[5]],['Do you cover ELV systems?',[3,8]]],
 [['How do you size the cooling and heating load?',[0]],['Which cooling systems do you design?',[1,4]],['How is ventilation and smoke handled?',[2,3,5]]],
 [['What do you cover in water supply?',[0,4]],['How is waste and storm water handled?',[1,5]],['Which fire protection systems do you design?',[2,3,6]]],
 [['What do you model in Revit?',[0,4]],['How do you resolve clashes?',[1,5]],['Which drawings and quantities do we get?',[2,3,6]]],
 [['How do you control project cost?',[0,1]],['Which approvals do you support?',[2,3]]],
 [['What does the audit examine?',[1,5]],['How do you improve power quality?',[0,4]],['Which saving measures do you suggest?',[2,6]],['How is the payback shown?',[3,7]]],
 [['How do you manage tendering?',[0,5,6]],['What happens during site work?',[1,4,7]],['How do you control cost and changes?',[2,8]],['How is the project handed over?',[3,9]]]];

function Service({k}:{k:number}){
 const [name,text,list]=services[k],[open,set]=useState(0);
 return <section id={'sv'+k} className="sq">
  <div className="sq-cta" style={{'--hue':k*47+'deg'} as React.CSSProperties}>
   <h2>{name}</h2>
   <p>{text}</p>
   <Link to="/contact#project-inquiry">Discuss your scope</Link>
  </div>
  <div className="sq-faq">{groups[k].map(([q,ids],i)=><div key={q} className={open===i?'sq-item on':'sq-item'}>
   <button aria-expanded={open===i} onClick={()=>set(open===i?-1:i)}>{q}<span aria-hidden="true">⌄</span></button>
   {open===i&&<ul>{ids.map(n=><li key={n}>{list[n]}</li>)}</ul>}
  </div>)}</div>
 </section>}

export const ServiceFaqs=()=><div className="sq-list">{services.map(([n],k)=><Service key={n} k={k}/>)}</div>;
