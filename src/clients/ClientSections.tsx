import {gifs} from './content';
import {useInViewAnimation} from './hooks/useInViewAnimation';
import {Button} from './components/Button';
import {TestimonialSection} from './components/TestimonialSection';
import {PricingSection} from './components/PricingSection';
import {TestimonialCarousel} from './components/TestimonialCarousel';
import {ProjectsSection} from './components/ProjectsSection';
import {PartnerSection} from './components/PartnerSection';
import {BottomNav} from './components/BottomNav';
import './clients.css';

export function ClientSections(){
 const {ref,anim}=useInViewAnimation();
 return <div className="cs">
  <section ref={ref} className="cs-intro">
   <div {...anim(.1)}><div className="cs-logo serif">Sri Ark</div></div>
   <div {...anim(.2)}><code>The engineering studio of Sri Ark</code></div>
   <div {...anim(.3)}><h2 className="cs-h nowrap">Build the <span className="serif">next wave</span>,<br/>the <span className="serif">bold way.</span></h2></div>
   <div {...anim(.4)}><div className="cs-desc"><p>We design electrical, HVAC, plumbing and fire systems for people shaping what comes next.</p><p>Every project gets coordinated drawings from one team that moves fast without cutting corners.</p><p>Projects are quoted to your scope.</p></div></div>
   <div {...anim(.5)}><div className="cs-row"><Button to="/contact">Start a chat</Button><Button to="/projects" variant="secondary">View projects</Button></div></div>
  </section>
  <div className="cs-marquee"><div>{[...gifs,...gifs].map((g,k)=><img key={k} src={g} alt="" loading="lazy"/>)}</div></div>
  <TestimonialSection/><PricingSection/><TestimonialCarousel/><ProjectsSection/><PartnerSection/><BottomNav/>
 </div>}
