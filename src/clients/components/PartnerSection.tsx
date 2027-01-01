import {MouseEvent,useRef} from 'react';
import {Link} from 'react-router-dom';
import {gifs,avatar} from '../content';
export function PartnerSection(){
 const last=useRef(0),n=useRef(0);
 const trail=(e:MouseEvent<HTMLDivElement>)=>{const now=performance.now();if(now-last.current<80||matchMedia('(prefers-reduced-motion: reduce)').matches)return;last.current=now;
  const box=e.currentTarget,r=box.getBoundingClientRect(),img=new Image(),turn=`rotate(${Math.random()*20-10}deg)`;
  img.src=gifs[n.current++%gifs.length];img.alt='';img.className='cs-trail';img.style.left=e.clientX-r.left+'px';img.style.top=e.clientY-r.top+'px';
  box.appendChild(img);
  img.animate([{opacity:1,transform:turn+' scale(1)'},{opacity:0,transform:turn+' scale(.5)'}],{duration:1000,fill:'forwards'}).onfinish=()=>img.remove()};
 return <section className="cs-partner"><div onMouseMove={trail}><h2 className="serif">Partner with us</h2>
  <Link to="/contact" className="cs-btn primary"><img src={avatar} alt=""/>Start chat with Sri Ark</Link></div></section>}
