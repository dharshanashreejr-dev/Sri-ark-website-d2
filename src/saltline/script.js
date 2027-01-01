// Ported from the reference HTML; only content, colours and images differ.
import Lenis from 'lenis';
import {services,codes,phone,email} from '../data';
export function start(){
let dead=false;const raf=f=>window.requestAnimationFrame(t=>{if(!dead)f(t)});const offs=[];
const on=(t,f,o)=>{window.addEventListener(t,f,o);offs.push(()=>window.removeEventListener(t,f))};
const requestAnimationFrame=raf, addEventListener=on;

const H = u => 'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(u);
const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const IMG = {
  plate: CDN + 'hf_20261211_091429_cd32b187-b886-487e-a3bd-445c4f4c09cf.png',
  end: CDN + 'hf_20261211_091608_a19ff658-caf2-48fa-815e-25c781d8f2fe.png',
  gallery: CDN + 'hf_20261211_091400_d96c2f2d-88e6-4e09-8dca-34af356060e3.png',
  process: CDN + 'hf_20261211_091403_907c1310-d2e2-4d83-9f67-623cd096170e.png',
  band: CDN + 'hf_20261211_091407_3a5e19ff-1859-45a5-9215-a92b39bdf22b.png',
};
const CLIP = { build: CDN + 'hf_20261211_103652_486a9bb0-be56-46eb-802b-06dc5a156977.mp4' };
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo(0, 0);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const small = () => innerWidth <= 820 || innerHeight > innerWidth;

// ---------- sheet crops (2x2 sheets with thin gaps) ----------
const CELL = .494, PITCH = .506;
function sheetBg(el, url, col, row, w = 1200) {
  el.style.backgroundImage = `url("${H(url)}&w=${w}&q=75")`;
  const fit = () => { const r = el.getBoundingClientRect(); if (!r.width) return;
    const S = Math.max(r.width, r.height) / CELL, cell = S * CELL;
    el.style.backgroundSize = `${S}px ${S}px`;
    el.style.backgroundPosition = `${-(col * PITCH * S) - (cell - r.width) / 2}px ${-(row * PITCH * S) - (cell - r.height) / 2}px`; };
  fit(); fitters.push(fit);
}
const fitters = []; addEventListener('resize', () => fitters.forEach(f => f()));

// ---------- text helpers ----------
function splitChars(h) {
  h.querySelectorAll('.l1, .l2').forEach(line => { const t = line.textContent; line.textContent = '';
    for (const c of t) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; line.appendChild(s); } });
}
function charsIn(block, on) {
  const lines = block.querySelectorAll('.l1, .l2');
  lines.forEach((line, li) => [...line.children].forEach((c, i) => {
    clearTimeout(c._t);
    if (on) c._t = setTimeout(() => c.classList.add('in'), li * 30 + i * 8);
    else c.classList.remove('in');
  }));
  block.querySelectorAll('.fadeup').forEach((f, i) => { clearTimeout(f._t); if (on) f._t = setTimeout(() => f.classList.add('in'), 120 + i * 120); else f.classList.remove('in'); });
}

// ---------- hero ----------
const scrimL = $('#scrimL'), plate = $('#heroPlate'), cv = $('#heroCv'), cx = cv.getContext('2d');
plate.src = H(IMG.plate) + '&w=1920&q=75';
plate.decoding = 'async';
$$('#hero .split').forEach(splitChars);
const cells = $('#cells');
// reel (frame-measured): 10 tall vertical bars, each sweeps its full height in ~0.28 s (ease-in-out),
// staggered ~0.05 s left to right, whole reveal ~0.75 s. The cover edge in each bar moves continuously, no squares.
const GC = small() ? 5 : 10, BAR = 280, STAG = small() ? 90 : 52, DUR = (GC - 1) * STAG + BAR;
const ccx = cells.getContext('2d');
const easeIO = x => .5 - .5 * Math.cos(Math.PI * x);
function drawCells(ms) {
  const W = cells.width = innerWidth, H = cells.height = innerHeight; ccx.fillStyle = '#F4EDE4';
  for (let c = 0; c < GC; c++) {
    const p = easeIO(clamp((ms - c * STAG) / BAR)); if (p >= 1) continue;
    const x0 = Math.round(c * W / GC), x1 = Math.round((c + 1) * W / GC), y0 = Math.round(p * H);
    ccx.fillRect(x0, y0, x1 - x0, H - y0); } }
drawCells(0);

function intro() {
  if (RM) { introDone = true; cells.style.display = 'none'; return; }
  const t0 = performance.now() + 150;
  (function tick(now) { const ms = now - t0; drawCells(Math.max(0, ms)); if (ms < DUR) requestAnimationFrame(tick); })(performance.now());
  setTimeout(() => { introDone = true; }, 150 + DUR - 250);   // copy starts as the last corner clears, like the reel
  setTimeout(() => { cells.style.display = 'none'; }, 150 + DUR + 100);
}
let introStarted = false, introDone = false;
const startIntro = () => { if (introStarted) return; introStarted = true; intro(); };
plate.complete ? startIntro() : plate.addEventListener('load', startIntro, { once: true });
setTimeout(startIntro, 2500);   // failsafe

const ENC_SRC = `onmessage = async (e) => { const { i, bmp, cw, ch } = e.data;
  const oc = new OffscreenCanvas(cw, ch), x = oc.getContext('2d'); x.drawImage(bmp, 0, 0, cw, ch); bmp.close();
  postMessage({ i, blob: await oc.convertToBlob({ type: 'image/jpeg', quality: .82 }) }); };`;
// frames: fetch -> mp4box demux -> WebCodecs decode -> 4 parallel JPEG encoders -> blobs streamed to the page in order of arrival
const WORKER_SRC = `
importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js');
const ENC_SRC = ${JSON.stringify(ENC_SRC)};
onmessage = async (e) => {
  const { url, cw, ch } = e.data;
  try {
    const encURL = URL.createObjectURL(new Blob([ENC_SRC], { type: 'text/javascript' }));
    const encs = Array.from({ length: 2 }, () => new Worker(encURL)); let out = 0;
    encs.forEach(w => w.onmessage = m => { out--; postMessage(m.data); });
    const buf = await (await fetch(url, { mode: 'cors' })).arrayBuffer(); buf.fileStart = 0;
    const mp4 = MP4Box.createFile(); let track = null; const samples = [];
    mp4.onReady = info => { track = info.videoTracks[0]; mp4.setExtractionOptions(track.id, null, { nbSamples: 100000 }); mp4.start(); };
    mp4.onSamples = (id, u, s) => { for (const x of s) samples.push(x); };
    mp4.appendBuffer(buf); mp4.flush();
    const trak = mp4.getTrackById(track.id); const entry = trak.mdia.minf.stbl.stsd.entries[0]; const box = entry.avcC || entry.hvcC;
    const ds = new DataStream(undefined, 0, DataStream.BIG_ENDIAN); box.write(ds); const desc = new Uint8Array(ds.buffer, 8);
    let n = 0; const pend = [];
    const dec = new VideoDecoder({
      output: f => { const i = n++; out++; pend.push(createImageBitmap(f).then(bmp => { f.close(); encs[i % 2].postMessage({ i, bmp, cw, ch }, [bmp]); })); },
      error: err => postMessage({ err: String(err) }) });
    dec.configure({ codec: track.codec, codedWidth: track.video.width, codedHeight: track.video.height, description: desc });
    const wait = () => new Promise(r => setTimeout(r, 4));
    for (const s of samples) {
      while (out > 16 || dec.decodeQueueSize > 6) await wait();   // back-pressure: never hold more than ~16 raw frames
      dec.decode(new EncodedVideoChunk({ type: s.is_sync ? 'key' : 'delta', timestamp: s.cts * 1e6 / s.timescale, duration: s.duration * 1e6 / s.timescale, data: s.data }));
    }
    await dec.flush(); await Promise.all(pend); while (out > 0) await wait();
    dec.close(); encs.forEach(w => w.terminate()); postMessage({ done: true, n });
  } catch (err) { postMessage({ err: String(err) }); }
};`;
const build = { slots: [], frames: [], avail: 0, done: false, bmp: new Map(), ready: false };
function loadBuild() {
  if (CLIP.build.startsWith('CLIP_') || !('VideoDecoder' in window)) return;
  const w = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' })));
  w.onmessage = e => { const m = e.data;
    if (m.blob) { build.slots[m.i] = m.blob; while (build.slots[build.avail]) build.avail++; build.frames = build.slots; build.ready = build.avail > 4; }
    if (m.done || m.err) { build.done = true; if (m.err) console.warn('build clip', m.err); w.terminate(); } };
  w.postMessage({ url: CLIP.build, cw: small() ? 960 : 1280, ch: small() ? 540 : 720 });
}
loadBuild();
// frames are decoded straight to the size they are drawn at (cover-fit), so each draw is a plain blit
let RW = 0, RH = 0; const CACHE = small() ? 36 : 56, AHEAD = small() ? 12 : 20;
// decode queue: at most 6 decodes in flight, always the frames nearest the shown one first (parallel requests finish in random order)
let inflight = 0, wantList = [];
function startDecode(q) {
  const e = { b: null }; build.bmp.set(q, e); inflight++;
  createImageBitmap(build.frames[q]).then(b => { inflight--; if (build.bmp.get(q) === e) e.b = b; else b.close(); pump(); }, () => { inflight--; if (build.bmp.get(q) === e) build.bmp.delete(q); pump(); });
  while (build.bmp.size > CACHE) { const k = build.bmp.keys().next().value, o = build.bmp.get(k); if (o.b && o.b !== lastBmp) o.b.close(); build.bmp.delete(k); }
}
function pump() { for (const q of wantList) { if (inflight >= 6) break; if (q < build.avail && !build.bmp.has(q)) startDecode(q); } }
function want(list) { wantList = list; for (let k = list.length - 1; k >= 0; k--) { const e = build.bmp.get(list[k]); if (e) { build.bmp.delete(list[k]); build.bmp.set(list[k], e); } } pump(); }
function bitmap(i) { const e = build.bmp.get(i); return e ? e.b : null; }
let lastBmp = null, drawnKey = '';
function drawBuild(t, travel, tTo) {
  const dpr = 1, W = Math.round(cv.clientWidth * dpr), Hh = Math.round(cv.clientHeight * dpr);
  if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; drawnKey = ''; }
  if (!build.ready) return false;
  const s = Math.max(W / 1600, Hh / 900), rw = Math.round(1600 * s), rh = Math.round(900 * s);
  RW = rw; RH = rh;
  const n = build.avail, f = clamp(t * 25, 0, n - 1), i = Math.floor(f), j = Math.min(n - 1, i + 1), mix = f - i;
  // decode ahead in the direction the scroll is heading: everything between the shown frame and the target, plus a margin past it
  const ti = Math.round(clamp(tTo * 25, 0, n - 1)), dir = ti >= i ? 1 : -1;
  const list = [], m = Math.min(Math.abs(ti - i) + AHEAD, CACHE - 16);
  for (let k = 0; k <= m; k++) { const q = i + dir * k; if (q >= 0 && q < n) list.push(q); if (k > 0 && k <= 3) { const r = i - dir * k; if (r >= 0 && r < n) list.push(r); } }
  want(list);
  const a = bitmap(i), b = bitmap(j), A = a || lastBmp;
  if (!A) return false;
  // small screens: the camera follows the villa as it travels from the right side to the left side of the frame
  const ax = small() ? .76 - .5 * travel : .72;
  const key = (a ? i : 'L') + '|' + (b && mix > .02 ? Math.round(mix * 20) : 0) + '|' + ax.toFixed(3);
  if (key === drawnKey) return true; drawnKey = key;
  const dx = Math.round((W - RW) * ax), dy = Math.round((Hh - RH) / 2);
  cx.globalAlpha = 1; cx.drawImage(A, dx, dy, RW, RH);
  if (a) { if (lastBmp && lastBmp !== a && ![...build.bmp.values()].some(o => o.b === lastBmp)) lastBmp.close(); lastBmp = a; if (b && mix > .02) { cx.globalAlpha = mix; cx.drawImage(b, dx, dy, RW, RH); cx.globalAlpha = 1; } }
  return true;
}

// scroll -> clip time, mapped to the reel: construction ~42% of the pin, travel + growth ~58%, then a hold
const T_BUILD = 6.0, T_END = 8.6, MAX_SPEED = 7;   // clip seconds per real second
const sToT = s => s < .42 ? T_BUILD * (s / .42) : T_BUILD + (T_END - T_BUILD) * ((s - .42) / .58);
let cvShown = null, warmed = false, heroP = 0, copyBOn = false, copyAOn = false, tShow = 0, lastNow = 0;
function heroFrame(now) {
  const dt = clamp((now - (lastNow || now)) / 1000, 0, .05); lastNow = Math.max(now, lastNow);
  const hero = $('#hero'), r = hero.getBoundingClientRect(), span = hero.offsetHeight - innerHeight;
  if (r.bottom < -50) return;
  const raw = clamp(-r.top / span);
  heroP = clamp(raw / .82);                         // last 18% of the pin holds on the finished home
  const tTarget = sToT(heroP);
  // damped scrub with a speed cap: the clip eases toward the scroll position and never skips more than ~1.7 clip frames per screen frame
  const tAvail = build.done ? 99 : Math.max(0, (build.avail - 2) / 25);   // while frames are still arriving, the build waits for them instead of skipping
  const tGoal = Math.min(tTarget, tAvail);
  const step = (tGoal - tShow) * (1 - Math.exp(-dt * 14)), cap = MAX_SPEED * dt;
  tShow += clamp(step, -cap, cap);
  if (Math.abs(tGoal - tShow) < .002) tShow = tGoal;
  const travel = clamp((tShow - T_BUILD) / (T_END - T_BUILD - .6)), te = travel * travel * (3 - 2 * travel);
  const shown = tShow > .02 && drawBuild(tShow, te, tTarget);
  if (shown !== cvShown) { cvShown = shown; cv.style.opacity = shown ? 1 : 0; cv.style.visibility = shown ? 'visible' : 'hidden';
    plate.style.visibility = shown ? 'hidden' : 'visible'; }   // layers under an opaque canvas are not composited
  if (!shown && (build.avail >= 60 || build.done) && !warmed) { warmed = true; want(Array.from({ length: 60 }, (_, q) => q)); }   // first scroll never waits for a decode
  const so = 1 - clamp((tShow - 1.2) / 2); scrimL.style.opacity = so.toFixed(3); scrimL.style.visibility = so > 0 ? 'visible' : 'hidden';
  // copy swap timed like the reel: A blurs out just after the villa starts travelling, B blurs in on the free side
  const a = 1 - clamp((heroP - .47) / .09);
  const A = $('#copyA'); A.style.opacity = a;
  const wantA = introDone && heroP < .44;
  if (wantA && !copyAOn) { copyAOn = true; charsIn(A, true); } else if (!wantA && heroP > .56 && copyAOn) { copyAOn = false; charsIn(A, false); }
  const wantB = heroP > .58;
  if (wantB !== copyBOn) { copyBOn = wantB; $('#copyB').classList.toggle('on', wantB); charsIn($('#copyB'), wantB); }
}

// ---------- Sri Ark extra content ----------
const DESIGN = [['Stone, held in place','Local limestone and dark volcanic rock root the residence in its island setting.',['Island limestone','Dry-stone retaining walls','Weathered basalt']],['A frame toward the sea','A quiet structural rhythm lifts the living spaces above the shoreline.',['Stone plinth','Slender columns','Cantilevered terraces']],['Glass and shade','Deep overhangs and bronze-toned screens balance openness with shelter.',['Low iron glazing','Bronze screens','Recessed thresholds']],['A softer arrival','Native planting and warm evening light settle the architecture into the coast.',['Olive and myrtle','Low garden lighting','Aegean horizon']]];
$('#faqs').innerHTML = [["What does Sri Ark do?", "MEP engineering, Revit BIM modelling, BOQ and approval support."], ["Where are your offices?", "Head office in Secunderabad and a regional office in Chennai."], ["What voltage levels do you cover?", "Substation design up to 66 kV, AIS and GIS."], ["What should I send to start?", "Drawings, project location, scope and target programme."]].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('') + `<p>Sri Ark Engineering Consultants</p>`;

// ---------- reveal on view (once) ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25 });
$$('.rv').forEach(e => io.observe(e));
$$('#proof .fadeup, #process .intro .fadeup, #band .fadeup').forEach((e, i) => { e.style.transitionDelay = (e.parentElement.classList.contains('stats') ? [...e.parentElement.children].indexOf(e) * .08 + .15 : .1) + 's'; io.observe(e); });

// ---------- gallery ----------
const PROJECTS = [
  { name: 'Grain<br>Silo', value: 'Electrical · ELV · BIM', text: 'Agri-logistics: integrated power, life-safety and building services for storage and high-throughput facilities.', cell: [0, 0] },
  { name: 'Industrial<br>Warehouse', value: 'MEP · BOQ', text: 'Coordinated services designed around operations, equipment and the realities of site delivery.', cell: [1, 0] },
  { name: 'Residential<br>Townships', value: 'Electrical · HVAC · PHE', text: 'Building systems planned for connected communities, reliable distribution and long-term use.', cell: [0, 1] },
  { name: 'Commercial<br>Workplaces', value: 'MEP · Revit BIM · Fire', text: 'Integrated MEP and BIM coordination for offices, IT parks and commercial environments.', cell: [1, 1] },
];
const fmt = v => v;
const track = $('#track');
PROJECTS.forEach((p, i) => {
  const s = document.createElement('div'); s.className = 'slide';
  s.innerHTML = `<div class="txt"><div class="eyebrow">Project 0${i + 1} / 0${PROJECTS.length}</div><h3 data-name="${p.name}">${p.name}</h3><hr><div class="eyebrow">Engineering scope</div><div class="val">${fmt(p.value)}</div><p>${p.text}</p><a class="more eyebrow" href="/projects">View project sectors →</a></div><div class="card"></div>`;
  track.appendChild(s); sheetBg(s.querySelector('.card'), IMG.gallery, p.cell[0], p.cell[1]);
});
const slides = $$('.slide');
const GL = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function scramble(h) {
  const html = h.dataset.name, parts = html.split('<br>'), total = parts.join('').length, t0 = performance.now(), D = 340;
  cancelAnimationFrame(h._raf);
  const tick = now => { const k = clamp((now - t0) / D); let n = 0;
    h.innerHTML = parts.map(w => [...w].map(c => { const done = (n++ / total) < k * 1.15 - .1; return done ? c : `<span style="opacity:.55">${GL[(Math.random() * GL.length) | 0]}</span>`; }).join('')).join('<br>');
    h.style.textShadow = k < 1 ? `${(1 - k) * 3}px 0 rgba(242,238,232,.35)` : '';
    if (k < 1) h._raf = requestAnimationFrame(tick); else h.innerHTML = html; };
  h._raf = requestAnimationFrame(tick);
}
function countTo(el, v) {
  const t0 = performance.now(), D = 1000; cancelAnimationFrame(el._raf);
  const tick = now => { const k = clamp((now - t0) / D);
    if (k < 1) { const digits = fmt(v).replace(/\d/g, (d, i) => (i / 12 < k ? d : (Math.random() * 10) | 0)); el.textContent = digits; el._raf = requestAnimationFrame(tick); }
    else el.textContent = fmt(v); };
  el._raf = requestAnimationFrame(tick);
}
let activeSlide = -1;
function galleryFrame() {
  const g = $('#gallery'), sm = small();
  const pitch = innerWidth * (sm ? 1 : .8), travel = pitch * (PROJECTS.length - 1);
  const want = innerHeight + travel * (sm ? 1.1 : 1);
  if (Math.abs(g.offsetHeight - want) > 2) g.style.height = want + 'px';
  const r = g.getBoundingClientRect(); if (r.bottom < -100 || r.top > innerHeight + 100) return;
  const p = clamp(-r.top / (g.offsetHeight - innerHeight));
  const x = -p * travel;
  const rest = sm ? innerWidth / 2 : innerWidth * .63;
  slides.forEach((s, i) => {
    const sx = i * pitch + x; s.style.transform = `translate3d(${sx}px,0,0)`;
    const card = s._card || (s._card = s.querySelector('.card')), cl = card.offsetLeft + card.offsetWidth / 2 + sx;
    const d = (cl - rest) / innerWidth;
    const rot = clamp(d < 0 ? d * 120 : d * 70, -62, 32);       // exits left turning away hard, enters from the right turned the other way
    card.style.transform = `perspective(${innerWidth * .9}px) rotateY(${rot}deg)`; card.style.transformOrigin = d < 0 ? '100% 50%' : '0% 50%';
    (s._txt || (s._txt = s.querySelector('.txt'))).style.opacity = clamp(1 - Math.abs((i * pitch + x) / pitch) * 1.1, .12, 1);
  });
  $('#progBar').style.width = (p * 100) + '%';
  const a = Math.round(p * (PROJECTS.length - 1));
  if (a !== activeSlide && r.top < innerHeight * .5 && r.bottom > innerHeight * .5) {
    activeSlide = a; const s = slides[a]; scramble(s.querySelector('h3')); countTo(s.querySelector('.val'), PROJECTS[a].value);
  }
}
function goSlide(dir) {
  const g = $('#gallery'), span = g.offsetHeight - innerHeight, cur = Math.max(0, activeSlide);
  const t = clamp(cur + dir, 0, PROJECTS.length - 1);
  const y = g.offsetTop + span * t / (PROJECTS.length - 1); lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: 'smooth' });
}
$('.arrow.prev').onclick = () => goSlide(-1); $('.arrow.next').onclick = () => goSlide(1);

// ---------- process ----------
const STAGES = [
  { n: '01', label: 'Brief', h: 'We start<br>with your site.', p: 'We study the RFQ, site data and architectural drawings.', li: ["RFQ review", "Site data", "Drawings"], cell: [0, 0], cap: '01 / The island' },
  { n: '02', label: 'Concept', h: 'Systems<br>take shape.', p: 'Load calculations, system options and design direction.', li: ["Load calculations", "System options", "Design basis"], cell: [1, 0], cap: '02 / The frame' },
  { n: '03', label: 'Coordination', h: 'Clashes resolved<br>before site.', p: 'Revit modelling and clash reviews across disciplines.', li: ["Revit model", "Navisworks checks", "Shop drawings"], cell: [0, 1], cap: '03 / The envelope' },
  { n: '04', label: 'Delivery', h: 'Ready<br>to build.', p: 'BOQ, approvals, construction support and as-builts.', li: ["BOQ", "Approvals", "As-builts"], cell: [1, 1], cap: '04 / The residence' },
];
const stagesEl = $('#stages'), pcard = $('#pcard'), pcap = $('#pcap');
STAGES.forEach(s => { const d = document.createElement('div'); d.className = 'stage';
  d.innerHTML = `<div class="badge rv"><b>${s.n}</b><span class="eyebrow">${s.label}</span></div><h3 class="rv">${s.h.split('<br>').map(l => `<span class="ln"><span>${l}</span></span>`).join('')}</h3><p class="fadeup">${s.p}</p><ul class="fadeup">${s.li.map(x => `<li>${x}</li>`).join('')}</ul>`;
  stagesEl.appendChild(d); });
$$('.stage .rv, .stage .fadeup').forEach(e => io.observe(e));
const base = document.createElement('div'); base.className = 'lay'; pcard.insertBefore(base, pcap); sheetBg(base, IMG.process, 0, 0);
let stageOn = 0, stageList = null;
function setStage(k) {
  if (k === stageOn) return; stageOn = k;
  const lay = document.createElement('div'); lay.className = 'lay wipe'; pcard.insertBefore(lay, pcap);
  sheetBg(lay, IMG.process, STAGES[k].cell[0], STAGES[k].cell[1]);
  pcap.innerHTML = STAGES[k].cap;
  requestAnimationFrame(() => requestAnimationFrame(() => lay.classList.add('go')));
  setTimeout(() => { $$('#pcard .lay').slice(0, -1).forEach(o => { o.remove(); }); }, 420);
}
function processFrame() {
  const pr = $('#process').getBoundingClientRect(); if (pr.bottom < 0 || pr.top > innerHeight) return;
  const st = stageList || (stageList = $$('.stage')); let best = 0, bd = 1e9;
  st.forEach((s, i) => { const r = s.getBoundingClientRect(), c = small() ? r.top + innerHeight * .7 : r.top + r.height / 2, d = Math.abs(c - innerHeight / 2); if (d < bd) { bd = d; best = i; } });
  setStage(best);
}

// ---------- band ----------
$('#bandImg').style.backgroundImage = `url("${H(IMG.band)}&w=1920&q=75")`;
function bandFrame() {
  const b = $('#band'), r = b.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  $('#bandImg').style.transform = `translate3d(0,${r.top * .05}px,0)`;                 // photo is held almost still while the band scrolls over it
  $('#bandWash').style.opacity = .55 * (1 - clamp((innerHeight - r.top) / (innerHeight * .75)));   // washed-out -> clean as it enters
}

// ---------- loop ----------
// smooth wheel scrolling (lenis 1.1.13 ignores autoRaf, so it is driven from this loop)
let lenis = RM ? null : new Lenis({ lerp: .14, wheelMultiplier: 1.1 });
const safe = (f, ...a) => { try { f(...a); } catch (e) { console.warn(e); } };
function frame(now) { requestAnimationFrame(frame); if (lenis) safe(t => lenis.raf(t), now); safe(heroFrame, now); safe(galleryFrame); safe(processFrame); safe(bandFrame); }
requestAnimationFrame(frame);

return()=>{dead=true;offs.forEach(f=>f());io.disconnect();lenis&&lenis.destroy()};
}
