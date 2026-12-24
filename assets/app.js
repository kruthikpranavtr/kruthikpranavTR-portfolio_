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
function draw(cat) {
  grid.innerHTML = '';
  PROJECTS.filter(p => cat === 'All' || p.c === cat).forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'proj'; b.style.animationDelay = i * 50 + 'ms';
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
  b.onclick = () => { $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(c); };
  filters.append(b);
});
draw('All');
$('.x', modal).onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
}

/* theme */
$('#theme').onclick = () => {
  const light = root.classList.toggle('light');
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
};

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
$$('.rv').forEach(el => io.observe(el));

/* pages + colour wipe */
const sections = $$('main section');
const preview = sections.length > 1;   // the one-file preview holds every page
const wipe = $('#wipe');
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
  const go = () => {
    if (!preview) { location.href = a.getAttribute('href'); return; }
    show(a.dataset.go);
    try { history.replaceState(null, '', '#' + a.dataset.go); } catch (err) {}
  };
  if (calm) return go();
  wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go');
  setTimeout(go, 360);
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

/* contact: a robot button on every page opens this box */
document.body.insertAdjacentHTML('beforeend', `
<button id="bot" data-contact aria-label="Contact me" title="Contact me">
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 12V6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="5" r="3" fill="#fff"/><rect x="8" y="12" width="32" height="27" rx="10" fill="#fff"/><rect x="2" y="21" width="4" height="10" rx="2" fill="#fff"/><rect x="42" y="21" width="4" height="10" rx="2" fill="#fff"/><g class="eyes" fill="#4b36c9"><circle cx="18" cy="23" r="3.5"/><circle cx="30" cy="23" r="3.5"/></g><path d="M17 31q7 5 14 0" fill="none" stroke="#4b36c9" stroke-width="2.5" stroke-linecap="round"/></svg>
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
