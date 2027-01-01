import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {Button} from './Button';
export const Footer=()=><footer className="cl-footer"><div><Button to="/contact">Start a chat</Button></div>
 <div className="cl-links"><ArrowUpRight/><nav><Link to="/services">Services</Link><Link to="/projects">Work</Link><Link to="/about">About</Link></nav>
 <nav><a href="https://x.com" target="_blank" rel="noreferrer">x.com</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></nav></div></footer>;
