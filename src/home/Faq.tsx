import {Photo} from './Photo';

const qa=[['What does Sri Ark do?','MEP engineering, Revit BIM modelling, BOQ and approval support.'],['Where are your offices?','Head office in Secunderabad and a regional office in Chennai.'],['What voltage levels do you cover?','Substation design up to 66 kV, AIS and GIS.'],['What should I send to start?','Drawings, project location, scope and target programme.']];
export const Faq=()=><section className="h-sec wrap h-faq">
 <figure><Photo name="office" alt="Office workspace"/></figure>
 <div><h2>Questions, answered.</h2>{qa.map(([q,a])=><details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
</section>;
