const S:[string,string,string[]][]=[
 ['Electrical & ELV','#A85B00',['Power distribution','Substations up to 66 kV','Low voltage systems']],
 ['HVAC','#1F4FD8',['Heating and cooling','Ventilation','Duct coordination']],
 ['Plumbing (PHE)','#087A62',['Water supply','Drainage','Pumping systems']],
 ['Fire protection','#C22F2F',['Hydrant systems','Sprinklers','Life safety']],
 ['Revit BIM','#6A3FC0',['Models up to LOD 500','Clash coordination','BOQ and approvals']],
 ['Energy & Water Audit','#1F7A3A',['Harmonic analysis','Power factor improvement','Savings and ROI']],
 ['PMC & Turnkey','#B03A6B',['Tendering and bids','Site supervision','Handover and training']]];

export function studio(){
 const box=document.querySelector<HTMLElement>('#risers');
 if(!box)return ()=>{};
 const ph=['1486406146926-c627a92ad1ab','1497366754035-f200968a6e72','1581092921461-eab62e97a780','1487958449943-2429e8be8625','1497366811353-6870744d04b2','1497366216548-37526070297c','1600607687939-ce8a6c25118c'];
 box.innerHTML=`<div class="svc-visual">${S.map(([n],i)=>`<img class="${i?'':'on'}" loading="lazy" decoding="async" alt="${n} engineering" src="https://images.unsplash.com/photo-${ph[i]}?auto=format&fit=crop&w=1200&q=72">`).join('')}<div class="svc-visual-wash"></div><div class="svc-visual-caption"><small>DISCIPLINE / <b id="svcNumber">01</b></small><strong id="svcCurrent">${S[0][0]}</strong><span>INTEGRATED BY DESIGN</span></div><span class="svc-visual-index">SRI ARK <i>·</i> 2025</span></div><div class="svc-list">${S.map(([n,,l],i)=>`<button type="button" class="svc-row" aria-expanded="${!i}"><span class="svc-number">0${i+1}</span><span class="svc-row-copy"><span class="svc-name">${n}</span><span class="svc-body"><span>${l.join('<br>')}</span></span></span><i class="svc-arrow">↗</i></button>`).join('')}</div>`;
 const rows=[...box.querySelectorAll<HTMLButtonElement>('.svc-row')],shots=[...box.querySelectorAll('img')];
 const current=box.querySelector<HTMLElement>('#svcCurrent'),number=box.querySelector<HTMLElement>('#svcNumber');
 const show=(k:number)=>{rows.forEach((r,i)=>r.setAttribute('aria-expanded',String(i===k)));shots.forEach((m,i)=>m.classList.toggle('on',i===k));if(current)current.textContent=S[k][0];if(number)number.textContent=`0${k+1}`};
 rows.forEach((r,i)=>{r.onclick=()=>show(i);r.onfocus=()=>show(i);r.onpointerenter=e=>{if(e.pointerType==='mouse')show(i)};
 });
 const count=(el:HTMLElement)=>{const end=+el.dataset.n!,t0=performance.now();
  const tick=(t:number)=>{const k=Math.min(1,(t-t0)/1300);el.textContent=(el.dataset.p??'')+Math.round(end*(1-(1-k)**3))+(el.dataset.s??'');if(k<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('go');e.target.querySelectorAll<HTMLElement>('[data-n]').forEach(count);io.unobserve(e.target)}),{threshold:.2});
 document.querySelectorAll('#proof,#services').forEach(s=>io.observe(s));
 return ()=>io.disconnect();
}
