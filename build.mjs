// Runs on Vercel at each push (you never need to run it). It writes the full text
// into the HTML, so that search engines read it without JavaScript, in two pages:
// / in English and /fr/ in French. The text comes from js/content.js.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { LINKS, UI, JOURNEY, PROJECTS, MORE, SKILLS, FAQ, CERTS } from './js/content.js';

const out = 'dist', src = readFileSync('index.html', 'utf8'), SITE = LINKS.site;
rmSync(out, { recursive: true, force: true }); mkdirSync(out + '/fr', { recursive: true });
for (const d of ['css', 'cv', 'fonts', 'img', 'js', 'vendor', 'video']) cpSync(d, `${out}/${d}`, { recursive: true });

cpSync('google4ebd413978a8a70f.html', `${out}/google4ebd413978a8a70f.html`); // proves to Google Search Console that the site is yours: keep it

const META = {
  en: { path: '/', locale: 'en_US', title: 'Souhail El Bettachi | Data and AI, Kénitra', d: 'Souhail El Bettachi, Master’s student in Big Data and AI at Ibn Tofail University, Kénitra. Projects, video demos, CV and contact. Available now for a six-month internship.' },
  fr: { path: '/fr/', locale: 'fr_FR', title: 'Souhail El Bettachi | Data et IA, Kénitra', d: 'Souhail El Bettachi, étudiant en Master Big Data et IA à l’Université Ibn Tofail, Kénitra. Projets, démos vidéo, CV et contact. Disponible pour un stage PFE de six mois.' }
};
for (const lang of ['en', 'fr']) {
  const L = v => typeof v === 'string' ? v : v[lang], T = k => k.split('.').reduce((o, p) => o[p], UI[lang]), m = META[lang];
  const person = {
    '@type': 'Person', '@id': SITE + '/#person', name: 'Souhail El Bettachi', givenName: 'Souhail', familyName: 'El Bettachi', alternateName: ['El Bettachi Souhail', 'Souhail Elbettachi', 'سهيل'],
    url: SITE + '/', image: SITE + '/img/souhail.webp', email: LINKS.email, jobTitle: lang === 'fr' ? 'Étudiant en Master Big Data et IA' : 'Master’s student in Big Data and AI', description: m.d,
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Université Ibn Tofail', address: 'Kénitra, Maroc' }, address: { '@type': 'PostalAddress', addressLocality: 'Kénitra', addressCountry: 'MA' },
    knowsAbout: ['Big Data', 'Machine Learning', 'Python', 'Apache Kafka', 'Multi-agent systems', 'Semantic search'], knowsLanguage: ['ar', 'fr', 'en'], sameAs: [LINKS.linkedin, LINKS.github]
  };
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Souhail El Bettachi', inLanguage: ['en', 'fr'] },
    { '@type': 'ProfilePage', url: SITE + m.path, name: m.title, inLanguage: lang, isPartOf: { '@id': SITE + '/#site' }, mainEntity: { '@id': SITE + '/#person' } }, person] };
  const fill = {
    cvs: LINKS.cv[lang].map(([u, t]) => `<a class="btn" href="${u}">${t}</a>`).join(''),
    about: T('about').map(p => `<p>${p}</p>`).join(''),
    road: JOURNEY.map(j => `<li class="${j.k}"><p class="when">${L(j.when)}</p><h3>${L(j.t)}</h3><p class="at">${L(j.at)}</p><p>${L(j.d)}</p></li>`).join(''),
    certs: `<h3>${T('certT')}</h3><p>${CERTS.join('<br>')}</p>`,
    pick: PROJECTS.map(p => `<li><a href="#p-${p.id}"><b>${L(p.name)}</b><span>${L(p.short)}</span></a></li>`).join(''),
    works: PROJECTS.map(p => `<article class="work" id="p-${p.id}"><div class="col"><h3>${L(p.name)}</h3><p class="one">${L(p.one)}</p><p class="num"><b>${L(p.num[0])}</b><span>${L(p.num[1])}</span></p><p class="mine"><b>${T('mine')}</b>${L(p.mine)}</p><p class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</p><div class="row"><a class="btn" href="${p.repo}">${T('code')}</a></div></div></article>`).join(''),
    more: MORE.map(p => `<li id="p-${p.id}"><a href="${p.repo}"><b>${L(p.name)}</b><span>${L(p.d)}<small>${p.tags.join(', ')}</small></span></a></li>`).join(''),
    skillset: SKILLS.map(g => `<div><h3>${L(g.t)}</h3><p>${Object.keys(g.s).join(', ')}</p></div>`).join('') + `<div><h3>${T('langT')}</h3><p>${T('langs')}</p></div><p class="also">${T('also')}</p>`,
    qa: FAQ.map((f, i) => `<details id="q-${i}"${i ? '' : ' open'}><summary>${L(f.q)}</summary><p>${L(f.a)}</p></details>`).join(''),
    ways: `<li><a href="mailto:${LINKS.email}">${LINKS.email}</a></li><li><a href="${LINKS.linkedin}" rel="me">LinkedIn</a></li><li><a href="${LINKS.github}" rel="me">GitHub</a></li>`
  };
  let h = src.replace('<html lang="en">', `<html lang="${lang}">`);
  const put = (re, v) => { if (!re.test(h)) throw new Error('Not found in index.html: ' + re); h = h.replace(re, v); };
  put(/<title>.*?<\/title>/, () => `<title>${m.title}</title>`);
  put(/(<meta name="description" content=")[^"]*/, (_, a) => a + m.d);
  put(/<link rel="canonical"[^>]*>/, () => `<link rel="canonical" href="${SITE}${m.path}">\n<link rel="alternate" hreflang="en" href="${SITE}/">\n<link rel="alternate" hreflang="fr" href="${SITE}/fr/">\n<link rel="alternate" hreflang="x-default" href="${SITE}/">\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  put(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + SITE + m.path);
  put(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + m.title);
  put(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + m.d);
  h = h.replace('<meta property="og:type"', `<meta property="og:locale" content="${m.locale}">\n<meta property="og:type"`);
  h = h.replace(/(data-t="([\w.]+)"[^>]*>)[^<]*/g, (_, a, k) => a + T(k));
  for (const [id, v] of Object.entries(fill)) put(new RegExp(`(id="${id}"[^>]*>)(?=</)`), (_, a) => a + v);
  h = h.replace(/(href|src)="(css|js|img|cv|video|fonts)\//g, '$1="/$2/');
  writeFileSync(out + (lang === 'en' ? '/index.html' : '/fr/index.html'), h);
}
const alt = `<xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/><xhtml:link rel="alternate" hreflang="fr" href="${SITE}/fr/"/>`;
writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${['/', '/fr/'].map(p => `<url><loc>${SITE}${p}</loc>${alt}</url>`).join('\n')}\n</urlset>\n`);
writeFileSync(out + '/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('Built / and /fr/');
