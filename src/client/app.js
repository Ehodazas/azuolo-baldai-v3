// Bendras visų puslapių kodas: „Mano projektas“ saugykla, meniu, pradžios frontas, galerija, nuotraukų langas.
import DATA from './data.js';
import * as T from './stalas.js';
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const ROOT = document.documentElement.dataset.root || '';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const plural = (n, one, few, many) => (n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 9 && (n % 100 < 11 || n % 100 > 19) ? few : many);
export { DATA, T };

/* ---------- „Mano projektas“ (tik šioje naršyklėje) ---------- */
const KEY = 'ab3-projektas'; const MAX = 60;
const valid = k => {
  if (typeof k !== 'string') return false; const i = k.indexOf(':'); const t = k.slice(0, i), id = k.slice(i + 1);
  if (t === 'stalas') return !!T.decode(id);
  if (t === 'mediena') { const [w, f] = id.split('-'); return !!DATA.mediena[w] && !!DATA.apdaila[f]; }
  return (t === 'baldas' || t === 'projektas') && Object.prototype.hasOwnProperty.call(DATA[t], id);
};
let memory = [];
const read = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); memory = d && d.v === 1 && Array.isArray(d.items) ? [...new Set(d.items.filter(valid))].slice(0, MAX) : []; } catch { /* saugykla neprieinama arba sugadinta */ if (!(memory instanceof Array)) memory = []; } return memory; };
const write = items => { memory = items; let ok = true; try { localStorage.setItem(KEY, JSON.stringify({ v: 1, items })); } catch { ok = false; } sync(); return ok; };
export const store = {
  items: () => [...memory],
  has: k => memory.includes(k),
  add(k) { if (!valid(k) || memory.includes(k)) return false; write([...memory, k].slice(-MAX)); return true; },
  remove(k) { const i = memory.indexOf(k); if (i < 0) return -1; write(memory.filter(x => x !== k)); return i; },
  insert(k, i) { if (valid(k) && !memory.includes(k)) { const a = [...memory]; a.splice(i, 0, k); write(a); } },
  replace(a, b) { if (!valid(b)) return; const l = memory.map(x => (x === a ? b : x)); write([...new Set(l)]); },
  removeAll(l) { write(memory.filter(x => !l.includes(x))); },
  clear() { const old = [...memory]; write([]); return old; }, restore(l) { write(l.filter(valid)); },
};
/** Žmogui skaitomas elemento aprašymas. */
export function info(key) {
  const i = key.indexOf(':'), t = key.slice(0, i), id = key.slice(i + 1);
  if (t === 'stalas') { const c = T.decode(id); return { t, id, title: `Stalas ${T.size(c)}`, detail: T.describe(c), price: T.price(c), url: `stalo-konfiguratorius.html#${id}`, cfg: c }; }
  if (t === 'mediena') { const [w, f] = id.split('-'); return { t, id, title: DATA.mediena[w].t, detail: `Apdaila: ${DATA.apdaila[f].toLowerCase()}`, img: DATA.mediena[w].i, url: `mediena.html#${id}` }; }
  const d = DATA[t][id]; return { t, id, title: d.t, detail: d.d, img: d.i, url: d.u };
}
export const thumb = i => `${ROOT}img/${i}-480.avif`;
function sync() {
  const n = memory.length;
  $$('[data-count]').forEach(e => { e.textContent = n; e.classList.toggle('has', n > 0); });
  const w = $('[data-count-w]'); if (w) w.textContent = ` ${plural(n, 'elementas', 'elementai', 'elementų')}`;
  $$('[data-add]').forEach(b => { const on = memory.includes(b.dataset.add); b.setAttribute('aria-pressed', on); const l = $('[data-label]', b); if (l) l.textContent = on ? 'Įsiminta' : 'Įsiminti'; });
  document.dispatchEvent(new CustomEvent('ab:projektas'));
}
let tt;
export function toast(text, { undo, link } = {}) {
  const el = $('[data-toast]'); clearTimeout(tt); el.classList.remove('bye'); el.innerHTML = `<span>${esc(text)}</span>${undo ? '<button type="button">Atšaukti</button>' : ''}${link ? `<a href="${ROOT}mano-projektas.html">Peržiūrėti</a>` : ''}`; el.hidden = false;
  if (undo) $('button', el).onclick = () => { undo(); hide(); };
  const hide = () => { el.classList.add('bye'); tt = setTimeout(() => { el.hidden = true; }, 220); };
  tt = setTimeout(hide, 6000);
  // kol rodyklė ar fokusas ant pranešimo, jis nedingsta
  const hold = () => clearTimeout(tt), go = () => { clearTimeout(tt); tt = setTimeout(hide, 3000); };
  el.onpointerenter = hold; el.onpointerleave = go; const u = $('button, a', el); if (u) { u.onfocus = hold; u.onblur = go; }
}
export function toggle(key) {
  if (store.has(key)) { const i = store.remove(key); toast(`Pašalinta: ${info(key).title}`, { undo: () => store.insert(key, i) }); }
  else if (store.add(key)) toast(`Įsiminta: ${info(key).title}`, { link: true });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) toggle(b.dataset.add); });
addEventListener('storage', e => { if (e.key === KEY) { read(); sync(); } });
addEventListener('pageshow', e => { if (e.persisted) { read(); sync(); } });
read(); sync();

/* Slinkties užraktas, kai atidarytas langas: juostos vieta lieka, todėl turinys nepašoka */
const lock = on => { const h = document.documentElement; if (on && innerWidth > h.clientWidth) h.style.scrollbarGutter = 'stable'; h.style.overflow = on ? 'hidden' : ''; if (!on) h.style.scrollbarGutter = ''; };

/* ---------- Meniu ---------- */
const menu = $('#meniu');
if (menu) {
  
  $('[data-menu-open]').addEventListener('click', () => { menu.showModal(); lock(true); });
  $('[data-menu-close]').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => { lock(false); $('[data-menu-open]').focus(); });
  menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a')) menu.close(); });
  matchMedia('(min-width: 1180px)').addEventListener('change', e => { if (e.matches && menu.open) menu.close(); });
}

/* ---------- Pradžia: frontas nuslenka ir atidengia kitą baldą ---------- */
const hero = $('[data-hero]');
if (hero) {
  const wide = matchMedia('(min-width: 900px)'); const btns = $$('[data-go]', hero); const link = $('[data-rail-link]', hero); const door = $('.door', hero);
  const bay = id => { const b = $(`[data-bay="${id}"]`, hero); const t = $('template', b); if (t) { b.append(t.content); t.remove(); } return b; };
  let now = 'stalai', turn = 0;
  const ready = b => Promise.race([$('img', b).decode().catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
  const go = async id => {
    if (id === now) return; const my = ++turn; const old = bay(now), nu = bay(id); now = id;
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.go === id));
    const b = btns.find(x => x.dataset.go === id); link.href = DATA.baldas[id].u; link.innerHTML = `<span>${esc(b.textContent)}</span>: ${esc(b.dataset.types)}`;
    // naujas baldas laukia už fronto, toje pusėje, kurią frontas dabar dengia
    const under = wide.matches ? hero.dataset.side : 'r';
    $$('[data-bay]', hero).forEach(x => { if (x !== old && x !== nu) x.hidden = true; });
    old.style.zIndex = 1; nu.dataset.at = under; nu.style.zIndex = 2; nu.style.visibility = 'hidden'; nu.hidden = false;
    await ready(nu); if (my !== turn) { return; }
    nu.style.visibility = '';
    if (wide.matches) {
      hero.dataset.side = under === 'l' ? 'r' : 'l';
      if (!calm()) await Promise.allSettled(door.getAnimations().map(a => a.finished));
    } else if (!calm()) await nu.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 460, easing: 'cubic-bezier(.77,0,.175,1)' }).finished.catch(() => {});
    if (my === turn) { old.hidden = true; nu.classList.add('on'); }
  };
  btns.forEach(b => { b.addEventListener('click', () => go(b.dataset.go)); b.addEventListener('pointerenter', () => bay(b.dataset.go), { once: true }); });
  wide.addEventListener('change', () => { const b = bay(now); b.dataset.at = hero.dataset.side === 'l' ? 'r' : 'l'; });
}

/* ---------- Pradžia: kiek žmonių susės ---------- */
/** Stalviršis iš 15 cm pločio lamelių: kiekviena rodo kitą tos pačios medienos nuotraukos vietą. */
export const topImage = (wood, extra = '') => `<g${extra}>${Array.from({ length: 10 }, (_, i) => `<svg x="20" y="${50 + i * 15}" width="360" height="15.2" viewBox="0 0 360 15.2"><image href="${ROOT}img/mediena-${wood}-800.avif" width="372" height="465" preserveAspectRatio="none" transform="translate(${360 + ((i * 47) % 100)} ${-((i * 97) % 340)}) rotate(90)"/></svg><path d="M20 ${50 + i * 15}H380" stroke="#1f1a1a" stroke-opacity=".2" stroke-width=".5"/>`).join('')}</g>`;
const seat = $('[data-seat]');
if (seat) {
  const input = $('#seat-l'), svg = $('[data-plan]', seat);
  const draw = () => {
    const c = T.normalize({ ...T.DEFAULT, l: +input.value }); const n = T.seats(c);
    svg.innerHTML = T.planSVG(c, null, { img: topImage('azuolas') }) + `<g class="dim">${T.dimsSVG(c)}</g>`;
    $('[data-len]', seat).textContent = `${c.l} cm`; input.setAttribute('aria-valuetext', `${c.l} centimetrų`);
    $('[data-n]', seat).textContent = n; $('[data-nw]', seat).textContent = plural(n, 'vieta', 'vietos', 'vietų'); $('[data-seat-link]', seat).href = `stalo-konfiguratorius.html#${T.encode(c)}`;
  };
  input.addEventListener('input', draw);
  // brėžinys piešiamas tik priartėjus prie jo, kad netrukdytų pirmam ekranui
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); draw(); } }, { rootMargin: '500px' }); io.observe(seat); } else draw();
}

/* ---------- Galerijos filtras ---------- */
const flt = $('[data-filter]');
if (flt) {
  const gal = $('[data-gallery]'), cards = $$('.pc', gal), btns = $$('[data-f]', flt);
  const set = (f, push) => {
    const apply = () => { let n = 0; cards.forEach(c => { c.hidden = !!f && c.dataset.cat !== f; if (!c.hidden) n++; }); gal.classList.toggle('is-f', !!f); $('[data-filter-status]').textContent = `Rodoma: ${n} ${plural(n, 'pavyzdys', 'pavyzdžiai', 'pavyzdžių')}`; };
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    if (push) history.replaceState(null, '', f ? `#${f}` : location.pathname);
    if (push && document.startViewTransition && !calm()) document.startViewTransition(apply); else apply();
  };
  flt.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) set(b.dataset.f, true); });
  const from = () => { const h = location.hash.slice(1); if (btns.some(b => b.dataset.f === h)) set(h, false); };
  from(); addEventListener('hashchange', from);
}

/* ---------- Perėjimas iš galerijos į projektą ---------- */
document.addEventListener('click', e => { const a = e.target.closest('[data-vt]'); if (!a || calm()) return; const i = $('.pc-i, .nx-i', a); if (i) i.style.viewTransitionName = 'cover'; });
if ($('[data-cover]')) $('[data-cover]').style.viewTransitionName = 'cover';
addEventListener('pagehide', () => setTimeout(() => $$('.pc-i, .nx-i').forEach(i => { i.style.viewTransitionName = ''; }), 0));

/* ---------- Nuotraukų langas ---------- */
let lb;
export function openPhotos(list, index, from) {
  if (!lb) {
    lb = document.createElement('dialog'); lb.className = 'lb'; lb.setAttribute('aria-label', 'Nuotraukos peržiūra');
    lb.innerHTML = '<div class="lb-in"><div class="lb-s"><img alt=""></div><div class="lb-b"><p aria-live="polite"></p><button type="button" data-p>Ankstesnė</button><button type="button" data-n>Kita</button><button type="button" data-x>Uždaryti</button></div></div>';
    document.body.append(lb); $('[data-x]', lb).onclick = () => lb.close();
    lb.addEventListener('close', () => { lock(false); lb.from?.focus(); });
    lb.addEventListener('click', e => { if (e.target.classList.contains('lb-s')) lb.close(); });
    let sx = null; lb.addEventListener('pointerdown', e => { sx = e.clientX; }); lb.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 60) lb.step?.(e.clientX < sx ? 1 : -1); sx = null; });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lb.step(1); if (e.key === 'ArrowLeft') lb.step(-1); });
  }
  const img = $('img', lb); img.draggable = false; let i = index;
  const show = () => { const p = list[i]; img.src = p.src; img.alt = p.alt; $('p', lb).textContent = `${p.alt}${list.length > 1 ? ` (${i + 1} iš ${list.length})` : ''}`; };
  lb.step = d => { if (list.length < 2) return; i = (i + d + list.length) % list.length; show(); };
  $('[data-p]', lb).hidden = $('[data-n]', lb).hidden = list.length < 2; $('[data-p]', lb).onclick = () => lb.step(-1); $('[data-n]', lb).onclick = () => lb.step(1);
  lb.from = from; show(); lb.showModal(); $('[data-x]', lb).focus(); lock(true);
  if (from && !calm()) { const a = from.getBoundingClientRect(); img.decode().catch(() => {}).then(() => { const b = img.getBoundingClientRect(); if (!b.width) return; const s = Math.max(.3, Math.min(1, a.width / b.width)); img.animate([{ transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${s})` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' }); }); }
}
const big = p => { const s = $('source', p)?.srcset.split(', ').at(-1).split(' ')[0]; const im = $('img', p); return { src: s ? new URL(s, location.href).href : im.src, alt: im.alt }; };
const grp = $('[data-zoom-group]');
if (grp) { const zs = $$('[data-zoom]', grp); const list = zs.map(z => big($('picture', z))); zs.forEach((z, i) => z.addEventListener('click', () => openPhotos(list, i, z))); }
export { big };
