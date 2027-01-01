import {CSSProperties,ReactNode} from 'react';
const d=(i:number)=>({'--d':i*.35+'s'}) as CSSProperties;
const n=(c:number)=>Array.from({length:c},(_,i)=>i);
const P=({p,c='a-draw'}:{p:string;c?:string})=><path className={c} d={p} pathLength={c==='a-draw'?1:undefined}/>;

const scenes:Record<string,ReactNode>={
 electrical:<><P p="M40 60H360M110 60v50M200 60v50M290 60v50M110 170v70M200 170v70M290 170v70"/><P c="a-flow" p="M40 60H360M110 60v180M200 60v180M290 60v180"/>
  {[110,200,290].map((x,i)=><g key={x}><circle cx={x} cy="126" r="17"/><circle cx={x} cy="150" r="17"/><circle className="a-pulse fill" style={d(i)} cx={x} cy="250" r="9"/></g>)}</>,
 hvac:<><circle cx="120" cy="150" r="78"/><g className="a-spin">{n(5).map(i=><path key={i} className="fill" transform={`rotate(${i*72} 120 150)`} d="M120 150C112 118 120 92 146 86C158 112 146 138 120 150Z"/>)}</g><circle cx="120" cy="150" r="12"/>
  {n(5).map(i=><path key={i} className="a-flow" style={d(i)} d={`M212 ${96+i*27}q34 -18 68 0t80 0`}/>)}</>,
 fire:<><P p="M40 64H360"/>{[100,200,300].map((x,i)=><g key={x}><P p={`M${x} 64v26m-14 0h28`}/>{n(3).map(j=><circle key={j} className="a-drop fill" style={d(i*.6+j)} cx={x+(j-1)*18} cy="104" r="4.5"/>)}</g>)}
  <P c="a-flow" p="M40 250q20 -14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0"/></>,
 bim:<>{n(3).map(i=><g key={i} className="a-float" style={d(i)}><path d={`M200 ${40+i*70}l130 55l-130 55l-130 -55Z`}/><P c="a-flow" p={`M122 ${95+i*70}l78 -33l78 33l-78 33Z`}/></g>)}</>,
 cost:<><P p="M90 30h220v240H90Z"/>{n(5).map(i=><g key={i}><P p={`M150 ${75+i*36}h110`}/><path className="a-tick" style={d(i)} pathLength={1} d={`M112 ${74+i*36}l8 9l15 -18`}/></g>)}<g className="a-stamp"><circle cx="286" cy="236" r="38"/><P p="M268 236l13 13l24 -27"/></g></>,
 silo:<>{[60,150,240].map((x,i)=><g key={x}><P p={`M${x} 250V100q35 -46 70 0V250`}/>{n(3).map(j=><circle key={j} className="a-drop fill" style={d(i+j)} cx={x+35} cy="112" r="4"/>)}</g>)}<P p="M30 250H370M95 77L335 40"/><P c="a-flow" p="M95 77L335 40V250"/></>,
 warehouse:<><P p="M40 250V130l80 -50v50l80 -50v50l80 -50v50l80 -50V250ZM30 250H370"/><P p="M80 250v-60h60v60M180 250v-60h60v60"/><P c="a-flow" p="M40 150H360"/></>,
 housing:<><P p="M30 260H370M60 260V110h90v150M170 260V60h90v200M280 260V150h60v110"/>{n(12).map(i=><rect key={i} className="a-pulse fill" style={d(i%5)} x={[78,114,188,224][i%4]} y={130+Math.floor(i/4)*38} width="16" height="20"/>)}</>,
 office:<><P p="M120 260V50l160 30V260M40 260H360M120 100l160 20M120 150l160 12M120 200l160 6M200 65V260"/><P c="a-flow" p="M300 260V50"/><circle className="a-lift fill" cx="300" cy="235" r="9"/></>
};
export const Art=({kind,label}:{kind:string;label:string})=><svg className="art" viewBox="0 0 400 300" role="img" aria-label={label}>{scenes[kind]}</svg>;
