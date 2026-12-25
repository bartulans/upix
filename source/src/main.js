// upix website — vanilla JS, no runtime dependencies.
import { projects, workSlots, workTile, covers, caseStudies } from './data.js';
import { CP } from './cp-brand.js';
import { EV_BULL } from './ev-brand.js';
import { RT_BRAND } from './rt-brand.js';
import { PW_BRAND } from './pw-brand.js';
import { ACS_PARTS, ACS_BOX } from './acs-brand.js';
import { TK_CUT, TK_TOP, TK_BOT } from './tk-brand.js';
import { NX_MODS_PORT } from './nx-brand.js';
import { OX_STEP, OX_ARROW_AT } from './ox-brand.js';
import { initReel } from './reel.js';
import { SITE, seo, pathOf } from './seo.js';
import { env, IMG, esc, coverImg, coverBox, CX, homeGrid, workListHtml, processHtml, capabilitiesHtml, featuredHtml, renderCase, NV_NET } from './render.js';

const root = document.documentElement;
// the scrollbar's width (0 where it lies over the page): the header keeps that space on every page, so its items stay
// put when a page has no scrollbar (Work, the open menu). Measured again on resize, because zoom changes it
const scrollbar = () => {
  const o = document.createElement('div'); o.style.cssText = 'position:absolute;top:-99px;width:50px;height:50px;overflow:scroll;visibility:hidden';
  const i = o.appendChild(document.createElement('div')); document.body.append(o);
  root.style.setProperty('--sbw', `${+(o.getBoundingClientRect().width - i.getBoundingClientRect().width).toFixed(3)}px`); o.remove();
};
scrollbar(); addEventListener('resize', scrollbar);
root.classList.add('js');
// the page arrives with its own view in place and the other views as inert templates (pages.js): unpack them
document.querySelectorAll('template[data-view]').forEach((t) => t.replaceWith(t.content));
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// one switch for all continuous motion: the "Pause animations" button next to the skip link (seen with keyboard focus);
// reduced motion always wins. Each player re-reads still() on the 'upix:motion' event
const motion = { off: false, still: () => motion.off || reduce.matches };
{
  const b = document.querySelector('.skip-motion'), tell = () => { root.classList.toggle('motion-off', motion.off); document.dispatchEvent(new Event('upix:motion')); };
  b.addEventListener('click', () => { motion.off = !motion.off; b.textContent = `${motion.off ? 'Play' : 'Pause'} animations`; tell(); });
  reduce.addEventListener('change', tell);
}
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const onScroll = (fn) => { let q = false; addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }, { passive: true }); addEventListener('resize', fn); fn(); };

/* ---------- letter roll links ---------- */
document.querySelectorAll('.roll').forEach((a) => {
  const t = a.textContent;
  a.setAttribute('aria-label', t);
  a.innerHTML = [...t].map((c, i) => `<span class="ch" aria-hidden="true" data-c="${esc(c)}" style="transition-delay:${i * 18}ms">${esc(c)}</span>`).join('');
});

/* ---------- menu (below 1200px) ---------- */
{
  const btn = document.querySelector('.menu-toggle');
  const label = btn.querySelector('.menu-label');
  const menu = document.getElementById('menu');
  const links = [...menu.querySelectorAll('a')];
  let open = false;
  const set = (v, focusBack = true) => {
    open = v;
    btn.setAttribute('aria-expanded', String(v));
    label.textContent = v ? 'Close' : 'Menu';
    document.body.classList.toggle('menu-open', v);
    hdTone();
    if (v) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open')));
      document.body.style.overflow = 'hidden';
      setTimeout(() => links[0].focus({ preventScroll: true }), 150);
    } else {
      menu.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => { if (!open) menu.hidden = true; }, reduce.matches ? 0 : 800);
      if (focusBack) btn.focus({ preventScroll: true });
    }
  };
  btn.addEventListener('click', () => set(!open));
  links.forEach((a) => a.addEventListener('click', () => set(false, false)));
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') set(false);
    if (e.key === 'Tab') {
      const f = [btn, ...links];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  addEventListener('resize', () => { if (open && innerWidth >= 1200) set(false, false); });
}

/* ---------- header tone (case studies). Difference blending turns muddy over mid-tones (Minglo pink, Nordix
   photo), so on a case page every header item reads what is under it and takes white or ink: background colours and
   gradients from the computed style, SVG fills, and the pixels of images and video (same-origin, sampled small).
   Transparent pixels fall through to the layer below. It runs on scroll and every 160 ms, so it follows the
   animations too; hysteresis keeps it from flickering. White wins up to luminance .2 (equal contrast with ink is at .18; at .2 white still gives 4.2:1): saturated brand colours read better in white. ---------- */
const hdTone = (() => {
  const hd = document.querySelector('.site-header');
  const cv = document.createElement('canvas');
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const col = (t) => { const m = /rgba?\(([^)]+)\)/.exec(t || ''); if (!m) return null; const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const cache = new Map(), svgImg = new Map();
  const pixels = (src, w, h, draw) => {
    const W = 160, H = Math.max(1, Math.min(900, Math.round(W * h / w)));
    cv.width = W; cv.height = H; cx.clearRect(0, 0, W, H);
    try { draw(W, H); return { W, H, d: cx.getImageData(0, 0, W, H).data }; } catch { return null; }
  };
  const media = (el, r, x0, x1, y, hh = 0) => {
    let src = el, nw, nh, key = null;
    if (el.tagName === 'IMG') { if (!el.complete || !el.naturalWidth) return null; nw = el.naturalWidth; nh = el.naturalHeight; key = el.currentSrc || el.src; }
    else if (el.tagName === 'VIDEO') { if (el.readyState < 2) return null; nw = el.videoWidth; nh = el.videoHeight; }
    else if (el.tagName === 'CANVAS') { nw = el.width; nh = el.height; }
    else { // svg <image>
      const href = el.getAttribute('href'); if (!href) return null;
      let im = svgImg.get(href); if (!im) { im = new Image(); im.src = href; svgImg.set(href, im); }
      if (!im.complete || !im.naturalWidth) return null; src = im; nw = im.naturalWidth; nh = im.naturalHeight; key = href;
    }
    if (!nw || !nh || !r.width || !r.height) return null;
    let d = key && cache.get(key);
    if (!d) { d = pixels(src, nw, nh, (W, H) => cx.drawImage(src, 0, 0, W, H)); if (!d) return null; if (key) cache.set(key, d); }
    const cs = el.tagName === 'image' ? null : getComputedStyle(el);
    const fit = el.tagName === 'CANVAS' ? 'fill' : el.tagName === 'image' ? 'contain' : cs.objectFit;
    let sx = r.width / nw, sy = r.height / nh;
    if (fit === 'cover') sx = sy = Math.max(sx, sy);
    else if (fit === 'contain') sx = sy = Math.min(sx, sy);
    const [px, py] = (cs ? cs.objectPosition : '50% 50%').split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
    const ox = r.left + (r.width - nw * sx) * px, oy = r.top + (r.height - nh * sy) * py;
    // a hero may declare the shade its overlay lays over the photo under the header (--hd-shade, 07 §A15): blend it in
    const sh = col(el.closest?.('.hx') ? getComputedStyle(el.closest('.hx')).getPropertyValue('--hd-shade') : ''), sa = sh ? sh[3] : 0;
    let L = 0, A = 0, n = 0; const ls = [];
    for (let i = 0; i < 18; i++) {
      const x = x0 + (x1 - x0) * ((i % 6) + 0.5) / 6, u = (x - ox) / (nw * sx), v = (y + hh * ((i / 6 | 0) - 1) / 2.5 - oy) / (nh * sy);
      n++; if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
      const k = (Math.floor(v * d.H) * d.W + Math.floor(u * d.W)) * 4, al = d.d[k + 3] / 255;
      const l = sa ? lum(d.d[k] * (1 - sa) + sh[0] * sa, d.d[k + 1] * (1 - sa) + sh[1] * sa, d.d[k + 2] * (1 - sa) + sh[2] * sa) : lum(d.d[k], d.d[k + 1], d.d[k + 2]); L += l * al; A += al; if (al > 0.5) ls.push(l);
    }
    if (A / n < 0.5 || !ls.length) return null;
    // photographs: judge by the brighter and darker parts (15th and 85th percentile), not the average, and return
    // the side that keeps the worse of the two readable
    ls.sort((p, q) => p - q);
    const lo = ls[Math.floor(ls.length * 0.15)], hi = ls[Math.min(ls.length - 1, Math.floor(ls.length * 0.85))];
    return 1.05 / (hi + 0.05) >= (lo + 0.05) / 0.05 ? hi : lo;
  };
  const grad = (bg, r, x, y) => {
    const lg = /^(repeating-)?linear-gradient\((.*)\)$/.exec(bg.split(/,\s*(?=(?:repeating-)?(?:linear|radial|conic)-gradient|url)/)[0]);
    const body = lg ? lg[2] : (/gradient\((.*)\)$/.exec(bg) || [])[1];
    if (!body) return null;
    const stops = [...body.matchAll(/(rgba?\([^)]*\))\s*(-?[\d.]+%)?/g)].map((m) => ({ c: col(m[1]), p: m[2] ? parseFloat(m[2]) / 100 : null }));
    if (!stops.length) return null;
    stops.forEach((s, i) => { if (s.p === null) s.p = stops.length > 1 ? i / (stops.length - 1) : 0; });
    let t = 0.5;
    if (lg) {
      const dir = { 'to top': 0, 'to right': 90, 'to bottom': 180, 'to left': 270 };
      const am = /^\s*(-?[\d.]+)deg/.exec(body), dm = /^\s*(to [a-z]+)/.exec(body);
      const ang = (am ? parseFloat(am[1]) : dm ? dir[dm[1]] ?? 180 : 180) * Math.PI / 180;
      const dx = Math.sin(ang), dy = -Math.cos(ang), len = Math.abs(r.width * dx) + Math.abs(r.height * dy);
      t = ((x - r.left - r.width / 2) * dx + (y - r.top - r.height / 2) * dy) / len + 0.5;
    }
    let a = stops[0], b = stops[stops.length - 1];
    for (let i = 0; i < stops.length - 1; i++) if (t >= stops[i].p && t <= stops[i + 1].p) { a = stops[i]; b = stops[i + 1]; break; }
    const k = b.p > a.p ? Math.min(1, Math.max(0, (t - a.p) / (b.p - a.p))) : t < a.p ? 0 : 1;
    const c = a.c.map((v, i) => v + (b.c[i] - v) * k);
    return c[3] < 0.5 ? null : lum(c[0], c[1], c[2]);
  };
  const SHAPE = /^(path|rect|circle|ellipse|polygon|polyline|line|use|text|tspan)$/;
  const of = (el, x0, x1, y, hh) => {
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity < 0.3) return null;
    const tag = el.tagName;
    if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'image') return media(el, el.getBoundingClientRect(), x0, x1, y, hh);
    if (SHAPE.test(tag)) { const c = col(cs.fill); return c && c[3] * +cs.fillOpacity > 0.5 ? lum(c[0], c[1], c[2]) : null; }
    const c = col(cs.backgroundColor);
    if (c && c[3] > 0.5) return lum(c[0], c[1], c[2]);
    if (cs.backgroundImage.includes('gradient')) return grad(cs.backgroundImage, el.getBoundingClientRect(), (x0 + x1) / 2, y);
    return null;
  };
  const at = (x0, x1, y, hh = 0) => {
    const xm = (x0 + x1) / 2;
    // artwork layers that take no pointer events (and so are not hit-tested) come first: they sit on top
    for (const el of document.querySelectorAll('.view-case:not([hidden]) :is(.cv-x,.hx-over img,.hx-nxx)')) {
      const r = el.getBoundingClientRect();
      if (xm < r.left || xm > r.right || y < r.top || y > r.bottom) continue;
      const v = media(el, r, x0, x1, y, hh); if (v != null) { src = el; return v; }
    }
    for (const el of document.elementsFromPoint(xm, y)) {
      if (hd.contains(el) || el.classList.contains('cursor')) continue;
      const v = of(el, x0, x1, y, hh); if (v != null) { src = el; return v; }
    }
    src = null; return 1;
  };
  let timer = 0, src = null, key = '';
  const run = () => {
    const on = document.body.dataset.route === 'case' && !document.body.classList.contains('menu-open');
    hd.classList.toggle('hd-auto', on);
    if (on && !timer) timer = setInterval(run, 160);
    if (!on) { clearInterval(timer); timer = 0; return; }
    if (hd.classList.contains('is-hidden') || document.hidden) return;
    if (location.pathname !== key) { key = location.pathname; hd.querySelectorAll('[data-tone]').forEach((e) => { delete e.dataset.tone; }); }
    const its = [...hd.querySelectorAll('.brand-logo, .nav a, .menu-toggle')].map((it) => ({ it, r: it.getBoundingClientRect() })).filter((o) => o.r.width);
    its.forEach((o) => { o.L = at(o.r.left, o.r.right, o.r.top + o.r.height / 2, o.r.height); o.src = src; });
    // one field under the whole header (within .08): one tone for every item, so they never split on a flat colour
    const Ls = its.map((o) => o.L), flat = Ls.length && Math.max(...Ls) - Math.min(...Ls) < 0.08, mean = Ls.reduce((s2, v) => s2 + v, 0) / (Ls.length || 1);
    // the nav items over one photo or video: one tone for the row, the one whose weakest item reads best (15% margin
    // before it changes), so Work / Studio / Contact never alternate across a busy picture
    const nav = its.filter((o) => !o.it.closest('.brand')), s0 = nav[0] && nav[0].src;
    let row = null;
    if (!flat && nav.length > 1 && s0 && /^(img|video|canvas|image)$/i.test(s0.tagName) && nav.every((o) => o.src === s0)) {
      const hi = Math.max(...nav.map((o) => o.L)), lo = Math.min(...nav.map((o) => o.L)), w = 1.05 / (hi + 0.05), k = (lo + 0.05) / 0.05, cur = nav[0].it.dataset.tone;
      row = cur === 'l' ? (k > w * 1.15 ? 'd' : 'l') : cur === 'd' ? (w > k * 1.15 ? 'l' : 'd') : (w >= k ? 'l' : 'd');
    }
    its.forEach(({ it, L: L0, src: sr }) => {
      const t = it.closest('.brand') || it, L = flat ? mean : L0, was = flat ? (hd.querySelector('.brand').dataset.tone || t.dataset.tone) : t.dataset.tone;
      const tone = row && t === it ? row : was === 'l' ? (L > 0.225 ? 'd' : 'l') : was === 'd' ? (L < 0.175 ? 'l' : 'd') : (L <= 0.2 ? 'l' : 'd');
      if (t.dataset.tone !== tone) t.dataset.tone = tone;
      if (window.__hdDebug) { t.dataset.l = L.toFixed(3); t.dataset.src = sr ? sr.tagName.toLowerCase() : 'none'; }
    });
  };
  return run;
})();

/* ---------- header: slides away before it reaches the footer, comes back when the reader scrolls up ----------
   Hysteresis keeps it calm: it hides only near the footer while moving down, returns after 16px of upward travel
   or once the footer is well below the header again. Hidden, it is visibility:hidden, so it takes no clicks or focus. */
{
  const hd = document.querySelector('.site-header');
  const foot = document.querySelector('.site-footer');
  let lastY = scrollY, acc = 0, hidden = false, back = false;
  // below 1200px (logo and Menu only) the header also steps aside while the page is read downwards and returns on
  // the way up; back over the page (not at its top), a soft blur sits behind it so it never lies on legible text.
  // The blur is its own layer under the header, so the header's difference blend and tone sampling are unchanged.
  const scrim = document.createElement('div'); scrim.className = 'hd-scrim'; scrim.setAttribute('aria-hidden', 'true'); hd.before(scrim);
  let scr = false;
  const setScrim = (v) => { if (v !== scr) { scr = v; document.body.classList.toggle('hd-scrim-on', v); } };
  // near the footer: is-hidden (no clicks, no focus). Away mid-page on a narrow screen: is-away, out of sight but still
  // in the tab order, and back in view as soon as it receives keyboard focus (styles.css)
  let mode = '';
  const set = (v, away = false) => {
    const m = v ? (away ? 'is-away' : 'is-hidden') : '';
    if (m === mode) return;
    if (mode) hd.classList.remove(mode);
    mode = m; hidden = v; if (m) hd.classList.add(m);
    if (m === 'is-hidden' && hd.contains(document.activeElement)) document.activeElement.blur();
  };
  onScroll(() => {
    hdTone();
    const y = scrollY, dy = y - lastY; lastY = y;
    const hh = hd.offsetHeight, narrow = innerWidth < 1200, away = narrow && y > hh + 40, hasFoot = foot.getClientRects().length > 0;
    document.documentElement.style.setProperty('--hdh', hh + 'px');
    if (document.body.classList.contains('menu-open') || (!hasFoot && !away)) { acc = 0; set(false); setScrim(false); return; } // menu open, or no footer (Work)
    if (dy && Math.sign(dy) !== Math.sign(acc)) acc = 0;
    acc += dy;
    const gap = hasFoot ? foot.getBoundingClientRect().top - hh : Infinity; // distance between the header's bottom and the footer
    if (gap > 160 && !away) { back = false; set(false); }
    else if ((away || gap < 48) && acc > (back ? 24 : 2)) set(true, gap >= 48); // once called back, a few pixels of jitter do not re-hide it
    else if (acc < -16) { if (hidden) back = true; set(false); }
    if (!away) back = false;
    setScrim(away && !hidden);
  });
}

/* ---------- cursor-follow button (work covers) ---------- */
const cursor = (() => {
  const el = document.createElement('div');
  el.className = 'cursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg><use href="#arrow"/></svg><span class="cursor-label"></span>';
  document.body.append(el);
  const lab = el.querySelector('.cursor-label');
  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const loop = () => {
    x += (tx - x) * 0.22; y += (ty - y) * 0.22;
    el.style.setProperty('--x', `${x.toFixed(1)}px`); el.style.setProperty('--y', `${y.toFixed(1)}px`);
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  const attach = (target, text = '') => {
    target.addEventListener('pointerenter', (e) => {
      if (!fine.matches) return;
      x = tx = e.clientX; y = ty = e.clientY; loop();
      lab.textContent = text; el.classList.toggle('has-label', !!text); el.classList.add('on');
    });
    target.addEventListener('pointerleave', () => el.classList.remove('on'));
  };
  addEventListener('scroll', () => { if (el.classList.contains('on')) { const t = document.elementFromPoint(tx, ty); if (!t || !t.closest('.p-link,.wk-card,.cs-live,.st-feat-card')) el.classList.remove('on'); } }, { passive: true });
  return { attach };
})();

/* ---------- hero: full-screen showreel (scenes in reel.js, started at the end of this file) ----------
   The copy fades in once; on scroll the reel moves slower than the page, so the statement slides up over it. */
{
  const hero = document.querySelector('.hero');
  const reel = hero.querySelector('.hero-reel');
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('loaded')));
  hero.querySelector('.hero-down').addEventListener('click', () => {
    const next = document.querySelector('.statement');
    scrollTo({ top: next.getBoundingClientRect().top + scrollY, behavior: reduce.matches ? 'instant' : 'smooth' });
  });
  onScroll(() => {
    // studio descriptor beside the logo: shown while at least half of the hero is still on screen (CSS: home only)
    document.body.classList.toggle('hero-tag', scrollY < (hero.offsetHeight || innerHeight) * 0.5); // hero hidden off home: 0 height
    if (document.body.dataset.route && document.body.dataset.route !== 'home') return;
    const y = Math.min(Math.max(scrollY, 0), hero.offsetHeight);
    reel.style.transform = reduce.matches || !y ? '' : `translate3d(0,${(y * 0.42).toFixed(1)}px,0)`;
  });
}

/* ---------- statement: words fill from grey to ink as the line is read ----------
   Words never move. Before the reader reaches it, the sentence sits in a readable mid grey;
   scrolling carries the ink through it word by word, so the eye is led along the line. */
{
  const el = document.querySelector('[data-read]');
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${esc(w)}</span>`).join(' ');
  const words = [...el.querySelectorAll('.w')];
  const n = words.length;
  onScroll(() => {
    if (reduce.matches) { words.forEach((w) => w.style.setProperty('--a', '1')); return; }
    const r = el.getBoundingClientRect();
    // starts when the heading top reaches 85% of the viewport, complete when its bottom reaches 45%
    const p = clamp01((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.4));
    const f = p * (n + 1.5);
    words.forEach((w, i) => w.style.setProperty('--a', clamp01(f - i).toFixed(3)));
  });
}

// The transparent WebM needs VP9 alpha (Chromium, Firefox); WebKit (Safari, every iOS browser) keeps the still,
// which is the video's first frame in the same place.
const alphaVideo = (() => {
  const ua = navigator.userAgent, webkit = /AppleWebKit/.test(ua) && !/Chrome\/|Chromium\//.test(ua);
  return !webkit && !!document.createElement('video').canPlayType('video/webm; codecs="vp9"');
})();
// one motion layer per placement group; set(host) moves it onto that container (null stops it)
const loopCover = (anim, fmt) => {
  const src = anim?.video || anim?.img?.[fmt];
  if (!src || (anim.video && !alphaVideo)) return null;
  let host = null, el;
  if (anim.video) {
    el = document.createElement('video');
    Object.assign(el, { muted: true, loop: true, playsInline: true, preload: 'auto', disablePictureInPicture: true, className: 'wk-loop wk-video' });
    el.setAttribute('aria-hidden', 'true');
    el.addEventListener('playing', () => host?.classList.add('looping'));
  } else {
    el = new Image(); Object.assign(el, { alt: '', decoding: 'async', draggable: false, className: 'wk-loop' });
  }
  return {
    set(h) {
      if (h === host) return;
      if (host) { host.classList.remove('looping'); el.pause?.(); el.remove(); }
      host = h;
      if (!h) return;
      if (!el.getAttribute('src')) el.src = IMG + src;
      h.insertBefore(el, h.querySelector('.wk-name'));
      el.play?.().catch(() => {});
    },
  };
};
// Looping covers outside the Work canvas: at most one plays, the one most on screen (at least half of it), never
// with reduced motion; hidden routes report nothing on screen. Entrance layers run once, when a third is in view.
const cvLoops = (() => {
  const items = new Map();
  const pick = () => {
    let best = null;
    for (const [el, o] of items) if (!el.isConnected) { o.L.set(null); io.unobserve(el); items.delete(el); }
    if (!motion.still()) for (const o of items.values()) if (o.r >= 0.5 && (!best || o.r > best.r)) best = o;
    for (const o of items.values()) o.L.set(o === best ? o.el : null);
  };
  const io = new IntersectionObserver((es) => { for (const e of es) { const o = items.get(e.target); if (o) o.r = e.isIntersecting ? e.intersectionRatio : 0; } pick(); }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
  const enter = new IntersectionObserver((es) => es.forEach((e) => { if (e.intersectionRatio >= 0.33) { e.target.classList.add('cv-in'); enter.unobserve(e.target); } }), { threshold: [0, 0.33] });
  document.addEventListener('upix:motion', pick);
  return {
    scan(root) {
      root.querySelectorAll('[data-cv-enter]:not(.cv-in)').forEach((el) => enter.observe(el));
      root.querySelectorAll('[data-cv]').forEach((el) => {
        if (items.has(el) || el.closest('.wk-plane')) return;
        const [id, f] = el.dataset.cv.split(':'), L = loopCover(covers[id].anim, f);
        if (L) { items.set(el, { el, L, r: 0 }); io.observe(el); }
      });
      pick();
    },
    enter: (el) => enter.observe(el),
  };
})();

/* ---------- selected work ---------- */
{
  const list = document.querySelector('.work-grid');
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  if (!list.children.length) list.innerHTML = homeGrid();
  list.querySelectorAll('.p-link').forEach((a) => cursor.attach(a, a.dataset.cursor));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  list.querySelectorAll('.project').forEach((el) => io.observe(el));
  cvLoops.scan(list);
  // a slight parallax: every picture drifts inside its frame, and in the grid neighbouring cards scroll at slightly
  // different speeds (LIFT, px at the edges of the screen). Nothing moves on its own, or with reduced motion
  const LIFT = [14, -26, -14, 26], one = matchMedia('(max-width:820px)');
  const cards = [...list.children].map((el, i) => ({ el, m: el.querySelector('.p-media'), lift: LIFT[i % 4], y: 0 }));
  const drift = () => {
    if (document.body.dataset.route !== 'home') return;
    const still = motion.still(), vh = innerHeight;
    const at = cards.map((c) => { const r = c.m.getBoundingClientRect(); return [r.top - c.y, r.height]; }); // read all, then write
    cards.forEach((c, i) => {
      const [top, h] = at[i];
      if (!still && (top > vh + 200 || top + h < -200)) return;
      const p = still ? 0 : Math.max(-1, Math.min(1, (top + h / 2 - vh / 2) / ((vh + h) / 2))); // 1 below, 0 centre, -1 above
      c.y = one.matches ? 0 : p * c.lift;
      c.el.style.setProperty('--cy', `${c.y.toFixed(1)}px`);
      c.m.style.setProperty('--py', `${(-p * h * 0.036).toFixed(1)}px`);
    });
  };
  onScroll(drift);
  document.addEventListener('upix:motion', drift);
}

/* ---------- type band: the two lines slide in opposite directions with the scroll, and rest when the page rests ---------- */
{
  const band = document.querySelector('.band');
  const [a, b] = band.querySelectorAll('.marquee-row');
  onScroll(() => {
    if (reduce.matches) { a.style.transform = b.style.transform = ''; return; }
    const r = band.getBoundingClientRect();
    if (r.bottom < -100 || r.top > innerHeight + 100) return;
    const p = clamp01((innerHeight - r.top) / (innerHeight + r.height)); // 0 entering at the bottom, 1 leaving at the top
    a.style.transform = `translate3d(${(-8 - p * 22).toFixed(2)}%,0,0)`;
    b.style.transform = `translate3d(${(-30 + p * 22).toFixed(2)}%,0,0)`;
  });
}

/* ---------- contact: sentence form ---------- */
{
  const form = document.querySelector('.sentence');
  const status = form.querySelector('.form-status');
  const rules = [
    { el: form.elements.name, err: 'e-name', ok: (v) => v.trim().length > 1 },
    { el: form.elements.type, err: 'e-type', ok: (v) => v !== '' },
    { el: form.elements.email, err: 'e-email', ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) },
  ];
  const check = (r, show) => {
    const good = r.ok(r.el.value);
    if (show || r.el.getAttribute('aria-invalid') === 'true') {
      r.el.setAttribute('aria-invalid', String(!good));
      document.getElementById(r.err).hidden = good;
    }
    return good;
  };
  rules.forEach((r) => {
    r.el.addEventListener('blur', () => { if (r.el.value) check(r, true); });
    r.el.addEventListener('input', () => check(r, false));
    r.el.addEventListener('change', () => check(r, false));
  });
  form.querySelectorAll('select').forEach((sel) => {
    // an option can read differently in the sentence than in the menu (data-say); its value stays the same
    const upd = () => {
      const say = sel.selectedOptions[0]?.dataset.say;
      sel.classList.toggle('empty', sel.value === '');
      if (say) sel.parentNode.dataset.say = say; else delete sel.parentNode.dataset.say;
    };
    sel.addEventListener('change', upd); upd();
  });
  // the answers as one message, in the same sentences as the form: the company, budget and timeline sentences are
  // left out when empty, and the budget 'Not sure yet' reads as a sentence of its own
  const compose = () => {
    const v = (k) => form.elements[k].value.trim(), co = v('company'), bu = v('budget'), ti = v('timeline'), msg = v('message');
    return [
      `Hi upix, I’m ${v('name')}${co ? ` from ${co}` : ''}.`,
      `I’m looking for ${v('type')}.`,
      msg,
      [bu && (bu === 'Not sure yet' ? 'I haven’t set a budget yet.' : `My budget is ${bu[0].toLowerCase()}${bu.slice(1)}.`), ti && `I’d like to start ${ti}.`].filter(Boolean).join(' '),
      `You can reach me at ${v('email')}.`,
    ].filter(Boolean).join('\n\n');
  };
  const send = form.querySelector('button[type="submit"]'), sendLabel = send.querySelector('span');
  const say = (html) => { status.innerHTML = html; status.hidden = false; status.focus(); };
  // whatever goes wrong, the answers stay in the form and the email link carries them
  const mail = () => `<a href="mailto:hello@upix.rs?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(compose())}">hello@upix.rs</a>`;
  const failed = (limit) => say(limit
    ? `<strong>Your message hasn’t been sent.</strong>We’ve received too many messages in a short time. Please try again later, or email us at ${mail()}.`
    : `<strong>Your message hasn’t been sent.</strong>Your answers are still here. Please copy them into an email to ${mail()}.`);
  // for the server's spam check: how long the form has been in use
  let t0 = 0, busy = false;
  ['focusin', 'input'].forEach((t) => form.addEventListener(t, () => { t0 ||= performance.now(); }));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const bad = rules.filter((r) => !check(r, true));
    if (bad.length) { bad[0].el.focus(); status.hidden = true; return; }
    const data = new FormData(form), used = Math.round(performance.now() - (t0 || performance.now())), label = sendLabel.textContent, stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
    busy = true; status.hidden = true; send.setAttribute('aria-busy', 'true'); sendLabel.textContent = 'Sending…';
    let res = null, out = null;
    try {
      // the server drops anything sent within 3 seconds as spam: a visitor whose browser filled the form in waits that long
      if (used < 3200) await new Promise((r) => setTimeout(r, 3200 - used));
      data.set('elapsed', String(Math.max(used, 3200)));
      res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: stop.signal });
      out = await res.json();
    } catch { /* offline, timed out, or no endpoint (preview): the fallback below */ }
    clearTimeout(timer);
    busy = false; send.removeAttribute('aria-busy'); sendLabel.textContent = label;
    if (res?.ok && out?.ok === true) {
      const to = form.elements.email.value.trim();
      form.reset(); t0 = 0;
      form.querySelectorAll('select').forEach((s) => s.dispatchEvent(new Event('change')));
      say(`<strong>Thanks for reaching out.</strong>We’ll get back to you at ${esc(to)}.`);
      return;
    }
    const wrong = out?.error === 'validation' ? rules.filter((r) => (out.fields || []).includes(r.el.name)) : [];
    if (wrong.length) { wrong.forEach((r) => { r.el.setAttribute('aria-invalid', 'true'); document.getElementById(r.err).hidden = false; }); wrong[0].el.focus(); return; }
    failed(res?.status === 429);
  });
}

/* ---------- work page ---------- */
// Desktop: an endless canvas. The curated tile (one cover per project) repeats in every direction; only the copies
// that touch the viewport exist in the DOM, recycled from a small per-card pool, so the page does the same work
// however far the visitor travels. Motion is time-based (frame-rate independent): drag follows the pointer,
// release continues with the measured velocity and exponential friction; wheel and keys move a target that the
// canvas eases towards. Every project keeps one focusable card at all times for keyboard users.
const work = (() => {
  const view = document.querySelector('.view-work');
  const stage = view.querySelector('.wk-stage');
  const plane = view.querySelector('.wk-plane');
  const list = view.querySelector('.wk-list');
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const letters = (t) => [...t].map((c, i) => `<span class="ch" style="transition-delay:${i * 22}ms">${esc(c)}</span>`).join('');
  const SIZE = { p: [380, 507], l: [500, 375] }, FMT = { p: 'port', l: 'land' };
  const [TW, TH] = workTile;
  const MARGIN = 120; // render copies this far outside the viewport

  // one HTML template per card; copies are cloned from it on demand
  const tpl = workSlots.map((s, i) => {
    const p = byId[s.id], fmt = FMT[s.shape], box = coverBox(s.id, fmt);
    const img = coverImg(s.id, fmt, `${SIZE[s.shape][0]}px`).replaceAll('loading="lazy" ', '');
    const name = `<span class="wk-name" aria-hidden="true">${letters(p.name)}</span>`;
    const label = `${p.name}, ${p.sector}`;
    return `<li class="wk-item" data-i="${i}">${p.case
      ? `<a class="wk-card ${s.shape}" href="${p.case}" aria-label="${esc(label)} (view case study)" data-cursor="" draggable="false"${box.attr}${box.style ? ` style="${box.style}"` : ''}>${img}${name}</a>`
      : `<div class="wk-card ${s.shape}" tabindex="0" role="img" aria-label="${esc(label)} (case study coming soon)" data-cursor="Soon">${img}${name}</div>`}</li>`;
  });
  const pool = workSlots.map(() => ({ live: new Map(), free: [] }));
  let made = 0;
  const make = (i) => {
    const t = document.createElement('template'); t.innerHTML = tpl[i];
    const el = t.content.firstElementChild, card = el.firstElementChild;
    cursor.attach(card, card.dataset.cursor);
    if (card.hasAttribute('data-cv-enter')) cvLoops.enter(card);
    card.addEventListener('click', (e) => { if (moved > 6) e.preventDefault(); });
    plane.append(el); made++;
    return el;
  };

  // tablet / mobile list
  if (!list.children.length) list.innerHTML = workListHtml();

  // state: o = rendered offset, t = target offset, v = release velocity (px/ms)
  let ox = 0, oy = 0, tx = 0, ty = 0, vx = 0, vy = 0, raf = 0, last = 0, active = false, moved = 0, dragging = false, moving = false;
  const desktop = () => innerWidth >= 1200;

  const render = () => {
    const vw = innerWidth, vh = innerHeight;
    // keep numbers small without changing what is on screen: shift whole tiles and the copy keys with them
    const kx = Math.trunc(ox / (TW * 50)) * 50, ky = Math.trunc(oy / (TH * 50)) * 50;
    if (kx || ky) {
      ox -= kx * TW; tx -= kx * TW; oy -= ky * TH; ty -= ky * TH;
      for (const P of pool) P.live = new Map([...P.live].map(([k, el]) => { const [m, n] = k.split(',').map(Number); return [`${m + kx},${n + ky}`, el]; }));
    }
    workSlots.forEach((s, i) => {
      const [w, h] = SIZE[s.shape], P = pool[i], need = [];
      const m0 = Math.ceil((-MARGIN - w - s.x - ox) / TW), m1 = Math.floor((vw + MARGIN - s.x - ox) / TW);
      const n0 = Math.ceil((-MARGIN - h - s.y - oy) / TH), n1 = Math.floor((vh + MARGIN - s.y - oy) / TH);
      for (let m = m0; m <= m1; m++) for (let n = n0; n <= n1; n++) need.push([m, n]);
      // nothing on screen: keep the nearest copy (off screen) so the project stays reachable by keyboard
      if (!need.length) need.push([Math.round((vw / 2 - s.x - w / 2 - ox) / TW), Math.round((vh / 2 - s.y - h / 2 - oy) / TH)]);
      const keys = new Set(need.map(([m, n]) => `${m},${n}`));
      for (const [k, el] of P.live) if (!keys.has(k)) { P.live.delete(k); el.hidden = true; P.free.push(el); }
      for (const [m, n] of need) {
        const k = `${m},${n}`;
        let el = P.live.get(k);
        if (!el) { el = P.free.pop() || make(i); el.hidden = false; P.live.set(k, el); }
        el.style.transform = `translate3d(${(s.x + m * TW + ox).toFixed(1)}px,${(s.y + n * TH + oy).toFixed(1)}px,0)`;
      }
    });
    pickLoop();
  };

  // looping covers: at most one plays, on the visible copy (at least a third on screen) nearest the centre
  const loops = workSlots.map((s) => loopCover(covers[s.id].anim, FMT[s.shape]));
  const pickLoop = () => {
    const vw = innerWidth, vh = innerHeight;
    let best = null, bd = Infinity;
    if (active && desktop() && !motion.still()) workSlots.forEach((s, i) => {
      if (!loops[i]) return;
      const [w, h] = SIZE[s.shape];
      for (const [k, el] of pool[i].live) {
        const [m, n] = k.split(',').map(Number), x = s.x + m * TW + ox, y = s.y + n * TH + oy;
        const seen = Math.max(0, Math.min(x + w, vw) - Math.max(x, 0)) * Math.max(0, Math.min(y + h, vh) - Math.max(y, 0));
        const d = Math.hypot(x + w / 2 - vw / 2, y + h / 2 - vh / 2);
        if (seen > w * h / 3 && d < bd) { bd = d; best = [i, el.firstElementChild]; }
      }
    });
    loops.forEach((L, i) => L && L.set(best && best[0] === i ? best[1] : null));
  };

  // list: the shared manager (cvLoops) plays its looping entries, by how much of each is on screen
  cvLoops.scan(list);
  document.addEventListener('upix:motion', () => { if (active) render(); });

  const setMoving = (v) => { if (v !== moving) { moving = v; stage.classList.toggle('moving', v); } };
  const frame = (now) => {
    const dt = Math.min(64, Math.max(1, now - (last || now - 16.7))); last = now;
    if (reduce.matches) { ox = tx; oy = ty; vx = vy = 0; }
    else {
      if (!dragging && (vx || vy)) {
        tx += vx * dt; ty += vy * dt;
        const f = Math.exp(-dt / 325); vx *= f; vy *= f;
        if (Math.hypot(vx, vy) < 0.02) vx = vy = 0;
      }
      const k = 1 - Math.exp(-dt / (dragging ? 24 : 70));
      ox += (tx - ox) * k; oy += (ty - oy) * k;
    }
    const settled = !dragging && !vx && !vy && Math.abs(tx - ox) < 0.15 && Math.abs(ty - oy) < 0.15;
    if (settled) { ox = tx; oy = ty; }
    render();
    setMoving(dragging || !settled);
    raf = settled || !active ? 0 : requestAnimationFrame(frame);
  };
  const kick = () => { if (active && !raf) { last = 0; raf = requestAnimationFrame(frame); } };
  const reset = () => { tx = ox = 260 + (innerWidth - 1440) / 2; ty = oy = -240 + (innerHeight - 900) / 2; vx = vy = 0; render(); };

  // wheel / trackpad (the device supplies its own momentum)
  stage.addEventListener('wheel', (e) => {
    if (!desktop()) return;
    e.preventDefault();
    const m = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
    vx = vy = 0; tx -= e.deltaX * m; ty -= e.deltaY * m; kick();
  }, { passive: false });

  // drag with inertia: velocity from the last 100 ms of movement, nothing if the pointer stopped before release
  let down = null, hist = [];
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('pointerdown', (e) => {
    if (!desktop() || e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY, id: e.pointerId }; moved = 0; vx = vy = 0; hist = [[performance.now(), e.clientX, e.clientY]];
  });
  const up = () => {
    if (!down) return;
    down = null; dragging = false; stage.classList.remove('dragging');
    const now = performance.now(), h = hist.filter(([t]) => now - t < 100);
    if (!reduce.matches && h.length > 1 && now - h[h.length - 1][0] < 60) {
      const [t0, x0, y0] = h[0], [t1, x1, y1] = h[h.length - 1], d = Math.max(32, t1 - t0);
      vx = (x1 - x0) / d; vy = (y1 - y0) / d;
      const sp = Math.hypot(vx, vy); if (sp > 2.5) { vx *= 2.5 / sp; vy *= 2.5 / sp; }
    }
    hist = []; kick();
    setTimeout(() => { moved = 0; }, 0);
  };
  addEventListener('pointermove', (e) => {
    if (!down || e.pointerId !== down.id) return;
    if (e.buttons === 0) { up(); return; } // the release happened outside the window
    const pts = e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e];
    const lx = hist.length ? hist[hist.length - 1][1] : down.x, ly = hist.length ? hist[hist.length - 1][2] : down.y;
    const p = pts[pts.length - 1];
    moved = Math.max(moved, Math.hypot(p.clientX - down.x, p.clientY - down.y));
    if (moved > 6 && !dragging) { dragging = true; stage.classList.add('dragging'); stage.setPointerCapture?.(e.pointerId); }
    tx += p.clientX - lx; ty += p.clientY - ly;
    hist.push([performance.now(), p.clientX, p.clientY]); if (hist.length > 24) hist.splice(0, hist.length - 24);
    kick();
  });
  addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('blur', up);

  // keyboard
  stage.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 400 : 160;
    const d = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
    if (d && e.target === stage) { e.preventDefault(); vx = vy = 0; tx += d[0]; ty += d[1]; kick(); }
  });
  // keyboard focus brings the card to the centre; a mouse press on a card must not move the canvas
  plane.addEventListener('focusin', (e) => {
    const a = e.target.closest('.wk-card'); if (!a || !desktop() || !a.matches(':focus-visible')) return;
    stage.scrollLeft = 0; stage.scrollTop = 0;
    const r = a.getBoundingClientRect();
    vx = vy = 0; tx += innerWidth / 2 - (r.left + r.width / 2); ty += innerHeight / 2 - (r.top + r.height / 2); kick();
  });
  // focusing a card that sits outside the stage makes the browser scroll the clipped stage; the canvas moves instead
  stage.addEventListener('scroll', () => { stage.scrollLeft = 0; stage.scrollTop = 0; });
  addEventListener('resize', () => { if (active) render(); });

  return {
    // p: a position saved for this history entry (Back / Forward), so the canvas reopens where it was left
    show(p) { active = true; if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) { tx = ox = p.x; ty = oy = p.y; vx = vy = 0; render(); } else reset(); },
    pos: () => ({ x: Math.round(tx), y: Math.round(ty) }),
    hide() { active = false; cancelAnimationFrame(raf); raf = 0; down = null; dragging = false; setMoving(false); pickLoop(); },
    stats: () => ({ loops: [...document.querySelectorAll('.wk-loop')].map((e) => [e.closest('.wk-item')?.dataset.i ?? 'list', e.tagName, e.paused ?? '-']), made, live: pool.reduce((a, P) => a + P.live.size, 0), free: pool.reduce((a, P) => a + P.free.length, 0), ox, oy }),
  };
})();


/* ---------- case study: data-driven template (one renderer for every future case study) ---------- */
const caseView = (() => {
  const el = document.querySelector('.view-case .cs');
  let cs = null, hero = null, io = null, lio = null, vnear = null, vseen = null;
  // ---- duo video: sources attach within one viewport of the screen, plays only on screen, the still shows when paused ----
  const duoSync = (fig) => {
    const paused = motion.still();
    fig.querySelectorAll('.cs-media').forEach((box) => {
      const v = box.querySelector('video'), im = box.querySelector('img');
      if (!v) { const src = paused ? im.dataset.still : im.dataset.anim; if (im.getAttribute('src') !== src) im.src = src; return; }
      if (paused) { v.pause(); v.classList.remove('on'); if (v.currentTime) v.currentTime = 0; return; }
      if (!fig.dataset.near) return;
      if (!v.firstElementChild) duoLoad(fig, v);
      if (!fig.dataset.on) { v.pause(); return; }
      v.play().catch((e) => { if (e.name === 'NotAllowedError' && v.isConnected) fig.addEventListener('click', () => duoSync(fig), { once: true }); }); // low-power mode: the still stays, a tap starts it
    });
  };
  const duoLoad = (fig, v) => {
    // no source can play: back to the animated WebP
    const fail = () => { if (!v.isConnected) return; v.remove(); duoSync(fig); };
    const source = (src, type) => { const s = document.createElement('source'); s.src = src; s.type = type; return s; };
    const mp4 = source(v.dataset.mp4, 'video/mp4');
    mp4.addEventListener('error', fail); v.addEventListener('error', fail);
    v.addEventListener('playing', () => { if (!motion.still()) v.classList.add('on'); });
    v.preload = 'auto';
    v.append(source(v.dataset.webm, 'video/webm; codecs="av01.0.08M.08"'), mp4);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) el.querySelectorAll('.cs-duo[data-on]').forEach(duoSync); });
  document.addEventListener('upix:motion', () => {
    el.querySelectorAll('.cs-duo').forEach(duoSync);
    el.querySelectorAll('[data-loop]').forEach((fig) => { fig.classList.toggle('paused', motion.still()); syncLoop(fig); });
  });
  const fades = new Map();
  const fadeTick = (fig) => {
    const s = [...fig.querySelectorAll('.cs-fade-s')], i = s.findIndex((n) => n.classList.contains('on')), n = (i + 1) % s.length;
    s[i].classList.remove('on'); s[i].setAttribute('aria-hidden', 'true'); s[n].classList.add('on'); s[n].removeAttribute('aria-hidden');
  };
  // ---- flap board: each card flips to the next post of its own set like a split-flap display ----
  const pick = (el) => { const l = JSON.parse(el.dataset.set), i = (+el.dataset.i + 1) % l.length; el.dataset.i = i; return l[i]; };
  const layer = (base, it, cls) => { const im = new Image(); im.className = cls; im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.sizes = base.sizes; im.srcset = it.ss; im.src = it.s; return im; };
  const swap = async (base, it) => { base.srcset = it.ss; base.src = it.s; base.alt = it.a; try { await base.decode(); } catch (e) { /* shown on load */ } };
  const flip = async (card) => {
    if (card.dataset.busy) return; card.dataset.busy = '1';
    const base = card.querySelector('img'), it = pick(card);
    const top = layer(base, it, 'fl-top'), bot = layer(base, it, 'fl-bot'), flap = base.cloneNode();
    flap.className = 'fl-flap'; flap.alt = ''; flap.setAttribute('aria-hidden', 'true'); flap.removeAttribute('loading');
    try { await Promise.all([top.decode(), bot.decode()]); } catch (e) { /* flip anyway */ }
    card.append(top, flap, bot); card.classList.add('fl-on');
    await flap.animate([{ transform: 'rotateX(0deg)', filter: 'brightness(1)' }, { transform: 'rotateX(-90deg)', filter: 'brightness(.5)' }], { duration: 260, easing: 'cubic-bezier(.55,0,.85,.36)', fill: 'forwards' }).finished;
    flap.remove();
    await bot.animate([{ transform: 'rotateX(90deg)', filter: 'brightness(.55)' }, { transform: 'rotateX(-7deg)', filter: 'brightness(1)', offset: 0.72 }, { transform: 'rotateX(2deg)', offset: 0.88 }, { transform: 'rotateX(0deg)', filter: 'brightness(1)' }], { duration: 520, easing: 'cubic-bezier(.2,.6,.35,1)', fill: 'forwards' }).finished;
    await swap(base, it);
    top.remove(); bot.remove(); card.classList.remove('fl-on'); delete card.dataset.busy;
  };
  // ---- circular reveal: the next post opens from its own yellow circle, traced by a yellow ring ----
  // transform-only (composited): a round window scales up while the image inside is counter-scaled,
  // sampled from one easing curve so both stay in step frame by frame
  const bez = (x1, y1, x2, y2) => (t) => {
    let u = t; for (let k = 0; k < 8; k++) { const x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3 - t, d = 3 * (1 - u) ** 2 * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2); if (Math.abs(x) < 1e-5 || !d) break; u = Math.min(1, Math.max(0, u - x / d)); }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3;
  };
  const irisEase = bez(0.66, 0, 0.2, 1), zoomEase = bez(0.16, 1, 0.3, 1);
  const iris = async (slot) => {
    if (slot.dataset.busy) return; slot.dataset.busy = '1';
    const base = slot.querySelector('img'), it = pick(slot);
    const im = layer(base, it, '');
    try { await im.decode(); } catch (e) { /* reveal anyway */ }
    const r = slot.getBoundingClientRect(), o = it.o || [50, 50], x = o[0] / 100 * r.width, y = o[1] / 100 * r.height;
    const R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + 8;
    const win = document.createElement('div'); win.className = 'ir-next'; win.setAttribute('aria-hidden', 'true');
    Object.assign(win.style, { left: `${x - R}px`, top: `${y - R}px`, width: `${2 * R}px`, height: `${2 * R}px` });
    Object.assign(im.style, { left: `${R - x}px`, top: `${R - y}px`, width: `${r.width}px`, height: `${r.height}px`, transformOrigin: `${x}px ${y}px` });
    win.append(im);
    const ring = document.createElement('span'); ring.className = 'ir-ring';
    Object.assign(ring.style, { left: `${x - R}px`, top: `${y - R}px`, width: `${2 * R}px`, height: `${2 * R}px` });
    slot.append(win, ring);
    const N = 36, D = 1300, Z = 1700, wk = [], ik = [], rk = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, sc = Math.max(irisEase(t), 0.002), z = 1.12 - 0.12 * zoomEase(Math.min(1, t * D / Z));
      wk.push({ transform: `scale(${sc})` }); ik.push({ transform: `scale(${z / sc})` });
      rk.push({ transform: `scale(${sc})`, opacity: t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3 });
    }
    const opt = { duration: D, easing: 'linear', fill: 'forwards' };
    const done = win.animate(wk, opt).finished; im.animate(ik, opt); ring.animate(rk, opt);
    await done;
    await swap(base, it);
    win.remove(); ring.remove(); delete slot.dataset.busy;
  };
  // one timer set per running figure; nothing is scheduled while a figure is paused or outside the middle band
  const seqs = new Map();
  const SEQ = { flap: { sel: '.cs-fl-card', fn: flip, every: 4600, step: 190 }, iris: { sel: '.cs-ir-slot', fn: iris, every: 5400, step: 1500 } };
  const seqStop = (fig) => { const q = seqs.get(fig); if (!q) return; clearInterval(q.iv); clearTimeout(q.t0); q.ts.forEach(clearTimeout); seqs.delete(fig); };
  const seqStart = (fig, kind) => {
    const c = SEQ[kind], els = [...fig.querySelectorAll(c.sel)], q = { ts: [] };
    const cycle = () => { q.ts = els.map((el, k) => setTimeout(() => c.fn(el), k * c.step)); };
    q.t0 = setTimeout(() => { cycle(); q.iv = setInterval(cycle, c.every); }, 900);
    seqs.set(fig, q);
  };
  const syncLoop = (fig) => {
    const go = fig.classList.contains('run') && !fig.classList.contains('paused');
    const kind = fig.hasAttribute('data-flap') ? 'flap' : fig.hasAttribute('data-iris') ? 'iris' : null;
    if (kind) { if (go && !seqs.has(fig)) seqStart(fig, kind); if (!go) seqStop(fig); return; }
    if (!fig.hasAttribute('data-fade')) return;
    if (go && !fades.has(fig)) fades.set(fig, setInterval(() => fadeTick(fig), 4200));
    if (!go && fades.has(fig)) { clearInterval(fades.get(fig)); fades.delete(fig); }
  };
  const render = (id) => {
    cs = caseStudies[id];
    Object.assign(env, { reduce: reduce.matches, alphaVideo, vw: innerWidth, dpr: devicePixelRatio || 1 });
    renderCase(el, id);
    el.querySelectorAll('.cs-back .roll').forEach((a) => {
      const t = a.textContent; a.setAttribute('aria-label', t);
      a.innerHTML = [...t].map((c, i) => `<span class="ch" aria-hidden="true" data-c="${esc(c)}" style="transition-delay:${i * 18}ms">${esc(c)}</span>`).join('');
    });
    hero = null;
    cvLoops.scan(el);
    el.querySelectorAll('[data-cxp]').forEach((d) => CX.set(d.querySelector('svg'), +d.dataset.cxp));
    vnear?.disconnect(); vseen?.disconnect();
    vnear = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.dataset.near = '1'; vnear.unobserve(e.target); duoSync(e.target); } }), { rootMargin: '100% 0px' });
    vseen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.dataset.on = '1'; else delete e.target.dataset.on; duoSync(e.target); }));
    el.querySelectorAll('.cs-duo').forEach((fig) => {
      const vids = fig.querySelectorAll('video'); if (!vids.length) return;
      vids.forEach((v) => { v.muted = true; });
      vnear.observe(fig); vseen.observe(fig);
    });
    // loops run only while the block crosses the middle band of the viewport,
    // so two loops are never moving on screen at the same time
    fades.forEach((t) => clearInterval(t)); fades.clear();
    [...seqs.keys()].forEach(seqStop);
    lio?.disconnect();
    lio = new IntersectionObserver((es) => es.forEach((e) => { e.target.classList.toggle('run', e.isIntersecting); syncLoop(e.target); }), { rootMargin: '-30% 0px -30% 0px' });
    el.querySelectorAll('[data-loop]').forEach((fig) => { fig.classList.toggle('paused', motion.still()); lio.observe(fig); });
    io?.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    // AERO logo (M1, 07 §A15): the wing locks into the R only once the wing itself is on screen. The figure is taller
    // than most screens, so the plain reveal fired while the wing was still below the fold and the motion played unseen
    const wings = [...el.querySelectorAll('.cs-vec')].filter((f) => f.querySelector('.ae-wing'));
    const wio = new IntersectionObserver((es) => es.forEach((e) => {
      const w = [...e.target.querySelectorAll('.ae-wing')].find((p) => p.getBoundingClientRect().width > 0);
      const r = w?.getBoundingClientRect();
      if (!r || (r.bottom < innerHeight * 0.85 && r.top > 0)) { e.target.classList.add('wing'); wio.unobserve(e.target); }
    }), { threshold: Array.from({ length: 21 }, (_, k) => k / 20) });
    wings.forEach((n) => wio.observe(n));
    el.querySelectorAll('[data-rv],[data-words]').forEach((n) => io.observe(n));
    requestAnimationFrame(() => { el.querySelector('.cs-hero').classList.add('in'); fx(); });
  };
  el.addEventListener('input', (e) => {
    const r = e.target.closest('.cs-cmp-r'); if (!r) return;
    r.parentNode.style.setProperty('--p', `${r.value}%`);
    r.setAttribute('aria-valuetext', `Before ${r.value}%, after ${100 - r.value}%`);
  });
  // scroll-linked depth (Rentimo, reusable): brand ring revolves into place once (keeps its furthest progress),
  // comp layers move at different depths, the drift render slides along its perspective. Off for reduced motion.
  const fx = () => {
    const vh = innerHeight, off = reduce.matches;
    el.querySelectorAll('[data-ring]').forEach((f) => {
      const r = f.getBoundingClientRect();
      if (off) { f.style.setProperty('--ring', 1); return; }
      const p = Math.min(1, Math.max(0, (vh - r.top) / ((vh + r.height) / 2)));
      if (p > (+f.dataset.rp || 0)) { f.dataset.rp = p; f.style.setProperty('--ring', p.toFixed(4)); }
    });
    const big = innerWidth > 820;
    el.querySelectorAll('[data-par]').forEach((l) => {
      const r = l.parentNode.getBoundingClientRect();
      if (off || !big || r.bottom < -200 || r.top > vh + 200) { if (off || !big) l.style.transform = ''; return; }
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      l.style.transform = `translate3d(0,${(p * l.dataset.par).toFixed(1)}px,0)`;
    });
    el.querySelectorAll('[data-drift] .cs-drift-in').forEach((d) => {
      const r = d.parentNode.getBoundingClientRect();
      if (off) { d.style.transform = 'none'; return; }
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)));
      // up and to the right as the page scrolls, along the ~30 degree rise of the screens
      const x = -p * 1.5, y = p * 0.866 * r.width / r.height;
      d.style.transform = `translate3d(${x.toFixed(3)}%,${y.toFixed(3)}%,0) scale(1.05)`;
    });
    // sticky scrubbed blocks: progress = how far the block has scrolled past the top, over its extra height.
    // lead (in screens): the sequence starts that much earlier, while the block scrolls in, so a block whose opening
    // frame would be an empty field (Nordix, Equation, NAP Privé, OceanX, AERO) is already drawing when it fills the screen
    const LEAD = 0.7;
    const prog = (f, lead = 0) => { const r = (f.querySelector('.cs-trk') || f).getBoundingClientRect(), L = lead * vh; return { r, p: clamp01((L - r.top) / Math.max(1, r.height - vh + L)), vis: r.bottom > -50 && r.top < vh + 50 }; };
    el.querySelectorAll('[data-cx]').forEach((f) => {
      const { p, vis } = prog(f); if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const st = f.querySelector(innerWidth <= 700 ? '.cs-cx-stage.t svg' : '.cs-cx-stage.w svg'), i = CX.set(st, p);
      f.querySelectorAll('.cs-cx-steps li').forEach((li, k) => li.classList.toggle('on', k === i));
    });
    el.querySelectorAll('[data-scr]').forEach((f) => {
      const page = f.querySelector('.cs-scr-page'), win = page.parentNode;
      if (f.classList.contains('static')) return;
      const { p, vis } = prog(f); if (!vis) return;
      const st = page.dataset.stops.split(',').map(Number), max = +page.getAttribute('height') - +page.getAttribute('width') * win.offsetHeight / Math.max(1, win.offsetWidth);
      const stops = [...st, max], n = stops.length - 1, span = 0.94 / n, t = Math.max(0, p - 0.03) / span, k = Math.min(n - 1, Math.floor(t)), q = Math.min(1, t - k);
      // each leg: hold 35%, then move with a natural ease
      const e = q < 0.35 ? 0 : (x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2))((q - 0.35) / 0.65);
      const off = t >= n ? max : stops[k] + (stops[k + 1] - stops[k]) * e;
      page.style.transform = `translate3d(0,${(-off / +page.getAttribute('height') * 100).toFixed(4)}%,0)`;
    });
    // Minglo website: two cards slide up over the first (.08-.4 and .5-.82); on phones the page scrolls instead
    el.querySelectorAll('[data-st]').forEach((f) => {
      if (f.classList.contains('static')) return;
      const { p, vis } = prog(f); if (!vis) return;
      const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
      if (innerWidth > 700) f.querySelectorAll('.cs-st-up').forEach((u, i) => { u.style.transform = `translate3d(0,${((1 - io(clamp01((p - [0.08, 0.5][i]) / 0.32))) * 100).toFixed(3)}%,0)`; });
      else { const mp = f.querySelector('.cs-st-mp'), H = mp.offsetHeight - mp.parentNode.clientHeight; mp.style.transform = `translate3d(0,${(-clamp01((p - 0.05) / 0.9) * H).toFixed(1)}px,0)`; }
    });
    el.querySelectorAll('[data-ph]').forEach((f) => {
      if (f.classList.contains('static')) return;
      const { p, vis } = prog(f); if (!vis) return;
      const ims = f.querySelectorAll('.cs-ph-s img'), n = ims.length;
      ims.forEach((im, i) => {
        const a = 0.04 + i * (0.92 / n), q = clamp01((p - a) / (0.92 / n * 0.82)), e = q < 0.5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
        const W = +im.getAttribute('width') / n, max = +im.dataset.h - W * 780 / 360;
        im.style.transform = `translate3d(0,${(-e * max / +im.getAttribute('height') * 100).toFixed(4)}%,0)`;
        im.parentNode.parentNode.classList.toggle('on', p > a - 0.02 && p < a + 0.92 / n);
      });
    });
    // AERO pattern: 0-.32 lattice lines draw, .3-.52 dark plane wipes up along the cut, .48-.98 modules settle in order
    el.querySelectorAll('[data-lat]').forEach((f) => {
      const svg = f.querySelector('svg'), narrow = innerWidth <= 700, vbw = narrow ? 980 : 1920;
      svg.setAttribute('viewBox', narrow ? '470 0 980 1080' : '0 0 1920 1080');
      // the lattice keeps one line weight on screen (2 px), so on a scaled-down stage it does not fade to nothing
      const lw = Math.max(1.5, 2 / Math.max(0.05, (svg.getBoundingClientRect().width || vbw) / vbw)).toFixed(2);
      if (f.dataset.lw !== lw) { f.dataset.lw = lw; svg.querySelectorAll('.l-ln').forEach((ln) => ln.setAttribute('stroke-width', lw)); }
      if (!f.$lat) {
        const mods = [...svg.querySelectorAll('.l-m')].map((m) => { const bb = m.getBBox(); return { m, c: bb.x + bb.width / 2 - (bb.y + bb.height / 2) * 0.58 }; }).sort((a, b) => a.c - b.c).map((o) => o.m);
        f.$lat = { lines: [...svg.querySelectorAll('.l-ln')], dk: [...svg.querySelectorAll('.l-dk')], pl: svg.querySelector('.l-pl'), mods, steps: [...f.querySelectorAll('.cs-lat-steps li')] };
      }
      const L = f.$lat;
      const { p, vis } = off || f.classList.contains('static') ? { p: 1, vis: true } : prog(f, 0.4);
      if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), sg = (a, b) => clamp01((p - a) / (b - a));
      L.lines.forEach((ln, k) => { ln.style.strokeDashoffset = (1 - e3(sg(0.02 + k * 0.012, 0.22 + k * 0.012))).toFixed(4); });
      const w = e3(sg(0.3, 0.52)), d = (1 - w) * 900;
      L.pl.setAttribute('transform', `translate(${(d * 0.5).toFixed(1)} ${(d * 0.866).toFixed(1)})`);
      L.dk.forEach((h) => { h.style.opacity = sg(0.42, 0.56).toFixed(3); });
      const n = L.mods.length;
      L.mods.forEach((m, k) => {
        const q = e3(sg(0.48 + k * (0.38 / n), 0.6 + k * (0.38 / n))), o = (1 - q) * 130;
        m.setAttribute('transform', `translate(${(-o * 0.866).toFixed(1)} ${(o * 0.5).toFixed(1)})`); m.style.opacity = q.toFixed(3);
      });
      const i = p < 0.3 ? 0 : p < 0.5 ? 1 : 2;
      L.steps.forEach((li, k) => li.classList.toggle('on', f.classList.contains('static') || k === i));
    });
    // Evol. field (07 §A15), four steps that each show something: 01 (0-.2) one shipping box draws large, then takes its
    // place; 02 (.2-.42) the line pattern spreads out from it; 03 (.42-.64) the faces fill in burgundy tones along the
    // diagonal and the bull is drawn in yellow line, like the box; 04 (.64-1) the bull fills and its wings settle, and
    // the cubes above its hooves recede to faint lines, so it stands on the finished isometric ground. All of it is a
    // function of scroll progress, so it runs the same forwards and backwards; reduced motion shows step 04
    el.querySelectorAll('[data-ev]').forEach((f) => {
      // the view always holds the whole bull (x 400-1520, y 40-1000) and grows along the free axis of the stage
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9;
      const vb = a > 1120 / 960 ? [960 - 480 * a, 40, 960 * a, 960] : [400, 520 - 560 / a, 1120, 1120 / a];
      svg.setAttribute('viewBox', vb.map((v) => v.toFixed(1)).join(' '));
      svg.style.setProperty('--sw', `${(1.6 * vb[2] / Math.max(1, sr.width)).toFixed(2)}px`);
      if (!f.$ev) {
        const cs2 = [...svg.querySelectorAll('.ev-c')].map((g) => ({ g, d: +g.dataset.d, k: +g.dataset.g, p: [...g.querySelectorAll('path')], y: parseFloat(g.querySelector('.ev-t').getAttribute('d').split(' ')[1]) }));
        const dm = Math.max(...cs2.map((c) => c.d)), gs = cs2.map((c) => c.k), g0 = Math.min(...gs), g1 = Math.max(...gs);
        cs2.forEach((c) => { c.d /= dm; c.k = (c.k - g0) / (g1 - g0); });
        f.$ev = { cs: cs2, bull: svg.querySelector('.ev-bull'), bp: [...svg.querySelectorAll('.ev-bull path')], wing: svg.querySelector('.ev-wing'), steps: [...f.querySelectorAll('.cs-ev-steps li')] };
      }
      const E = f.$ev, stat = off || f.classList.contains('static');
      const { p, vis, r } = stat ? { p: 1, vis: true } : prog(f);
      if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), sg = (a2, b2) => clamp01((p - a2) / (b2 - a2));
      // the first box draws while the stage scrolls into view, so step 01 is never an empty field
      const pre = stat ? 1 : clamp01((vh - r.top) / (vh * 0.85));
      const rec = e3(sg(0.72, 0.86)); // step 04: the cubes above the ground row go back to faint lines
      E.cs.forEach((c) => {
        const a2 = 0.2 + c.d * 0.17, draw = c.d === 0 ? e3(pre) : e3(sg(a2, a2 + 0.06)), fill = e3(sg(0.42 + c.k * 0.13, 0.47 + c.k * 0.13));
        const sky = c.y < 760 ? rec : 0, fo = fill * (1 - sky), so = draw * (1 - fill * 0.9) + sky * 0.22;
        c.p.forEach((pth) => { pth.style.strokeDashoffset = (1 - draw).toFixed(4); pth.style.fillOpacity = fo.toFixed(3); pth.style.strokeOpacity = Math.min(1, so).toFixed(3); });
        if (c.d === 0) { const z = 1 + 1.6 * (1 - e3(sg(0.06, 0.19))); c.g.style.transform = `scale(${z.toFixed(4)})`; c.g.style.setProperty('--z', z.toFixed(4)); }
      });
      const ln = e3(sg(0.48, 0.64)), fl = e3(sg(0.635, 0.72));
      E.bp.forEach((pth) => { pth.style.strokeDashoffset = (1 - ln).toFixed(4); pth.style.strokeOpacity = (ln > 0 ? 1 - fl : 0).toFixed(3); pth.style.fillOpacity = fl.toFixed(3); });
      E.bull.setAttribute('transform', `translate(0 ${(-24 * (1 - fl)).toFixed(1)})`);
      E.wing.style.transform = `rotate(${(-10 * (1 - e3(sg(0.64, 0.78)))).toFixed(2)}deg)`;
      const i = p < 0.2 ? 0 : p < 0.42 ? 1 : p < 0.64 ? 2 : 3;
      E.steps.forEach((li, k) => li.classList.toggle('on', stat || k === i));
    });
    // Minglo demo: three equal scroll steps; entering a step plays its segment of the demo, then the frame holds
    el.querySelectorAll('[data-mg]').forEach((f) => {
      const v = f.querySelector('video'), seg = JSON.parse(f.dataset.seg), { p, vis } = prog(f);
      if (!vis) { if (!v.paused) v.pause(); return; }
      const k = Math.min(seg.length - 1, Math.floor(clamp01((p - 0.04) / 0.92) * seg.length)), [a, z] = seg[k];
      f.querySelectorAll('.cs-mg-steps li').forEach((li, i) => li.classList.toggle('on', i === k));
      if (+f.dataset.k === k) return; f.dataset.k = k;
      // checked every frame (timeupdate fires only about four times a second), then parked exactly on the last frame
      const run = (f.$run = (f.$run || 0) + 1);
      const hold = () => { if (run !== f.$run) return; if (v.currentTime >= z - 0.03) { v.pause(); v.currentTime = z; } else if (!v.paused) requestAnimationFrame(hold); };
      v.currentTime = a; v.play().then(() => requestAnimationFrame(hold)).catch(() => {});
    });
    // ACS dots: .04-.66 the parts converge (each from its own side, turning into place), joined by the goo while
    // they meet; .62-.78 the exact vectors fade in over the goo; after that the goo shows only around the pointer
    el.querySelectorAll('[data-acs]').forEach((f) => {
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9;
      const [bx, by, bw, bh] = ACS_BOX, cx = bx + bw / 2, cy = by + bh / 2, H = bh * 1.3, Wd = bw * 1.3;
      const vb = a > Wd / H ? [cx - H * a / 2, cy - H / 2, H * a, H] : [cx - Wd / 2, cy - Wd / a / 2, Wd, Wd / a];
      svg.setAttribute('viewBox', vb.map((v) => v.toFixed(1)).join(' '));
      if (!f.$acs) {
        const g = [...svg.querySelectorAll('.acs-g')], c = [...svg.querySelectorAll('.acs-c')];
        const items = g.map((el2, i) => { const bb = el2.getBBox(), [x, y] = ACS_PARTS[i], mx = x + bb.x + bb.width / 2, my = y + bb.y + bb.height / 2, dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1;
          return { g: el2, c: c[i], x, y, mx, my, ox: dx / d * (420 + d * 0.9), oy: dy / d * (420 + d * 0.9), rot: (i % 2 ? 1 : -1) * (40 + i * 7), t0: (i * 7 % 11) / 11 }; });
        const goo = svg.querySelector('.acs-goo'), cur = svg.querySelector('.acs-cur');
        f.$acs = { items, goo, crisp: svg.querySelector('.acs-crisp'), cur, on: false, done: false };
        if (finePointer.matches && !off) {
          const move = (e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); cur.setAttribute('cx', q.x.toFixed(1)); cur.setAttribute('cy', q.y.toFixed(1)); cur.setAttribute('r', '64'); f.$acs.on = true; f.classList.add('acs-hot'); };
          svg.addEventListener('pointermove', move);
          svg.addEventListener('pointerleave', () => { cur.setAttribute('r', '0'); f.$acs.on = false; f.classList.remove('acs-hot'); });
        }
      }
      const A = f.$acs, stat = off || f.classList.contains('static');
      const { p, vis } = stat ? { p: 1, vis: true } : prog(f);
      if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), sg = (a2, b2) => clamp01((p - a2) / (b2 - a2));
      A.items.forEach((it) => {
        const k = e3(sg(0.04 + it.t0 * 0.18, 0.46 + it.t0 * 0.2)), u = 1 - k;
        const tf = `translate(${(it.x + it.ox * u).toFixed(1)} ${(it.y + it.oy * u).toFixed(1)}) rotate(${(it.rot * u).toFixed(2)} ${(it.mx - it.x).toFixed(1)} ${(it.my - it.y).toFixed(1)}) scale(${(1 - 0.35 * u).toFixed(4)})`;
        it.g.setAttribute('transform', tf);
      });
      const crisp = stat ? 1 : e3(sg(0.62, 0.78));
      A.crisp.style.opacity = crisp.toFixed(3);
      f.classList.toggle('acs-end', crisp >= 1);
    });
    // OceanX climb: .02-.12 the X lands; each corner arrow then climbs from the step below (overshooting a little);
    // .68-.84 the last corner grows into the big arrow (196 to 266, its original size)
    el.querySelectorAll('[data-ox]').forEach((f) => {
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9;
      const stat = off || f.classList.contains('static'), { p, vis } = stat ? { p: 1, vis: true } : prog(f, LEAD);
      if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), back = (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2, e3 = (x) => 1 - (1 - x) ** 3;
      const [sx, sy] = OX_STEP, ks = f.querySelectorAll('.ox-k'), N = ks.length;
      // camera: close on the step being climbed (a corner is about a third of the screen high), then .86-1 it pulls
      // back to the whole route; the static version shows the whole route
      const fit = (cx, cy, w, h) => (a > w / h ? [cx - h * a / 2, cy - h / 2, h * a, h] : [cx - w / 2, cy - w / a / 2, w, w / a]);
      const all = fit(-222 + 1307 / 2, -907 + 1318 / 2 - 40, 1307 * 1.2, 1318 * 1.2);
      const hd = Math.max(-1, Math.min(N, (p - 0.2) / 0.14)) + 0.25, near = fit(hd * sx + 98, hd * sy + 98, 820, 820);
      const z = stat ? 1 : e3(sg(0.86, 0.99)), vb = near.map((v, i) => v + (all[i] - v) * z);
      svg.setAttribute('viewBox', vb.map((v) => v.toFixed(1)).join(' '));
      const x = f.querySelector('.ox-x'), t0 = e3(sg(0.02, 0.12));
      x.setAttribute('transform', `translate(-222 196) translate(107.5 107.5) scale(${t0.toFixed(4)}) rotate(${(-90 * (1 - t0)).toFixed(2)}) translate(-107.5 -107.5)`);
      x.style.opacity = t0.toFixed(3);
      ks.forEach((k, i) => {
        const t = sg(0.12 + i * 0.14, 0.26 + i * 0.14), e = back(t), from = i ? [(i - 1) * sx, (i - 1) * sy] : [-222 + 10, 196 + 10];
        const px = from[0] + (i * sx - from[0]) * e, py = from[1] + (i * sy - from[1]) * e;
        k.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
        k.style.opacity = clamp01(t * 3).toFixed(3);
      });
      const A = f.querySelector('.ox-a'), ta = sg(0.68, 0.84), ea = back(ta), s = 0.737 + 0.263 * e3(ta);
      const fx0 = (N - 1) * sx, fy0 = (N - 1) * sy, tx = fx0 + OX_ARROW_AT[0], ty = fy0 + OX_ARROW_AT[1];
      // the arrow grows from the last corner's top-right corner, which stays pinned to the arrow's bottom-left
      const ax = fx0 + 196 * 0 + (tx - fx0) * ea, ay = fy0 + (ty + 266 * (1 - s) - fy0) * ea;
      A.setAttribute('transform', `translate(${ax.toFixed(1)} ${ay.toFixed(1)}) scale(${s.toFixed(4)})`);
      A.style.opacity = clamp01(ta * 4).toFixed(3);
    });
    // Own halftone: .08-.72 the solid dot dissolves into halftone, the edge first; the lens eases toward the pointer
    el.querySelectorAll('[data-own]').forEach((f) => {
      const stat = off || f.classList.contains('static');
      if (!f.$own) {
        const cv = f.querySelector('canvas'), cx2 = cv.getContext('2d'), S = { cv, c: cx2, p: 0, lx: -1e4, ly: -1e4, tx: -1e4, ty: -1e4, ls: 0, lt: 0, raf: 0 };
        S.draw = () => {
          const dpr = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
          if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
          const c = S.c; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
          const R = Math.min(w, h) * (w > h ? 0.42 : 0.44), X = w / 2, Y = h / 2, g = Math.max(16, Math.round(R / 9.5)), q = S.p;
          const e3 = (x) => 1 - (1 - x) ** 3;
          c.save(); c.beginPath(); c.arc(X, Y, R, 0, Math.PI * 2); c.clip(); c.fillStyle = '#00FFB6';
          if (q <= 0) { c.fillRect(X - R, Y - R, 2 * R, 2 * R); c.restore(); return; }
          const sig2 = (R * 0.34) ** 2;
          for (let y = Y - Math.ceil(R / g) * g; y <= Y + R + g; y += g) for (let x = X - Math.ceil(R / g) * g; x <= X + R + g; x += g) {
            const nx = (x - X) / R, ny = (y - Y) / R, d = Math.hypot(nx, ny); if (d > 1.08) continue;
            const nz = Math.sqrt(Math.max(0, 1 - Math.min(1, d) ** 2));
            const shade = Math.min(1, Math.max(0, -0.18 + 1.25 * (-0.45 * nx - 0.52 * ny + 0.6 * nz)));
            const k0 = Math.min(1, Math.max(0, q * 1.4 - (1 - Math.min(1, d)) * 0.4)), k = k0 * k0 * (3 - 2 * k0);
            let r = g * (0.74 + ((0.56 * Math.sqrt(shade)) - 0.74) * k);
            if (S.ls > 0.001) { const dd = (x - S.lx) ** 2 + (y - S.ly) ** 2; r += (g * 0.74 - r) * S.ls * Math.exp(-dd / sig2); }
            if (r > 0.4) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
          }
          c.restore();
        };
        S.tick = () => {
          S.lx += (S.tx - S.lx) * 0.2; S.ly += (S.ty - S.ly) * 0.2; S.ls += (S.lt - S.ls) * 0.14;
          S.draw();
          S.raf = Math.abs(S.tx - S.lx) + Math.abs(S.ty - S.ly) > 0.5 || Math.abs(S.lt - S.ls) > 0.004 ? requestAnimationFrame(S.tick) : 0;
        };
        if (!stat) {
          const at = (e) => { const r = cv.getBoundingClientRect(); S.tx = e.clientX - r.left; S.ty = e.clientY - r.top; if (S.lx < -1e3) { S.lx = S.tx; S.ly = S.ty; } S.lt = S.p > 0.6 ? 1 : 0; if (!S.raf) S.raf = requestAnimationFrame(S.tick); };
          cv.addEventListener('pointermove', at); cv.addEventListener('pointerdown', at);
          cv.addEventListener('pointerleave', () => { S.lt = 0; if (!S.raf) S.raf = requestAnimationFrame(S.tick); });
        }
        f.$own = S;
      }
      const S = f.$own, { p, vis } = stat ? { p: 1, vis: true } : prog(f);
      if (!vis && f.dataset.done) return; f.dataset.done = 1;
      S.p = stat ? 1 : clamp01((p - 0.08) / 0.64); if (S.p <= 0.6) S.lt = 0;
      S.draw();
    });
    // Nordix cut45: modules land .03-.4 (staggered along the 45 degree grid); the 2026 cut sweeps in .36-.6; the
    // modules leave .6-.8 the way they came; the bar of the X slides up its own diagonal .64-.8, the yellow and red
    // pieces lock on .72-.88; the rest holds. Portrait stages move the modules on the grid and frame them taller
    el.querySelectorAll('[data-nx45]').forEach((f) => {
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9, port = a < 1;
      const w = port ? Math.max(1040, 1940 * a) : Math.max(1580, 1080 * a), h = w / a, vb = [(port ? 960 : 900) - w / 2, 540 - h / 2, w, h];
      svg.setAttribute('viewBox', vb.map((v) => v.toFixed(1)).join(' '));
      const stat = off || f.classList.contains('static'), { p, vis } = stat ? { p: 0.6, vis: true } : prog(f, LEAD);
      if (!vis && f.dataset.done === String(port)) return; f.dataset.done = port;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), e3 = (x) => 1 - (1 - x) ** 3, io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
      f.querySelectorAll('.nx45-g').forEach((g) => g.setAttribute('stroke-width', port ? 2.6 : 1.6));
      const D = 1700;
      f.querySelectorAll('.nx45-m').forEach((m) => {
        const i = +m.dataset.i, [ox, oy] = port ? NX_MODS_PORT[i] : [0, 0], sd = i % 2 ? 1 : -1;
        const t = (1 - e3(sg(0.03 + i * 0.04, 0.2 + i * 0.04))) + sg(0.6 + (5 - i) * 0.012, 0.74 + (5 - i) * 0.012) ** 3;
        m.setAttribute('transform', `translate(${(ox + sd * D * t).toFixed(1)} ${(oy + sd * D * t).toFixed(1)})`);
      });
      const S0 = vb[0] + vb[2] + vb[1] + vb[3] + 80, cut = S0 + (1500 - S0) * io(sg(0.36, 0.6));
      f.querySelector('.nx45-c').setAttribute('d', `M${(cut + 3000).toFixed(1)} -3000L9000 -3000L9000 9000L-3000 9000L-3000 ${(cut + 3000).toFixed(1)}Z`);
      const k = (port ? w * 0.78 : h * 0.64) / 68.5, X = (dx, dy, t) => `translate(${(960 + dx * (1 - t)).toFixed(1)} ${(540 + dy * (1 - t)).toFixed(1)}) scale(${k.toFixed(3)}) translate(-41.05 -41.06)`;
      const tb = e3(sg(0.64, 0.8)), ty = e3(sg(0.72, 0.86)), tr = e3(sg(0.74, 0.88));
      [['.nx45-bar', -D, D, tb], ['.nx45-y', -D, -D, ty], ['.nx45-r', D, D, tr]].forEach(([q, dx, dy, t]) => { const e = f.querySelector(q); e.setAttribute('transform', X(dx, dy, t)); e.style.opacity = t > 0 ? 1 : 0; });
      f.querySelector('.nx45-a').style.opacity = (stat ? 1 : sg(0.02, 0.1)).toFixed(3);
      f.querySelector('.nx45-b').style.opacity = sg(0.48, 0.6).toFixed(3);
    });
    // page in a frame: hold the first screen (0-.2), then scroll to the chosen end (.2-.88) and hold it
    el.querySelectorAll('[data-pg]').forEach((f) => {
      if (f.classList.contains('static')) return;
      const { p, vis } = prog(f); if (!vis) return;
      const col = f.querySelector('.cs-pg-p'), fr = col.parentNode, s = fr.clientWidth / +f.dataset.w;
      const max = Math.max(0, Math.min(+f.dataset.end * s, col.offsetHeight - fr.clientHeight)), q = clamp01((p - 0.2) / 0.68);
      const e = q < 0.5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
      col.style.transform = `translate3d(0,${(-e * max).toFixed(1)}px,0)`;
    });
    // NAP website: n stops, each held; between two stops (a change lasts 1.2 holds) the grey plane rises from below
    // the frame to above it. Its top edge falls 16.1° to the right like the plane on the site (0.289 per px); it is
    // 0.5 frame heights thick. Layer a holds the section in view, layer b the next one, shown below the plane's lower
    // edge and sliding up 16% of the frame height as it arrives; a thin NAP blue line marks the plane's top edge
    el.querySelectorAll('[data-ns]').forEach((f) => {
      const { p, vis } = prog(f); if (!vis) return;
      const fr = f.querySelector('.cs-ns-f'), W = fr.clientWidth, H = fr.clientHeight, s = W / +f.dataset.w;
      const A = f.querySelector('.cs-ns-a'), B = f.querySelector('.cs-ns-b'), pl = f.querySelector('.cs-ns-pl'), ed = f.querySelector('.cs-ns-ed');
      const ca = A.firstChild, cb = B.firstChild, max = Math.max(0, ca.offsetHeight - H);
      // stops that the frame cannot tell apart (a tall portrait frame reaches the end of the page early) are merged
      const S = [], G = [];
      f.dataset.stops.split(',').forEach((v, j) => { const y = Math.min(max, +v * s); if (S.length && y - S[S.length - 1] < 0.3 * H) G[G.length - 1].push(j); else { S.push(y); G.push([j]); } });
      const n = S.length, io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), h = 1 / (n + (n - 1) * 1.2), mv = 1.2 * h;
      let i = n - 1, t = 0;
      for (let j = 0; j < n; j++) {
        const a = j * (h + mv);
        if (p < a + h) { i = j; t = 0; break; }
        if (j < n - 1 && p < a + h + mv) { i = j; t = io((p - a - h) / mv); break; }
      }
      ca.style.transform = `translate3d(0,${(-S[i]).toFixed(1)}px,0)`;
      const k = 0.289 * W, T = 0.5 * H, Y = H - t * (H + T + k), on = t > 0 && t < 1;
      B.style.visibility = pl.style.visibility = ed.style.visibility = on ? 'visible' : 'hidden';
      if (on) {
        cb.style.transform = `translate3d(0,${(-S[i + 1] + (1 - t) * 0.16 * H).toFixed(1)}px,0)`;
        const y2 = Y + T;
        B.style.clipPath = `polygon(0 ${y2.toFixed(1)}px,100% ${(y2 + k).toFixed(1)}px,100% 100%,0 100%)`;
        pl.style.clipPath = `polygon(0 ${Y.toFixed(1)}px,100% ${(Y + k).toFixed(1)}px,100% ${(y2 + k).toFixed(1)}px,0 ${y2.toFixed(1)}px)`;
        const e = Math.max(2, 0.0028 * W);
        ed.style.clipPath = `polygon(0 ${(Y - e).toFixed(1)}px,100% ${(Y + k - e).toFixed(1)}px,100% ${(Y + k).toFixed(1)}px,0 ${Y.toFixed(1)}px)`;
        if (y2 + k < 0) B.style.clipPath = 'none';
      }
      const cur = t < 0.5 ? i : i + 1;
      f.querySelectorAll('.cs-ns-ix li').forEach((li, j) => li.classList.toggle('on', G[cur].includes(j)));
    });
    // cards: each drifts at its own rate while the band crosses the screen
    el.querySelectorAll('[data-cd]').forEach((f) => {
      if (reduce.matches) return;
      const r = f.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      const t = clamp01((vh - r.top) / (vh + r.height)) - 0.5, k = [-70, 40, -20], wide = innerWidth > 820;
      f.querySelectorAll('.cs-cd-it').forEach((c, j) => { c.style.translate = wide ? `0 ${(t * k[j]).toFixed(1)}px` : ''; });
    });
    // Nettvia netting: .02-.24 the tangle draws in; .28-.72 the currencies travel to the ring (staggered, each on a
    // slight arc) and the crossing lines let go; .66-.86 the wordmark and the dotted routes appear
    el.querySelectorAll('[data-nv]').forEach((f) => {
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9;
      // the diagram sits in the upper part of the stage, clear of the caption below it
      const S = 1340, vb = a > 1 ? [500 - S * a / 2, 500 - S * 0.43, S * a, S] : [500 - 560, 500 - 1120 / a * 0.42, 1120, 1120 / a];
      svg.setAttribute('viewBox', vb.map((v) => v.toFixed(1)).join(' '));
      const { p, vis } = prog(f); if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), N = NV_NET;
      const pos = N.nodes.map((n, i) => {
        const t = io(sg(0.28 + i * 0.035, 0.48 + i * 0.035)), a2 = (-90 + n.r * 45) * Math.PI / 180, tx = 500 + 300 * Math.cos(a2), ty = 500 + 300 * Math.sin(a2);
        const bend = Math.sin(t * Math.PI) * 60 * (i % 2 ? 1 : -1), dx = tx - n.x, dy = ty - n.y, L = Math.hypot(dx, dy) || 1;
        return [n.x + dx * t - dy / L * bend, n.y + dy * t + dx / L * bend];
      });
      const draw = sg(0.02, 0.24), let_go = sg(0.42, 0.66);
      f.querySelectorAll('.nv-n').forEach((g, i) => { g.setAttribute('transform', `translate(${pos[i][0].toFixed(1)} ${pos[i][1].toFixed(1)})`); g.style.opacity = clamp01(draw * 2 - i * 0.08).toFixed(3); });
      const P = (k) => (k < 8 ? pos[k] : N.dim[k - 8]);
      f.querySelectorAll('.nv-e').forEach((e, i) => { const [u, v] = N.edges[i], A = P(u), B = P(v);
        e.setAttribute('x1', A[0].toFixed(1)); e.setAttribute('y1', A[1].toFixed(1)); e.setAttribute('x2', (A[0] + (B[0] - A[0]) * draw).toFixed(1)); e.setAttribute('y2', (A[1] + (B[1] - A[1]) * draw).toFixed(1));
        e.style.opacity = ((1 - let_go) * 0.55).toFixed(3); });
      f.querySelectorAll('.nv-d').forEach((d, i) => { const [x, y] = N.dim[i]; d.setAttribute('cx', x); d.setAttribute('cy', y); d.style.opacity = (clamp01(draw * 1.5) * (1 - sg(0.3, 0.5)) * 0.6).toFixed(3); });
      const fin = io(sg(0.66, 0.86));
      f.querySelector('.nv-w').style.opacity = fin.toFixed(3);
      f.querySelectorAll('.nv-ray').forEach((r) => { r.style.strokeDashoffset = 0; r.style.opacity = fin.toFixed(3); r.setAttribute('stroke-dasharray', `0.012 0.022`); });
      f.querySelectorAll('.nv-o').forEach((o) => { o.style.opacity = fin.toFixed(3); });
      f.classList.toggle('nv-sol', p > 0.6);
    });
    // Equation arches: grid .02-.24 (rings from the arch centre outward), arch .18-.46, circles .38-.58 and .5-.7,
    // copper arc .62-.78, gold half disc .7-.84
    el.querySelectorAll('[data-eq]').forEach((f) => {
      const { p, vis } = prog(f, LEAD); if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), e3 = (x) => 1 - (1 - x) ** 3;
      // tall screens: a close camera on the arch, then it pans across to the two circles
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), asp = sr.width / Math.max(1, sr.height) || 16 / 9;
      if (asp < 1.2) { const w = asp < 0.8 ? 1080 : 1500, h = w / asp, cx = 560 + (1460 - 560) * io(sg(0.4, 0.6)); svg.setAttribute('viewBox', [cx - w / 2, 640 - h / 2, w, h].map((v) => v.toFixed(1)).join(' ')); }
      else svg.setAttribute('viewBox', '0 0 1920 1240');
      if (!f.$eq) f.$eq = [...f.querySelectorAll('.eq-grid circle')].map((c) => [c, Math.hypot(+c.getAttribute('cx') - 550, +c.getAttribute('cy') - 550)]);
      const g = sg(0.02, 0.26);
      f.$eq.forEach(([c, d]) => { const t = clamp01((g * 2600 - d) / 500); c.style.strokeDashoffset = (1 - t).toFixed(3); });
      f.querySelector('.eq-arch').setAttribute('transform', `translate(0 ${(1240 * (1 - e3(sg(0.18, 0.46)))).toFixed(1)})`);
      f.querySelector('.eq-c1').setAttribute('r', (271 * io(sg(0.38, 0.58))).toFixed(1));
      f.querySelector('.eq-c2').setAttribute('r', (250.5 * io(sg(0.5, 0.7))).toFixed(1));
      f.querySelector('.eq-cu').style.strokeDashoffset = (1 - e3(sg(0.62, 0.78))).toFixed(3);
      const au = e3(sg(0.7, 0.84)); f.querySelector('.eq-au').setAttribute('transform', `translate(1790 600) scale(${au.toFixed(3)}) translate(-1790 -600)`);
    });
    // NAP stripes: stripe k (spectrum order) lands over .04 + k * .045 to + .2; .78-.92 the finished symbol settles
    el.querySelectorAll('[data-np]').forEach((f) => {
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9;
      const h = a > 1 ? 193 / 0.6 : 193 / 0.78 / a, w = h * a; svg.setAttribute('viewBox', [96.5 - w / 2, 96.5 - h / 2, w, h].map((v) => v.toFixed(1)).join(' '));
      const stat = off || f.classList.contains('static'), { p, vis } = stat ? { p: 1, vis: true } : prog(f);
      if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), e3 = (x) => 1 - (1 - x) ** 3;
      const ps = f.querySelectorAll('.np-all path'), order = [12, 11, 10, 9, 7, 5, 4, 3, 2, 1, 0, 8, 6];
      order.forEach((i, k) => {
        const t = e3(sg(0.04 + k * 0.045, 0.24 + k * 0.045)), u = 1 - t, s = k % 2 ? 1 : -1, D = 330 * u;
        ps[i].setAttribute('transform', `translate(${(s * D * 0.86).toFixed(1)} ${(-s * D * 0.5).toFixed(1)}) rotate(${(s * 28 * u).toFixed(2)} 96.5 96.5)`);
        ps[i].style.opacity = clamp01(t * 2.5).toFixed(3);
      });
      const z = sg(0.78, 0.92), bump = 1 + 0.06 * Math.sin(z * Math.PI);
      f.querySelector('.np-all').setAttribute('transform', `translate(96.5 96.5) scale(${bump.toFixed(4)}) translate(-96.5 -96.5)`);
    });
    // NAP Privé dawn: .04-.36 the line of light is drawn; .3-.9 the visual widens out of it (the band reaches the
    // lockup, about 500 units from the arc, near .62); .82-.96 the drawn line hands over to the arc in the image
    el.querySelectorAll('[data-pp]').forEach((f) => {
      const svg = f.querySelector('svg'), sr = svg.getBoundingClientRect(), a = sr.width / Math.max(1, sr.height) || 16 / 9;
      svg.setAttribute('preserveAspectRatio', a >= 1.3 ? 'xMidYMid slice' : 'xMidYMid meet');
      const { p, vis } = prog(f, LEAD); if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
      const d = 1 - io(sg(0.04, 0.36)), fade = 1 - sg(0.82, 0.96);
      f.querySelectorAll('.pp-line,.pp-glow').forEach((l) => { l.style.strokeDashoffset = d.toFixed(4); l.style.opacity = fade.toFixed(3); });
      const R = 3600, r = 1563, w = 4 + 2100 * io(sg(0.3, 0.9)) ** 1.15, soft = 140 + w * 0.25;
      const o = (v) => Math.min(1, Math.max(0, v / R)).toFixed(5);
      f.querySelector('.pp-s1').setAttribute('offset', o(r - w - soft)); f.querySelector('.pp-s2').setAttribute('offset', o(r - w));
      const s2b = f.querySelector('.pp-s2b'); if (s2b) s2b.setAttribute('offset', o(r + w));
      f.querySelector('.pp-s3').setAttribute('offset', o(r + w + soft));
    });
    // reChocolize flavours: six equal steps; in each, the camera holds on a box, then glides to the next one
    el.querySelectorAll('[data-rc]').forEach((f) => {
      const { p, vis } = prog(f); if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const st = JSON.parse(f.dataset.stops), W = +f.dataset.w, H = +f.dataset.h, n = st.length, io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
      const q = clamp01((p - 0.03) / 0.94) * (n - 1), i = Math.min(n - 2, Math.floor(q)), t = io(clamp01((q - i - 0.45) / 0.55));
      // a stop is a box centre, or null for the whole composition: the last flavour ends on all six boxes, each one whole
      const svg = f.querySelector('svg'), r = svg.getBoundingClientRect(), a = r.width / Math.max(1, r.height) || 1;
      const BW = +f.dataset.bw || W; let w0 = BW * (a > 1 ? 0.4 : 0.34) * Math.max(1, a * 0.75); if (w0 / a > H * 0.9) w0 = H * 0.9 * a;
      const fr = (s) => (s ? [s[0], s[1], w0] : [W / 2, H / 2, Math.max(W, H * a) * 1.02]), A = fr(st[i]), B = fr(st[i + 1]);
      const cx = A[0] + (B[0] - A[0]) * t, cy = A[1] + (B[1] - A[1]) * t, w = A[2] + (B[2] - A[2]) * t, h = w / a;
      const x = w >= W ? cx - w / 2 : Math.min(W - w, Math.max(0, cx - w / 2)), y = h >= H ? cy - h / 2 : Math.min(H - h, Math.max(0, cy - h / 2));
      svg.setAttribute('viewBox', [x, y, w, h].map((v) => v.toFixed(1)).join(' '));
      const k = Math.round(q); f.querySelectorAll('.cs-rc-names li').forEach((li, j2) => li.classList.toggle('on', j2 === k));
      const on = f.querySelectorAll('.cs-rc-names li')[k]; f.querySelector('.cs-rc-l').style.background = on.style.getPropertyValue('--c');
    });
    // Turkombi stretch: .02-.34 the short bear walks in (a step bob per stride); .38-.8 its head walks on and the body
    // stretches to full length, then holds on the symbol alone. Landscape holds one frame; portrait follows the bear
    el.querySelectorAll('[data-tk]').forEach((f) => {
      const { p, vis } = prog(f); if (!vis && f.dataset.done) return; f.dataset.done = 1;
      const svg = f.querySelector('svg'), r = svg.getBoundingClientRect(), a = r.width / Math.max(1, r.height) || 16 / 9;
      const sg = (a2, b2) => clamp01((p - a2) / (b2 - a2)), io = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
      const [c0, c1] = TK_CUT, band = c1 - c0, s0 = 0.06, walk = sg(0.02, 0.34), st = io(sg(0.38, 0.8)), s = s0 + (1 - s0) * st;
      const shortR = 1292 - band * (1 - s0), land = a >= 1.15;
      // camera: centre and width in bear units
      const cw0 = land ? 2600 : 1150, cx0 = land ? 271 : (-751 + shortR) / 2, cw = land ? 2600 : cw0 + (2280 - cw0) * st, cx = land ? 271 : cx0 + (271 - cx0) * st;
      const x0 = cx0 - cw0 / 2 - shortR - 60, X = x0 + (0 - x0) * (1 - (1 - walk) ** 2);
      const stride = (k) => -Math.abs(Math.sin(k * Math.PI)) * 14;
      const ch = cw / a, cy = 300;
      svg.setAttribute('viewBox', [cx - cw / 2, cy - ch / 2, cw, ch].map((v) => v.toFixed(1)).join(' '));
      f.querySelector('.tk-bear').setAttribute('transform', `translate(${X.toFixed(1)} ${(walk < 1 ? stride(walk * 7) : 0).toFixed(1)})`);
      // the body band: back and belly follow the real curves in proportion to the stretch, level when short
      const cub = (P, t) => [0, 1].map((k2) => (1 - t) ** 3 * P[0][k2] + 3 * (1 - t) ** 2 * t * P[1][k2] + 3 * (1 - t) * t * t * P[2][k2] + t ** 3 * P[3][k2]);
      const yAt = (P, x) => { let lo = 0, hi = 1; const up = P[3][0] > P[0][0]; for (let n = 0; n < 30; n++) { const md = (lo + hi) / 2; ((cub(P, md)[0] < x) === up ? (lo = md) : (hi = md)); } return cub(P, (lo + hi) / 2)[1]; };
      // a cubic Hermite bridge that meets the clipped rear and front with their own slopes (no corner at either join),
      // plus the real curve's difference from that bridge, which fades in with the stretch (zero value and slope at both
      // ends, so the joins stay smooth at every length)
      const edge = (P) => {
        const a0 = yAt(P, c0), a1 = yAt(P, c1), m0 = (yAt(P, c0 + 1) - yAt(P, c0 - 1)) / 2, m1 = (yAt(P, c1 + 1) - yAt(P, c1 - 1)) / 2;
        const herm = (u, L) => (2 * u ** 3 - 3 * u * u + 1) * a0 + (u ** 3 - 2 * u * u + u) * L * m0 + (-2 * u ** 3 + 3 * u * u) * a1 + (u ** 3 - u * u) * L * m1;
        // 2 units of overlap under each clipped piece, along its own slope, so no hairline shows at the seams
        const pts = Array.from({ length: 41 }, (_, n) => { const u = n / 40; return [c0 + u * band * s, herm(u, band * s) + (yAt(P, c0 + u * band) - herm(u, band)) * st]; });
        return [[c0 - 2, a0 - 2 * m0], ...pts, [c0 + band * s + 2, a1 + 2 * m1]];
      };
      const tp = edge(TK_TOP), bt = edge(TK_BOT).reverse();
      f.querySelector('.tk-m').setAttribute('d', 'M' + [...tp, ...bt].map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z');
      f.querySelector('.tk-f').setAttribute('transform', `translate(${(-band * (1 - s)).toFixed(1)} 0)`);
    });
    // AERO lanyard: the printed bands slide along their own axis, the two at different depths
    el.querySelectorAll('[data-band] .cs-band-s').forEach((s) => {
      const r = s.closest('.cs-band-in').getBoundingClientRect();
      if (off) { s.style.setProperty('--t', '0%'); return; }
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)));
      s.style.setProperty('--t', `${(p * +s.dataset.k).toFixed(3)}%`);
    });
    // AERO pages: each page travels its full length in the same scroll distance
    el.querySelectorAll('[data-cols]').forEach((f) => {
      if (f.classList.contains('static')) return;
      const { p, vis } = prog(f); if (!vis) return;
      const q = clamp01((p - 0.06) / 0.88), e = q < 0.5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2;
      f.querySelectorAll('.cs-cols-w img').forEach((im) => {
        const win = im.parentNode, max = Math.max(0, im.offsetHeight - win.offsetHeight);
        im.style.transform = `translate3d(0,${(-e * max).toFixed(1)}px,0)`;
      });
    });
  };
  onScroll(() => { if (document.body.dataset.route === 'case') fx(); });
  reduce.addEventListener?.('change', fx);
  // hero image drifts slower than the page (Möbius project pages)
  onScroll(() => {
    if (!hero || document.body.dataset.route !== 'case') return;
    if (reduce.matches || innerWidth < 821) { hero.style.transform = ''; return; }
    hero.style.transform = `translate3d(0,${(Math.min(scrollY, innerHeight * 1.5) * 0.34).toFixed(1)}px,0)`;
  });
  return { render, has: (id) => !!caseStudies[id] };
})();

/* ---------- the studio's bitmap: ordered (Bayer 8x8) dither ---------- */
const BAYER = (() => { const m = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]; return m.map((v) => (v + 0.5) / 64); })();

/* ---------- Our Process: still bitmaps ----------
   Each card is its photograph as a 1-bit Bayer dither, one cell per 3 css px, drawn once from a small greyscale file and
   redrawn only when the size changes. No hover, touch or scroll effect. */
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
const CELL = 3;
const drawBitmap = (ph) => {
  const cv = ph.querySelector('canvas'), img = ph.querySelector('img'), r = ph.getBoundingClientRect();
  if (!r.width || !img.naturalWidth) return;
  const w = Math.max(1, Math.round(r.width / CELL)), h = Math.max(1, Math.round(r.height / CELL));
  if (cv.width === w && cv.height === h && cv.dataset.drawn) return;
  cv.width = w; cv.height = h; cv.dataset.drawn = '1';
  const x = cv.getContext('2d', { willReadFrequently: true });
  // cover-fit the photo (proportional, centred crop), never stretched
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight), dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  x.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  const out = x.getImageData(0, 0, w, h), p = out.data, n = w * h;
  // tone: stretch each photo between its 4th and 96th percentile, so dark and pale photos still read as a full-range bitmap
  const hist = new Uint32Array(256);
  for (let i = 0; i < n; i++) hist[p[i * 4]]++;
  const pct = (q) => { let c = 0; for (let v = 0; v < 256; v++) if ((c += hist[v]) >= q * n) return v / 255; return 1; };
  const lo = pct(0.04), span = Math.max(0.1, pct(0.96) - lo);
  for (let y = 0, k = 0; y < h; y++) for (let c = 0; c < w; c++, k += 4) {
    // caption base: the bitmap settles into solid ink at the bottom so the text stays legible
    const l = clamp01((p[k] / 255 - lo) / span) * (1 - clamp01((y / h - 0.56) / 0.28));
    p[k] = p[k + 1] = p[k + 2] = l > BAYER[(y & 7) * 8 + (c & 7)] ? 236 : 22;
  }
  x.putImageData(out, 0, 0);
};

/* ---------- Studio hero: pixels at work ----------
   Every pixel has a job. Idle pixels (small grey dots on a grid) flock into the marks of brands upix designed, take
   the brand's own colours once in place, hold, then move on to the next mark. The marks are the original vectors,
   rasterised onto the grid at run time. Pixels travel in a sweep along the 45-degree diagonal; they do
   not react to the pointer. Runs only while in view on the Studio route, with Pause; reduced motion shows
   one finished mark. */
const PX_MARKS = [
  { id: 'evol', vb: [1000, 787], g: EV_BULL.d.map((d) => `<path fill="${EV_BULL.fill}" d="${d}"/>`).join('') },
  { id: 'caapa', vb: [154, 137], g: CP.sym.map(([d, f]) => `<path fill="${f}" d="${d}"/>`).join('') },
  { id: 'rentimo', vb: [176, 175], g: RT_BRAND.d.match(/<g class="rt-ring">[\s\S]*?<\/g>/)[0] },
  // Priority's white ring is drawn in its own ground colour so it reads on white
  { id: 'priority', vb: [987, 987], g: PW_BRAND.d.match(/<g transform="translate\(-400 -322\)[^>]*>([\s\S]*?)<\/g>/)[1].replace(/fill="#fff"/gi, 'fill="#2D2D2D"') },
];
const pixelsAtWork = (fig) => {
  const cv = fig.querySelector('canvas'), ctx = cv.getContext('2d');
  const cap = { name: fig.querySelector('.st-px-name'), sec: fig.querySelector('.st-px-sec') };
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const SUB = 4; // subsamples per cell side when rasterising
  // the mark's cells (grid coordinates inside a gw x gh box), each snapped to the nearest of the mark's own fills
  const raster = (m, gw, gh) => new Promise((res) => {
    const pal = [...new Set([...m.g.matchAll(/fill="(#[0-9a-f]{3,6})"/gi)].map((x) => x[1].toLowerCase()))], rgb = pal.map(hex);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = gw * SUB; c.height = gh * SUB;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, c.width, c.height);
      const d = x.getImageData(0, 0, c.width, c.height).data, cells = [];
      for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
        let a = 0, r = 0, g = 0, b = 0;
        for (let v = 0; v < SUB; v++) for (let u = 0; u < SUB; u++) {
          const k = ((j * SUB + v) * c.width + i * SUB + u) * 4, w = d[k + 3]; a += w; r += d[k] * w; g += d[k + 1] * w; b += d[k + 2] * w;
        }
        if (a / (SUB * SUB) < 120) continue;
        r /= a; g /= a; b /= a;
        let best = 0, bd = Infinity;
        rgb.forEach(([R, G, B], q) => { const e = (R - r) ** 2 + (G - g) ** 2 + (B - b) ** 2; if (e < bd) { bd = e; best = q; } });
        cells.push([i, j, pal[best]]);
      }
      res(cells);
    };
    img.onerror = () => res([]);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.vb[0]} ${m.vb[1]}" width="${gw * SUB}" height="${gh * SUB}" preserveAspectRatio="xMidYMid meet">${m.g}</svg>`)}`;
  });

  let W = 0, H = 0, dpr = 1, cell = 8, cols = 0, rows = 0, ox = 0, oy = 0;
  let marks = [], N = 0, P = null, cur = -1, next = 0, raf = 0, last = 0, seen = false, active = false, ready = false, gen = 0;
  const HOLD = 2600, SWEEP = 700;

  const build = async () => {
    const g = ++gen, r = fig.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height);
    if (!W || !H) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = `${W}px`; cv.style.height = `${H}px`;
    cell = Math.max(5, Math.min(10, Math.round(Math.min(W, H * 1.1) / 84)));
    cols = Math.floor(W / cell); rows = Math.floor(H / cell); ox = (W - cols * cell) / 2; oy = (H - rows * cell) / 2;
    const capRows = Math.ceil(84 / cell), bw = Math.floor(cols * 0.86), bh = Math.floor((rows - capRows) * 0.84);
    const list = await Promise.all(PX_MARKS.map((m) => {
      const a = m.vb[0] / m.vb[1], gw = Math.max(8, Math.min(bw, Math.round(bh * a))), gh = Math.max(8, Math.round(gw / a));
      const x0 = Math.round((cols - gw) / 2), y0 = Math.round((rows - capRows - gh) / 2);
      return raster(m, gw, gh).then((cells) => ({ ...m, cells: cells.map(([i, j, c]) => [x0 + i, y0 + j, c]) }));
    }));
    if (g !== gen) return;
    marks = list.filter((m) => m.cells.length);
    const need = Math.max(...marks.map((m) => m.cells.length)) + Math.round(cols * rows * 0.035);
    if (!P || P.n !== need) {
      const old = P;
      P = { n: need, x: new Float32Array(need), y: new Float32Array(need), vx: new Float32Array(need), vy: new Float32Array(need), tx: new Float32Array(need), ty: new Float32Array(need), nx: new Float32Array(need), ny: new Float32Array(need), at: new Float64Array(need), fl: new Float64Array(need), c: new Array(need).fill(null), nc: new Array(need).fill(null) };
      for (let i = 0; i < need; i++) {
        const [x, y] = old && i < old.n ? [old.x[i], old.y[i]] : dust();
        P.x[i] = P.tx[i] = P.nx[i] = x; P.y[i] = P.ty[i] = P.ny[i] = y;
      }
      N = need;
    }
    ready = true;
    if (cur >= 0) assign(cur, reduce.matches || !active);
    else if (reduce.matches) assign(0, true);
    draw();
    run();
  };
  const at = (i, j) => [ox + i * cell, oy + j * cell];
  const dust = () => at(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows));

  // give every pixel its next place: the mark's cells, the rest idle. Both sides are ordered along the diagonal, so
  // the flock moves as one sweep instead of crossing itself.
  const assign = (k, now = false) => {
    cur = k; next = performance.now() + (now ? 0 : SWEEP + 1500 + HOLD);
    const m = marks[k], taken = new Set(m.cells.map(([i, j]) => i * 4096 + j)), slots = m.cells.map(([i, j, c]) => [...at(i, j), c]);
    while (slots.length < N) {
      const i = Math.floor(Math.random() * cols), j = Math.floor(Math.random() * rows);
      if (taken.has(i * 4096 + j)) continue;
      slots.push([...at(i, j), null]);
    }
    slots.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
    const ord = [...Array(N).keys()].sort((a, b) => (P.x[a] + P.y[a]) - (P.x[b] + P.y[b]));
    const t0 = performance.now(), span = W + H;
    ord.forEach((p, q) => {
      const [x, y, c] = slots[q];
      if (now) { P.x[p] = P.tx[p] = x; P.y[p] = P.ty[p] = y; P.vx[p] = P.vy[p] = 0; P.c[p] = c; P.at[p] = 0; return; }
      P.nx[p] = x; P.ny[p] = y; P.nc[p] = c;
      P.at[p] = t0 + ((x + y) / span) * SWEEP;
    });
    const p = byId[m.id];
    cap.name.textContent = p.name; cap.name.href = p.case; cap.sec.textContent = p.sector;
  };

  const step = (t) => {
    raf = 0;
    if (!running()) return;
    const f = Math.min(3, (t - (last || t)) / 16.67 || 1); last = t;
    if (t >= next) assign((cur + 1) % marks.length);
    const K = 0.05 * f, D = 0.8 ** f;
    for (let i = 0; i < N; i++) {
      if (P.at[i] && t >= P.at[i]) {
        P.at[i] = 0; P.fl[i] = t; P.tx[i] = P.nx[i]; P.ty[i] = P.ny[i]; P.c[i] = P.nc[i];
        P.vx[i] += (Math.random() - 0.5) * cell * 0.6; P.vy[i] -= Math.random() * cell * 0.5;
      }
      const vx = (P.vx[i] + (P.tx[i] - P.x[i]) * K) * D, vy = (P.vy[i] + (P.ty[i] - P.y[i]) * K) * D;
      P.vx[i] = vx; P.vy[i] = vy; P.x[i] += vx * f; P.y[i] += vy * f;
    }
    draw();
    raf = requestAnimationFrame(step);
  };
  const draw = () => {
    if (!ready) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // in place: snapped, in the brand colour; on the way to a new mark: ink
    const s1 = Math.max(2, Math.round(cell * 0.3)), s2 = cell - 1, o1 = (cell - s1) / 2, buckets = new Map(), now = performance.now();
    ctx.fillStyle = '#d6d6d6';
    for (let i = 0; i < N; i++) {
      const c = P.c[i], dx = P.tx[i] - P.x[i], dy = P.ty[i] - P.y[i];
      if (!c) { ctx.fillRect(P.x[i] + o1, P.y[i] + o1, s1, s1); continue; }
      const home = dx * dx + dy * dy < cell * cell * 0.36, key = home || now - P.fl[i] > 1600 ? c : '#111';
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(i, home);
    }
    for (const [c, a] of buckets) {
      ctx.fillStyle = c;
      for (let q = 0; q < a.length; q += 2) {
        const i = a[q];
        if (a[q + 1]) ctx.fillRect(P.tx[i], P.ty[i], s2, s2);
        else ctx.fillRect(P.x[i] + 1, P.y[i] + 1, s2 - 2, s2 - 2);
      }
    }
  };
  const running = () => active && seen && ready && !motion.still();
  const run = () => {
    if (!running()) return;
    if (cur < 0) { assign(0); next = performance.now() + SWEEP + 1500 + HOLD; }
    if (!raf) { last = 0; raf = requestAnimationFrame(step); }
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(fig);
  let rt = 0;
  new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(build, 120); }).observe(fig);
  reduce.addEventListener('change', () => { if (reduce.matches && ready) { assign(Math.max(0, cur), true); draw(); } else run(); });
  document.addEventListener('upix:motion', () => { if (!motion.still()) { next = performance.now() + HOLD; run(); } });
  return {
    show() { active = true; if (!ready) build(); else run(); },
    hide() { active = false; },
  };
};

/* ---------- studio page ---------- */
const studio = (() => {
  const view = document.querySelector('.view-studio');
  const splitWords = (el) => {
    const t = el.textContent.trim();
    // the whole sentence for screen readers (aria-label is not allowed on a paragraph); the animated words are decoration
    el.innerHTML = `<span class="sr-only">${esc(t)}</span>` + t.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    return [...el.querySelectorAll('.w>span')];
  };
  view.querySelectorAll('[data-words]').forEach(splitWords);
  const revealWords = [...view.querySelectorAll('[data-reveal]')].map((el) => ({ el, words: splitWords(el) }));

  // Our Process: three steps, each a still dithered photograph (drawBitmap)
  const cols = view.querySelector('.st-cols');
  if (!cols.children.length) cols.innerHTML = processHtml();
  const drawCards = () => cols.querySelectorAll('.st-ph').forEach((ph) => {
    const img = ph.querySelector('img');
    if (img.complete && img.naturalWidth) drawBitmap(ph);
    else img.addEventListener('load', () => drawBitmap(ph), { once: true });
  });

  // capabilities accordion
  const acc = view.querySelector('.st-acc');
  if (!acc.children.length) acc.innerHTML = capabilitiesHtml();
  acc.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    b.setAttribute('aria-expanded', String(open));
    if (open) { panel.hidden = false; panel.style.height = '0px'; requestAnimationFrame(() => { panel.style.height = `${panel.firstElementChild.offsetHeight}px`; }); }
    else { panel.style.height = `${panel.offsetHeight}px`; requestAnimationFrame(() => { panel.style.height = '0px'; }); }
    const done = () => { panel.removeEventListener('transitionend', done); if (open) panel.style.height = 'auto'; else panel.hidden = true; };
    if (reduce.matches) { panel.style.height = open ? 'auto' : ''; panel.hidden = !open; } else panel.addEventListener('transitionend', done);
  }));

  // featured projects: a native scroll-snap slider (swipe, trackpad, keyboard focus), arrows page by the cards in view
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const track = view.querySelector('.st-feat-track');
  if (!track.children.length) track.innerHTML = featuredHtml();
  track.querySelectorAll('.st-feat-card').forEach((a) => cursor.attach(a, 'View'));
  cvLoops.scan(track);
  const bar = view.querySelector('.st-feat-bar i'), [prev, next] = view.querySelectorAll('.st-feat-btn');
  const syncFeat = () => {
    const max = track.scrollWidth - track.clientWidth, k = Math.min(1, track.clientWidth / track.scrollWidth), p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.width = `${(k * 100).toFixed(2)}%`; bar.style.transform = `translateX(${((1 - k) / k * p * 100).toFixed(2)}%)`;
    prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max - 2;
  };
  const pageBy = (dir) => {
    const it = track.firstElementChild, s = it.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const n = Math.max(1, Math.floor((track.clientWidth - parseFloat(getComputedStyle(track).paddingLeft) * 2 + 2) / s));
    track.scrollBy({ left: dir * n * s, behavior: reduce.matches ? 'instant' : 'smooth' });
  };
  prev.addEventListener('click', () => pageBy(-1));
  next.addEventListener('click', () => pageBy(1));
  track.addEventListener('scroll', syncFeat, { passive: true });
  addEventListener('resize', syncFeat);

  const pixels = pixelsAtWork(view.querySelector('.st-px'));

  // reveal-on-view
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  view.querySelectorAll('[data-rise],[data-words],.st-card,.st-acc-item').forEach((n) => io.observe(n));

  // scroll: statement words appear one by one
  let active = false;
  onScroll(() => {
    if (!active) return;
    const vh = innerHeight;
    for (const { el, words } of revealWords) {
      const r = el.getBoundingClientRect();
      const p = reduce.matches ? 1 : clamp01((vh * 0.9 - r.top) / (vh * 0.55));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
  });

  return {
    show() {
      active = true;
      view.querySelector('.st-hero').classList.remove('in'); void view.offsetWidth;
      requestAnimationFrame(() => { view.querySelector('.st-hero').classList.add('in'); drawCards(); syncFeat(); pixels.show(); dispatchEvent(new Event('scroll')); });
    },
    hide() { active = false; pixels.hide(); },
    redraw: drawCards,
  };
})();
addEventListener('resize', () => { if (document.body.dataset.route === 'studio') studio.redraw(); });

/* ---------- router ----------
   Every route is a real, prerendered page (pages.js). Links between them are ordinary links: a direct visit or a reload
   loads the file, and a click here changes the view in place through the History API. */
{
  const views = { home: document.querySelector('.view-home'), work: document.querySelector('.view-work'), case: document.querySelector('.view-case'), studio: document.querySelector('.view-studio'), missing: document.querySelector('.view-missing') };
  // title, description, canonical and the matching Open Graph tags of each route (seo.js)
  const setMeta = (k) => {
    if (!seo[k]) { document.title = 'Page not found — upix'; return; }
    const s = seo[k], u = SITE + pathOf(k);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', u);
    document.title = s.title;
    const m = { 'meta[name="description"]': s.desc, 'meta[property="og:title"]': s.title, 'meta[property="og:description"]': s.desc, 'meta[property="og:url"]': u };
    Object.entries(m).forEach(([q, v]) => document.querySelector(q)?.setAttribute('content', v));
  };
  let current = null;
  let slug = null;
  // history: every entry gets a key; leaving an entry stores its scroll position (and the Work canvas offset) under
  // that key, so Back / Forward (and reload) reopen it where it was left, while a new link still starts at the top
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const NAV = 'upix-nav', focusMem = new Map();
  let mem = {}, key = null;
  try { mem = JSON.parse(sessionStorage.getItem(NAV)) || {}; } catch { mem = {}; }
  const save = () => {
    if (!key || !current) return;
    mem[key] = { y: Math.round(scrollY), ...(current === 'work' ? { w: work.pos() } : {}) };
    const ks = Object.keys(mem); if (ks.length > 80) ks.slice(0, ks.length - 80).forEach((k) => delete mem[k]);
    try { sessionStorage.setItem(NAV, JSON.stringify(mem)); } catch { /* private mode: in memory only */ }
  };
  addEventListener('pagehide', save);
  const shown = (el) => el && el.isConnected && !el.closest('[hidden]') && el.getClientRects().length > 0;
  const slugOf = (p) => (p.match(/^\/work\/([\w-]+)\/?$/) || [])[1];
  const routeOf = (p) => {
    if (p === '/' || p === '/index.html') return 'home';
    const m = p.match(/^\/(work|studio)\/?$/);
    return m ? m[1] : caseView.has(slugOf(p)) ? 'case' : 'missing';
  };
  // an old address (#/work/minglo) typed or pasted while the site is open; on a fresh visit <head> handles it (pages.js)
  const fromHash = (h) => {
    const m = h.match(/^#\/(work|studio)?(?:\/([\w-]+))?/);
    return m && (m[1] ? `/${m[1]}/${m[1] === 'work' && caseView.has(m[2]) ? `${m[2]}/` : ''}` : '/');
  };
  document.querySelector('.foot-totop').addEventListener('click', (e) => {
    e.preventDefault(); scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
  });
  // Skip link: move focus to the content without adding "#main" to the address and the history
  document.querySelector('.skip').addEventListener('click', (e) => {
    e.preventDefault();
    const m = document.getElementById('main');
    m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: 'instant' });
  });
  const go = (first) => {
    // the entry being left: scrollY still belongs to it here (restoration is manual), and so does the focused link
    if (!first) { save(); const a = document.activeElement; if (a && a !== document.body) focusMem.set(key, { el: a, href: a.getAttribute?.('href') }); }
    const k0 = history.state && history.state.upixK;
    const restore = k0 ? mem[k0] || null : null;
    if (k0) key = k0;
    else { key = Math.random().toString(36).slice(2, 10); history.replaceState({ ...(history.state || {}), upixK: key }, ''); }
    const old = fromHash(location.hash);
    if (old) history.replaceState(history.state, '', old);
    const next = routeOf(location.pathname);
    const nextSlug = next === 'case' ? slugOf(location.pathname) : null;
    const switching = next !== current || nextSlug !== slug;
    if (switching) {
      Object.entries(views).forEach(([k, el]) => { if (k !== next) el.hidden = true; });
      const v = views[next];
      v.hidden = false;
      v.classList.remove('enter'); void v.offsetWidth; if (!first) v.classList.add('enter');
      if (next === 'case') caseView.render(nextSlug);
      slug = nextSlug;
      document.body.classList.toggle('route-work', next === 'work');
      document.body.classList.toggle('route-case', next === 'case');
      document.body.dataset.route = next;
      setMeta(next === 'case' ? nextSlug : next);
      document.querySelectorAll('a[data-route]').forEach((a) => {
        const r = a.dataset.route;
        if (r === next) a.setAttribute('aria-current', 'page');
        else if (r === 'work' && next === 'case') a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      document.body.classList.toggle('route-studio', next === 'studio');
      if (next === 'work') work.show(restore && restore.w); else work.hide();
      if (next === 'studio') studio.show(); else studio.hide();
      current = next;
    }
    hdTone();
    const id = location.hash.slice(1);
    const target = next === 'home' && id && id !== 'top' ? document.getElementById(id) : null;
    if (restore) {
      scrollTo({ top: restore.y, behavior: 'instant' });
      // late layout (web fonts on a reload) can move the page by a few pixels: settle once more
      const again = () => { if (Math.abs(scrollY - restore.y) > 1 && key === k0) scrollTo({ top: restore.y, behavior: 'instant' }); };
      requestAnimationFrame(again); if (first) document.fonts?.ready.then(again);
    } else if (target) {
      if (switching) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }));
    } else if (switching || (next === 'home' && (!id || id === 'top'))) {
      scrollTo({ top: 0, behavior: switching ? 'instant' : 'smooth' });
    }
    // Back / Forward: focus returns to the link that left this entry (or the same link, re-rendered), if it is on screen
    const back = restore && focusMem.get(key);
    let fb = back && (shown(back.el) ? back.el : back.href ? [...views[next].querySelectorAll('a[href]')].find((a) => a.getAttribute('href') === back.href && shown(a)) : null);
    if (fb && !first) { fb.focus({ preventScroll: true }); dispatchEvent(new Event('scroll')); fb = true; }
    if (switching && !first && fb !== true) {
      const h1 = { work: 'wk-title', case: 'cs-title', studio: 'st-title', missing: 'nf-title' }[next] ? document.getElementById({ work: 'wk-title', case: 'cs-title', studio: 'st-title', missing: 'nf-title' }[next]) : document.querySelector('.hero-intro');
      h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true });
      dispatchEvent(new Event('scroll'));
    }
  };
  // clicks on links to our own pages; modified clicks, new tabs and anything already handled (a Work drag) are left alone
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin || routeOf(a.pathname) === 'missing') return;
    if (a.pathname === location.pathname && a.hash) return; // an anchor on this page: the browser scrolls
    e.preventDefault();
    if (a.href !== location.href) { history.pushState(null, '', a.href); go(false); }
    else if (current === 'home') scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
  });
  addEventListener('popstate', () => go(false));
  go(true);
  root.classList.remove('pre');
}

/* ---------- showreel "Six Sides" in the hero (needs CX, defined above) ---------- */
initReel({ CX, IMG, reduce, root: document.querySelector('.hero') });
