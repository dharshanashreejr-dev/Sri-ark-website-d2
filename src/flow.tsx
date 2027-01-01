import {motion} from 'motion/react';
import './flow.css';

const P=[
 {l:'Scopes',i:['requirements','load data','drawings','timelines'],x:2.8,b:7},
 {l:'Integrates',i:['electrical','HVAC','plumbing','fire systems'],x:22.4,b:9.08},
 {l:'Certifies',i:['clash checks','BOQ','CEIG support','DISCOM support'],x:41.2,b:11.16},
 {l:'Activates',i:['GFC drawings','site support','handover','as-builts'],x:61.1,b:13.24}];
const up=(n:number)=>({initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},whileTap:{scale:.97},viewport:{once:true},transition:{duration:.7,delay:n*.12}});
const List=({i}:{i:string[]})=><ul>{i.map(t=><li key={t}>{t}</li>)}</ul>;

export const Flow=()=><section className="nx">
 <motion.div {...up(0)}>
  <div className="nx-badge"><i/>Structured Delivery</div>
  <h2><span>One coordinated, end-to-end model.</span><span className="nx-g">Engineering value that compounds.</span></h2>
  <p className="nx-sub">Sri Ark teams study, coordinate, check and deliver what keeps your project on track.</p>
 </motion.div>
 <div className="nx-pc">
  <div className="nx-desk">{P.map((p,n)=><div key={p.l} className="nx-p" style={{bottom:p.b+'vw',left:p.x+'vw'}}><motion.div {...up(n)}>
   <div className="nx-chip"><b/>{p.l}</div></motion.div><div className="nx-lw"><List i={p.i}/><div className="nx-line"/></div></div>)}</div>
  <div className="nx-mob">{P.map(p=><motion.div key={p.l} className="nx-m" {...up(0)}><div className="nx-chip"><b/>{p.l}</div><div className="nx-row"><div className="nx-line"/><List i={p.i}/></div></motion.div>)}</div>
 </div>
</section>;
