import {Button} from './Button';
import {useInViewAnimation} from '../hooks/useInViewAnimation';
export function PricingSection(){
 const {ref,anim}=useInViewAnimation();
 return <section ref={ref} className="cs-price">
  <div {...anim(.1)}><article className="dark"><h3>Monthly Partnership</h3><p>A dedicated engineering design team.<br/>You work directly with our leads.</p><strong>Custom quote</strong><small>Monthly</small>
   <div className="cs-row"><Button to="/contact">Start a chat</Button><Button to="/services" variant="secondary">How it works</Button></div></article></div>
  <div {...anim(.2)}><article><h3>Custom Project</h3><p>Fixed scope, fixed timeline.<br/>Same team, same standards.</p><strong>Custom quote</strong><small>Per scope</small>
   <div className="cs-row"><Button to="/contact" variant="tertiary">Start a chat</Button></div></article></div>
 </section>}
