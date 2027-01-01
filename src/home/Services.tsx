import {useState} from 'react';
import {Link} from 'react-router-dom';
import {services} from '../data';
import {Photo,PhotoName} from './Photo';

const pics:PhotoName[]=['plant','office','warehouse','studio','desk','facade','tower'];
export function Services(){
 const [on,set]=useState(0);
 return <section className="h-dark"><div className="wrap">
  <h2>Seven services, <em>one model.</em></h2>
  <div className="h-idx">
   <ol>{services.map(([n],i)=><li key={n} className={on===i?'on':''}><button aria-pressed={on===i} onClick={()=>set(i)} onMouseEnter={()=>set(i)} onFocus={()=>set(i)}><i>{String(i+1).padStart(2,'0')}</i>{n}</button></li>)}</ol>
   <div className="h-view">
    <div><Photo name={pics[on]} alt={services[on][0]}/></div>
    <p>{services[on][1]}</p>{services[on][2].slice(0,3).map(x=><span key={x}>{x}</span>)}
    <Link to="/services">Full scope →</Link>
   </div>
  </div>
 </div></section>}
