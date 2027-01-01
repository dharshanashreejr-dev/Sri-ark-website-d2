import {useEffect,useRef,useState} from 'react';
export function useInViewAnimation<T extends HTMLElement=HTMLDivElement>(){
 const ref=useRef<T>(null);const [seen,set]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){set(true);o.disconnect()}},{threshold:.1});
  if(ref.current)o.observe(ref.current);return()=>o.disconnect()},[]);
 return {ref,anim:(delay:number)=>({className:seen?'animate-fade-in-up':'cs-wait',style:{animationDelay:delay+'s'}})}}
