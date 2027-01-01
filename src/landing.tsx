import {useEffect,MouseEvent} from 'react';
import {useNavigate} from 'react-router-dom';
import {PageFooter} from './ui';
import {wa} from './data';
import css from './saltline/page.css?raw';
import html from './saltline/page.html?raw';
import {start} from './saltline/script';
import {studio} from './saltline/studio';
import light from './saltline/studio.css?raw';

const markup={__html:html};

export function Landing(){
 const navigate=useNavigate();
 useEffect(()=>{const stop=start(),off=studio();return ()=>{off();if(typeof stop==='function')stop()}},[]);
 const click=(e:MouseEvent)=>{const a=(e.target as HTMLElement).closest('a');const to=a?.getAttribute('href');
  if(!a||!to?.startsWith('/')||a.hasAttribute('download')||e.ctrlKey||e.metaKey)return;e.preventDefault();navigate(to)};
 return <div onClick={click}>
  <style>{css+light}</style>
  <div dangerouslySetInnerHTML={markup}/>
  <a href={wa} aria-label="WhatsApp" className="lux-whatsapp">WhatsApp <span>↗</span></a>
  <PageFooter page="Home" note="Integrated MEP · Revit BIM · Substations up to 66 kV"/>
 </div>
}
