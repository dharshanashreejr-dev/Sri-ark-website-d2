import {useEffect,useRef} from 'react';
import * as T from 'three';

export type Kind='city'|'network'|'wave';
export function Gl({kind}:{kind:Kind}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const box=ref.current!;let r:T.WebGLRenderer;
  try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch{return}
  r.setPixelRatio(Math.min(devicePixelRatio,1.5));box.appendChild(r.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100),g=new T.Group();scene.add(g);
  const blue=new T.LineBasicMaterial({color:0x1f4fd8}),dot=new T.PointsMaterial({color:0x1f4fd8,size:.07});
  const made:T.BufferGeometry[]=[];const keep=<G extends T.BufferGeometry>(x:G)=>{made.push(x);return x};
  let wave:T.BufferAttribute|undefined;
  if(kind==='city'){const cube=keep(new T.BoxGeometry(.7,1,.7)),edge=keep(new T.EdgesGeometry(cube));
   for(let x=-4;x<=4;x++)for(let z=-3;z<=3;z++){const b=new T.LineSegments(edge,blue),h=.4+Math.abs(Math.sin(x*2.1+z*1.3))*2.6;b.scale.y=h;b.position.set(x,h/2-1.5,z);g.add(b)}
   cam.position.set(0,4,11)}
  else if(kind==='network'){const p=Array.from({length:180},(_,i)=>{const y=1-i/179*2,q=Math.sqrt(1-y*y),a=i*2.39996;return new T.Vector3(Math.cos(a)*q,y,Math.sin(a)*q).multiplyScalar(3.2)});
   const l:T.Vector3[]=[];p.forEach((a,i)=>p.slice(i+1).forEach(b=>{if(a.distanceTo(b)<1)l.push(a,b)}));
   g.add(new T.Points(keep(new T.BufferGeometry().setFromPoints(p)),dot),new T.LineSegments(keep(new T.BufferGeometry().setFromPoints(l)),new T.LineBasicMaterial({color:0x087a62,transparent:true,opacity:.45})));
   cam.position.z=10}
  else{const geo=keep(new T.PlaneGeometry(18,10,70,40));geo.rotateX(-Math.PI/2);wave=geo.attributes.position as T.BufferAttribute;g.add(new T.Points(geo,dot));cam.position.set(0,3.5,9)}
  cam.lookAt(0,0,0);
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};
  size();addEventListener('resize',size);
  let mx=0,id=0,seen=true;const move=(e:PointerEvent)=>{mx=e.clientX/innerWidth-.5};addEventListener('pointermove',move);
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const draw=(t:number)=>{const s=scrollY*.002;
   if(wave){for(let i=0;i<wave.count;i++)wave.setY(i,Math.sin(wave.getX(i)*.8+t*.0015+s*3)*.45+Math.cos(wave.getZ(i)*1.1+t*.001)*.35);wave.needsUpdate=true;g.rotation.y=mx*.3}
   else{g.rotation.y=(still?0:t*.00012)+s*.5+mx*.6;g.rotation.x=kind==='network'?s*.2:0}
   r.render(scene,cam);if(!still&&seen)id=requestAnimationFrame(draw)};
  draw(0);
  const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;cancelAnimationFrame(id);if(seen)id=requestAnimationFrame(draw)});io.observe(box);
  return()=>{io.disconnect();cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move);made.forEach(x=>x.dispose());r.dispose();r.domElement.remove()};
 },[kind]);
 return <div ref={ref} className="rx-gl" aria-hidden="true"/>}
