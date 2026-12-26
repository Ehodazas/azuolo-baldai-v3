// Sugeneruoja statinę svetainę į docs/. Be priklausomybių (nuotraukas ruošia atskirai: npm run images).
import { mkdirSync, writeFileSync, readFileSync, readdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import * as D from './src/data.mjs';
import * as T from './src/client/stalas.js';
import { boardSVG } from './src/boards.mjs';
if (process.env.SITE_URL) D.SITE.url = process.env.SITE_URL; // tik SEO patikrai
const { SITE, CATEGORIES, PROJECTS, WOODS, FINISHES, BOARDS, STEPS, FACTORS, CARE } = D;
const IMG = JSON.parse(readFileSync('src/images.json', 'utf8'));
const V = Date.now().toString(36);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cat = id => CATEGORIES.find(c => c.id === id);
const lc = s => (/^\p{Lu}{2}/u.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/* ---------- Bendros dalys ---------- */
function pic(r, name, alt, { sizes = '100vw', pos = '', lazy = true, high = false, cls = '', attrs = '' } = {}) {
  const m = IMG[name]; if (!m) throw new Error('Nėra nuotraukos ' + name);
  const set = m.ws.map(w => `${r}img/${name}-${w}.avif ${w}w`).join(', ');
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set}" sizes="${sizes}"><img src="${r}img/${name}.webp" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ''}${high ? ' fetchpriority="high"' : ''}${lazy ? ' loading="lazy"' : ''} decoding="async"${attrs}></picture>`;
}
const saveBtn = (key, name) => `<button class="save" type="button" data-add="${key}" aria-pressed="false" aria-label="Įsiminti: ${esc(name)}"><svg viewBox="0 0 22 18" aria-hidden="true"><rect x="1" y="1" width="20" height="16" rx="1.5"/><rect class="sd" x="1" y="1" width="10" height="16" rx="1.5"/></svg><span data-label>Įsiminti</span></button>`;
const mark = `<svg class="mark" viewBox="0 0 34 30" aria-hidden="true"><path d="M14 2h18v26H14" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M2 .8h17.5v10a4.2 4.2 0 0 0 0 8.4v10H2z" fill="currentColor"/></svg>`;
const NAV = [['baldai.html', 'Baldai'], ['projektai.html', 'Projektai'], ['mediena.html', 'Mediena'], ['stalo-konfiguratorius.html', 'Stalo konfigūratorius'], ['kainos.html', 'Kainos'], ['kontaktai.html', 'Kontaktai']];
const illus = '<p class="illus">Nuotraukos iliustracinės: tai ne mūsų atlikti darbai.</p>';

function page({ path, title, desc, body, cls = '', scripts = [], nav = '', preload = '', noCta = false }) {
  const depth = path.split('/').length - 1; const r = '../'.repeat(depth);
  const here = nav || path;
  const link = ([h, t]) => `<a href="${r}${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`;
  const canon = SITE.url ? `<link rel="canonical" href="${SITE.url}/${path === 'index.html' ? '' : path}">` : '<meta name="robots" content="noindex">';
  const html = `<!doctype html>
<html lang="lt" data-root="${r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${canon}
<meta property="og:type" content="website"><meta property="og:locale" content="lt_LT"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta name="theme-color" content="#4a1d24">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${r}fonts/mona-lt-1.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="${r}styles.css?v=${V}">
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="${r}js/app.js?v=${V}"></script>
${scripts.map(s => `<script type="module" src="${r}js/${s}?v=${V}"></script>`).join('\n')}
</head>
<body class="${cls}">
<a class="skip" href="#turinys">Pereiti prie turinio</a>
<header class="hd">
  <a class="logo" href="${r}index.html" aria-label="Ąžuolo Baldai, pradžia">${mark}<span>Ąžuolo Baldai</span></a>
  <nav class="hd-nav" aria-label="Pagrindinis meniu">${NAV.map(link).join('')}</nav>
  <a class="hd-my" href="${r}mano-projektas.html"${here === 'mano-projektas.html' ? ' aria-current="page"' : ''}><span class="hd-my-t">Mano projektas</span><span class="cnt" data-count>0</span><span class="vh" data-count-w> elementų</span></a>
  <a class="btn btn-s hd-cta" href="${r}uzklausa.html">Pateikti užklausą</a>
  <button class="hd-menu" type="button" aria-haspopup="dialog" data-menu-open>Meniu</button>
</header>
<dialog class="menu" id="meniu" aria-label="Meniu">
  <div class="menu-in">
    <div class="menu-top"><span class="logo">${mark}<span>Ąžuolo Baldai</span></span><button type="button" data-menu-close>Uždaryti</button></div>
    <nav aria-label="Meniu telefone">${NAV.map(link).join('')}${link(['procesas.html', 'Kaip dirbame'])}${link(['prieziura.html', 'Baldų priežiūra'])}</nav>
    <div class="menu-f"><a class="btn btn-l" href="${r}uzklausa.html">Pateikti užklausą</a><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></div>
  </div>
</dialog>
<main id="turinys" tabindex="-1">
${typeof body === 'function' ? body(r) : body}
</main>
<footer class="ft">
  ${noCta ? '' : `<div class="ft-cta"><p>Turite nišą, eskizą arba tik mintį?</p><div><a class="btn btn-l" href="${r}uzklausa.html">Pateikti užklausą</a><a class="tl" href="tel:${SITE.phoneHref}">${SITE.phone}</a></div></div>`}
  <div class="ft-g">
    <div><h2>Baldai</h2><ul>${CATEGORIES.map(c => `<li><a href="${r}baldai/${c.id}.html">${c.nav}</a></li>`).join('')}</ul></div>
    <div><h2>Planuojantiems</h2><ul><li><a href="${r}stalo-konfiguratorius.html">Stalo konfigūratorius</a></li><li><a href="${r}mediena.html">Mediena ir apdaila</a></li><li><a href="${r}kainos.html">Orientacinės kainos</a></li><li><a href="${r}procesas.html">Kaip dirbame</a></li><li><a href="${r}prieziura.html">Baldų priežiūra</a></li></ul></div>
    <div><h2>Kontaktai</h2><ul><li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${SITE.address}</li><li>${SITE.hours}</li></ul></div>
    <p class="demo"><strong>Demonstracinė svetainė.</strong> Kontaktai ir kainos pavyzdiniai, nuotraukos iliustracinės. <a href="${r}privatumas.html">Privatumo politika</a></p>
  </div>
</footer>
<div class="toast" role="status" aria-live="polite" data-toast hidden></div>
</body>
</html>`;
  const out = 'docs/' + path; mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, html); return path;
}

const priceRows = rows => `<dl class="prices">${rows.map(([n, d, p]) => `<div><dt>${esc(n)}<span>${esc(d)}</span></dt><dd>${p.replace(/ /g, '\u00a0').replace('nuo\u00a0', 'nuo ')}</dd></div>`).join('')}</dl>`;
const priceNote = '<p class="note"><strong>Pavyzdinės kainos.</strong> Jos rodo, kaip veiktų kainoraštis. Tikras kainas turi patvirtinti dirbtuvė.</p>';
const card = (r, p, sizes, cls = '', first = 0) => { const [img, alt, pos] = p.images[0]; return `<article class="pc ${cls}" data-cat="${p.cat}"><a class="pc-a" href="${r}projektai/${p.slug}.html" data-vt><span class="pc-i">${pic(r, img, alt, { sizes, pos, lazy: !first, high: first === 1 })}</span><h3>${esc(p.title)}</h3></a><p>${esc(cat(p.cat).nav)}. ${esc(p.materials)}</p>${saveBtn('projektas:' + p.slug, p.title)}</article>`; };

const pages = [];
/* ---------- Pradžia ---------- */
const heroCats = CATEGORIES.map(c => ({ id: c.id, nav: c.nav, types: c.types.slice(0, 3).map(t => lc(t[1])).join(', ') }));
pages.push(page({
  path: 'index.html', cls: 'home', title: 'Baldai pagal individualius matmenis Kaune | Ąžuolo Baldai',
  desc: 'Stalai, spintos, virtuvės, lentynos ir lovos pagal jūsų namų matmenis. Peržiūrėkite projektų pavyzdžius, susidėliokite stalą ir pateikite užklausą.',
  preload: `<link rel="preload" as="image" type="image/avif" imagesrcset="${IMG['stalas-a1'].ws.map(w => `img/stalas-a1-${w}.avif ${w}w`).join(', ')}" imagesizes="(min-width: 900px) 50vw, 100vw" fetchpriority="high">\n`,
  body: r => `
<section class="hero" data-hero data-side="l" aria-labelledby="h1">
  <div class="hero-o">
    ${CATEGORIES.map((c, i) => `<div class="bay${i ? '' : ' on'}" data-bay="${c.id}" data-at="r"${i ? ' hidden' : ''}>${i ? `<template>${pic(r, c.hero, IMG_ALT(c), { sizes: '(min-width: 900px) 50vw, 100vw', pos: c.heroPos, lazy: false })}</template>` : pic(r, c.hero, IMG_ALT(c), { sizes: '(min-width: 900px) 50vw, 100vw', pos: c.heroPos, lazy: false, high: true })}</div>`).join('\n    ')}
    <div class="door">
      <h1 id="h1">Stalai, spintos ir virtuvės pagal jūsų namų matmenis</h1>
      <div class="door-b">
        <p>Projektuojame ir gaminame baldus vietoms, kurioms standartiniai dydžiai netinka: nišoms, palėpėms, didelei šeimai.</p>
        <div class="acts"><a class="btn btn-l" href="uzklausa.html" data-testid="primary-cta">Pateikti užklausą</a><a class="tl" href="projektai.html">Žiūrėti projektus</a></div>
      </div>
    </div>
  </div>
  <div class="rail">
    <div class="rail-b" role="group" aria-label="Ką gaminame">${heroCats.map((c, i) => `<button type="button" data-go="${c.id}" data-types="${esc(c.types)}" aria-pressed="${i ? 'false' : 'true'}">${c.nav}</button>`).join('')}</div>
    <a class="rail-l" href="baldai/stalai.html" data-rail-link><span>${heroCats[0].nav}</span>: ${esc(heroCats[0].types)}</a>
  </div>
</section>

<section class="sec hp" aria-labelledby="hp-h">
  <div class="hp-t"><h2 id="hp-h">Žiūrėkite ne į stilių, o į sprendimus</h2><p>Prie kiekvieno pavyzdžio parašyta, kaip tokį baldą gamintume, kas lemia jo tvirtumą ir ką matuotume jūsų namuose.</p><a class="tl" href="projektai.html">Visi projektų pavyzdžiai</a></div>
  ${card(r, PROJECTS[1], '(min-width: 900px) 58vw, 100vw', 'hp-a')}
  ${card(r, PROJECTS[4], '(min-width: 900px) 34vw, 100vw', 'hp-b')}
  ${card(r, PROJECTS[2], '(min-width: 900px) 34vw, 100vw', 'hp-c')}
  ${illus}
</section>

<section class="sec seat" aria-labelledby="seat-h" data-seat>
  <div class="seat-t"><h2 id="seat-h">Kiek žmonių susės prie jūsų stalo?</h2><p>Patraukite ilgį. Vienam žmogui skaičiuojame apie 60 cm stalo krašto.</p></div>
  <div class="seat-d"><svg viewBox="-6 0 412 276" role="img" aria-label="Stalas iš viršaus su kėdėmis" data-plan></svg></div>
  <div class="seat-c">
    <label for="seat-l">Stalo ilgis <output data-len>180 cm</output></label>
    <input id="seat-l" type="range" min="120" max="300" step="5" value="180">
    <p class="seat-n" aria-live="polite"><strong data-n>6</strong> <span data-nw>vietos</span></p>
    <a class="btn" href="stalo-konfiguratorius.html#${T.encode(T.DEFAULT)}" data-seat-link>Tęsti konfigūratoriuje</a>
  </div>
</section>

<section class="mat" aria-labelledby="mat-h">
  <div class="mat-p">${pic(r, 'detale-stalvirsis', 'Ąžuolo stalviršis iš arti: matomos rievės ir šakelė, ant stalo lėkštės ir kriaušės', { sizes: '(min-width: 900px) 42vw, 100vw', pos: '50% 80%' })}</div>
  <div class="mat-t"><h2 id="mat-h">„Medinis“ gali reikšti penkis skirtingus dalykus</h2><p>Masyvas, faneruota plokštė, fanera, MDF ir laminuota plokštė iš priekio gali atrodyti panašiai. Skirtumas matyti briaunoje ir po dešimties metų.</p>
    <ul class="mat-l">${BOARDS.slice(0, 3).map(b => `<li>${boardSVG(b.id)}<div><h3>${b.name}</h3><p>${b.use}</p></div></li>`).join('')}</ul>
    <a class="tl" href="mediena.html">Palyginti medieną ir plokštes</a></div>
</section>

<section class="sec pr" aria-labelledby="pr-h">
  <h2 id="pr-h">Nuo nuotraukos iki sumontuoto baldo</h2>
  <ol class="pr-l">${STEPS.map(([t, d]) => `<li><h3>${t}</h3><p>${d.split('. ')[0].replace(/\.$/, '')}.</p></li>`).join('')}</ol>
  <div class="pr-p">${pic(r, 'dirbtuve-zymejimas', 'Rankos pieštuku žymi medinę detalę, aplink drožlės ir kaltas', { sizes: '(min-width: 900px) 60vw, 100vw', pos: '50% 50%' })}</div>
  <div class="pr-n"><p>Tikslių matmenų pradžioje nereikia. Pakanka nuotraukos ir apytikslio pločio, o tiksliai išmatuosime atvykę.</p><a class="tl" href="procesas.html">Kaip dirbame</a></div>
</section>` }));
function IMG_ALT(c) { const p = PROJECTS.find(p => p.images.some(i => i[0] === c.hero)); return p ? p.images.find(i => i[0] === c.hero)[1] : c.nav; }

/* ---------- Baldai ---------- */
pages.push(page({
  path: 'baldai.html', title: 'Baldai pagal užsakymą: stalai, virtuvės, spintos | Ąžuolo Baldai', desc: 'Kokius baldus gaminame pagal individualius matmenis ir ką verta žinoti prieš užsakant stalą, virtuvę, spintą, lentyną ar lovą.',
  body: r => `<div class="ph"><h1>Ką gaminame</h1><p>Penkios baldų grupės. Kiekvienoje rasite, ką verta išmatuoti, kas lemia kainą ir kokių klaidų išvengti.</p></div>
<ul class="cats">${CATEGORIES.map((c, i) => `<li class="cat-r"><a href="baldai/${c.id}.html"><span class="cat-i">${pic(r, c.hero, IMG_ALT(c), { sizes: '(min-width: 900px) 40vw, 100vw', pos: c.pos, lazy: i > 1, high: !i })}</span><span class="cat-t"><strong>${c.nav}</strong><span>${esc(c.lead)}</span></span></a></li>`).join('')}</ul>${illus}` }));
for (const c of CATEGORIES) {
  const ps = PROJECTS.filter(p => p.cat === c.id); const imgs = ps[0].images;
  pages.push(page({
    path: `baldai/${c.id}.html`, nav: 'baldai.html', title: `${c.title} | Ąžuolo Baldai`.length > 64 ? `${c.nav} pagal individualius matmenis | Ąžuolo Baldai` : `${c.title} | Ąžuolo Baldai`, desc: c.lead,
    body: r => `<div class="ch"><div class="ch-t"><p class="bc"><a href="${r}baldai.html">Baldai</a></p><h1>${c.title}</h1><p class="lead">${esc(c.lead)}</p><div class="acts"><a class="btn" href="${r}uzklausa.html?tipas=${c.id}">Teirautis dėl kainos</a>${saveBtn('baldas:' + c.id, c.nav)}</div></div><div class="ch-i">${pic(r, c.hero, IMG_ALT(c), { sizes: '(min-width: 900px) 46vw, 100vw', pos: c.pos, lazy: false, high: true })}</div></div>
<section class="sec types" aria-labelledby="t-h"><h2 id="t-h">Dažniausiai užsakoma</h2><ul>${c.types.map(([k, t]) => `<li><a href="${r}uzklausa.html?tipas=${c.id}&amp;kas=${k}">${t}</a></li>`).join('')}</ul></section>
<section class="sec facts" aria-labelledby="f-h"><h2 id="f-h">Prieš užsakant verta žinoti</h2><dl>${c.facts.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
${c.id === 'stalai' ? `<section class="sec band"><div><h2>Susidėliokite stalą patys</h2><p>Pasirinkite medieną, formą, matmenis ir kojas. Iškart matysite brėžinį, vietų skaičių ir pavyzdinę kainą.</p></div><a class="btn btn-l" href="${r}stalo-konfiguratorius.html">Atidaryti konfigūratorių</a></section>` : ''}
<section class="sec cp" aria-labelledby="k-h"><div><h2 id="k-h">Orientacinės kainos</h2>${priceNote}</div>${priceRows(c.prices)}</section>
<section class="sec rel" aria-labelledby="p-h"><h2 id="p-h">Projektų pavyzdžiai</h2><div class="rel-g">${ps.map(p => card(r, p, '(min-width: 900px) 33vw, 90vw')).join('')}</div>${illus}</section>` }));
}

/* ---------- Projektai ---------- */
pages.push(page({
  path: 'projektai.html', title: 'Baldų projektų pavyzdžiai ir sprendimai | Ąžuolo Baldai', desc: 'Stalų, virtuvių, spintų, lentynų ir lovų pavyzdžiai su medžiagomis ir konstrukciniais sprendimais.',
  body: r => `<div class="ph"><h1>Projektų pavyzdžiai</h1><p>Tai iliustraciniai pavyzdžiai, o ne mūsų atlikti darbai. Prie kiekvieno aprašyta, kaip tokį baldą būtų galima pagaminti jums.</p></div>
<div class="flt" role="group" aria-label="Filtruoti pagal baldą" data-filter><button type="button" data-f="" aria-pressed="true">Visi</button>${CATEGORIES.map(c => `<button type="button" data-f="${c.id}" aria-pressed="false">${c.nav}</button>`).join('')}</div>
<p class="vh" role="status" data-filter-status></p>
<h2 class="vh">Pavyzdžių sąrašas</h2>
<div class="gal" data-gallery>${PROJECTS.map((p, i) => card(r, p, '(min-width: 900px) 50vw, 100vw', 'g-' + p.span, i < 2 ? i + 1 : 0)).join('\n')}</div>` }));
PROJECTS.forEach((p, i) => {
  const next = PROJECTS[(i + 1) % PROJECTS.length]; const c = cat(p.cat); const [im, alt, pos] = p.images[0]; const wide = IMG[im].w > IMG[im].h;
  const zoom = (r, [n, a, o], j, sizes, first) => `<button class="zm" type="button" data-zoom="${j}" aria-label="Padidinti nuotrauką: ${esc(a)}">${pic(r, n, a, { sizes, pos: o, lazy: !first, high: first })}</button>`;
  pages.push(page({
    path: `projektai/${p.slug}.html`, nav: 'projektai.html', cls: 'proj', title: `${p.title} | Projekto pavyzdys`, desc: p.lead.slice(0, 155),
    body: r => `<article data-zoom-group>
<div class="pj ${wide ? 'pj-w' : 'pj-t'}"><div class="pj-i" data-cover>${zoom(r, p.images[0], 0, wide ? '100vw' : '(min-width: 900px) 50vw, 100vw', true)}</div>
<div class="pj-h"><p class="bc"><a href="${r}projektai.html">Projektai</a><span aria-hidden="true">/</span><a href="${r}baldai/${c.id}.html">${c.nav}</a></p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.lead)}</p>
<dl class="pj-d"><div><dt>Paskirtis</dt><dd>${esc(p.purpose)}</dd></div><div><dt>Medžiagos</dt><dd>${esc(p.materials)}</dd></div></dl>
<div class="acts"><a class="btn" href="${r}uzklausa.html?projektas=${p.slug}">Noriu panašaus</a>${saveBtn('projektas:' + p.slug, p.title)}</div></div></div>
<section class="sec bld" aria-labelledby="b-h"><h2 id="b-h">Kaip tokį baldą gamintume</h2><dl>${p.build.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl><p class="chk"><strong>Pas jus matuotume:</strong> ${lc(esc(p.check))}</p></section>
${p.images.length > 1 ? `<div class="pj-g n${p.images.length - 1}">${p.images.slice(1).map((m, j) => zoom(r, m, j + 1, '(min-width: 900px) 50vw, 100vw', false)).join('')}</div>` : ''}
${illus.replace('Nuotraukos iliustracinės: tai ne mūsų atlikti darbai.', 'Iliustracinis pavyzdys: nuotraukose ne mūsų atliktas darbas.')}</article>
<nav class="nx" aria-label="Kitas projektas"><a href="${next.slug}.html" data-vt><span>Kitas pavyzdys</span><strong>${esc(next.title)}</strong><span class="nx-i">${pic(r, next.images[0][0], '', { sizes: '300px', pos: next.images[0][2] })}</span></a></nav>` }));
});

/* ---------- Mediena ---------- */
const sample = (side, w, f) => `<div class="sm" data-sm="${side}"><button class="sm-i" type="button" data-sm-zoom aria-label="Padidinti medienos pavyzdį">${WOODS.map(x => { const on = x.id === w; const h = pic('', x.img, x.name + ', medienos paviršius iš arti', { sizes: '50vw', cls: on ? 'on' : '', lazy: false, high: on && side === 'a', attrs: ` data-w="${x.id}"` }); return on ? h : `<template data-w="${x.id}">${h}</template>`; }).join('')}</button>
<div class="sm-c"><fieldset><legend>${side === 'a' ? 'Pirmas pavyzdys' : 'Antras pavyzdys'}</legend><div class="opts">${WOODS.map(x => `<label><input type="radio" name="w-${side}" value="${x.id}"${x.id === w ? ' checked' : ''}><span>${x.name}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Apdaila</legend><div class="opts">${FINISHES.map(x => `<label><input type="radio" name="f-${side}" value="${x.id}"${x.id === f ? ' checked' : ''}><span>${x.name}</span></label>`).join('')}</div></fieldset>
<dl data-sm-info></dl>
<div class="acts"><a class="btn" data-sm-table href="stalo-konfiguratorius.html">Naudoti stalui</a>${saveBtn(`mediena:${w}-${f}`, WOODS.find(x => x.id === w).name)}</div></div></div>`;
pages.push(page({
  path: 'mediena.html', title: 'Mediena ir apdaila: masyvas, fanera, MDF | Ąžuolo Baldai', desc: 'Palyginkite ąžuolą, uosį, riešutmedį ir beržą, alyvą ir laką. Kuo skiriasi masyvas, faneruota plokštė, fanera, MDF ir MDP.', scripts: ['mediena.js'],
  body: r => `<div class="ph"><h1>Padėkite du pavyzdžius greta</h1><p>Pasirinkite medieną kiekvienoje pusėje. Paspaudę nuotrauką pamatysite rieves iš arti.</p></div>
<div class="smp" data-samples>${sample('a', 'azuolas', 'alyva')}${sample('b', 'riesutmedis', 'alyva')}</div>
<p class="illus">Medienos nuotraukos: Achim Raschka, <a href="https://commons.wikimedia.org/wiki/Category:Wood_by_species">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.lt">CC BY-SA 3.0</a>, apkirptos. Nuotraukose matyti rūšis, o ne apdaila. Ekrane tonas skiriasi, todėl prieš užsakydami paprašykite tikro pavyzdžio.</p>
<section class="sec fin" aria-labelledby="fi-h"><h2 id="fi-h">Alyva ar lakas</h2>${FINISHES.map(f => `<div><h3>${f.name}</h3><p>${f.text}</p></div>`).join('')}<p class="chk"><strong>Trumpai:</strong> jei svarbiau pojūtis ranka ir galimybė pataisyti patiems, rinkitės alyvą. Jei svarbiau kuo mažiau priežiūros, rinkitės laką. <a href="prieziura.html">Kaip prižiūrėti</a></p></section>
<section class="sec brd" aria-labelledby="br-h"><h2 id="br-h">Kas yra po paviršiumi</h2><p class="lead">Schemose – plokštės pjūvis iš šono.</p>${BOARDS.map(b => `<article>${boardSVG(b.id)}<div><h3>${b.name}</h3><p>${b.what}</p></div><dl><div><dt>Privalumas</dt><dd>${b.plus}</dd></div><div><dt>Trūkumas</dt><dd>${b.minus}</dd></div><div><dt>Kur naudojama</dt><dd>${b.use}</dd></div></dl></article>`).join('')}</section>` }));

/* ---------- Konfigūratorius ---------- */
const radio = (name, map, legend, sub = {}) => `<fieldset data-group="${name}"><legend>${legend}</legend><div class="opts">${Object.entries(map).map(([k, v]) => `<label${name === 'wood' ? ' class="wd"' : ''}><input type="radio" name="${name}" value="${k}"${T.DEFAULT[name] === k ? ' checked' : ''}><span>${name === 'wood' ? `<img src="img/mediena-${k}-480.avif" width="56" height="40" alt="" decoding="async">` : ''}${v.name}${sub[k] ? `<small>${sub[k]}</small>` : ''}</span></label>`).join('')}</div></fieldset>`;
pages.push(page({
  path: 'stalo-konfiguratorius.html', cls: 'cfgp', title: 'Stalo konfigūratorius su pavyzdine kaina | Ąžuolo Baldai', desc: 'Pasirinkite stalo medieną, formą, matmenis, kojas ir apdailą. Matysite brėžinį mastelyje, vietų skaičių ir pavyzdinę kainą.', scripts: ['konfiguratorius.js'], noCta: true,
  body: r => `<div class="ph ph-s"><h1>Stalo konfigūratorius</h1><p>Brėžinys nubraižytas mastelyje: ilgesnis stalas ir čia bus ilgesnis.</p></div>
<div class="cfg" data-cfg data-testid="configurator">
  <div class="cfg-v"><div class="cfg-s">
    <svg class="plan" viewBox="-6 0 412 276" role="img" aria-labelledby="pl-t" data-plan><title id="pl-t">Stalas iš viršaus</title></svg>
    <svg class="side" viewBox="-6 0 412 92" role="img" aria-labelledby="sd-t" data-side><title id="sd-t">Stalas iš šono</title></svg>
    <div class="cfg-p"><div><p class="cfg-e">Pavyzdinė kaina</p><p class="cfg-pr" data-price data-testid="price">${T.eur(T.price(T.DEFAULT))}</p><p class="cfg-n" data-seats>Telpa apie 6 žmones</p></div><button class="btn" type="button" data-cfg-save data-testid="cfg-save">Į mano projektą</button></div>
  </div></div>
  <form class="cfg-f" autocomplete="off">
    ${radio('wood', T.WOOD, 'Mediena')}
    ${radio('shape', T.SHAPE, 'Stalviršio forma')}
    <fieldset data-group="size"><legend>Matmenys</legend>
      <label class="rng" for="c-l"><span data-l-name>Ilgis</span> <output data-l-out>180 cm</output></label><input id="c-l" type="range" name="l" min="120" max="300" step="5" value="180">
      <div class="wrow" data-w-row><p id="w-l">Plotis</p><div class="opts" role="group" aria-labelledby="w-l">${T.WIDTHS.map(w => `<label><input type="radio" name="w" value="${w}"${w === 90 ? ' checked' : ''}><span>${w} cm</span></label>`).join('')}</div></div></fieldset>
    <fieldset data-group="room"><legend>Ar tilps jūsų kambaryje? <span>(neprivaloma)</span></legend>
      <div class="room"><div class="fld"><label for="k-l">Kambario ilgis, cm</label><input id="k-l" inputmode="numeric" maxlength="4" autocomplete="off"></div><div class="fld"><label for="k-w">Kambario plotis, cm</label><input id="k-w" inputmode="numeric" maxlength="4" autocomplete="off"></div></div>
      <p class="fit" data-fit role="status" data-testid="fit"></p></fieldset>
    ${radio('legs', T.LEGS, 'Kojos', { medines: 'Kampuose, su rėmu', metalines: 'Vidurys lieka laisvas' })}
    ${radio('edge', T.EDGE, 'Briaunos profilis')}
    <p class="fine">Briaunos profilis pavyzdinės kainos nekeičia. Jis bus nurodytas užklausoje.</p>
    <svg class="side side-m" viewBox="-6 0 412 92" aria-hidden="true" data-side-m></svg>
    ${radio('finish', T.FINISH, 'Apdaila', { alyva: 'Matinė, lengva atnaujinti', lakas: 'Mažiau kasdienės priežiūros' })}
    <section class="sum" aria-labelledby="su-h"><h2 id="su-h">Iš ko susideda kaina</h2><dl data-parts></dl>${priceNote}
      <div class="acts"><a class="btn" href="uzklausa.html" data-cfg-ask>Siųsti su užklausa</a><button class="tl" type="button" data-cfg-reset>Pradėti iš naujo</button></div></section>
  </form>
</div>
<p class="vh" role="status" data-cfg-live></p>
<noscript><p class="note">Konfigūratoriui reikia JavaScript. Stalo matmenis galite parašyti <a href="uzklausa.html">užklausoje</a>.</p></noscript>` }));

/* ---------- Kainos, procesas, priežiūra ---------- */
pages.push(page({
  path: 'kainos.html', title: 'Orientacinės baldų kainos ir kas jas lemia | Ąžuolo Baldai', desc: 'Pavyzdinis stalų, virtuvių, spintų, lentynų ir lovų kainoraštis bei veiksniai, nuo kurių priklauso galutinė sąmata.',
  body: r => `<div class="ph"><h1>Orientacinės kainos</h1><p>Tikslią kainą galima pasakyti tik išmatavus vietą ir pasirinkus medžiagas. Čia matote, nuo ko skaičiuojama.</p></div>
<div class="kn"><nav class="kn-n" aria-label="Kainos pagal baldą">${CATEGORIES.map(c => `<a href="#k-${c.id}">${c.nav}</a>`).join('')}<a href="#veiksniai">Kas keičia kainą</a></nav><div>${priceNote}
${CATEGORIES.map(c => `<section id="k-${c.id}"><h2>${c.nav}</h2>${priceRows(c.prices)}${c.id === 'stalai' ? '<p><a class="tl" href="stalo-konfiguratorius.html">Suskaičiuoti pagal savo matmenis</a></p>' : ''}</section>`).join('')}</div></div>
<section class="sec facts" id="veiksniai" aria-labelledby="v-h"><h2 id="v-h">Kas keičia kainą</h2><dl>${FACTORS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>` }));
const stepPics = { 1: ['dirbtuve-matavimas', 'Meistras rulete matuoja faneros detales ant darbastalio'], 3: ['dirbtuve-lizdas', 'Staklėmis pjaunamas lizdas medinėje detalėje'] };
pages.push(page({
  path: 'procesas.html', title: 'Kaip gaminami baldai pagal užsakymą | Ąžuolo Baldai', desc: 'Penki etapai nuo pirmos nuotraukos iki sumontuoto baldo ir ką kiekviename iš jų turite padaryti jūs.',
  body: r => `<div class="ph"><h1>Kaip dirbame</h1><p>Penki etapai. Prie kiekvieno parašyta, ko reikia iš jūsų.</p></div>
<ol class="stp">${STEPS.map(([t, d, y], i) => `<li${stepPics[i] ? ' class="has-i"' : ''}><div><h2>${t}</h2><p>${d}</p><p class="you">${y}</p></div>${stepPics[i] ? pic(r, stepPics[i][0], stepPics[i][1], { sizes: '(min-width: 900px) 40vw, 100vw', lazy: i > 1, high: i === 1 }) : ''}</li>`).join('')}</ol>
<section class="sec facts" aria-labelledby="pa-h"><h2 id="pa-h">Ką paruošti prieš pirmą pokalbį</h2><dl><div><dt>Nuotrauka</dt><dd>Visos sienos ar kambario vaizdas, ne tik kampas, kuriame stovės baldas.</dd></div><div><dt>Apytiksliai matmenys</dt><dd>Plotis, aukštis ir gylis. Kelių centimetrų paklaida pradžioje nesvarbi.</dd></div><div><dt>Pavyzdys</dt><dd>Nuotrauka baldo, kuris patinka. Naudinga parašyti ir kas jame nepatinka.</dd></div><div><dt>Terminas</dt><dd>Jei laukia remontas ar kraustymasis, pasakykite datą. Gamybos terminą dirbtuvė patvirtina kartu su sąmata.</dd></div></dl></section>${illus}` }));
pages.push(page({
  path: 'prieziura.html', title: 'Medinių baldų priežiūra: alyva ir lakas | Ąžuolo Baldai', desc: 'Kaip valyti ir atnaujinti alyvuotus bei lakuotus medinius baldus, kokios drėgmės reikia medienai ir ko vengti.',
  body: r => `<div class="ph"><h1>Baldų priežiūra</h1><p>Pirmiausia sužinokite, kuo padengtas baldas. Užlašinkite lašą vandens nematomoje vietoje: ant lako jis lieka, į alyvuotą medieną po kelių minučių pradeda gertis.</p></div>
<div class="car">${['alyva', 'lakas'].map(k => `<section><h2>${k === 'alyva' ? 'Alyvuota mediena' : 'Lakuota mediena'}</h2><ul>${CARE[k].map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}<div class="car-i">${pic(r, 'detale-kregzdes', 'Saulės apšviestas medinio baldo kampas su kregždės uodegos sujungimu', { sizes: '100vw', pos: '50% 40%', lazy: false, high: true })}</div></div>
<section class="sec facts" aria-labelledby="be-h"><h2 id="be-h">Galioja visiems mediniams baldams</h2><dl>${CARE.bendra.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>` }));

/* ---------- Mano projektas, užklausa, kontaktai ---------- */
pages.push(page({
  path: 'mano-projektas.html', title: 'Mano projektas | Ąžuolo Baldai', desc: 'Jūsų įsiminti baldai, projektų pavyzdžiai, mediena ir stalo konfigūracijos vienoje vietoje.', scripts: ['projektas.js'], noCta: true,
  body: r => `<div class="ph ph-s"><h1>Mano projektas</h1><p>Viskas, ką įsiminėte. Sąrašas saugomas tik šioje naršyklėje, paskyros nereikia.</p></div>
<div class="my" data-my data-testid="my-project"></div>
<noscript><p class="note">Šiam sąrašui reikia JavaScript.</p></noscript>` }));
const field = (id, label, input, hint = '') => `<div class="fld" data-f="${id}"><label for="${id}">${label}</label>${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}${input}<p class="err" id="${id}-e" data-testid="form-error" hidden></p></div>`;
pages.push(page({
  path: 'uzklausa.html', title: 'Užklausa dėl baldų pagal matmenis | Ąžuolo Baldai', desc: 'Papasakokite, kokio baldo reikia, ir pridėkite nuotrauką ar eskizą. Tikslių matmenų pradžioje nereikia.', scripts: ['uzklausa.js'], noCta: true,
  body: r => `<div class="uz"><div class="uz-s"><h1>Papasakokite, ko reikia</h1><p class="lead">Privalomi tik jūsų vardas ir vienas kontaktas. Visa kita padeda greičiau paskaičiuoti, bet gali palaukti.</p><div data-summary data-testid="summary"></div><p class="alt">Paprasčiau paskambinti? <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>, <span style="white-space:nowrap">${SITE.hours}</span></p></div>
<form class="frm" novalidate data-form data-testid="contact-form">
  <p class="demo-n" data-demo><strong>Demonstracinė forma.</strong> Siuntimas dar neprijungtas, todėl užklausa niekam nebus išsiųsta.</p>
  <fieldset><legend>Kokio baldo reikia? <span>(neprivaloma, galima kelis)</span></legend><div class="opts" data-types>${CATEGORIES.map(c => `<label><input type="checkbox" name="tipai[]" value="${c.id}"><span>${c.nav}</span></label>`).join('')}<label><input type="checkbox" name="tipai[]" value="kita"><span>Kita</span></label></div><div class="opts sub" data-sub hidden></div></fieldset>
  ${field('matmenys', 'Apytiksliai matmenys <span>(neprivaloma)</span>', '<input id="matmenys" name="matmenys" maxlength="200" aria-describedby="matmenys-h">', 'Pvz., niša 240 cm pločio, 265 cm aukščio')}
  ${field('biudzetas', 'Biudžetas <span>(neprivaloma)</span>', '<select id="biudzetas" name="biudzetas"><option value="">Dar nežinau</option><option value="iki-1000">Iki 1 000 €</option><option value="1000-3000">1 000–3 000 €</option><option value="3000-7000">3 000–7 000 €</option><option value="virs-7000">Daugiau nei 7 000 €</option></select>')}
  ${field('zinute', 'Ką dar turėtume žinoti? <span>(neprivaloma)</span>', '<textarea id="zinute" name="zinute" rows="5" maxlength="3000"></textarea>')}
  ${field('failai', 'Eskizai ir nuotraukos <span>(neprivaloma)</span>', '<div class="up"><input id="failai" name="failai[]" type="file" multiple accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" aria-describedby="failai-h"><span aria-hidden="true">Pasirinkti failus</span></div><ul class="fl" data-files></ul>', 'JPG, PNG arba PDF. Iki 5 failų, kiekvienas iki 10 MB')}
  <div class="two">${field('vardas', 'Vardas', '<input id="vardas" name="vardas" autocomplete="name" maxlength="100" required>')}</div>
  <div class="two">${field('telefonas', 'Telefono numeris', '<input id="telefonas" name="telefonas" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" aria-describedby="kont-h">')}${field('pastas', 'El. paštas', '<input id="pastas" name="pastas" type="email" inputmode="email" autocomplete="email" maxlength="150" aria-describedby="kont-h">')}</div>
  <p class="hint" id="kont-h">Užtenka vieno: telefono arba el. pašto.</p>
  <div class="hp" aria-hidden="true"><label for="website">Svetainė</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
  <div class="fld" data-f="sutikimas"><label class="ck"><input type="checkbox" id="sutikimas" name="sutikimas" value="1" data-testid="consent" required><span>Sutinku, kad mano duomenys būtų naudojami atsakyti į šią užklausą. <a href="privatumas.html">Privatumo politika</a></span></label><p class="err" id="sutikimas-e" data-testid="form-error" hidden></p></div>
  <button class="btn btn-w" type="submit">Siųsti užklausą</button>
  <div class="res" data-result role="alert" tabindex="-1" hidden></div>
</form></div>` }));
pages.push(page({
  path: 'kontaktai.html', title: 'Kontaktai | Ąžuolo Baldai, Kaunas', desc: 'Telefonas, el. paštas, adresas ir darbo laikas. Dirbtuvėje galima pamatyti medienos ir apdailos pavyzdžius.', noCta: true,
  body: r => `<div class="kt"><div class="kt-t"><h1>Kontaktai</h1><a class="kt-b" href="tel:${SITE.phoneHref}">${SITE.phone}</a><a class="kt-b" href="mailto:${SITE.email}">${SITE.email}</a>
<dl><div><dt>Dirbtuvė</dt><dd>${SITE.address}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=Kaunas" target="_blank" rel="noopener">Atidaryti Google Maps</a></dd></div><div><dt>Darbo laikas</dt><dd>${SITE.hours}</dd></div><div><dt>Prieš atvykstant</dt><dd>Paskambinkite, kad paruoštume jus dominančios medienos pavyzdžius.</dd></div></dl>
<p class="note"><strong>Pavyzdiniai kontaktai.</strong> Telefonas, el. paštas ir adresas bus pakeisti tikrais.</p><a class="btn" href="uzklausa.html">Pateikti užklausą</a></div>
<div class="kt-i">${pic(r, 'dirbtuve-matavimas', 'Meistras rulete matuoja faneros detales ant darbastalio', { sizes: '(min-width: 900px) 50vw, 100vw', lazy: false, high: true, pos: '60% 50%' })}<p class="illus">Nuotrauka iliustracinė, ne mūsų dirbtuvės.</p></div></div>` }));

const priv = readFileSync('src/privatumas.html', 'utf8');
pages.push(page({ path: 'privatumas.html', title: 'Privatumo politika | Ąžuolo Baldai', desc: 'Kaip tvarkomi užklausos formoje pateikti duomenys ir kas saugoma jūsų naršyklėje.', body: `<div class="ph ph-s"><h1>Privatumo politika</h1></div><div class="prose">${priv}</div>`, noCta: true }));
page({ path: '404.html', title: 'Puslapis nerastas | Ąžuolo Baldai', desc: 'Tokio puslapio nėra.', noCta: true, body: `<div class="ph nf"><h1>Už šių durų nieko nėra</h1><p>Puslapis perkeltas arba nuorodoje yra klaida.</p><div class="acts"><a class="btn" href="index.html">Į pradžią</a><a class="tl" href="projektai.html">Žiūrėti projektus</a></div></div>` });

// 404 rodomas bet kuriuo adresu, todėl jo nuorodoms reikia svetainės aplanko (GitHub Pages: /azuolo-baldai-v3/)
const BASE = process.env.BASE_PATH || '/azuolo-baldai-v3/';
writeFileSync('docs/404.html', readFileSync('docs/404.html', 'utf8').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<base href="${BASE}">`));
/* ---------- Failai ---------- */
// Lengvas JS sutraukimas: pašalinamos tik ištisinės komentarų eilutės ir įtraukos
const slim = t => t.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');
mkdirSync('docs/js', { recursive: true }); mkdirSync('docs/fonts', { recursive: true });
for (const f of readdirSync('src/client')) writeFileSync(`docs/js/${f}`, slim(readFileSync(`src/client/${f}`, 'utf8')));
for (const f of readdirSync('src/fonts').filter(f => f.endsWith('.woff2'))) copyFileSync(`src/fonts/${f}`, `docs/fonts/${f}`);
if (!existsSync('docs/config.js')) copyFileSync('src/config.js', 'docs/config.js'); else copyFileSync('src/config.js', 'docs/config.js');
// Naršyklei reikalingi katalogo duomenys (pavadinimai ir miniatiūros)
const data = {
  baldas: Object.fromEntries(CATEGORIES.map(c => [c.id, { t: c.nav, d: c.types.map(t => t[1]).slice(0, 3).join(', '), i: c.hero, u: `baldai/${c.id}.html`, types: c.types }])),
  projektas: Object.fromEntries(PROJECTS.map(p => [p.slug, { t: p.title, d: p.materials, i: p.images[0][0], u: `projektai/${p.slug}.html`, c: p.cat }])),
  mediena: Object.fromEntries(WOODS.map(w => [w.id, { t: w.name, look: w.look, work: w.work, mind: w.mind, i: w.img }])),
  apdaila: Object.fromEntries(FINISHES.map(f => [f.id, f.name])),
};
writeFileSync('docs/js/data.js', `// Sugeneruota iš src/data.mjs. Nekeiskite ranka.\nexport default ${JSON.stringify(data)};\n`);
// CSS: pašalinami komentarai ir tarpai
writeFileSync('docs/styles.css', readFileSync('src/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').trim());
writeFileSync('docs/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><rect width="34" height="34" rx="4" fill="#4a1d24"/><path d="M16 7h11v20H16" fill="none" stroke="#f1ece6" stroke-width="2"/><path d="M7 6h12.500v8a3 3 0 0 0 0 6v8H7z" fill="#f1ece6"/></svg>');
writeFileSync('docs/.nojekyll', '');
writeFileSync('docs/robots.txt', SITE.url ? `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n` : 'User-agent: *\nAllow: /\n');
if (!SITE.url) rmSync('docs/sitemap.xml', { force: true });
if (SITE.url) writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => p !== 'mano-projektas.html').map(p => `<url><loc>${SITE.url}/${p === 'index.html' ? '' : p}</loc></url>`).join('\n')}\n</urlset>\n`);
if (existsSync('src/api')) { mkdirSync('docs/api', { recursive: true }); // PHP leidžiamų reikšmių sąrašai paimami iš tų pačių duomenų
  const php = o => '[' + Object.entries(o).map(([k, v]) => `'${k}' => '${v}'`).join(', ') + ']';
  const src = readFileSync('src/api/uzklausa.php', 'utf8').replace('@@TYPES@@', php({ ...Object.fromEntries(CATEGORIES.map(c => [c.id, c.nav])), kita: 'Kita' })).replace('@@DETAILS@@', php(Object.fromEntries(CATEGORIES.flatMap(c => c.types.map(([k, t]) => [`${c.id}:${k}`, t])))));
  writeFileSync('docs/api/uzklausa.php', src); if (existsSync('src/api/.user.ini')) copyFileSync('src/api/.user.ini', 'docs/api/.user.ini'); }
writeFileSync('src/pages.json', JSON.stringify(pages.map(p => (p === 'index.html' ? '' : p))));
console.log(`${pages.length + 1} puslapiai → docs/`);
