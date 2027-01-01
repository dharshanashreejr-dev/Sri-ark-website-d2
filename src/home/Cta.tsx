import {Link} from 'react-router-dom';
import {wa} from '../data';
import {url} from './Photo';

export const Cta=()=><section className="h-cta" style={{backgroundImage:`linear-gradient(#0b2a5bcc,#0b2a5bcc),url(${url('facade',2000)})`}}>
 <h2>Designed for a better built world.</h2>
 <div className="actions"><Link className="btn" to="/contact">Send RFQ</Link><a className="btn ghost" href={wa}>WhatsApp us</a></div>
</section>;
