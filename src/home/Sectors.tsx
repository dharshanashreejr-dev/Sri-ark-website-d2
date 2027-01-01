import {Link} from 'react-router-dom';
import {sectors} from '../data';
import {Photo,PhotoName} from './Photo';

const pics:PhotoName[]=['warehouse','plant','home','facade'];
export const Sectors=()=><section className="h-sec wrap">
 <h2>Four sectors we build for.</h2>
 <div className="h-bands">{sectors.map(([n,v,t],i)=><Link to="/projects" key={n}><figure><Photo name={pics[i]} alt={n}/></figure><div><h3>{n}</h3><small>{v}</small><p>{t}</p></div></Link>)}</div>
</section>;
