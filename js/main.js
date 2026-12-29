import { LINKS, UI, JOURNEY, PROJECTS, MORE, SKILLS, LARAVEL, FAQ } from './content.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mem = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = mem.get('lang') || (navigator.language?.startsWith('fr') ? 'fr' : 'en');
if (!UI[lang]) lang = 'en';
const L = v => typeof v === 'string' ? v : v[lang];
const T = k => k.split('.').reduce((o, p) => o[p], UI[lang]);
let filter = 'all', skill = 'Python', swarm, guide;

// ---------- draw the text
function draw() {
  root.lang = lang; document.title = T('title');
  $$('[data-t]').forEach(e => { e.textContent = T(e.dataset.t); });
  $$('[data-label]').forEach(e => e.setAttribute('aria-label', T(e.dataset.label)));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#q').placeholder = T('chat.ph');
  $('#cvs').innerHTML = [['data', 'cvData'], ['it', 'cvIt']].filter(([k]) => LINKS.cv[k]).map(([k, t]) => `<a class="btn" href="${LINKS.cv[k]}">${T(t)}</a>`).join('');
  road();
  $('#works').innerHTML = PROJECTS.map(p => `<article class="work" id="p-${p.id}" data-shape="${p.id}"><div class="col">
    <h3>${L(p.name)}</h3><p class="one">${L(p.one)}</p>
    <p class="num"><b>${lang === 'fr' ? p.num[0].replace('.', ',').replace('%', ' %') : p.num[0]}</b><span>${L(p.num[1])}</span></p>
    <p class="mine"><b>${T('mine')}</b>${L(p.mine)}</p><p class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</p>
    <div class="row"><button class="btn main" type="button" data-open="${p.id}">${T('open')}</button><a class="btn" href="${p.repo}">${T('code')}</a></div></div></article>`).join('');
  $('#more').innerHTML = MORE.map(p => `<li id="p-${p.id}"><a href="${p.repo}"><b>${L(p.name)}</b><span>${L(p.d)}<small>${p.tags.join(', ')}</small></span></a></li>`).join('');
  $('#skillset').innerHTML = SKILLS.map(g => `<div><h3>${L(g.t)}</h3><div class="sk">${Object.keys(g.s).map(k => `<button type="button" data-skill="${k}">${k}</button>`).join('')}</div></div>`).join('') + `<div><h3>${T('langT')}</h3><p>${T('langs')}</p></div>`;
  proof();
  $('#qa').innerHTML = FAQ.map((f, i) => `<details id="q-${i}"${i ? '' : ' open'}><summary>${L(f.q)}</summary><p>${L(f.a)}</p></details>`).join('');
  $('#ways').innerHTML = `<li><a href="mailto:${LINKS.email}">${LINKS.email}</a><button type="button" id="copymail">${T('copy')}</button></li><li><a href="${LINKS.linkedin}">LinkedIn</a></li><li><a href="${LINKS.github}">GitHub</a></li>`;
  $('#formnote').textContent = '';
  buildIndex(); resetChat(); watch();
}
function road() {
  $('#filter').innerHTML = ['all', 'edu', 'exp'].map(k => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${T(k)}</button>`).join('');
  $('#road').innerHTML = JOURNEY.filter(j => filter === 'all' || j.k === filter).map(j => `<li><p class="when">${L(j.when)}</p><h3>${L(j.t)}</h3><p class="at">${L(j.at)}</p><p>${L(j.d)}</p></li>`).join('');
}
const all = id => PROJECTS.concat(MORE).find(p => p.id === id);
function proof() {
  const ids = SKILLS.map(g => g.s[skill]).find(Boolean) || [];
  $$('[data-skill]').forEach(b => b.setAttribute('aria-pressed', b.dataset.skill === skill));
  $('#proof').innerHTML = `<h3>${skill}</h3>` + (ids.length ? `<p>${T('used')}</p><ul>${ids.map(i => i === 'laravel' ? `<li><a href="#journey">${LARAVEL[lang]}</a></li>` : `<li><a href="#p-${i}">${L(all(i).name)}</a></li>`).join('')}</ul>` : `<p>${T('none')}</p>`);
}

// ---------- project sheet
function openSheet(id) {
  const p = all(id), d = $('#sheet');
  d.innerHTML = `<div class="sh"><h2 id="sheet-t">${L(p.name)}</h2><button class="round" type="button" data-close aria-label="${T('close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>
  <div class="sb"><div><h3>${T('steps')}</h3><ol class="flow">${L(p.steps).map(s => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol>${p.lim ? `<p class="lim"><b>${T('limits')}</b>${L(p.lim)}</p>` : ''}<a class="btn main" href="${p.repo}">${T('code')}</a></div><img src="${p.img}" alt="${T('shot')} ${esc(L(p.name))}"></div>`;
  d.setAttribute('aria-labelledby', 'sheet-t'); d.showModal(); d.scrollTop = 0;
}

// ---------- scroll: which shape, which nav link, what Najm says
let zones = [], shape = '', where = '', bubbleTimer;
function watch() { zones = $$('[data-shape]'); scroll(); }
function scroll() {
  const mid = innerHeight * 0.55, over = e => { const b = e.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; };
  const z = zones.filter(over).pop(), s = z?.dataset.shape;
  if (s && s !== shape) { shape = s; swarm?.set(s); }
  const sec = $$('main>section').find(over);
  if (sec && sec.id !== where) { where = sec.id; $$('#links a').forEach(a => a.hash === '#' + where ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); say(T('say.' + sec.dataset.say)); }
}
function say(text) {
  if (!$('#chat').hidden) return;
  const b = $('#bubble'); b.textContent = text; b.classList.add('on'); guide?.talk(1.4);
  clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => b.classList.remove('on'), 5200);
}
let tick = false;
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; scroll(); }); } }, { passive: true });
addEventListener('resize', scroll);

// ---------- Najm's search: BM25 over the text of the site
const STOP = new Set('a an the is are was were be do does did has have had he his him she it its of to in on for with and or at by from as what which who how can could you your me my i about tell this that there any le la les un une des du de d l et ou est sont a t il elle son sa ses en au aux pour avec dans sur que qui quoi quel quels quelle quelles vous votre je mon ma mes ce cette sais connait fait souhail s qu y'.split(' '));
const SYN = { mongo: 'mongodb', sklearn: 'scikit', job: 'work', experience: 'work', experiences: 'work', emploi: 'work', degree: 'master', diplome: 'master', email: 'contact', mail: 'contact', phone: 'contact', telephone: 'contact', hire: 'contact', joindre: 'contact', photo: 'photo', cv: 'cv', ia: 'ai', k8s: 'docker', stages: 'stage', intern: 'internship' };
const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9+#]+/g)?.map(w => SYN[w] || w).filter(w => !STOP.has(w)).map(w => w.length > 4 ? w.replace(/(ies|es|s)$/, '') : w) || [];
let docs = [], idf = {}, avg = 1;
function buildIndex() {
  docs = [
    ...FAQ.map((f, i) => ({ h: L(f.q), b: L(f.a), to: '#q-' + i, x: f.x + ' ' + f.x })),
    ...PROJECTS.map(p => ({ h: L(p.name), b: `${L(p.one)} ${T('mine')}${lang === 'fr' ? ' ' : ''}: ${L(p.mine)}`, to: '#p-' + p.id, x: p.tags.join(' ') + ' ' + p.tags.join(' ') + ' project projet ' + L(p.steps).flat().join(' ') })),
    ...MORE.map(p => ({ h: L(p.name), b: L(p.d), to: '#p-' + p.id, x: p.tags.join(' ') + ' project projet' })),
    ...JOURNEY.map(j => ({ h: `${L(j.t)}, ${L(j.at)}`, b: `${L(j.when)}. ${L(j.d)}`, to: '#journey', x: j.k === 'edu' ? 'studies study education university etudes formation universite' : 'work company entreprise travail' })),
    ...SKILLS.flatMap(g => Object.entries(g.s).map(([k, v]) => ({ h: k, b: v.length ? `${T('used')} ${v.map(i => i === 'laravel' ? LARAVEL[lang] : L(all(i).name)).join(', ')}.` : T('none'), to: '#skills', x: `${k} ${k} skill competence`, sk: k }))),
    { h: T('contactT'), b: `${LINKS.email}. LinkedIn: el-bettachi-souhail. GitHub: souhail-elbettachi.`, to: '#contact', x: 'contact contact contact reach linkedin github contacter ecrire' }
  ].map(d => { const w = words(`${d.h} ${d.h} ${d.b} ${d.x}`), tf = {}; w.forEach(k => tf[k] = (tf[k] || 0) + 1); return { ...d, tf, n: w.length }; });
  avg = docs.reduce((s, d) => s + d.n, 0) / docs.length; const df = {}; docs.forEach(d => Object.keys(d.tf).forEach(k => df[k] = (df[k] || 0) + 1));
  idf = Object.fromEntries(Object.entries(df).map(([k, n]) => [k, Math.log(1 + (docs.length - n + 0.5) / (n + 0.5))]));
}
function search(q) {
  const qs = [...new Set(words(q))];
  return docs.map(d => { const hit = qs.filter(w => d.tf[w]); return { ...d, hit, score: hit.reduce((s, w) => s + idf[w] * d.tf[w] * 2.2 / (d.tf[w] + 1.2 * (0.25 + 0.75 * d.n / avg)), 0) }; }).map(d => d.sk ? { ...d, score: d.score * 0.75 } : d).filter(d => d.score > 1.1).sort((a, b) => b.score - a.score);
}
const bubble = (cls, fill) => { const e = document.createElement('div'); e.className = cls; fill(e); $('#log').append(e); return e; };
function resetChat() {
  $('#log').replaceChildren(); bubble('it', e => { e.textContent = T('chat.hi'); });
  bubble('start', e => T('chat.starters').forEach(s => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.onclick = () => ask(s); e.append(b); }));
}
function ask(q) {
  q = q.trim(); if (!q) return;
  bubble('me', e => { e.textContent = q; }); const r = search(q);
  const top = r.filter((d, i) => i < 2 && d.score > (r[0].score * 0.72)); let first;
  if (top.length) top.forEach(d => { const e = bubble('it', e => { e.innerHTML = `<b>${esc(d.h)}</b>${esc(d.b)}<br><a href="${d.to}">${T('chat.go')}</a><small>${T('chat.matched')}: ${d.hit.map(esc).join(', ')}</small>`; e.querySelector('a').onclick = () => { if (d.sk) { skill = d.sk; proof(); } if (d.to.startsWith('#q-')) $(d.to).open = true; if (innerWidth < 900) chat(false); }; }); first ||= e; });
  else first = bubble('it', e => { e.innerHTML = `${T('chat.miss')} <a href="mailto:${LINKS.email}">${LINKS.email}</a>`; });
  const log = $('#log'); log.scrollTop = first.offsetTop - log.offsetTop - 70; guide?.talk(1.6);
}
function chat(open) {
  $('#chat').hidden = !open; $('#najm').setAttribute('aria-expanded', open); $('#bubble').classList.remove('on');
  if (open) { guide?.cheer(); if (matchMedia('(pointer:fine)').matches) $('#q').focus(); } else $('#najm').focus({ preventScroll: true });
}

// ---------- events
const copy = async (text, btn) => { try { await navigator.clipboard.writeText(text); const was = btn.textContent; btn.textContent = T('copied'); setTimeout(() => { btn.textContent = was; }, 1600); } catch { $('#formnote').textContent = text; } };
const letter = () => $('#f-msg').value.trim() + ($('#f-name').value.trim() ? `\n\n${$('#f-name').value.trim()}` : '');
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.lang) { lang = b.dataset.lang; mem.set('lang', lang); where = ''; draw(); }
  else if (b.dataset.f) { filter = b.dataset.f; road(); $(`[data-f=${filter}]`).focus(); }
  else if (b.dataset.skill) { skill = b.dataset.skill; proof(); if (innerWidth < 1000) $('#proof').scrollIntoView({ block: 'center' }); }
  else if (b.dataset.open) openSheet(b.dataset.open);
  else if (b.hasAttribute('data-close')) $('#sheet').close();
  else if (b.id === 'copymail') copy(LINKS.email, b);
  if (b.closest('#links')) { $('#links').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); }
});
$('#sheet').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#links').classList.toggle('open'));
$('#najm').onclick = () => chat($('#chat').hidden); $('#chat-x').onclick = () => chat(false);
$('#chat').addEventListener('keydown', e => { if (e.key === 'Escape') chat(false); });
$('#ask').onsubmit = e => { e.preventDefault(); ask($('#q').value); $('#q').value = ''; };
$('#form').onsubmit = e => { e.preventDefault(); if (!$('#f-msg').value.trim()) { $('#formnote').textContent = T('needMsg'); $('#f-msg').focus(); return; } $('#formnote').textContent = `${T('sent')} ${LINKS.email}.`; location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('Portfolio')}&body=${encodeURIComponent(letter())}`; };
$('#copymsg').onclick = e => { if (!$('#f-msg').value.trim()) { $('#formnote').textContent = T('needMsg'); return; } copy(letter(), e.currentTarget); };
function theme(white) { root.classList.toggle('white', white); $('meta[name=theme-color]').content = white ? '#f4f3fb' : '#2216b4'; swarm?.theme(white ? 'white' : 'blue'); mem.set('theme', white ? 'white' : 'blue'); }
$('#theme').onclick = () => theme(!root.classList.contains('white'));

// ---------- start: text first, 3D after
draw(); if (mem.get('theme') === 'white') theme(true);
(async () => {
  try {
    const [{ createSwarm }, { createGuide }] = await Promise.all([import('./swarm.js'), import('./guide.js')]);
    await Promise.all([document.fonts.load('700 40px "Reem Kufi"', 'سهيل'), document.fonts.load('800 40px Anybody', '?')]).catch(() => {});
    swarm = createSwarm($('#swarm'), still); swarm.theme(root.classList.contains('white') ? 'white' : 'blue'); swarm.set(shape || 'star');
    guide = createGuide($('#star'), still);
  } catch (err) { console.warn('3D is unavailable, the page works without it.', err); $('#guide').classList.add('flat'); }
})();
