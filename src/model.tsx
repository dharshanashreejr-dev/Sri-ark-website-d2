import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
const steps=[['Brief','We study the RFQ, site data and architectural drawings. Gaps and assumptions are listed before design starts.','Architecture shell'],
 ['Concept','Load calculations, system options and design direction: electrical, HVAC, water and fire strategies compared.','Electrical routes'],
 ['Coordination','Revit modelling from LOD 100 to 500, with Navisworks clash reviews across disciplines.','HVAC ducts'],
 ['Delivery','BOQ, CEIG and DISCOM documentation support, construction support and as-builts.','Plumbing and fire']];
export function Model(){
 const wrap=useRef<HTMLElement>(null),box=useRef<HTMLDivElement>(null),[step,set]=useState(0);
 useEffect(()=>{
  let r:T.WebGLRenderer;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch{return}
  const host=box.current!,scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,100),world=new T.Group();
  cam.position.set(9,7,11);cam.lookAt(0,0,0);scene.add(world);r.setPixelRatio(Math.min(2,devicePixelRatio));host.appendChild(r.domElement);
  const mats:T.LineBasicMaterial[]=[];
  const layers=['#0f1115','#d9430f','#0f8f7d','#2f5fd0'].map((color,l)=>{const g=new T.Group(),m=new T.LineBasicMaterial({color,transparent:true});mats.push(m);
   const add=(w:number,h:number,d:number,x:number,y:number,z:number)=>{const b=new T.BoxGeometry(w,h,d),o=new T.LineSegments(new T.EdgesGeometry(b),m);b.dispose();o.position.set(x,y,z);g.add(o)};
   for(let f=-1;f<2;f++){const y=f*1.5;
    if(!l){add(6,.1,4,0,y-.6,0);[-3,0,3].forEach(x=>[-2,2].forEach(z=>add(.15,1.4,.15,x,y,z)))}
    else if(l===1){add(5.6,.08,.3,0,y+.5,-1.4);add(.3,.08,2.8,-2.6,y+.5,0)}
    else if(l===2){add(5,.3,.5,0,y+.3,0);[-1.5,0,1.5].forEach(x=>add(.4,.25,1.2,x,y+.3,.8))}
    else{add(5.6,.1,.1,0,y+.15,1.6);add(.1,1.5,.1,2.6,y,1.6)}}
   world.add(g);return g});
  const size=()=>{const w=host.clientWidth,h=host.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?55:38;cam.updateProjectionMatrix()};
  size();addEventListener('resize',size);
  let id=0,p=0;
  const frame=(t:number)=>{const b=wrap.current!.getBoundingClientRect(),goal=Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)));
   p+=(goal-p)*.08;const s=Math.min(3,Math.floor(p*4));set(s);
   layers.forEach((g,i)=>{g.position.y=i*Math.sin(p*Math.PI)*1.1-Math.sin(p*Math.PI)*1.6;mats[i].opacity=i<=s?1:.1});
   world.rotation.y=p*Math.PI*1.5+Math.sin(t/3000)*.08;r.render(scene,cam);id=requestAnimationFrame(frame)};
  id=requestAnimationFrame(frame);
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);scene.traverse(o=>(o as T.LineSegments).geometry?.dispose());mats.forEach(m=>m.dispose());r.dispose();r.domElement.remove()};
 },[]);
 return <section className="md" ref={wrap}><div className="md-pin"><div className="md-gl" ref={box} aria-hidden="true"/>
  <div className="md-text"><h2>How a building comes together</h2>{steps.map(([h,p,l],i)=><article key={h} className={i===step?'on':''}><h3>{h}</h3><p>{p}</p><small>Added: {l}</small></article>)}</div></div></section>}
