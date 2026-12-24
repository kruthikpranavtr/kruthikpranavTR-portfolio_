const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
root.classList.add('js');
const GH = 'https://github.com/kruthikpranavtr/';

const PROJECTS = [
  {t:'MOAS', c:'AI/ML', img:'assets/shot-moas.webp', d:'ML-based recruitment and job recommendation platform.', more:'Job seekers manage profiles, resumes and applications; recruiters manage openings. The research paper on it was accepted at IJRPR.', tags:['React','TypeScript','Node.js','Firebase','Gemini'], repo:'MOAS_NEW', live:'https://kruthikpranavtr.github.io/MOAS_NEW/'},
  {t:'ARISE AI', c:'AI/ML', img:'assets/shot-arise.webp', art:true, d:'Personal desktop AI assistant.', more:'Voice interaction, system monitoring and automation on the desktop.', tags:['Rust','Tauri 2','React']},
  {t:'Safe Support RAG Chatbot', c:'AI/ML', img:'assets/shot-saferag.webp', d:'Customer support bot that answers only from verified documents.', more:'Shows confidence levels, cites the supporting passages, warns users to verify and includes behavioural tests to reduce over-reliance on AI.', tags:['RAG','Python','TypeScript'], repo:'SAFE-CUSTOMER-SUPPORT-RAG-CHATBOT', live:'https://kruthikpranavtr.github.io/SAFE-CUSTOMER-SUPPORT-RAG-CHATBOT/'},
  {t:'Pokémon TCG Decision Engine', c:'AI/ML', img:'assets/shot-pokemon.webp', d:'Builds decks and ranks the next best move in a match.', more:'A deck optimiser plus a policy-value network with legal-move masking that estimates win probability turn by turn.', tags:['Python','Machine Learning'], repo:'pokemon_tcg', live:'https://kruthikpranavtr.github.io/pokemon_tcg/'},
  {t:'Answer Script Evaluation', c:'AI/ML', img:'assets/shot-answerscript.webp', d:'Web app for evaluating written answer scripts.', more:'Has staff login and an upload screen. Built to read pages with OCR and compare answers with the key.', tags:['Node.js','Express','MongoDB','Python'], repo:'Automated-answer-script-evaluation'},
  {t:'LEO AI', c:'AI/ML', img:'assets/shot-leo.webp', d:'Voice and text assistant with an animated HUD.', more:'Speech in and out, writes code and builds websites with a live preview. Conversation memory is stored in SQLite.', tags:['Gemini','Node.js','Web Speech','SQLite'], repo:'leo-ai', live:'https://kruthikpranavtr.github.io/leo-ai/'},
  {t:'NEO AI', c:'AI/ML', img:'assets/shot-neo.webp', d:'AI assistant with an interactive energy-sphere core.', more:'Voice and chat with history. It also writes code and builds websites with a live preview.', tags:['React','TypeScript','Gemini'], repo:'NEO-AI', live:'https://kruthikpranavtr.github.io/NEO-AI/'},
  {t:'AI Club Platform', c:'Full stack', img:'assets/shot-aiclub.webp', d:'Member platform for the Sri Shakthi AI Club.', more:'Student and admin workspaces, assessments and community posts. My part includes the Achievements page.', tags:['React','Express','PostgreSQL'], repo:'DRAFT_AI_CLUB_WEBSITE'},
  {t:'AI Lab Portal', c:'Full stack', img:'assets/shot-ailab.webp', d:'Website for the college AI Lab student chapter.', more:'Home page, achievements hall with filters and search, and a built-in assistant chat.', tags:['HTML','CSS','JavaScript'], repo:'AI-LAB-ACHIEVEMENT-and-chat', live:'https://kruthikpranavtr.github.io/AI-LAB-ACHIEVEMENT-and-chat/'},
  {t:'IPL Auction Simulator', c:'Full stack', img:'assets/shot-ipl.webp', d:'Real-time player auction game against AI or friends.', more:'Server-controlled bidding, three AI difficulty levels and private rooms with share codes. A fan-made project.', tags:['React','Node.js','Socket.IO'], repo:'ipl-auction-simulator', live:'https://kruthikpranavtr.github.io/ipl-auction-simulator/'},
  {t:'SMARTORA', c:'Full stack', img:'assets/shot-smartora.webp', d:'Automation platform for businesses and institutions.', more:'Role-based portals for companies, colleges, hotels, restaurants and clinics.', tags:['React','Express','MongoDB','Chart.js'], repo:'smart-business_Kpr', live:'https://kruthikpranavtr.github.io/smart-business_Kpr/'},
  {t:'College Attendance Portal', c:'Web apps', img:'assets/shot-attendance.webp', d:'Rosters, uploads and attendance reports for faculty.', more:'Upload class Excel or CSV sheets and generate reports by department.', tags:['JavaScript','Excel/CSV'], repo:'Attendance', live:'https://kruthikpranavtr.github.io/Attendance/'},
  {t:'Nexus AI Chatbot', c:'Web apps', img:'assets/shot-nexus.webp', d:'Lightweight Gemini chatbot that runs in the browser.', more:'Saved chats, answers that appear while they are written, custom instructions and a website builder with live preview.', tags:['JavaScript','Gemini API'], repo:'simple-api-chatbot', live:'https://kruthikpranavtr.github.io/simple-api-chatbot/'},
  {t:'LifeOS', c:'Web apps', img:'assets/shot-lifeos.webp', d:'Day planner for tasks, study, money and habits.', more:'Understands Tanglish entries such as "naalaiku 5 maniku DBMS assignment", works offline and keeps everything in the browser.', tags:['JavaScript','PWA'], repo:'LIFEOS', live:'https://kruthikpranavtr.github.io/LIFEOS/'},
  {t:'PTCG Deck Lab', c:'Web apps', img:'assets/shot-decklab.webp', d:'Checks a Pokémon card deck and shows its opening odds.', more:'Pastes a deck list, checks it against the format rules, compares it with tournament decks and deals test hands. A fan-made project.', tags:['JavaScript','Python'], repo:'pokemonPTCG', live:'https://kruthikpranavtr.github.io/pokemonPTCG/'},
];

/* projects */
const grid = $('#grid'), filters = $('#filters'), modal = $('#modal');
const pc = $('#pcount');
if (pc) pc.textContent = pc.dataset.count = PROJECTS.length;
const tags = p => `<div class="tags">${p.tags.map(x => `<span>${x}</span>`).join('')}</div>`;
const cover = p => `<img class="cover" src="${p.img}" width="960" height="600" alt="${p.art ? 'Title art' : 'Front page'} of ${p.t}" loading="lazy">`;
if (grid) {
function draw(cat, animate) {
  grid.innerHTML = '';
  PROJECTS.filter(p => cat === 'All' || p.c === cat).forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'proj';
    if (animate) b.animate([{opacity: 0, transform: 'translateY(40px) scale(.95)'}, {opacity: 1, transform: 'none'}], {duration: 500, delay: i * 50, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards'});
    b.innerHTML = `${cover(p)}<div class="body"><span class="cat">${p.c}</span><h3>${p.t}</h3><p>${p.d}</p>${tags(p)}</div>`;
    b.onclick = () => {
      $('#modal-body').innerHTML = `${cover(p)}<div class="body"><h3>${p.t}</h3><p>${p.d} ${p.more}</p>${tags(p)}<div class="links">${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">Live site</a>` : ''}${p.repo ? `<a class="btn ghost" href="${GH + p.repo}" target="_blank" rel="noopener">View code</a>` : ''}</div></div>`;
      modal.showModal();
    };
    grid.append(b);
  });
}
['All', ...new Set(PROJECTS.map(p => p.c))].forEach((c, i) => {
  const b = document.createElement('button');
  b.textContent = c; b.setAttribute('aria-pressed', !i);
  b.onclick = () => { $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(c, true); };
  filters.append(b);
});
draw('All');
$('.x', modal).onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
}

/* theme */
$('#theme').onclick = e => {
  const flip = () => {
    const light = root.classList.toggle('light');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (err) {}
  };
  if (calm || !document.startViewTransition) return flip();
  const b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  let t;
  try { t = document.startViewTransition(flip); } catch (err) { return flip(); }
  t.ready.then(() => root.animate({clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]},
    {duration: 750, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)'})).catch(() => {});
};

/* mouse: soft glow that follows the pointer, cards that tilt */
if (matchMedia('(hover:hover)').matches && !calm) {
  const g = document.createElement('div'); g.id = 'glow'; document.body.append(g);
  let tilt = null;
  const reset = el => { el.style.transition = 'transform .45s'; el.style.transform = ''; };
  addEventListener('pointermove', e => {
    g.style.transform = `translate(${e.clientX - 260}px,${e.clientY - 260}px)`; g.style.opacity = 1;
    const t = e.target.closest ? e.target.closest('.proj,.cards>div,.awards article,.groups>div') : null;
    if (tilt && tilt !== t) reset(tilt);
    tilt = t; if (!t) return;
    const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    t.style.transition = 'transform .12s';
    t.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-5px)`;
  }, {passive: true});
  document.addEventListener('pointerleave', () => { g.style.opacity = 0; if (tilt) reset(tilt); });
}

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
$$('.rv').forEach(el => io.observe(el));

/* pages + colour wipe */
const sections = $$('main section');
const preview = sections.length > 1;   // the one-file preview holds every page
/* page changes: the real blocks of the page (headings cut into letters, cards, photos, buttons) fly out from the click,
   then the next page's blocks fly in. Only transform and opacity move, so it stays smooth. */
const rnd = (a, b) => a + Math.random() * (b - a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const stage = document.createElement('div');
stage.id = 'shards'; document.body.append(stage);
let origin = {x: innerWidth / 2, y: innerHeight * .6};
const here = () => (sections.find(s => !s.hidden) || sections[0]).id;

function ring(x, y) {
  const r = document.createElement('i');
  r.className = 'ring'; r.style.cssText = `left:${x}px;top:${y}px`;
  stage.append(r);
  r.animate([{transform: 'translate(-50%,-50%) scale(0)', opacity: .9}, {transform: 'translate(-50%,-50%) scale(1)', opacity: 0}],
    {duration: 900, easing: 'cubic-bezier(.2,.7,.3,1)'}).finished.then(() => r.remove(), () => r.remove());
}

// cut a plain-text heading into single letters, each keeping the exact width it had before
function letters(el) {
  const node = el.firstChild;
  if (!node || node.nodeType !== 3 || el.children.length || el.dataset.txt) return null;
  const s = node.data, rg = document.createRange(), rc = [];
  for (let i = 0; i < s.length; i++) { rg.setStart(node, i); rg.setEnd(node, i + 1); rc.push(rg.getBoundingClientRect()); }
  el.dataset.txt = s; el.dataset.al = el.getAttribute('aria-label') || '';
  el.setAttribute('aria-label', el.dataset.al || s.trim());
  el.textContent = '';
  const out = []; let word = null;
  [...s].forEach((ch, i) => {
    const nx = rc[i + 1], same = nx && Math.abs(nx.top - rc[i].top) < 8;
    const sp = document.createElement('span');
    sp.className = 'ch'; sp.setAttribute('aria-hidden', 'true'); sp.textContent = ch;
    sp.style.width = (same ? nx.left - rc[i].left : rc[i].width) + 'px';
    if (ch === ' ') { word = null; el.append(sp); return; }
    if (!word) { word = document.createElement('span'); word.className = 'wd'; el.append(word); }
    word.append(sp); out.push(sp);
  });
  return out;
}
function unletter(el) {
  if (el.dataset.txt === undefined) return;
  el.textContent = el.dataset.txt;
  if (el.dataset.al) el.setAttribute('aria-label', el.dataset.al); else el.removeAttribute('aria-label');
  delete el.dataset.txt; delete el.dataset.al;
}

const SEL = '.hero-me,.role,.side,.year,.hero-cta .btn,.big,.intro .head>*,.intro .cards>div,.intro .center .btn,.head .eyebrow,.head h2,.head p,.frame,.about>div:last-child>h3,.about>div:last-child>p,.about>div:last-child>.btn,.facts>div,.stats>div,.orbit,.groups>div,.cards>div,.sub,.timeline li,.filters button,.proj,.awards article,.also';
const SPLIT = '.big,.role,.head h2,.sub';

function collect(id) {
  const scope = sections.find(s => s.id === id), out = [];
  for (const el of $$(SEL, scope)) {
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    const ls = el.matches(SPLIT) ? letters(el) : null;
    if (ls) ls.forEach((sp, k) => out.push({el: sp, ch: true, k, root: el}));
    else out.push({el});
  }
  out.forEach((t, i) => {
    const r = t.el.getBoundingClientRect();
    t.i = i; t.cx = r.left + r.width / 2; t.cy = r.top + r.height / 2;
  });
  return out;
}

const OUT = 'cubic-bezier(.5,0,.8,.4)', SPRING = 'cubic-bezier(.2,1.5,.35,1)', SOFT = 'cubic-bezier(.2,.8,.25,1)';
const FX = {
  // puzzle: blocks lift off, then loose pieces fly back and snap into place
  about: {
    out: (t, c) => { const a = Math.atan2(t.cy - c.cy, t.cx - c.cx); return {d: c.wave(t, 240), dur: 650, ease: OUT, f: [
      {transform: 'none', opacity: 1, offset: 0},
      {transform: 'scale(1.07) rotate(-2deg)', opacity: 1, offset: .25},
      {transform: `translate(${Math.cos(a) * innerWidth * .9}px,${Math.sin(a) * innerHeight * .9}px) rotate(${rnd(-90, 90)}deg) scale(.5)`, opacity: 0, offset: 1}]}; },
    in: (t, c) => ({d: c.step(t, 340), dur: 900, ease: 'cubic-bezier(.3,.9,.3,1)', f: [
      {transform: `translate(${rnd(-.6, .6) * innerWidth}px,${rnd(-.6, .6) * innerHeight}px) rotate(${rnd(-110, 110)}deg) scale(.7)`, opacity: 0, offset: 0},
      {transform: 'translate(3px,-2px) rotate(1.5deg) scale(1.03)', opacity: 1, offset: .78},
      {transform: 'none', opacity: 1, offset: 1}]}),
  },
  // explosion from the click, then everything springs up from below
  skills: {
    out: (t, c) => { const dx = t.cx - c.ox, dy = t.cy - c.oy, L = Math.hypot(dx, dy) || 1, k = rnd(350, 800); return {d: c.wave(t, 200), dur: 700, ease: 'cubic-bezier(.45,0,.9,.5)', f: [
      {transform: 'none', opacity: 1, offset: 0},
      {transform: `translate(${dx / L * k}px,${dy / L * k}px) rotate(${rnd(-300, 300)}deg) scale(.2)`, opacity: 0, offset: 1}]}; },
    in: (t, c) => ({d: c.step(t, 380), dur: 900, ease: SPRING, f: [
      {transform: `translateY(${rnd(120, 260)}px) scale(.6) rotate(${rnd(-12, 12)}deg)`, opacity: 0, offset: 0},
      {transform: 'none', opacity: 1, offset: 1}]}),
  },
  // vortex: everything spirals into the centre, and spirals back out
  journey: {
    out: (t, c) => {
      const rx = t.cx - c.cx, ry = t.cy - c.cy, r0 = Math.hypot(rx, ry), a0 = Math.atan2(ry, rx), turn = rnd(2.4, 3.1);
      const at = k => `translate(${Math.cos(a0 + k * turn) * r0 * (1 - k) - rx}px,${Math.sin(a0 + k * turn) * r0 * (1 - k) - ry}px) rotate(${k * 540}deg) scale(${1 - .95 * k})`;
      return {d: (1 - r0 / c.maxR) * 180, dur: 800, ease: 'cubic-bezier(.5,0,.75,.6)', f: [0, .25, .5, .75, 1].map(k => ({transform: k ? at(k) : 'none', opacity: k > .8 ? (1 - k) / .2 : 1, offset: k}))};
    },
    rev: true,
  },
  // dominoes: blocks flip over in a wave that spreads from the click
  projects: {
    out: (t, c) => ({d: c.wave(t, 380), dur: 600, ease: 'cubic-bezier(.4,0,.7,.5)', f: [
      {transform: 'perspective(800px) rotateY(0deg)', opacity: 1, offset: 0},
      {transform: 'perspective(800px) rotateY(-90deg) translateZ(40px)', opacity: 1, offset: .55},
      {transform: 'perspective(800px) rotateY(-140deg) scale(.8)', opacity: 0, offset: 1}]}),
    rev: true,
  },
  // confetti pops up and falls away; the next page drops in and bounces
  achievements: {
    out: (t, c) => { const vx = rnd(-100, 100); return {d: c.wave(t, 240), dur: 800, ease: 'linear', f: [
      {transform: 'none', opacity: 1, offset: 0, easing: 'cubic-bezier(.15,.8,.3,1)'},
      {transform: `translate(${vx * .4}px,${-rnd(50, 160)}px) rotate(${rnd(-60, 60)}deg)`, opacity: 1, offset: .3, easing: 'cubic-bezier(.5,0,.9,.6)'},
      {transform: `translate(${vx}px,${innerHeight * 1.1}px) rotate(${rnd(-240, 240)}deg)`, opacity: 0, offset: 1}]}; },
    in: (t, c) => ({d: c.step(t, 400), dur: 1100, ease: 'linear', f: [
      {transform: `translateY(${-innerHeight * 1.1}px) rotate(${rnd(-30, 30)}deg)`, opacity: 0, offset: 0, easing: 'cubic-bezier(.55,0,1,.6)'},
      {transform: 'none', opacity: 1, offset: .5, easing: 'cubic-bezier(.2,.8,.4,1)'},
      {transform: 'translateY(-38px)', opacity: 1, offset: .68, easing: 'cubic-bezier(.55,0,1,.6)'},
      {transform: 'none', opacity: 1, offset: .82, easing: 'cubic-bezier(.2,.8,.4,1)'},
      {transform: 'translateY(-10px)', opacity: 1, offset: .92, easing: 'cubic-bezier(.55,0,1,.6)'},
      {transform: 'none', opacity: 1, offset: 1}]}),
  },
  // home: the name flips in letter by letter, the photo rises, the rest slides in
  home: {
    out: (t, c) => ({d: t.ch ? t.k * 35 : c.wave(t, 220), dur: 650, ease: OUT, f: [
      {transform: 'none', opacity: 1, offset: 0},
      {transform: t.ch ? `perspective(600px) rotateX(${t.k % 2 ? 100 : -100}deg) translateY(${t.k % 2 ? 60 : -60}px)`
        : t.el.classList.contains('hero-me') ? 'translateY(120%)' : `translate(${(t.cx < c.cx ? -1 : 1) * innerWidth * .5}px,${(t.cy - c.cy) * .3}px)`, opacity: 0, offset: 1}]}),
    in: (t, c) => ({d: t.ch ? 80 + t.k * 38 : 150 + c.step(t, 260), dur: 800, ease: SPRING, f: [
      {transform: t.ch ? `perspective(600px) rotateX(${t.k % 2 ? -110 : 110}deg) translateY(${t.k % 2 ? -140 : 140}px) scale(.6)`
        : `translateY(${t.el.classList.contains('hero-me') ? 260 : 60}px) scale(.85)`, opacity: 0, offset: 0},
      {transform: 'none', opacity: 1, offset: 1}]}),
  },
};

// dir 'out': the page you are leaving breaks up.  dir 'in': the new page is put together.
function run(id, dir) {
  const list = collect(id), fx = FX[id];
  const far = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y)) || 1;
  const c = {ox: origin.x, oy: origin.y, cx: innerWidth / 2, cy: innerHeight / 2, maxR: Math.hypot(innerWidth / 2, innerHeight / 2),
    wave: (t, ms) => Math.hypot(t.cx - origin.x, t.cy - origin.y) / far * ms,
    step: (t, ms) => t.i / Math.max(1, list.length - 1) * ms};
  const anims = list.map(t => {
    t.el.classList.add('in'); t.el.style.transition = 'none';
    if (dir === 'in' && fx.rev) {
      const s = fx.out(t, c);
      return t.el.animate(s.f.slice().reverse().map(x => ({transform: x.transform, opacity: x.opacity, offset: 1 - x.offset})), {duration: s.dur, delay: s.d, easing: SOFT, fill: 'both'});
    }
    const s = dir === 'in' && fx.in ? fx.in(t, c) : fx.out(t, c);
    return t.el.animate(s.f, {duration: s.dur, delay: s.d, easing: s.ease, fill: 'both'});
  });
  return {list, anims, done: Promise.all(anims.map(a => a.finished.catch(() => {})))};
}
function clean(r) {
  r.anims.forEach(a => a.cancel());
  r.list.forEach(t => { t.el.style.transition = ''; });
  new Set(r.list.map(t => t.root).filter(Boolean)).forEach(unletter);
}

let busy = false;
async function travel(a, e) {
  const id = a.dataset.go, b = a.getBoundingClientRect();
  busy = true;
  origin = e.detail ? {x: e.clientX, y: e.clientY} : {x: b.left + b.width / 2, y: b.top + b.height / 2};
  ring(origin.x, origin.y);
  const o = run(here(), 'out');
  await o.done;
  if (!preview) {
    try { sessionStorage.setItem('arrive', id); sessionStorage.setItem('arriveAt', origin.x + ',' + origin.y); } catch (err) {}
    location.href = a.getAttribute('href');
    return;
  }
  clean(o); show(id);
  try { history.replaceState(null, '', '#' + id); } catch (err) {}
  const n = run(id, 'in');
  await n.done; clean(n); busy = false;
}

function mark(id) {
  $$('#nav a').forEach(a => {
    const on = a.dataset.go === id, n = $('#nav');
    a.classList.toggle('on', on);
    if (on) n.scrollTo({left: a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2});
  });
}
function show(id) {
  sections.forEach(s => s.hidden = s.id !== id);
  scrollTo({top: 0, behavior: 'instant'});
  mark(id);
  dispatchEvent(new Event('resize'));
}
$$('a[data-go]').forEach(a => a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (busy) return;
  if (!calm) return travel(a, e);
  if (!preview) { location.href = a.getAttribute('href'); return; }
  show(a.dataset.go);
  try { history.replaceState(null, '', '#' + a.dataset.go); } catch (err) {}
}));

if ($('#orbit')) {
/* skill orbit */
const orbit = $('#orbit');
const chips = [['Python','#4b8bdf','python'],['React','#4fd1e8','react'],['Machine Learning','#ff8a3d','ml'],['Node.js','#6cc24a','nodejs'],['RAG','#9b6cff','rag'],['JavaScript','#f4d03f','javascript'],['MongoDB','#3fbf6f','mongodb'],['Rust','#d98b5f','rust'],['Flask','#9da3c8','flask'],['Git','#f0563f','git']].map(([name, col, icon]) => {
  const d = document.createElement('div');
  d.className = 'chip ' + icon; d.style.setProperty('--c', col);
  d.innerHTML = `<img src="assets/icons/${icon}.svg" alt="">${name}`;
  orbit.append(d); return d;
});
let turn = 0, last = 0, seen = false, paused = false;
function place() {
  const W = orbit.clientWidth, H = orbit.clientHeight;
  chips.forEach((c, i) => {
    const a = turn + i * 2 * Math.PI / chips.length, depth = Math.sin(a);
    const x = W / 2 + Math.cos(a) * (W / 2 - c.offsetWidth / 2 - 10) - c.offsetWidth / 2;
    const y = H * .5 + depth * H * .44 - c.offsetHeight / 2;
    c.style.transform = `translate(${x}px,${y}px) scale(${.86 + .14 * depth})`;
    c.style.zIndex = depth > 0 ? 8 : 2;
    c.style.opacity = .85 + .15 * Math.max(0, depth);
  });
}
orbit.onpointerenter = () => paused = true;
orbit.onpointerleave = () => paused = false;
new IntersectionObserver(es => seen = es[0].isIntersecting).observe(orbit);
function spin(t) {
  if (seen && !paused) { turn += Math.min(t - last, 50) * .00022; place(); }
  last = t; requestAnimationFrame(spin);
}
place(); addEventListener('resize', place); addEventListener('load', place);
if (!calm) requestAnimationFrame(spin);
}

if ($('#net')) {
/* hero particles */
const cv = $('#net'), cx = cv.getContext('2d');
let dots = [];
function size() {
  cv.width = cv.clientWidth; cv.height = cv.clientHeight;
  dots = Array.from({length: cv.width < 720 ? 35 : 75}, () => ({x: Math.random() * cv.width, y: Math.random() * cv.height, u: Math.random() * .4 - .2, v: Math.random() * .4 - .2}));
}
function net() {
  if (scrollY < innerHeight) {
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.fillStyle = cx.strokeStyle = '#8b72fa';
    dots.forEach((p, i) => {
      p.x = (p.x + p.u + cv.width) % cv.width; p.y = (p.y + p.v + cv.height) % cv.height;
      cx.globalAlpha = .6; cx.fillRect(p.x, p.y, 2, 2);
      for (let j = i + 1; j < dots.length; j++) {
        const q = dots[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { cx.globalAlpha = .22 * (1 - d / 130); cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
      }
    });
  }
  if (!calm) requestAnimationFrame(net);
}
size(); net(); addEventListener('resize', size);
}

/* contact: a panda button on every page opens this box */
document.body.insertAdjacentHTML('beforeend', `
<button id="bot" data-contact aria-label="Contact me" title="Contact me">
  <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="9" cy="10" r="7" fill="#1a1630"/><circle cx="39" cy="10" r="7" fill="#1a1630"/><circle cx="24" cy="26" r="19" fill="#fff"/><ellipse cx="16" cy="23" rx="5.2" ry="6.6" fill="#1a1630" transform="rotate(20 16 23)"/><ellipse cx="32" cy="23" rx="5.2" ry="6.6" fill="#1a1630" transform="rotate(-20 32 23)"/><g class="eyes"><circle cx="16.5" cy="23" r="2.4" fill="#fff"/><circle cx="31.5" cy="23" r="2.4" fill="#fff"/><circle cx="17" cy="23.4" r="1.1" fill="#1a1630"/><circle cx="31" cy="23.4" r="1.1" fill="#1a1630"/></g><ellipse cx="24" cy="31" rx="3.2" ry="2.3" fill="#1a1630"/><path d="M19.5 35c1.6 2.4 7.4 2.4 9 0" fill="none" stroke="#1a1630" stroke-width="1.8" stroke-linecap="round"/></svg>
</button>
<dialog id="contact-box"><button class="x" aria-label="Close">✕</button>
<div class="head"><span class="eyebrow">Contact</span><h2>Let's Build Something</h2><p>Open to internships, collaborations and hackathon teams.</p></div>
<div class="contact">
    <div class="card">
      <h3>Have an idea?<br><em>Let's turn it into a product.</em></h3>
      <a class="row" href="mailto:kruthikpranavtr@gmail.com"><small>Email</small>kruthikpranavtr@gmail.com</a>
      <a class="row" href="tel:+919994590207"><small>Phone</small>+91 99945 90207</a>
      <a class="row" href="https://wa.me/919994590207" target="_blank" rel="noopener"><small>WhatsApp</small>Chat with me</a>
      <a class="row" href="https://leetcode.com/u/kruthikpranavtr/" target="_blank" rel="noopener"><small>LeetCode</small>kruthikpranavtr</a>
    </div>
    <form class="card" id="form">
      <label>Your name<input name="name" required></label>
      <label>Subject<input name="subject" required></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <button class="btn" type="submit">Send message</button>
      <p class="note">This opens your email app with the message filled in.</p>
    </form>
  </div>
</dialog>`);
const box = $('#contact-box');
$$('[data-contact]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); box.showModal(); }));
$('.x', box).onclick = () => box.close();
box.addEventListener('click', e => { if (e.target === box) box.close(); });

/* contact form -> email app */
if ($('#form')) $('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:kruthikpranavtr@gmail.com?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('name'))}`;
};

if (preview) show(sections.some(x => x.id === location.hash.slice(1)) ? location.hash.slice(1) : 'home');
else mark(sections[0].id);

// first visit and every arrival: put the page together
if (root.classList.contains('arriving')) {
  if (calm) root.classList.remove('arriving');
  else {
    busy = true;
    try {
      const o = (sessionStorage.getItem('arriveAt') || '').split(',');
      if (o.length === 2 && !o.some(isNaN)) origin = {x: +o[0], y: +o[1]};
      sessionStorage.removeItem('arrive'); sessionStorage.removeItem('arriveAt');
    } catch (err) {}
    const ready = Promise.all([document.fonts ? document.fonts.ready : 0, ...[...document.images].map(i => i.decode().catch(() => {}))]);
    Promise.race([ready, sleep(700)]).then(async () => {
      const n = run(here(), 'in');
      root.classList.remove('arriving');
      ring(origin.x, origin.y);
      await n.done; clean(n); busy = false;
    });
  }
}
addEventListener('pageshow', e => { if (e.persisted) { document.getAnimations().forEach(a => a.cancel()); root.classList.remove('arriving'); busy = false; } });
