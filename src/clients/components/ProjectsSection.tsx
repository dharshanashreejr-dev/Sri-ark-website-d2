import {projects} from '../content';
import {useInViewAnimation} from '../hooks/useInViewAnimation';
function Item({p}:{p:typeof projects[number]}){
 const {ref,anim}=useInViewAnimation();
 return <div ref={ref}><div {...anim(.1)}><div className="cs-pt"><h3 className="serif">{p.name}</h3><p>{p.desc}</p></div></div>
  <div {...anim(.2)}><img src={p.img} alt={p.name} loading="lazy"/></div></div>}
export const ProjectsSection=()=><section id="work" className="cs-projects">{projects.map(p=><Item key={p.name} p={p}/>)}</section>;
