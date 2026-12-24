// Markup of every page, as plain strings. No DOM access here: the browser (main.js) and the build (pages.js) use the same
// functions, so the prerendered HTML and what the router draws are identical.
import { projects, homeOrder, studioFeatured, nextMap, workList, covers, caseStudies, process, capabilities } from './data.js';
import { CP } from './cp-brand.js';
import { EV_BULL, EV_CUBE } from './ev-brand.js';
import { AE_PAT } from './ae-brand.js';
import { ACS_PARTS, ACS_BOX, ACS_RED, ACS_LOGO, ACS_ICONS } from './acs-brand.js';
import { heroFor } from './heroes.js';
import { NV_NODE, NV_NAVY, NV_WORD, NV_WORD_BOX } from './nv-brand.js';
import { NP_NAVY, NP_STRIPES } from './np-brand.js';
import { TK_GREEN, TK_INK, TK_CUT, TK_BEAR } from './tk-brand.js';
import { NX_RED, NX_YELLOW, NX_BAR, NX_NAVY, NX_MODS, NX_GRID } from './nx-brand.js';
import { OX_BLUE, OX_TEAL, OX_STEP, OX_ARROW_AT, OX_CROSS, OX_CORNER, OX_ARROW } from './ox-brand.js';
// Nettvia diagram: currency nodes at their places in The Problem (read from the homepage design, mapped to a
// 1000 x 1000 space) with r = their slot in the ring of The Solution (0 = top, clockwise in 45 degree steps)
const NV_MAP = (x, y) => [Math.round(60 + (x - 60) / 315 * 880), Math.round(250 + (y - 95) / 205 * 500)];
export const NV_NET = {
  nodes: [['JPY', 122, 114, 1], ['GBP', 213, 111, 0], ['EUR', 148, 155, 6], ['USD', 228, 182, 7], ['EUR', 277, 210, 3], ['GBP', 157, 256, 5], ['JPY', 258, 257, 4], ['USD', 342, 275, 2]]
    .map(([c, x, y, r]) => { const [X, Y] = NV_MAP(x, y); return { c, x: X, y: Y, r }; }),
  dim: [[68, 122], [80, 176], [97, 105], [104, 136], [124, 158], [165, 168], [186, 168], [194, 186], [215, 232], [174, 123], [237, 112], [264, 190], [295, 170], [300, 205], [330, 236], [354, 204], [366, 259], [303, 297], [215, 266], [198, 230]].map(([x, y]) => NV_MAP(x, y)),
  edges: [[0, 2], [0, 8], [0, 9], [2, 3], [3, 4], [1, 17], [1, 11], [3, 13], [4, 7], [4, 12], [5, 3], [5, 6], [6, 7], [6, 22], [7, 25], [2, 13], [5, 26], [4, 21], [0, 10], [12, 14], [3, 15], [6, 24], [1, 3]],
};

export const IMG = '/assets/img/';
export const srcset = (sizes) => sizes.map(([f, w]) => `${IMG}${f} ${w}w`).join(', ');
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// display names: a long name may break after its inner full stop ("Own." / "Solutions"), never inside a word
export const brk = (s) => esc(s).replace(/\.(?=[A-Za-z])/g, '.<wbr>');
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

// What a few blocks need to know about the visitor. These are the values the prerendered HTML assumes; main.js sets the
// real ones, and renderCase replaces only the blocks that come out differently.
export const env = { reduce: false, alphaVideo: true, vw: 1440, dpr: 1 };
const DEFAULTS = { ...env };

/* ---------- project covers (07 §A6) ----------
   Every placement (Home, Work canvas and list, Studio, Next project, case cover) renders a project's cover from
   covers in data.js, so a replaced cover changes everywhere at once. fmt: port 3:4, land 4:3, home, case 3:5. */
const coverSet = (c, fmt) => (fmt === 'case' ? c.case.img : fmt === 'home' ? c.home?.img || c.port : c[fmt]);
const BOX = { port: 4 / 3, land: 3 / 4, case: 5 / 3 }; // height / width of each format
const animFmt = (a, fmt) => (fmt === 'home' ? (a?.at?.home || a?.img?.home ? 'home' : 'port') : fmt);
// the still (and the entrance layer, if the project has one); width/height are the largest file's
export const coverImg = (id, fmt, sizes, { alt = '', eager = false } = {}) => {
  const c = covers[id], set = coverSet(c, fmt), L = set[set.length - 1], enter = c.anim?.enter?.[animFmt(c.anim, fmt)];
  const im = (s, extra) => `<img${extra} src="${IMG}${s[0][0]}" srcset="${srcset(s)}" sizes="${sizes}" width="${L[1]}" height="${L[2]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`;
  return im(set, ` alt="${esc(alt)}"`) + (enter ? im(enter, ' class="cv-x" alt="" aria-hidden="true"') : '');
};
// what the container needs for the motion layer: data-cv (loop), data-cv-enter, and the field behind a transparent
// video with the video's place (style). bg: false where the container already paints it (case cover).
export const coverBox = (id, fmt, { bg = true } = {}) => {
  const a = covers[id].anim, f = a && animFmt(a, fmt), st = [];
  if (!a) return { attr: '', style: '' };
  if (bg && a.bg) st.push(`background:${a.bg}`);
  if (a.at?.[f]) {
    // the container's centre in the video's own box, so hover and reveal scale the video exactly like the still
    const [l, tp, h] = a.at[f], k = BOX[f] || 4 / 3, w = h * k * (a.ar || 1);
    st.push(`--cv-l:${l}%;--cv-t:${tp}%;--cv-h:${h}%;--cv-o:${((50 - l) / w * 100).toFixed(2)}% ${((50 - tp) / h * 100).toFixed(2)}%`);
  }
  return { attr: `${a.video || a.img?.[f] ? ` data-cv="${id}:${f}"` : ''}${a.enter?.[f] ? ' data-cv-enter' : ''}`, style: st.join(';') };
};

/* ---------- CAAPA logo construction: geometry of the original vectors (outlines x1.62 = symbol) ---------- */
export const CX = (() => {
  const S = { pk: [95.104, 84.235], c: [62.643, 83.592], ar: [29.92, 64.057] }, SYM = [153.738, 136.161], LOGO = [422.175, 93.949];
  const L = { w: { W: 1920, H: 1080, k1: 4.6, gap: 220, cy: 500, k: 4.2, L: 3.2 }, t: { W: 1000, H: 1250, k1: 3.8, gap: 90, cy: 560, k: 4.6, L: 2.1 } };
  const geo = {};
  for (const [id, l] of Object.entries(L)) {
    const s1 = {}; let x = (l.W - (S.pk[0] + S.c[0] + S.ar[0]) * l.k1 - 2 * l.gap) / 2;
    for (const e of ['pk', 'c', 'ar']) { s1[e] = [x, l.cy - S[e][1] * l.k1 / 2, l.k1]; x += S[e][0] * l.k1 + l.gap; }
    const ox = l.W / 2 - SYM[0] * l.k / 2, oy = l.H / 2 - SYM[1] * l.k / 2, ko = 1.62 * l.k;
    const s2 = { pk: [ox, oy, ko], c: [ox, oy, ko], ar: [ox + 106 * l.k, oy + 16.5 * l.k, ko] };
    const lx = (l.W - LOGO[0] * l.L) / 2, ly = (l.H - LOGO[1] * l.L) / 2;
    geo[id] = { ...l, s1, s2, sym: [ox, oy, l.k], end: [lx, ly, l.L * LOGO[1] / SYM[1]], logo: [lx, ly, l.L], box: [ox, oy, SYM[0] * l.k, SYM[1] * l.k] };
  }
  const tf = (t) => `translate(${t[0].toFixed(2)} ${t[1].toFixed(2)}) scale(${t[2].toFixed(4)})`;
  const svg = (id) => {
    const g = geo[id], [bx, by, bw, bh] = g.box, ln = (x1, y1, x2, y2) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
    const guides = [bx, bx + bw, bx + 106 * g.k].map((x) => ln(x, by - 110, x, by + bh + 110)).join('') + [by, by + bh / 2, by + bh].map((y) => ln(bx - 150, y, bx + bw + 150, y)).join('');
    const out = (e, col) => `<g class="cx-o" data-e="${e}" transform="${tf(g.s1[e])}" stroke="${col}">${CP[e].map((d) => `<path d="${d}"/>`).join('')}</g>`;
    return `<svg viewBox="0 0 ${g.W} ${g.H}" data-l="${id}" aria-hidden="true" focusable="false"><g class="cx-g">${guides}</g>
      <g class="cx-sym" transform="${tf(g.sym)}">${CP.sym.map(([d, f]) => `<path class="cx-f" d="${d}" fill="${f}"/>`).join('')}</g>
      ${out('pk', '#1B687C')}${out('c', '#EF7335')}${out('ar', '#13153F')}
      <g class="cx-ls" transform="${tf(g.logo)}">${CP.lsym.map(([d, f]) => `<path d="${d}" fill="${f}"/>`).join('')}</g>
      <g class="cx-w" transform="${tf(g.logo)}">${CP.word.map(([d, f]) => `<path d="${d}" fill="${f}"/>`).join('')}</g></svg>`;
  };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), seg = (p, a, b) => clamp01((p - a) / (b - a));
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // p: 0..1 through the four states
  const set = (svgEl, p) => {
    const g = geo[svgEl.dataset.l], a = ease(seg(p, 0.08, 0.36)), o = 1 - seg(p, 0.64, 0.72), m = ease(seg(p, 0.72, 0.9));
    svgEl.querySelectorAll('.cx-o').forEach((el) => { const e = el.dataset.e; el.setAttribute('transform', tf(mix(g.s1[e], g.s2[e], a))); el.style.opacity = o; });
    svgEl.querySelector('.cx-g').style.opacity = (seg(p, 0.3, 0.42) * (1 - seg(p, 0.62, 0.7))).toFixed(3);
    svgEl.querySelectorAll('.cx-f').forEach((el, i) => { const f = ease(seg(p, 0.44 + i * 0.04, 0.56 + i * 0.04)); el.style.opacity = f.toFixed(3); el.style.transform = `scale(${(0.9 + 0.1 * f).toFixed(4)})`; });
    const sym = svgEl.querySelector('.cx-sym'), sw = seg(p, 0.9, 0.95);
    sym.setAttribute('transform', tf(mix(g.sym, g.end, m))); sym.style.opacity = (1 - sw).toFixed(3);
    svgEl.querySelector('.cx-ls').style.opacity = sw.toFixed(3);
    const w = svgEl.querySelector('.cx-w'), wo = ease(seg(p, 0.8, 0.94));
    w.style.opacity = wo.toFixed(3); w.setAttribute('transform', tf([g.logo[0] + (1 - wo) * 36, g.logo[1], g.logo[2]]));
    return p < 0.3 ? 0 : p < 0.44 ? 1 : p < 0.72 ? 2 : 3;
  };
  return { svg, set };
})();
const cxSvg = CX.svg;


/* ---------- case study: curated next project (nextMap in data.js), whole block is one link ---------- */
const nextNav = (cs) => {
  const [id, why] = nextMap[cs.id] || [cs.next, ''];
  const to = caseStudies[id];
  if (!to || id === cs.id) return '<nav class="cs-next" aria-label="More work"><a class="cs-nx" href="/work/"><span class="cs-nx-l"><span class="label">Next</span><span class="cs-next-t">All work</span></span><span class="cs-nx-go" aria-hidden="true"><svg><use href="#arrow"/></svg></span></a></nav>';
  const box = coverBox(id, 'port');
  const thumb = covers[id] ? `<span class="cs-nx-img"${box.attr}${box.style ? ` style="${box.style}"` : ''}>${coverImg(id, 'port', '(max-width:600px) 34vw, 16vw')}</span>` : '';
  return `<nav class="cs-next" aria-label="Next project"><a class="cs-nx" href="/work/${id}/">
    <span class="cs-nx-l"><span class="label">Next project${why ? `<span class="cs-nx-why"> · ${esc(why)}</span>` : ''}</span><span class="cs-next-t">${brk(to.name)}</span></span>
    <span class="cs-nx-r">${thumb}<span class="cs-nx-go" aria-hidden="true"><svg><use href="#arrow"/></svg></span></span></a></nav>`;
};


/* ---------- lists on Home, Work and Studio ---------- */
export const homeGrid = () => homeOrder.map((id) => byId[id]).map((p) => {
    const c = covers[p.id], box = coverBox(p.id, 'home');
    const media = `<div class="p-media"${box.attr} style="aspect-ratio:${c.home?.ratio || '3/4'};${box.style}">${coverImg(p.id, 'home', p.sizes, { alt: c.home?.alt || c.alt })}</div>
        <div class="p-meta"><h3 class="p-name" id="p-${p.id}">${esc(p.name)}</h3><p class="p-sector">${esc(p.sector)}</p></div>`;
    return `<li class="project"><article aria-labelledby="p-${p.id}">${p.case
      ? `<a class="p-link" href="${p.case}" data-cursor="View">${media}<span class="sr-only"> (view case study)</span></a>`
      : `<div class="p-link" data-cursor="Soon">${media}</div>`}</article></li>`;
  }).join('');

export const workListHtml = () => workList.map((id) => {
    const p = byId[id], box = coverBox(id, 'port');
    const media = `<div class="media"${box.attr}${box.style ? ` style="${box.style}"` : ''}>${coverImg(id, 'port', '(max-width:700px) 92vw, 623px', { alt: covers[id].alt })}</div>`;
    const text = `<h2>${esc(p.name)}</h2><p>${esc(p.sector)}</p>`;
    return `<li>${p.case ? `<a href="${p.case}">${media}${text}<p class="soon">View case study</p></a>` : `<div class="wk-li">${media}${text}<p class="soon">Case study coming soon</p></div>`}</li>`;
  }).join('');

export const processHtml = () => process.map((s, i) => `<li class="st-card c${i % 3}"><div class="st-ph"><img class="st-photo" src="${IMG}${s.img[0][0]}" width="${s.img[0][1]}" height="${s.img[0][2]}" alt="" decoding="async"><canvas aria-hidden="true"></canvas></div>
    <div class="st-name"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('');

export const capabilitiesHtml = () => capabilities.map((c, i) => `<div class="st-acc-item">
    <h3><button type="button" aria-expanded="false" aria-controls="cap-${i}" id="cap-b-${i}"><span class="st-acc-l" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span class="st-acc-t">${esc(c.title)}</span><span class="st-acc-i" aria-hidden="true"></span></button></h3>
    <div class="st-acc-p" id="cap-${i}" role="region" aria-labelledby="cap-b-${i}" hidden><div class="st-acc-in"><p>${esc(c.text)}</p><h4>What it covers</h4><ul>${c.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></div></div>`).join('');

export const featuredHtml = () => studioFeatured.map((id) => {
    const p = byId[id], box = coverBox(id, 'port');
    return `<li class="st-feat-item"><a class="st-feat-card" href="${p.case}"><span class="st-feat-ph"${box.attr} style="${box.style}">${coverImg(id, 'port', '(max-width:639px) 86vw, (max-width:1023px) 46vw, (max-width:1439px) 31vw, 23vw', { alt: covers[id].alt })}</span>
      <span class="st-feat-meta"><span class="st-feat-name">${esc(p.name)}</span><span class="st-feat-sec">${esc(p.sector)}</span></span><span class="sr-only"> (view case study)</span></a></li>`;
  }).join('');

/* ---------- case study blocks: one renderer for every case study ---------- */
const pic = (img, sizes, alt, eager) => `<img src="${IMG}${img[0][0]}" srcset="${srcset(img)}" sizes="${sizes}" width="${img[img.length - 1][1]}" height="${img[img.length - 1][2]}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const SIZES = { full: '(max-width:820px) 92vw, 95vw', 'full bleed': '100vw', wide: '(max-width:820px) 92vw, 79vw', left: '(max-width:820px) 92vw, 63vw', right: '(max-width:820px) 92vw, 71vw', narrow: '(max-width:820px) 92vw, 40vw' };
const block = (b) => {
  if (b.type === 'text') return `<section class="cs-text${b.side === 'right' ? ' r' : ''}" data-rv><h2 class="cs-h">${esc(b.h)}</h2><p>${esc(b.p)}</p><span class="cs-n" aria-hidden="true">/ ${b.n}</span></section>`;
  if (b.type === 'statement') return `<p class="cs-statement" data-words><span class="sr-only">${esc(b.text)}</span>${b.text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="transition-delay:${i * 28}ms">${esc(w)}</span></span>`).join(' ')}</p>`;
  if (b.type === 'image') {
    // optional art-directed phone version (b.mob): a separate composition, not a crop of the desktop image
    const M = b.mob && b.mob[b.mob.length - 1];
    const media = M ? `<picture><source media="(max-width:600px)" srcset="${srcset(b.mob)}" sizes="92vw" width="${M[1]}" height="${M[2]}">${pic(b.img, SIZES[b.layout] || SIZES.full, b.alt)}</picture>` : pic(b.img, SIZES[b.layout] || SIZES.full, b.alt);
    return `<figure class="cs-fig ${b.layout}${b.sp ? ' sp' : ''}${b.settle ? ' cs-settle' : ''}" data-rv><div class="cs-media" style="aspect-ratio:${b.img[b.img.length - 1][1]}/${b.img[b.img.length - 1][2]}${M ? `;--arm:${M[1]}/${M[2]}` : ''}">${media}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // before/after: two equal-size exports stacked; a native range input moves the divide (keyboard, touch, pointer)
  if (b.type === 'compare') {
    const L = b.after[b.after.length - 1], s = SIZES[b.layout] || SIZES.full;
    return `<figure class="cs-fig cs-cmp ${b.layout}${b.sp ? ' sp' : ''}" data-rv><div class="cs-media cs-cmp-in" style="aspect-ratio:${L[1]}/${L[2]};--p:50%">
      <div class="cs-cmp-a">${pic(b.after, s, b.afterAlt)}</div>
      <div class="cs-cmp-b">${pic(b.before, s, b.beforeAlt)}</div>
      <input class="cs-cmp-r" type="range" min="0" max="100" step="1" value="50" aria-label="Compare before and after" aria-valuetext="Before 50%, after 50%">
      <span class="cs-cmp-h" aria-hidden="true"><span class="cs-cmp-k"><svg viewBox="0 0 24 12"><path d="M7 1 2 6l5 5M17 1l5 5-5 5"/></svg></span></span>
      <span class="cs-cmp-l b" aria-hidden="true">Before</span><span class="cs-cmp-l a" aria-hidden="true">After</span>
    </div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // two original animations side by side at their own proportions; stills for reduced motion.
  // An item with video plays that over its still; its animated WebP is only the fallback
  if (b.type === 'duo') {
    const still = env.reduce;
    return `<figure class="cs-fig cs-duo ${b.layout}${b.sp ? ' sp' : ''}" data-rv><div class="cs-duo-in${b.items.length === 1 ? ' one' : ''}">${b.items.map((it) => `<div class="cs-media${it.video ? ' cs-vid' : ''}" style="aspect-ratio:${it.w}/${it.h}"><img src="${IMG}${still || it.video ? it.still : it.src}" data-anim="${IMG}${it.src}" data-still="${IMG}${it.still}" width="${it.w}" height="${it.h}" alt="${esc(it.alt)}" loading="lazy" decoding="async">${it.video ? `<video data-webm="${IMG}${it.video[0]}" data-mp4="${IMG}${it.video[1]}" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>` : ''}</div>`).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // looping motion blocks (marquee rows, story columns, crossfade): run only near the middle of the viewport,
  // paused with the site-wide control; reduced motion holds a still frame
  const tile = (it, sizes) => `<img src="${IMG}${it.img[0][0]}" srcset="${srcset(it.img)}" sizes="${sizes}" width="${it.img[it.img.length - 1][1]}" height="${it.img[it.img.length - 1][2]}" alt="${esc(it.alt || '')}" loading="lazy" decoding="async">`;
  // each row / column is one strip image (posts or story frames with their gaps), shown twice for a seamless loop
  const strip = (it, sizes, hidden) => `<img src="${IMG}${it.img[0][0]}" srcset="${srcset(it.img)}" sizes="${sizes}" width="${it.img[it.img.length - 1][1]}" height="${it.img[it.img.length - 1][2]}" alt="${hidden ? '' : esc(it.alt)}"${hidden ? ' aria-hidden="true"' : ''} loading="lazy" decoding="async">`;
  if (b.type === 'marquee') {
    return `<figure class="cs-fig cs-loop cs-mq bleed${env.reduce ? ' paused' : ''}" data-rv data-loop><div class="cs-mq-in">${b.rows.map((row, r) => {
      const sz = `(max-width:820px) ${Math.round(row.n * 52 * 1.05)}vw, ${Math.round(row.n * 25 * 1.05)}vw`;
      return `<div class="cs-mq-row${r % 2 ? ' rev' : ''}" style="--d:${b.speed[r]}s;--o:${(b.offset || [])[r] || 0}"><div class="cs-mq-track">${strip(row, sz)}${strip(row, sz, true)}</div></div>`;
    }).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  if (b.type === 'stories') {
    return `<figure class="cs-fig cs-loop cs-st ${b.layout || 'full'}${env.reduce ? ' paused' : ''}" data-rv data-loop><div class="cs-st-in">${b.cols.map((col, c) => `<div class="cs-st-col${c % 2 ? ' rev' : ''}" style="--d:${b.speed[c]}s;--o:${b.offset[c]}"><div class="cs-st-track">${strip(col, '(max-width:820px) 44vw, 23vw')}${strip(col, '(max-width:820px) 44vw, 23vw', true)}</div></div>`).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // one continuous artwork, full bleed; on narrow screens it keeps a readable height and scrolls sideways
  if (b.type === 'pano') {
    const L = b.img[b.img.length - 1];
    return `<figure class="cs-fig cs-pano bleed" data-rv><div class="cs-pano-in" tabindex="0" role="group" aria-label="${esc(b.caption)}, scrolls sideways on small screens"><img src="${IMG}${b.img[0][0]}" srcset="${srcset(b.img)}" sizes="(max-width:820px) ${Math.round(L[1] / L[2] * 100 * 0.6)}vh, 100vw" width="${L[1]}" height="${L[2]}" alt="${esc(b.alt)}" loading="lazy" decoding="async"></div><figcaption>${esc(b.caption)}<span class="cs-pano-hint" aria-hidden="true">Swipe to follow the series</span></figcaption></figure>`;
  }
  if (b.type === 'fade') {
    const L = b.items[0].img[b.items[0].img.length - 1];
    return `<figure class="cs-fig cs-loop cs-fade ${b.layout}${env.reduce ? ' paused' : ''}" data-rv data-loop data-fade><div class="cs-media cs-fade-in" style="aspect-ratio:${L[1]}/${L[2]}">${b.items.map((it, i) => `<div class="cs-fade-s${i ? '' : ' on'}"${i ? ' aria-hidden="true"' : ''}>${tile(it, SIZES[b.layout] || SIZES.full)}</div>`).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // vector composition (inline SVG, sharp at any size); an element with class v-enter makes a one-time entrance
  if (b.type === 'vector') {
    return `<figure class="cs-fig cs-vec ${b.layout || 'full'}${b.sp ? ' sp' : ''}" data-rv${b.ring ? ' data-ring' : ''}><div class="cs-media cs-vec-in" role="img" aria-label="${esc(b.alt)}"><div class="cs-vec-d" style="aspect-ratio:${b.w[0]}/${b.w[1]}${b.bg ? `;background:${b.bg}` : ''}">${b.svg}</div>${b.mob ? `<div class="cs-vec-m" style="aspect-ratio:${b.mw[0]}/${b.mw[1]}${b.bg ? `;background:${b.bg}` : ''}">${b.mob}</div>` : ''}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // image sets that change in place (flap board, circular reveal): the first image is in the markup,
  // the rest are listed on the element and loaded just before they are shown
  const set = (items) => esc(JSON.stringify(items.map((it) => ({ s: IMG + it.img[0][0], ss: srcset(it.img), a: it.alt, o: it.o }))));
  const first = (it, sizes) => `<img src="${IMG}${it.img[0][0]}" srcset="${srcset(it.img)}" sizes="${sizes}" width="${it.img[it.img.length - 1][1]}" height="${it.img[it.img.length - 1][2]}" alt="${esc(it.alt)}" loading="lazy" decoding="async">`;
  if (b.type === 'flap') {
    return `<figure class="cs-fig cs-loop cs-fl ${b.layout || 'full'}${env.reduce ? ' paused' : ''}" data-rv data-loop data-flap><div class="cs-fl-in">${b.cols.map((col) => `<div class="cs-fl-card" data-i="0" data-set="${set(col.items)}">${first(col.items[0], '(max-width:820px) 46vw, 24vw')}</div>`).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  if (b.type === 'iris') {
    const sz = ['(max-width:820px) 88vw, 45vw', '(max-width:820px) 43vw, 22vw', '(max-width:820px) 43vw, 22vw'];
    return `<figure class="cs-fig cs-loop cs-ir ${b.layout || 'full'}${env.reduce ? ' paused' : ''}" data-rv data-loop data-iris><div class="cs-ir-in">${b.slots.map((sl, k) => `<div class="cs-ir-slot s${k + 1}" data-i="0" data-set="${set(sl.items)}">${first(sl.items[0], sz[k] || sz[1])}</div>`).join('')}</div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // layered composition: images placed on a fixed canvas (desktop), stacked with overlaps on phones;
  // optional depth (par: px of scroll parallax per layer) or a staggered entrance (stagger)
  if (b.type === 'comp') {
    const [W, H] = b.w;
    return `<figure class="cs-fig cs-comp ${b.layout || 'full'}${b.stagger ? ' stg' : ''}${b.dock ? ' stg dock' : ''}${b.blend ? ' mult' : ''}" data-rv><div class="cs-comp-in" style="aspect-ratio:${W}/${H}${b.bg ? `;--bg:${b.bg}` : ''}">${b.layers.map((L, k) => {
      // optional crop: [sx, sy, sw, sh] of a shared sprite image (one file for several layers)
      const im = L.img[L.img.length - 1], wv = (L.w / W * 100).toFixed(3), cr = L.crop, ar = cr ? `${cr[2]}/${cr[3]}` : `${im[1]}/${im[2]}`;
      const st = `left:${(L.x / W * 100).toFixed(3)}%;top:${(L.y / H * 100).toFixed(3)}%;width:${wv}%;aspect-ratio:${ar};--i:${k}${L.mw ? `;--mw:${L.mw}%` : ''}${L.ml != null ? `;--ml:${L.ml}%` : ''}${L.mt != null ? `;--mt:${L.mt}%` : ''}`;
      const sz = `(max-width:600px) ${Math.round((L.mw || 100) * (cr ? im[1] / cr[2] : 1))}vw, ${Math.round(wv * (b.layout === 'full bleed' ? 1 : 0.95) * (cr ? im[1] / cr[2] : 1))}vw`;
      const media = cr ? `<img class="cs-crop" src="${IMG}${L.img[0][0]}" srcset="${srcset(L.img)}" sizes="${sz}" width="${im[1]}" height="${im[2]}" alt="${esc(L.alt)}" loading="lazy" decoding="async" style="width:${(im[1] / cr[2] * 100).toFixed(3)}%;height:${(im[2] / cr[3] * 100).toFixed(3)}%;left:${(-cr[0] / cr[2] * 100).toFixed(3)}%;top:${(-cr[1] / cr[3] * 100).toFixed(3)}%">` : first(L, sz);
      return `<div class="cs-comp-l${L.shadow ? ' sh' : ''}${k ? '' : ' base'}${L.mh ? ' mh' : ''}" style="${st}"${L.par ? ` data-par="${L.par}"` : ''}><div class="cs-comp-r">${media}</div></div>`;
    }).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // full-bleed render that drifts along its own perspective while it crosses the viewport (scroll-linked, no loop)
  if (b.type === 'drift') {
    const L = b.img[b.img.length - 1], M = b.mob && b.mob[b.mob.length - 1];
    const img = pic(b.img, '100vw', b.alt);
    return `<figure class="cs-fig cs-drift bleed" data-rv data-drift><div class="cs-media" style="aspect-ratio:${L[1]}/${L[2]}${M ? `;--arm:${M[1]}/${M[2]}` : ''}"><div class="cs-drift-in">${M ? `<picture><source media="(max-width:600px)" srcset="${srcset(b.mob)}" sizes="100vw" width="${M[1]}" height="${M[2]}">${img}</picture>` : img}</div></div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // logo construction (CAAPA, reusable pattern): a sticky stage scrubbed by scroll, four states drawn from the
  // original vectors; reduced motion shows the four states side by side instead
  if (b.type === 'construct') {
    const steps = `<ol class="cs-cx-steps">${b.steps.map((t, i) => `<li${i ? '' : ' class="on"'}><span>0${i + 1}</span>${esc(t)}</li>`).join('')}</ol>`;
    if (env.reduce) return `<figure class="cs-fig cs-cx static full" data-rv><div class="cs-cx-grid" role="img" aria-label="${esc(b.alt)}">${[0.02, 0.42, 0.62, 1].map((p) => `<div class="cs-cx-stage" data-cxp="${p}">${cxSvg('w')}</div>`).join('')}</div>${steps}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
    return `<figure class="cs-fig cs-cx bleed" data-cx><div class="cs-trk"><div class="cs-cx-stick"><div class="cs-cx-stage w" role="img" aria-label="${esc(b.alt)}">${cxSvg('w')}</div><div class="cs-cx-stage t" aria-hidden="true">${cxSvg('t')}</div>${steps}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // a page scrolling inside the original laptop presentation; sticky, scrubbed by scroll with holds at key sections
  if (b.type === 'screen') {
    const [W, H] = b.stage, pc = (v, d) => (v / d * 100).toFixed(3) + '%', L = b.lap.img[b.lap.img.length - 1], P = b.page.img[b.page.img.length - 1], [wx, wy, ww, wh] = b.win;
    const rt = b.strands ? `<svg class="cs-scr-rt" viewBox="${b.strands.box.join(' ')}" style="left:${pc(b.strands.x, W)};top:${pc(b.strands.y, H)};width:${pc(b.strands.w, W)}" aria-hidden="true">${b.strands.paths.map(([x, y, d]) => `<path transform="translate(${x} ${y})" d="${d}" pathLength="1"/>`).join('')}</svg>` : '';
    return `<figure class="cs-fig cs-scr bleed${env.reduce ? ' static' : ''}" data-scr data-rv style="--bg:${b.bg}"><div class="cs-trk"><div class="cs-scr-stick"><div class="cs-scr-stage" style="aspect-ratio:${W}/${H}">${rt}
      <img class="cs-scr-lap" src="${IMG}${b.lap.img[0][0]}" srcset="${srcset(b.lap.img)}" sizes="(max-width:820px) 100vw, ${Math.round(b.lap.w / W * 100)}vw" width="${L[1]}" height="${L[2]}" alt="${esc(b.lap.alt)}" loading="lazy" decoding="async" style="left:${pc(b.lap.x, W)};top:${pc(b.lap.y, H)};width:${pc(b.lap.w, W)}">
      <div class="cs-scr-win" style="left:${pc(wx, W)};top:${pc(wy, H)};width:${pc(ww, W)};height:${pc(wh, H)}"${env.reduce ? ` tabindex="0" role="region" aria-label="${esc(b.page.alt)}, scrollable"` : ''}><img class="cs-scr-page" src="${IMG}${b.page.img[0][0]}" srcset="${srcset(b.page.img)}" sizes="(max-width:820px) 50vw, 40vw" width="${P[1]}" height="${P[2]}" alt="${esc(b.page.alt)}" loading="lazy" decoding="async" data-stops="${b.stops.join(',')}"></div>
    </div></div></div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // Minglo (07 §A13): the live minglo.app in one large browser window. On desktop its feature cards stack the way the
  // site's own cards do (each slides up under the fixed header); on phones the mobile site scrolls. Reduced motion: the
  // window's page is scrollable
  if (b.type === 'stack') {
    const st = env.reduce, last = (s) => s[s.length - 1];
    const im = (s, cls, sz) => `<img class="${cls}" src="${IMG}${s[0][0]}" srcset="${srcset(s)}" sizes="${sz}" width="${last(s)[1]}" height="${last(s)[2]}" alt="" loading="lazy" decoding="async">`;
    const reg = st ? ` tabindex="0" role="region" aria-label="${esc(b.alt)}, scrollable"` : '';
    const D = '(max-width:700px) 1px, min(84vw, 1480px)', M = '(max-width:700px) 80vw, 1px';
    return `<figure class="cs-fig cs-st bleed${st ? ' static' : ''}" data-st data-rv><div class="cs-trk"><div class="cs-st-stick"><div class="cs-st-win"${st ? '' : ` role="img" aria-label="${esc(b.alt)}"`}><div class="cs-st-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(b.url)}</span></div>
      <div class="cs-st-vp cs-st-d"${reg}>${im(b.dhead, 'cs-st-h', D)}${b.d.map((s, i) => im(s, i ? 'cs-st-f cs-st-up' : 'cs-st-f', D)).join('')}</div>
      <div class="cs-st-vp cs-st-m"${reg}>${im(b.mhead, 'cs-st-h', M)}<div class="cs-st-mp">${im(b.m, 'cs-st-mf', M)}</div></div>
    </div></div></div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // three phones whose pages scroll one after another (sticky, scrubbed); scrollable screens for reduced motion
  if (b.type === 'phones') {
    const [W, H] = b.stage, [mW, mH] = b.mstage, S = b.sprite[b.sprite.length - 1], n = b.phones.length;
    return `<figure class="cs-fig cs-ph full${env.reduce ? ' static' : ''}" data-ph data-rv><div class="cs-trk"><div class="cs-ph-stick"><div class="cs-ph-stage" style="--ar:${W}/${H};--mar:${mW}/${mH}">${b.phones.map((ph) => `<div class="cs-ph-p" style="--x:${(ph.x / W * 100).toFixed(3)}%;--y:${(ph.y / H * 100).toFixed(3)}%;--w:${(b.pw / W * 100).toFixed(3)}%;--mx:${(ph.mx / mW * 100).toFixed(3)}%;--my:${(ph.my / mH * 100).toFixed(3)}%;--mw:${(b.mpw / mW * 100).toFixed(3)}%"><div class="cs-ph-s"${env.reduce ? ` tabindex="0" role="region" aria-label="${esc(ph.alt)}, scrollable"` : ''}><img src="${IMG}${b.sprite[0][0]}" srcset="${srcset(b.sprite)}" sizes="(max-width:600px) 92vw, 50vw" width="${S[1]}" height="${S[2]}" alt="${esc(ph.alt)}" loading="lazy" decoding="async" data-h="${ph.h}" style="width:${n * 100}%;left:${-ph.col * 100}%"></div></div>`).join('')}</div></div></div><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }
  // static set of equal posts: four across, two on phones
  if (b.type === 'grid') {
    return `<figure class="cs-fig cs-grid ${b.layout || 'full'}${b.sp ? ' sp' : ''}" data-rv><div class="cs-grid-in">${b.items.map((it) => `<div class="cs-grid-it">${first(it, '(max-width:820px) 46vw, 24vw')}</div>`).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // AERO (reusable): the brand pattern assembling on a sticky stage, scrubbed by scroll — lattice lines draw,
  // the dark plane wipes up along the 30 degree cut, modules settle into their cells; reduced motion = final state
  if (b.type === 'lattice') {
    const steps = `<ol class="cs-cx-steps cs-lat-steps">${b.steps.map((t, i) => `<li${i ? '' : ' class="on"'}><span>0${i + 1}</span>${esc(t)}</li>`).join('')}</ol>`;
    const st = env.reduce;
    return `<figure class="cs-fig cs-lat ${st ? 'static full' : 'bleed'}" data-lat${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-lat-stick"><div class="cs-lat-stage" role="img" aria-label="${esc(b.alt)}">${AE_PAT('ae-lat-')}</div>${steps}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // AERO (reusable): flat artwork bands laid on an axis inside a panel, beside a photograph; the bands drift
  // along their own length while the block crosses the viewport (scroll-linked, no loop)
  if (b.type === 'band') {
    const [W, H] = b.w, S = b.strip.img[b.strip.img.length - 1], P = b.photo.img[b.photo.img.length - 1];
    return `<figure class="cs-fig cs-band ${b.layout || 'full'}" data-rv data-band><div class="cs-band-in" style="--ar:${W}/${H};--bg:${b.bg};--pw:${(b.panel / W * 100).toFixed(3)}%">
      <div class="cs-band-art" role="img" aria-label="${esc(b.strip.alt)}">${b.bands.map((d) => `<div class="cs-band-s" style="left:${(d.cx / b.panel * 100).toFixed(3)}%;top:${(d.cy / H * 100).toFixed(3)}%;width:${(d.len / b.panel * 100).toFixed(3)}%;aspect-ratio:${S[1]}/${S[2]};--a:${d.a}deg" data-k="${d.k}"><img src="${IMG}${b.strip.img[0][0]}" srcset="${srcset(b.strip.img)}" sizes="${Math.round(d.len / W * 100 * 1.2)}vw" width="${S[1]}" height="${S[2]}" alt="" loading="lazy" decoding="async"></div>`).join('')}</div>
      <div class="cs-band-ph">${pic(b.photo.img, '(max-width:600px) 92vw, 45vw', b.photo.alt)}</div>
    </div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // AERO (reusable): three long pages side by side in a sticky stage; scroll moves each through its whole length
  // in the same time, so the longer pages travel faster; reduced motion = scrollable windows
  if (b.type === 'cols') {
    const st = env.reduce;
    return `<figure class="cs-fig cs-cols bleed${st ? ' static' : ''}" data-cols data-rv style="--bg:${b.bg}"><div class="cs-trk"><div class="cs-cols-stick"><div class="cs-cols-stage">${b.pages.map((pg) => { const L = pg.img[pg.img.length - 1]; return `<div class="cs-cols-w"${st ? ` tabindex="0" role="region" aria-label="${esc(pg.alt)}, scrollable"` : ''}><img src="${IMG}${pg.img[0][0]}" srcset="${srcset(pg.img)}" sizes="(max-width:600px) 44vw, 28vw" width="${L[1]}" height="${L[2]}" alt="${esc(pg.alt)}" loading="lazy" decoding="async"></div>`; }).join('')}</div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Evol. (own pattern): one isometric shipping box repeats into the brand's line pattern, fills into the tonal
  // burgundy field, and the winged bull charges onto it; sticky, scrubbed by scroll; reduced motion = final state
  if (b.type === 'field') {
    const C = EV_CUBE, B = EV_BULL, st = env.reduce, cubes = [];
    for (let r = -11; r <= 4; r++) {
      const cy = 824.02 + r * 166.95, x0 = (r & 1) ? 79.62 : 180.89;
      for (let k = -3; k <= 12; k++) { const cx = x0 + k * C.pitch; if (cx > -320 && cx < 2240) cubes.push({ cx, cy }); }
    }
    const f = (v) => v.toFixed(1), d = 0.42; // d: how far a cube's draw order follows the 45-degree brand diagonal
    const c0 = cubes.reduce((a, c) => (Math.hypot(c.cx - 960, c.cy - 657) < Math.hypot(a.cx - 960, a.cy - 657) ? c : a));
    const svgCubes = cubes.map((c) => { const { cx, cy } = c, dist = Math.hypot(c.cx - c0.cx, c.cy - c0.cy), diag = (c.cx - c.cy * 1.2);
      return `<g class="ev-c" data-d="${f(dist)}" data-g="${f(diag)}">
      <path class="ev-l" fill="${C.left}" d="M${f(cx - C.hw)} ${f(cy)}V${f(cy + C.side)}L${f(cx)} ${f(cy + C.foot)}V${f(cy + C.dn)}Z" pathLength="1"/>
      <path class="ev-r" fill="${C.right}" d="M${f(cx)} ${f(cy + C.dn)}L${f(cx + C.hw)} ${f(cy)}V${f(cy + C.side)}L${f(cx)} ${f(cy + C.foot)}Z" pathLength="1"/>
      <path class="ev-t" fill="${C.top}" d="M${f(cx - C.hw)} ${f(cy)}L${f(cx)} ${f(cy + C.dn)}L${f(cx + C.hw)} ${f(cy)}L${f(cx)} ${f(cy - C.up)}Z" pathLength="1"/></g>`; }).join('');
    const bull = `<g class="ev-bull"><svg x="${B.x}" y="${B.y - 120}" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}" overflow="visible">${B.d.map((p, i) => `<path${i === 1 ? ' class="ev-wing"' : ''} fill="${B.fill}" d="${p}" pathLength="1"/>`).join('')}</svg></g>`;
    const steps = `<ol class="cs-cx-steps cs-ev-steps">${b.steps.map((t, i) => `<li${i && !st ? '' : ' class="on"'}><span>0${i + 1}</span>${esc(t)}</li>`).join('')}</ol>`;
    return `<figure class="cs-fig cs-ev ${st ? 'static' : ''} bleed" data-ev${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-ev-stick"><div class="cs-ev-stage" role="img" aria-label="${esc(b.alt)}"><svg viewBox="0 0 1920 1080"><rect x="-600" y="-1600" width="3120" height="3600" fill="${C.bg}"/>${svgCubes}${bull}</svg></div>${steps}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Minglo (own pattern): the live product demo from minglo.app (transparent hand video) in three steps on the brand
  // gradient; each scroll step plays its part of the demo once and holds its last frame. WebKit (no alpha video) and
  // reduced motion get the three screens as one still, with the steps beside it
  if (b.type === 'demo') {
    const L = b.still.img[b.still.img.length - 1];
    const steps = (on) => `<ol class="cs-mg-steps">${b.steps.map((s, i) => `<li${on || !i ? ' class="on"' : ''}><span>0${i + 1}</span>${esc(s)}</li>`).join('')}</ol>`;
    if (env.reduce || !env.alphaVideo) return `<figure class="cs-fig cs-mg static left" data-rv><div class="cs-media" style="aspect-ratio:${L[1]}/${L[2]}">${pic(b.still.img, SIZES.left, b.still.alt)}</div>${steps(true)}</figure>`;
    return `<figure class="cs-fig cs-mg bleed" data-mg data-seg="${esc(JSON.stringify(b.seg))}"><div class="cs-trk"><div class="cs-mg-stick" style="--bg:${b.bg}">${steps(false)}<div class="cs-mg-v"><div class="cs-mg-ph"><video muted playsinline preload="auto" disablepictureinpicture aria-label="${esc(b.alt)}" src="${IMG}${b.video}"></video></div></div></div></div></figure>`;
  }
  // ACS (own pattern): the eleven parts of the symbol start apart and drift together with scroll; a goo filter
  // (blur + alpha threshold) joins them dot to dot whenever they touch, then the exact vectors take over. The
  // pointer is one more dot that sticks to the symbol. Reduced motion: the finished symbol
  if (b.type === 'dots') {
    const parts = (cls) => ACS_PARTS.map(([x, y, d], i) => `<path class="${cls}" data-i="${i}" transform="translate(${x} ${y})" d="${d}"/>`).join('');
    const st = env.reduce;
    return `<figure class="cs-fig cs-acs ${st ? 'static' : ''} bleed" data-acs${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-acs-stick" style="--bg:${ACS_RED}"><div class="cs-acs-stage" role="img" aria-label="${esc(b.alt)}"><svg viewBox="${ACS_BOX.join(' ')}"><defs><filter id="acs-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="22"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 36 -16"/></filter></defs>
      <g class="acs-goo" filter="url(#acs-goo)">${parts('acs-g')}<circle class="acs-cur" r="0" cx="0" cy="0"/></g><g class="acs-crisp">${parts('acs-c')}</g></svg></div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // OceanX (own pattern): the X module, then corner arrows climbing the 45° diagonal one step at a time, the last one
  // growing into the big arrow (all original modules and spacing of frame 4001:1991). Reduced motion: the finished stair
  if (b.type === 'climb') {
    const sh = (s, cls, tf) => `<g class="${cls}" transform="${tf}"><path transform="translate(${-s.o[0]} ${-s.o[1]})" d="${s.d}"/></g>`;
    const N = 4, corners = Array.from({ length: N }, (_, k) => sh(OX_CORNER, 'ox-k', `translate(${(k * OX_STEP[0]).toFixed(1)} ${(k * OX_STEP[1]).toFixed(1)})`)).join('');
    const L = [(N - 1) * OX_STEP[0] + OX_ARROW_AT[0], (N - 1) * OX_STEP[1] + OX_ARROW_AT[1]];
    const st = env.reduce;
    return `<figure class="cs-fig cs-ox ${st ? 'static' : ''} bleed" data-ox${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-ox-stick" style="--bg:${OX_BLUE};--teal:${OX_TEAL}"><div class="cs-ox-stage" role="img" aria-label="${esc(b.alt)}"><svg viewBox="-330 -1020 1520 1540">
      ${sh(OX_CROSS, 'ox-x', 'translate(-222 196)')}${corners}${sh(OX_ARROW, 'ox-a', `translate(${L[0].toFixed(1)} ${L[1].toFixed(1)})`)}</svg></div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Own (own pattern): the green full stop, drawn as halftone on a canvas. Scrolled, it dissolves from the edge inward
  // into the halftone ball of the holiday campaign; the pointer (or a finger) is a lens that grows the dots back.
  // Reduced motion: the finished halftone ball, no lens
  if (b.type === 'halftone') {
    const st = env.reduce;
    return `<figure class="cs-fig cs-own ${st ? 'static' : ''} bleed" data-own${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-own-stick"><canvas role="img" aria-label="${esc(b.alt)}"></canvas></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Nordix (own pattern): one grid, two editions. The six modules of the original Pattern slide (shapes and places
  // exact) slide along the 45 degree grid into place on the white 2025 grid. A 45 degree cut turns the lower right
  // into the 2026 edition, built the way the 2026 invitation builds it: a dark base, the blue band in colour dodge,
  // red and blue in linear dodge, so the same modules turn electric, magenta and cyan. Then the modules leave and
  // the three bars of the X close the seam. Reduced motion: the two editions side by side, still
  if (b.type === 'cut45') {
    const st = env.reduce, big = 'x="-4000" y="-4000" width="12000" height="12000"';
    const mods = (dodge) => NX_MODS.map(([c, d], i) => `<path class="nx45-m" data-i="${i}" fill="${c}" d="${d}"${dodge && c !== '#ffcb00' ? ' style="mix-blend-mode:plus-lighter"' : ''}/>`).join('');
    return `<figure class="cs-fig cs-nx45 ${st ? 'static' : ''} bleed" data-nx45${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-nx45-stick"><svg viewBox="0 0 1920 1080" role="img" aria-label="${esc(b.alt)}">
      <defs><clipPath id="nx45-cut"><path class="nx45-c" d="M9000 -3000H9001V-2999Z"/></clipPath><linearGradient id="nx45-bg" gradientUnits="userSpaceOnUse" x1="750" y1="750" x2="1150" y2="1150"><stop offset="0" stop-color="#6ba5f0"/><stop offset="1" stop-color="#084ba3"/></linearGradient></defs>
      <rect ${big} fill="#fff"/><path class="nx45-g" d="${NX_GRID}" stroke="#ededed"/><g>${mods(false)}</g>
      <g clip-path="url(#nx45-cut)"><g style="isolation:isolate"><rect ${big} fill="#191919"/><path d="M4500 -3000H5300L-3000 5300V4500Z" fill="url(#nx45-bg)" style="mix-blend-mode:color-dodge"/><path class="nx45-g" d="${NX_GRID}" stroke="#000"/>${mods(true)}</g></g>
      <path class="nx45-bar" fill="${NX_NAVY}" d="${NX_BAR}"/><path class="nx45-y" fill="${NX_YELLOW.fill}" d="${NX_YELLOW.d}"/><path class="nx45-r" fill="${NX_RED.fill}" d="${NX_RED.d}"/></svg>
      <p class="nx45-yr nx45-a" aria-hidden="true">2025</p><p class="nx45-yr nx45-b" aria-hidden="true">2026</p></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // A website shown whole in one stationary frame (07 §A14): the first screen holds, then the page scrolls to a chosen
  // end. No browser chrome, no minimap, no captions over the design. Reduced motion: the frame is a scrollable region
  if (b.type === 'pagescroll') {
    const st = env.reduce, L = b.tiles[0][b.tiles[0].length - 1];
    const reg = st ? ` tabindex="0" role="region" aria-label="${esc(b.alt)}, scrollable"` : ` role="img" aria-label="${esc(b.alt)}"`;
    return `<figure class="cs-fig cs-pg cs-pg--${b.theme} bleed${st ? ' static' : ''}" data-pg data-rv data-w="${b.W}" data-end="${b.end}"><div class="cs-trk"><div class="cs-pg-st"><div class="cs-pg-f" style="--ar:${b.W}/${b.view}"${reg}><div class="cs-pg-p">${b.tiles.map((t) => `<img src="${IMG}${t[0][0]}" srcset="${srcset(t)}" sizes="(max-width:700px) 92vw, min(78vw, 1560px)" width="${L[1]}" height="${L[2]}" alt="" loading="lazy" decoding="async">`).join('')}</div></div></div></div></figure>`;
  }
  // NAP website (own pattern, 07 §A16): the About NAP page, flat and large in one frame, held at four sections. The
  // site's own slanted grey plane (the 16° plane behind its content) rises through the frame and carries the next
  // section in: it covers the section in view, and the next one slides up behind its lower edge and settles. An
  // index under the frame names the sections. Reduced motion: the framed page is a scrollable region
  if (b.type === 'napsite') {
    const st = env.reduce, L = b.tiles[0][b.tiles[0].length - 1];
    const reg = st ? ` tabindex="0" role="region" aria-label="${esc(b.alt)}, scrollable"` : ` role="img" aria-label="${esc(b.alt)}"`;
    const page = (eager) => `<div class="cs-ns-p">${b.tiles.map((t) => `<img src="${IMG}${t[0][0]}" srcset="${srcset(t)}" sizes="(max-width:700px) 92vw, min(80vw, 1440px)" width="${L[1]}" height="${L[2]}" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`).join('')}</div>`;
    if (st) return `<figure class="cs-fig cs-ns static bleed" data-rv><div class="cs-trk"><div class="cs-ns-st"><div class="cs-ns-in"><div class="cs-ns-w"><div class="cs-ns-f"${reg}>${page(false)}</div></div></div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
    const ix = `<ol class="cs-ns-ix" aria-hidden="true">${b.stops.map((s, i) => `<li${i ? '' : ' class="on"'}><span>${String(i + 1).padStart(2, '0')}</span>${esc(s[1])}</li>`).join('')}</ol>`;
    return `<figure class="cs-fig cs-ns bleed" data-ns data-rv data-w="${b.W}" data-stops="${b.stops.map((s) => s[0]).join(',')}"><div class="cs-trk"><div class="cs-ns-st"><div class="cs-ns-in"><div class="cs-ns-w"><div class="cs-ns-f"${reg}><div class="cs-ns-l cs-ns-a">${page(true)}</div><div class="cs-ns-l cs-ns-b">${page(true)}</div><i class="cs-ns-pl"></i><i class="cs-ns-ed"></i></div>${ix}</div></div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // authentic interface parts at their own size, arranged with space between them; they rise in turn when seen
  if (b.type === 'parts') {
    return `<figure class="cs-fig cs-dp cs-dp--${b.theme} bleed" data-rv><div class="cs-dp-in">${b.items.map((it, i) => { const L = it.img[it.img.length - 1]; return `<div class="cs-dp-it cs-dp-${it.k}" style="--i:${i};--w:${L[1]}px"><img src="${IMG}${it.img[0][0]}" width="${L[1]}" height="${L[2]}" alt="${esc(it.alt)}" loading="lazy" decoding="async"></div>`; }).join('')}${b.caption ? `<p class="cs-dp-cap">${esc(b.caption)}</p>` : ''}</div></figure>`;
  }
  // three equal cards on the brand colour, offset in height; on scroll each drifts at its own rate
  if (b.type === 'cards') {
    const L = b.items[0][b.items[0].length - 1];
    return `<figure class="cs-fig cs-cd cs-cd--${b.theme} bleed" data-cd data-rv><div class="cs-cd-in" role="img" aria-label="${esc(b.alt)}">${b.items.map((s, i) => `<img class="cs-cd-it" style="--i:${i}" src="${IMG}${s[0][0]}" srcset="${srcset(s)}" sizes="(max-width:820px) min(78vw, 360px), min(27vw, 360px)" width="${L[1]}" height="${L[2]}" alt="" loading="lazy" decoding="async">`).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Nettvia (own pattern): the homepage diagram played live. The tangle of The Problem (positions read from the
  // design) untangles on scroll: each currency travels to its place in the ring of The Solution, the crossing lines
  // let go, and the dotted routes run out from the wordmark. Reduced motion: the original design image
  if (b.type === 'netting') {
    if (env.reduce) return block({ type: 'image', layout: 'full', img: b.img, alt: b.stillAlt || b.alt, caption: b.stillCaption || b.caption });
    const N = NV_NET, node = (n, i) => `<g class="nv-n" data-i="${i}"><circle r="40"/><text dy="7">${n.c}</text></g>`;
    const lines = N.edges.map(() => '<line class="nv-e"/>').join(''), dots = N.dim.map(() => '<circle class="nv-d" r="7"/>').join('');
    const rays = Array.from({ length: 8 }, (_, i) => { const a = (-90 + i * 45) * Math.PI / 180; return `<line class="nv-ray" x1="${(500 + 150 * Math.cos(a)).toFixed(1)}" y1="${(500 + 150 * Math.sin(a)).toFixed(1)}" x2="${(500 + 430 * Math.cos(a)).toFixed(1)}" y2="${(500 + 430 * Math.sin(a)).toFixed(1)}" pathLength="1"/><circle class="nv-o" r="9" cx="${(500 + 440 * Math.cos(a)).toFixed(1)}" cy="${(500 + 440 * Math.sin(a)).toFixed(1)}"/>`; }).join('');
    const [wx, wy, ww, wh] = NV_WORD_BOX, ws = 250 / ww;
    return `<figure class="cs-fig cs-nv bleed" data-nv><div class="cs-trk"><div class="cs-nv-stick" style="--bg:${NV_NAVY};--node:${NV_NODE}"><svg viewBox="0 0 1000 1000" role="img" aria-label="${esc(b.alt)}">${rays}${lines}${dots}
      <g class="nv-w" transform="translate(${(500 - 125).toFixed(1)} ${(500 - wh * ws / 2).toFixed(1)}) scale(${ws.toFixed(4)}) translate(${-wx} ${-wy})">${NV_WORD.map((d) => `<path d="${d}"/>`).join('')}</g>${N.nodes.map(node).join('')}</svg>
      <div class="cs-nv-cap" aria-hidden="true"><p class="nv-t"><span>The Problem</span><span>The Solution</span></p><p class="nv-s"><span>Manual | Costly | Uncertain</span><span>Automated | Affordable | Guaranteed</span></p></div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Equation (own pattern): the photography composite opened through the brand geometry. The base grid of circles
  // draws itself, the arch rises like a door, the two circles open like apertures, then a copper arc and a gold half
  // disc from the grid take their places. Shapes measured on the composite (1920 x 1240). Reduced motion: the image
  if (b.type === 'arches') {
    if (env.reduce) return block({ type: 'image', layout: 'full', img: b.img, alt: b.alt, caption: b.caption });
    const L = b.img[b.img.length - 1], src = (b.img.find((x) => x[1] >= Math.min(1920, env.vw * Math.min(2, env.dpr))) || L)[0];
    let grid = ''; for (let gy = -1110; gy <= 2400; gy += 107.5) for (let gx = -1170; gx <= 3100; gx += 215) grid += `<circle cx="${gx}" cy="${gy}" r="107.5" pathLength="1"/>`;
    return `<figure class="cs-fig cs-eq bleed" data-eq><div class="cs-trk"><div class="cs-eq-stick"><svg viewBox="0 0 1920 1240" role="img" aria-label="${esc(b.alt)}">
      <defs><clipPath id="eq-clip"><path class="eq-arch" d="M120 1300V550A430 430 0 0 1 980 550V1300Z"/><circle class="eq-c1" cx="1350" cy="398" r="0"/><circle class="eq-c2" cx="1589.5" cy="950.5" r="0"/></clipPath></defs>
      <g class="eq-grid">${grid}</g><image href="${IMG}${src}" width="1920" height="1240" clip-path="url(#eq-clip)"/>
      <path class="eq-cu" d="M1052.5 980A107.5 107.5 0 0 0 1267.5 980" pathLength="1"/><path class="eq-au" d="M1682.5 600A107.5 107.5 0 0 1 1897.5 600Z"/></svg></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // NAP (own pattern): the master symbol assembled stripe by stripe. The 13 original stripes fly in along their own
  // diagonal, in spectrum order from violet to cyan, alternately from below left and above right. Reduced motion: the symbol
  if (b.type === 'stripes') {
    const st = env.reduce;
    return `<figure class="cs-fig cs-np ${st ? 'static' : ''} bleed" data-np${st ? ' data-rv' : ''}><div class="cs-trk"><div class="cs-np-stick" style="--bg:${NP_NAVY}"><svg viewBox="-60 -40 313 273" role="img" aria-label="${esc(b.alt)}"><g class="np-all">${NP_STRIPES.map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('')}</g></svg></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // NAP Privé (own pattern), kept calm: one line of light is drawn along the arc of the key visual (circle fitted to
  // the bright arc of the 1920 x 1240 export: centre 1429, -322, r 1563), then the visual widens out of that line,
  // so the lockup arrives last. Reduced motion: the image
  if (b.type === 'dawn') {
    if (env.reduce) return block({ type: 'image', layout: 'full', img: b.img, alt: b.alt, caption: b.caption });
    const L = b.img[b.img.length - 1], src = (b.img.find((x) => x[1] >= Math.min(1920, env.vw * Math.min(2, env.dpr))) || L)[0];
    const arc = 'M-40 230A1563 1563 0 0 0 1960 1130';
    return `<figure class="cs-fig cs-pp bleed" data-pp><div class="cs-trk"><div class="cs-pp-stick"><svg viewBox="0 0 1920 1240" role="img" aria-label="${esc(b.alt)}">
      <defs><radialGradient id="pp-g" gradientUnits="userSpaceOnUse" cx="1429" cy="-322" r="3600"><stop class="pp-s0" offset="0" stop-color="#000"/><stop class="pp-s1" offset=".43" stop-color="#000"/><stop class="pp-s2" offset=".434" stop-color="#fff"/><stop class="pp-s2b" offset=".434" stop-color="#fff"/><stop class="pp-s3" offset=".438" stop-color="#000"/><stop offset="1" stop-color="#000"/></radialGradient>
      <mask id="pp-m" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1240"><rect width="1920" height="1240" fill="url(#pp-g)"/></mask><filter id="pp-glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter></defs>
      <image href="${IMG}${src}" width="1920" height="1240" mask="url(#pp-m)"/><path class="pp-glow" d="${arc}" pathLength="1" filter="url(#pp-glow)"/><path class="pp-line" d="${arc}" pathLength="1"/></svg></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // reChocolize (own pattern), the website's idea in one block: one flavour at a time. A camera moves over the
  // packaging photograph from box to box while the panel beside it takes that flavour's colour (sampled from its box)
  // and name. Reduced motion: the photograph
  if (b.type === 'flavours') {
    if (env.reduce) return block({ type: 'image', layout: b.layout || 'wide', img: b.img, alt: b.alt, caption: b.caption });
    const L = b.img[b.img.length - 1], src = (b.img.find((x) => x[1] >= Math.min(1920, env.vw * 0.7 * Math.min(2, env.dpr))) || L)[0];
    return `<figure class="cs-fig cs-rc bleed" data-rc data-stops="${esc(JSON.stringify(b.flavours.map((x) => x.at)))}" data-w="${L[1]}" data-h="${L[2]}" data-bw="${b.bw || L[1]}"><div class="cs-trk"><div class="cs-rc-stick">
      <div class="cs-rc-l"><ol class="cs-rc-names">${b.flavours.map((x, i) => `<li style="--c:${x.c};--t:${x.t}"${i ? '' : ' class="on"'}>${esc(x.n)}</li>`).join('')}</ol></div>
      <div class="cs-rc-r"><svg viewBox="0 0 ${L[1]} ${L[2]}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(b.alt)}"><rect x="-2000" y="-2000" width="${L[1] + 4000}" height="${L[2] + 4000}" fill="#fff"/><image href="${IMG}${src}" width="${L[1]}" height="${L[2]}"/></svg></div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // Turkombi (own pattern): a short bear walks in, stops, and its head walks on while the rear stays, so the body
  // stretches to the real 3.5:1 symbol. Three clipped copies of the one Figma vector: rear, body band, front.
  // Reduced motion: the symbol image
  if (b.type === 'stretch') {
    if (env.reduce) return block({ type: 'image', layout: 'full', img: b.img, alt: b.alt, caption: b.caption });
    const [c0, c1] = TK_CUT, use = '<use href="#tk-b"/>';
    return `<figure class="cs-fig cs-tk bleed" data-tk><div class="cs-trk"><div class="cs-tk-stick" style="background:${TK_INK}"><svg role="img" aria-label="${esc(b.alt)}">
      <defs><path id="tk-b" d="${TK_BEAR}" fill="${TK_GREEN}" fill-rule="evenodd"/>
      <clipPath id="tk-cr" clipPathUnits="userSpaceOnUse"><rect x="-800" y="-20" width="${c0 + 801}" height="640"/></clipPath>
      <clipPath id="tk-cf" clipPathUnits="userSpaceOnUse"><rect x="${c1}" y="-20" width="500" height="640"/></clipPath></defs>
      <g class="tk-bear"><g class="tk-r" clip-path="url(#tk-cr)">${use}</g><path class="tk-m" fill="${TK_GREEN}"/><g class="tk-f"><g clip-path="url(#tk-cf)">${use}</g></g></g></svg></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // ACS (own pattern): the colour logo on its base grid of circles. The eleven parts arrive from dark to bright,
  // each from its own centre, then the wordmark. Wide screens: the horizontal logo; phones: symbol over wordmark
  if (b.type === 'acsgrid') {
    const L = ACS_LOGO, order = ['#630028', '#7F042A', '#AA0035', '#AD0E4F', '#C90D47', '#EF0F4A'];
    const sym = L.sym.map(([c, d]) => `<path d="${d}" fill="${c}" style="--i:${order.indexOf(c)}"/>`).join('');
    const word = `<g class="ag-w" fill="#fff">${L.word.map((d) => `<path d="${d}"/>`).join('')}</g>`;
    const grid = (id, k) => `<pattern id="${id}" width="${31.5 * k / 2}" height="${31.5 * k / 2}" patternUnits="userSpaceOnUse"><circle cx="${31.5 * k / 4}" cy="${31.5 * k / 4}" r="${6.2 * k}" fill="#2a1b1d"/></pattern>`;
    // the symbol's own circles sit on a 31.5 grid (centres 8, 39.5, 71), so the base grid shares their pitch
    const wide = `<svg class="ag-l" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${grid('ag-p', 5)}</defs><rect x="-400" width="2400" height="900" fill="#190D0D"/><rect x="-400" width="2400" height="900" fill="url(#ag-p)" transform="translate(64.375 16.875)"/><g transform="translate(300 252.5) scale(5)"><g class="ag-s">${sym}</g>${word}</g></svg>`;
    const tall = `<svg class="ag-p" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${grid('ag-q', 6)}</defs><rect width="800" height="1000" fill="#190D0D"/><rect x="-100" y="-100" width="1000" height="1200" fill="url(#ag-q)" transform="translate(69.25 26.25)"/><g transform="translate(163 120) scale(6)"><g class="ag-s">${sym}</g></g><g transform="translate(-327.5 575) scale(5)">${word}</g></svg>`;
    return `<figure class="cs-fig cs-ag bleed" data-rv><div class="cs-ag-in" role="img" aria-label="${esc(b.alt)}">${wide}${tall}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  // ACS icon set: the nineteen original icons, each on its own raspberry blob; the blobs slide in under the outlines
  if (b.type === 'acsicons') {
    return `<figure class="cs-fig cs-ai ${b.layout || 'wide'}" data-rv><ul class="cs-ai-g" role="img" aria-label="${esc(b.alt)}">${ACS_ICONS.map((o, i) => `<li role="none" style="--i:${i}"><svg viewBox="${o.vb.join(' ')}" aria-hidden="true">${o.p}</svg></li>`).join('')}</ul>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  }
  return '';
};

// one string per top-level element of the case article: hero, blocks, credits, next project
export const caseParts = (id) => {
  const cs = caseStudies[id];
  // the hero: one composition per project (heroes.js); copy in HTML inside the art's negative space
  const hx = heroFor(id, { IMG, covers, coverImg, coverBox });
  const hxStyle = [`--hx-bg:${hx.bg}`, hx.mbg && `--hx-mbg:${hx.mbg}`, hx.ink && `--hx-ink:${hx.ink}`].filter(Boolean).join(';');
  return [
    `<header class="cs-hero hx hx--${id}${hx.mod ? ` hx--${hx.mod}` : ''}" style="${hxStyle}">
        <div class="hx-art">${hx.art}</div>
        ${hx.over ? `<div class="hx-over" aria-hidden="true">${hx.over}</div>` : ''}
        <div class="hx-copy">
          <p class="cs-back"><a class="roll" href="/work/">All work</a></p>
          <h1 class="cs-title" id="cs-title">${brk(cs.name)}</h1>
          <p class="cs-intro">${esc(cs.intro)}</p>
          <ul class="cs-services" aria-label="Services">${cs.services.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
      </header>`,
    ...cs.blocks.map(block),
    `<section class="cs-credits" data-rv>
        <h2 class="cs-h">Credits</h2>
        <p>${esc(cs.credits)}</p>
        ${cs.live ? `<a class="cs-live" href="${cs.live}" target="_blank" rel="noopener">Live project<span class="sr-only"> (opens ${esc(cs.name)} in a new tab)</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>` : ''}
      </section>`,
    nextNav(cs),
  ];
};
export const caseHtml = (id) => caseParts(id).join('\n');

// Draws a case study into its article. A prerendered article (data-ssr) keeps its elements, except the blocks that
// differ for this visitor (reduced motion, no transparent video, another screen size).
export const renderCase = (el, id) => {
  const parts = caseParts(id);
  if (el.dataset.ssr === id && el.children.length === parts.length) {
    const now = { ...env };
    Object.assign(env, DEFAULTS);
    const base = caseParts(id);
    Object.assign(env, now);
    const kids = [...el.children];
    parts.forEach((p, i) => {
      if (p === base[i]) return;
      const t = document.createElement('template');
      t.innerHTML = p;
      kids[i].replaceWith(t.content);
    });
  } else el.innerHTML = parts.join('\n');
  delete el.dataset.ssr;
};
