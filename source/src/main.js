// UPIX website preview v0.4 — vanilla JS, no runtime dependencies.
import { projects, homeOrder, nextMap, workSlots, workTile, workList, caseStudies, team, teamPlaceholders, capabilities } from './data.js';
import { CP } from './cp-brand.js';
import { AE_PAT } from './ae-brand.js';
import { initReel } from './reel.js';

const root = document.documentElement;
root.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const IMG = './assets/img/';
const srcset = (sizes) => sizes.map(([f, w]) => `${IMG}${f} ${w}w`).join(', ');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const onScroll = (fn) => { let q = false; addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }, { passive: true }); addEventListener('resize', fn); fn(); };

/* ---------- local time label (Novi Sad) ---------- */
{
  const el = document.querySelector('.locale-time');
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', hour: '2-digit', minute: '2-digit', hour12: true });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick(); setInterval(tick, 15000);
}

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

/* ---------- cursor-follow button (hero stack + work covers) ---------- */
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
  addEventListener('scroll', () => { if (el.classList.contains('on')) { const t = document.elementFromPoint(tx, ty); if (!t || !t.closest('.stack,.p-link,.wk-card,.cs-live,.st-feat-card')) el.classList.remove('on'); } }, { passive: true });
  return { attach };
})();

/* ---------- hero: static stack, staggered entrance, fast exit on scroll ---------- */
{
  const hero = document.querySelector('.hero');
  const wrap = hero.querySelector('.stack-wrap');
  const first = wrap.querySelector('.c1 img');
  let started = false;
  const go = () => { if (started) return; started = true; requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('loaded'))); setTimeout(() => hero.classList.add('settled'), 2400); };
  (first.decode ? first.decode() : Promise.resolve()).then(go, go);
  setTimeout(go, 1500); // never hold the entrance on a slow image
  cursor.attach(wrap.querySelector('.stack'));
  onScroll(() => {
    if (reduce.matches || innerWidth < 821) { wrap.style.transform = ''; return; }
    // the stack leaves faster than the page scrolls; the logo scrolls with the page
    const y = Math.min(scrollY, innerHeight * 1.2);
    wrap.style.transform = `translate3d(0,${(-y * 0.9).toFixed(1)}px,0)`;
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

/* ---------- selected work ---------- */
{
  const list = document.querySelector('.work-grid');
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  list.innerHTML = homeOrder.map((id) => byId[id]).map((p) => {
    const media = `<div class="p-media" style="aspect-ratio:${p.ratio}"><img src="${IMG}${p.img[0][0]}" srcset="${srcset(p.img)}" sizes="${p.sizes}" alt="${esc(p.alt)}" loading="lazy" decoding="async" width="${p.img[0][1]}" height="${p.img[0][2]}"></div>
        <div class="p-meta"><h3 class="p-name" id="p-${p.id}">${esc(p.name)}</h3><p class="p-sector">${esc(p.sector)}</p></div>`;
    return `<li class="project"><article aria-labelledby="p-${p.id}">${p.case
      ? `<a class="p-link" href="${p.case}" data-cursor="View">${media}<span class="sr-only"> (view case study)</span></a>`
      : `<div class="p-link" data-cursor="Soon">${media}</div>`}</article></li>`;
  }).join('');
  list.querySelectorAll('.p-link').forEach((a) => cursor.attach(a, a.dataset.cursor));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  list.querySelectorAll('.project').forEach((el) => io.observe(el));
}

/* ---------- showreel frame: gentle scroll-linked rise (scenes are built in reel.js, started at the end of this file) ---------- */
{
  const frame = document.querySelector('.reel-frame');
  // gentle scroll-linked rise as the frame enters (desktop only)
  onScroll(() => {
    if (reduce.matches || innerWidth < 821) { frame.style.removeProperty('--s'); return; }
    const r = frame.getBoundingClientRect();
    const p = clamp01((innerHeight - r.top) / (innerHeight * 0.8));
    frame.style.setProperty('--s', (0.88 + 0.12 * (1 - Math.pow(1 - p, 2))).toFixed(4));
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
    const upd = () => sel.classList.toggle('empty', sel.value === '');
    sel.addEventListener('change', upd); upd();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = rules.filter((r) => !check(r, true));
    if (bad.length) { bad[0].el.focus(); status.hidden = true; return; }
    const name = form.elements.name.value.trim().split(/\s+/)[0];
    status.innerHTML = `<strong>Thanks, ${esc(name)}. Your message was not sent.</strong>This is a design preview and the form is not connected to a mail service yet. Your answers are still on this page; please email <a href="mailto:hello@upix.rs">hello@upix.rs</a> in the meantime.`;
    status.hidden = false;
    status.focus();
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
  const SIZE = { p: [380, 507], l: [500, 375] };
  const [TW, TH] = workTile;
  const MARGIN = 120; // render copies this far outside the viewport

  // one HTML template per card; copies are cloned from it on demand
  const tpl = workSlots.map((s, i) => {
    const p = byId[s.id];
    const img = `<img alt="" src="${IMG}${s.img[0][0]}" srcset="${s.img.map(([f, w]) => `${IMG}${f} ${w}w`).join(', ')}" sizes="${SIZE[s.shape][0]}px" ${s.pos ? `style="object-position:${s.pos}"` : ''} decoding="async" draggable="false">`;
    const name = `<span class="wk-name" aria-hidden="true">${letters(p.name)}</span>`;
    const label = `${p.name}, ${p.sector}`;
    return `<li class="wk-item" data-i="${i}">${p.case
      ? `<a class="wk-card ${s.shape}" href="${p.case}" aria-label="${esc(label)} (view case study)" data-cursor="" draggable="false">${img}${name}</a>`
      : `<div class="wk-card ${s.shape}" tabindex="0" role="img" aria-label="${esc(label)} (case study coming soon)" data-cursor="Soon">${img}${name}</div>`}</li>`;
  });
  const pool = workSlots.map(() => ({ live: new Map(), free: [] }));
  let made = 0;
  const make = (i) => {
    const t = document.createElement('template'); t.innerHTML = tpl[i];
    const el = t.content.firstElementChild, card = el.firstElementChild;
    cursor.attach(card, card.dataset.cursor);
    card.addEventListener('click', (e) => { if (moved > 6) e.preventDefault(); });
    plane.append(el); made++;
    return el;
  };

  // tablet / mobile list
  list.innerHTML = workList.map((w) => {
    const p = byId[w.id];
    const media = `<div class="media"><img alt="${esc(p.alt)}" src="${IMG}${w.img[0][0]}" srcset="${w.img.map(([f, x]) => `${IMG}${f} ${x}w`).join(', ')}" sizes="(max-width:700px) 92vw, 623px" loading="lazy" decoding="async"></div>`;
    const text = `<h2>${esc(p.name)}</h2><p>${esc(p.sector)}</p>`;
    return `<li>${p.case ? `<a href="${p.case}">${media}${text}<p class="soon">View case study</p></a>` : `<div class="wk-li">${media}${text}<p class="soon">Case study coming soon</p></div>`}</li>`;
  }).join('');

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
  };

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
    show() { active = true; reset(); },
    hide() { active = false; cancelAnimationFrame(raf); raf = 0; down = null; dragging = false; setMoving(false); },
    stats: () => ({ made, live: pool.reduce((a, P) => a + P.live.size, 0), free: pool.reduce((a, P) => a + P.free.length, 0), ox, oy }),
  };
})();


/* ---------- CAAPA logo construction: geometry of the original vectors (outlines x1.62 = symbol) ---------- */
const CX = (() => {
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
  if (!to || id === cs.id) return '<nav class="cs-next" aria-label="More work"><a class="cs-nx" href="#/work"><span class="cs-nx-l"><span class="label">Next</span><span class="cs-next-t">All work</span></span><span class="cs-nx-go" aria-hidden="true"><svg><use href="#arrow"/></svg></span></a></nav>';
  const card = workList.find((w) => w.id === id), im = card ? card.img : [];
  const thumb = im.length ? `<span class="cs-nx-img"><img src="${IMG}${im[0][0]}" srcset="${srcset(im)}" sizes="(max-width:600px) 34vw, 16vw" alt="" loading="lazy" decoding="async"></span>` : '';
  return `<nav class="cs-next" aria-label="Next project"><a class="cs-nx" href="#/work/${id}">
    <span class="cs-nx-l"><span class="label">Next project${why ? `<span class="cs-nx-why"> · ${esc(why)}</span>` : ''}</span><span class="cs-next-t">${esc(to.name)}</span></span>
    <span class="cs-nx-r">${thumb}<span class="cs-nx-go" aria-hidden="true"><svg><use href="#arrow"/></svg></span></span></a></nav>`;
};

/* ---------- case study: data-driven template (one renderer for every future case study) ---------- */
const caseView = (() => {
  const el = document.querySelector('.view-case .cs');
  const pic = (img, sizes, alt, eager) => `<img src="${IMG}${img[0][0]}" srcset="${srcset(img)}" sizes="${sizes}" width="${img[img.length - 1][1]}" height="${img[img.length - 1][2]}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const SIZES = { full: '(max-width:820px) 92vw, 95vw', wide: '(max-width:820px) 92vw, 79vw', left: '(max-width:820px) 92vw, 63vw', right: '(max-width:820px) 92vw, 71vw', narrow: '(max-width:820px) 92vw, 40vw' };
  const block = (b) => {
    if (b.type === 'text') return `<section class="cs-text${b.side === 'right' ? ' r' : ''}" data-rv><h2 class="cs-h">${esc(b.h)}</h2><p>${esc(b.p)}</p><span class="cs-n" aria-hidden="true">/ ${b.n}</span></section>`;
    if (b.type === 'statement') return `<p class="cs-statement" data-words aria-label="${esc(b.text)}">${b.text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="transition-delay:${i * 28}ms">${esc(w)}</span></span>`).join(' ')}</p>`;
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
    // two original animations side by side at their own proportions; a pause control (stills for reduced motion)
    if (b.type === 'duo') {
      const still = reduce.matches;
      return `<figure class="cs-fig cs-duo ${b.layout}${b.sp ? ' sp' : ''}" data-rv><div class="cs-duo-in${b.items.length === 1 ? ' one' : ''}">${b.items.map((it) => `<div class="cs-media" style="aspect-ratio:${it.w}/${it.h}"><img src="${IMG}${still ? it.still : it.src}" data-anim="${IMG}${it.src}" data-still="${IMG}${it.still}" width="${it.w}" height="${it.h}" alt="${esc(it.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div><figcaption>${esc(b.caption)}<button type="button" class="cs-motion" data-paused="${still}">${still ? 'Play' : 'Pause'} animation</button></figcaption></figure>`;
    }
    // looping motion blocks (marquee rows, story columns, crossfade): run only near the middle of the viewport,
    // one pause control each, reduced motion starts paused on a still frame
    const ctl = (label) => `<button type="button" class="cs-motion" data-paused="${reduce.matches}">${reduce.matches ? 'Play' : 'Pause'} ${label}</button>`;
    const tile = (it, sizes) => `<img src="${IMG}${it.img[0][0]}" srcset="${srcset(it.img)}" sizes="${sizes}" width="${it.img[it.img.length - 1][1]}" height="${it.img[it.img.length - 1][2]}" alt="${esc(it.alt || '')}" loading="lazy" decoding="async">`;
    // each row / column is one strip image (posts or story frames with their gaps), shown twice for a seamless loop
    const strip = (it, sizes, hidden) => `<img src="${IMG}${it.img[0][0]}" srcset="${srcset(it.img)}" sizes="${sizes}" width="${it.img[it.img.length - 1][1]}" height="${it.img[it.img.length - 1][2]}" alt="${hidden ? '' : esc(it.alt)}"${hidden ? ' aria-hidden="true"' : ''} loading="lazy" decoding="async">`;
    if (b.type === 'marquee') {
      return `<figure class="cs-fig cs-loop cs-mq bleed${reduce.matches ? ' paused' : ''}" data-rv data-loop><div class="cs-mq-in">${b.rows.map((row, r) => {
        const sz = `(max-width:820px) ${Math.round(row.n * 52 * 1.05)}vw, ${Math.round(row.n * 25 * 1.05)}vw`;
        return `<div class="cs-mq-row${r % 2 ? ' rev' : ''}" style="--d:${b.speed[r]}s;--o:${(b.offset || [])[r] || 0}"><div class="cs-mq-track">${strip(row, sz)}${strip(row, sz, true)}</div></div>`;
      }).join('')}</div><figcaption>${esc(b.caption)}${ctl('animation')}</figcaption></figure>`;
    }
    if (b.type === 'stories') {
      return `<figure class="cs-fig cs-loop cs-st ${b.layout || 'full'}${reduce.matches ? ' paused' : ''}" data-rv data-loop><div class="cs-st-in">${b.cols.map((col, c) => `<div class="cs-st-col${c % 2 ? ' rev' : ''}" style="--d:${b.speed[c]}s;--o:${b.offset[c]}"><div class="cs-st-track">${strip(col, '(max-width:820px) 44vw, 22vw')}${strip(col, '(max-width:820px) 44vw, 22vw', true)}</div></div>`).join('')}</div><figcaption>${esc(b.caption)}${ctl('animation')}</figcaption></figure>`;
    }
    // one continuous artwork, full bleed; on narrow screens it keeps a readable height and scrolls sideways
    if (b.type === 'pano') {
      const L = b.img[b.img.length - 1];
      return `<figure class="cs-fig cs-pano bleed" data-rv><div class="cs-pano-in" tabindex="0" role="group" aria-label="${esc(b.caption)}, scrolls sideways on small screens"><img src="${IMG}${b.img[0][0]}" srcset="${srcset(b.img)}" sizes="(max-width:820px) ${Math.round(L[1] / L[2] * 100 * 0.6)}vh, 100vw" width="${L[1]}" height="${L[2]}" alt="${esc(b.alt)}" loading="lazy" decoding="async"></div><figcaption>${esc(b.caption)}<span class="cs-pano-hint" aria-hidden="true">Swipe to follow the series</span></figcaption></figure>`;
    }
    if (b.type === 'fade') {
      const L = b.items[0].img[b.items[0].img.length - 1];
      return `<figure class="cs-fig cs-loop cs-fade ${b.layout}${reduce.matches ? ' paused' : ''}" data-rv data-loop data-fade><div class="cs-media cs-fade-in" style="aspect-ratio:${L[1]}/${L[2]}">${b.items.map((it, i) => `<div class="cs-fade-s${i ? '' : ' on'}"${i ? ' aria-hidden="true"' : ''}>${tile(it, SIZES[b.layout] || SIZES.full)}</div>`).join('')}</div><figcaption>${esc(b.caption)}${ctl('slideshow')}</figcaption></figure>`;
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
      return `<figure class="cs-fig cs-loop cs-fl ${b.layout || 'full'}${reduce.matches ? ' paused' : ''}" data-rv data-loop data-flap><div class="cs-fl-in">${b.cols.map((col) => `<div class="cs-fl-card" data-i="0" data-set="${set(col.items)}">${first(col.items[0], '(max-width:820px) 46vw, 24vw')}</div>`).join('')}</div><figcaption>${esc(b.caption)}${ctl('animation')}</figcaption></figure>`;
    }
    if (b.type === 'iris') {
      const sz = ['(max-width:820px) 88vw, 45vw', '(max-width:820px) 43vw, 22vw', '(max-width:820px) 43vw, 22vw'];
      return `<figure class="cs-fig cs-loop cs-ir ${b.layout || 'full'}${reduce.matches ? ' paused' : ''}" data-rv data-loop data-iris><div class="cs-ir-in">${b.slots.map((sl, k) => `<div class="cs-ir-slot s${k + 1}" data-i="0" data-set="${set(sl.items)}">${first(sl.items[0], sz[k] || sz[1])}</div>`).join('')}</div><figcaption>${esc(b.caption)}${ctl('animation')}</figcaption></figure>`;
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
      if (reduce.matches) return `<figure class="cs-fig cs-cx static full" data-rv><div class="cs-cx-grid" role="img" aria-label="${esc(b.alt)}">${[0.02, 0.42, 0.62, 1].map((p) => `<div class="cs-cx-stage" data-cxp="${p}">${cxSvg('w')}</div>`).join('')}</div>${steps}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
      return `<figure class="cs-fig cs-cx bleed" data-cx><div class="cs-trk"><div class="cs-cx-stick"><div class="cs-cx-stage w" role="img" aria-label="${esc(b.alt)}">${cxSvg('w')}</div><div class="cs-cx-stage t" aria-hidden="true">${cxSvg('t')}</div>${steps}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
    }
    // a page scrolling inside the original laptop presentation; sticky, scrubbed by scroll with holds at key sections
    if (b.type === 'screen') {
      const [W, H] = b.stage, pc = (v, d) => (v / d * 100).toFixed(3) + '%', L = b.lap.img[b.lap.img.length - 1], P = b.page.img[b.page.img.length - 1], [wx, wy, ww, wh] = b.win;
      const rt = b.strands ? `<svg class="cs-scr-rt" viewBox="${b.strands.box.join(' ')}" style="left:${pc(b.strands.x, W)};top:${pc(b.strands.y, H)};width:${pc(b.strands.w, W)}" aria-hidden="true">${b.strands.paths.map(([x, y, d]) => `<path transform="translate(${x} ${y})" d="${d}" pathLength="1"/>`).join('')}</svg>` : '';
      return `<figure class="cs-fig cs-scr bleed${reduce.matches ? ' static' : ''}" data-scr data-rv style="--bg:${b.bg}"><div class="cs-trk"><div class="cs-scr-stick"><div class="cs-scr-stage" style="aspect-ratio:${W}/${H}">${rt}
        <img class="cs-scr-lap" src="${IMG}${b.lap.img[0][0]}" srcset="${srcset(b.lap.img)}" sizes="(max-width:820px) 100vw, ${Math.round(b.lap.w / W * 100)}vw" width="${L[1]}" height="${L[2]}" alt="${esc(b.lap.alt)}" loading="lazy" decoding="async" style="left:${pc(b.lap.x, W)};top:${pc(b.lap.y, H)};width:${pc(b.lap.w, W)}">
        <div class="cs-scr-win" style="left:${pc(wx, W)};top:${pc(wy, H)};width:${pc(ww, W)};height:${pc(wh, H)}"${reduce.matches ? ` tabindex="0" role="region" aria-label="${esc(b.page.alt)}, scrollable"` : ''}><img class="cs-scr-page" src="${IMG}${b.page.img[0][0]}" width="${P[1]}" height="${P[2]}" alt="${esc(b.page.alt)}" loading="lazy" decoding="async" data-stops="${b.stops.join(',')}"></div>
      </div></div></div><figcaption>${esc(b.caption)}</figcaption></figure>`;
    }
    // three phones whose pages scroll one after another (sticky, scrubbed); scrollable screens for reduced motion
    if (b.type === 'phones') {
      const [W, H] = b.stage, [mW, mH] = b.mstage, S = b.sprite[b.sprite.length - 1], n = b.phones.length;
      return `<figure class="cs-fig cs-ph full${reduce.matches ? ' static' : ''}" data-ph data-rv><div class="cs-trk"><div class="cs-ph-stick"><div class="cs-ph-stage" style="--ar:${W}/${H};--mar:${mW}/${mH}">${b.phones.map((ph) => `<div class="cs-ph-p" style="--x:${(ph.x / W * 100).toFixed(3)}%;--y:${(ph.y / H * 100).toFixed(3)}%;--w:${(b.pw / W * 100).toFixed(3)}%;--mx:${(ph.mx / mW * 100).toFixed(3)}%;--my:${(ph.my / mH * 100).toFixed(3)}%;--mw:${(b.mpw / mW * 100).toFixed(3)}%"><div class="cs-ph-s"${reduce.matches ? ` tabindex="0" role="region" aria-label="${esc(ph.alt)}, scrollable"` : ''}><img src="${IMG}${b.sprite[0][0]}" width="${S[1]}" height="${S[2]}" alt="${esc(ph.alt)}" loading="lazy" decoding="async" data-h="${ph.h}" style="width:${n * 100}%;left:${-ph.col * 100}%"></div></div>`).join('')}</div></div></div><figcaption>${esc(b.caption)}</figcaption></figure>`;
    }
    // static set of equal posts: four across, two on phones
    if (b.type === 'grid') {
      return `<figure class="cs-fig cs-grid ${b.layout || 'full'}${b.sp ? ' sp' : ''}" data-rv><div class="cs-grid-in">${b.items.map((it) => `<div class="cs-grid-it">${first(it, '(max-width:820px) 46vw, 24vw')}</div>`).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
    }
    // AERO (reusable): the brand pattern assembling on a sticky stage, scrubbed by scroll — lattice lines draw,
    // the dark plane wipes up along the 30 degree cut, modules settle into their cells; reduced motion = final state
    if (b.type === 'lattice') {
      const steps = `<ol class="cs-cx-steps cs-lat-steps">${b.steps.map((t, i) => `<li${i ? '' : ' class="on"'}><span>0${i + 1}</span>${esc(t)}</li>`).join('')}</ol>`;
      const st = reduce.matches;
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
      const st = reduce.matches;
      return `<figure class="cs-fig cs-cols bleed${st ? ' static' : ''}" data-cols data-rv style="--bg:${b.bg}"><div class="cs-trk"><div class="cs-cols-stick"><div class="cs-cols-stage">${b.pages.map((pg) => { const L = pg.img[pg.img.length - 1]; return `<div class="cs-cols-w"${st ? ` tabindex="0" role="region" aria-label="${esc(pg.alt)}, scrollable"` : ''}><img src="${IMG}${pg.img[0][0]}" srcset="${srcset(pg.img)}" sizes="(max-width:600px) 44vw, 28vw" width="${L[1]}" height="${L[2]}" alt="${esc(pg.alt)}" loading="lazy" decoding="async"></div>`; }).join('')}</div></div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
    }
    return '';
  };
  let cs = null, hero = null, io = null, lio = null;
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
    el.innerHTML = `
      <header class="cs-hero">
        <div class="cs-cover${cs.coverNative ? ' cs-cover--native' : ''}"${cs.coverBg ? ` style="--cover-bg:${cs.coverBg}"` : ''}><div class="cs-cover-in">${pic(cs.cover.img, '(max-width:820px) 92vw, 31vw', cs.cover.alt, true)}</div></div>
        <div class="cs-head">
          <p class="cs-back"><a class="roll" href="#/work">All work</a></p>
          <h1 class="cs-title" id="cs-title">${esc(cs.name)}</h1>
          <p class="cs-intro">${esc(cs.intro)}</p>
          <ul class="cs-services" aria-label="Services">${cs.services.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
      </header>
      ${cs.blocks.map(block).join('\n')}
      <section class="cs-credits" data-rv>
        <h2 class="cs-h">Credits</h2>
        <p>${esc(cs.credits)}</p>
        ${cs.live ? `<a class="cs-live" href="${cs.live}" target="_blank" rel="noopener">Live project<span class="sr-only"> (opens ${esc(cs.name)} in a new tab)</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>` : ''}
      </section>
      ${nextNav(cs)}`;
    el.querySelectorAll('.cs-back .roll').forEach((a) => {
      const t = a.textContent; a.setAttribute('aria-label', t);
      a.innerHTML = [...t].map((c, i) => `<span class="ch" aria-hidden="true" data-c="${esc(c)}" style="transition-delay:${i * 18}ms">${esc(c)}</span>`).join('');
    });
    hero = el.querySelector('.cs-cover');
    el.querySelectorAll('[data-cxp]').forEach((d) => CX.set(d.querySelector('svg'), +d.dataset.cxp));
    el.querySelectorAll('.cs-duo .cs-motion').forEach((btn) => btn.addEventListener('click', () => {
      const paused = btn.dataset.paused !== 'true';
      btn.dataset.paused = String(paused); btn.textContent = `${paused ? 'Play' : 'Pause'} animation`;
      btn.closest('.cs-duo').querySelectorAll('img').forEach((im) => { im.src = paused ? im.dataset.still : im.dataset.anim; });
    }));
    // loops: pause control, and run only while the block crosses the middle band of the viewport,
    // so two loops are never moving on screen at the same time
    fades.forEach((t) => clearInterval(t)); fades.clear();
    [...seqs.keys()].forEach(seqStop);
    lio?.disconnect();
    lio = new IntersectionObserver((es) => es.forEach((e) => { e.target.classList.toggle('run', e.isIntersecting); syncLoop(e.target); }), { rootMargin: '-30% 0px -30% 0px' });
    el.querySelectorAll('[data-loop]').forEach((fig) => {
      lio.observe(fig);
      const btn = fig.querySelector('figcaption .cs-motion'), label = btn.textContent.replace(/^\S+\s/, '');
      btn.addEventListener('click', () => {
        const paused = !fig.classList.contains('paused');
        fig.classList.toggle('paused', paused); btn.dataset.paused = String(paused); btn.textContent = `${paused ? 'Play' : 'Pause'} ${label}`;
        syncLoop(fig);
      });
    });
    io?.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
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
    // sticky scrubbed blocks: progress = how far the block has scrolled past the top, over its extra height
    const prog = (f) => { const r = (f.querySelector('.cs-trk') || f).getBoundingClientRect(); return { r, p: clamp01(-r.top / Math.max(1, r.height - vh)), vis: r.bottom > -50 && r.top < vh + 50 }; };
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
      const svg = f.querySelector('svg'), narrow = innerWidth <= 700;
      svg.setAttribute('viewBox', narrow ? '470 0 980 1080' : '0 0 1920 1080');
      if (!f.$lat) {
        const mods = [...svg.querySelectorAll('.l-m')].map((m) => { const bb = m.getBBox(); return { m, c: bb.x + bb.width / 2 - (bb.y + bb.height / 2) * 0.58 }; }).sort((a, b) => a.c - b.c).map((o) => o.m);
        f.$lat = { lines: [...svg.querySelectorAll('.l-ln')], dk: [...svg.querySelectorAll('.l-dk')], pl: svg.querySelector('.l-pl'), mods, steps: [...f.querySelectorAll('.cs-lat-steps li')] };
      }
      const L = f.$lat;
      const { p, vis } = off || f.classList.contains('static') ? { p: 1, vis: true } : prog(f);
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
  return { render, has: (id) => !!caseStudies[id], title: (id) => caseStudies[id].title };
})();

/* ---------- bitmap portraits: ordered (Bayer 8x8) dither, one look for every team photo ---------- */
const BAYER = (() => { const m = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]; return m.map((v) => (v + 0.5) / 64); })();
const ditherInto = (canvas, source, cell = 3) => {
  const r = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(r.width / cell)), h = Math.max(1, Math.round(r.height / cell));
  canvas.width = w; canvas.height = h;
  const x = canvas.getContext('2d', { willReadFrequently: true });
  if (source) {
    // cover-fit the photo (proportional, centred crop), never stretched
    const s = Math.max(w / source.naturalWidth, h / source.naturalHeight);
    const dw = source.naturalWidth * s, dh = source.naturalHeight * s;
    x.drawImage(source, (w - dw) / 2, (h - dh) / 2, dw, dh);
  } else {
    // neutral placeholder: soft studio light, darker at the base for the caption
    const g = x.createRadialGradient(w * 0.55, h * 0.32, 0, w * 0.55, h * 0.32, h * 0.75);
    g.addColorStop(0, '#f4f4f4'); g.addColorStop(0.55, '#a9a9a9'); g.addColorStop(1, '#3a3a3a');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  }
  // caption base: every portrait settles into solid ink at the bottom so names stay legible
  const b = x.createLinearGradient(0, h * 0.58, 0, h * 0.86); b.addColorStop(0, 'rgba(0,0,0,0)'); b.addColorStop(1, 'rgba(0,0,0,1)');
  x.fillStyle = b; x.fillRect(0, 0, w, h);
  const d = x.getImageData(0, 0, w, h), p = d.data;
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) {
    const k = (y * w + i) * 4;
    const l = (0.2126 * p[k] + 0.7152 * p[k + 1] + 0.0722 * p[k + 2]) / 255;
    const on = l > BAYER[(y & 7) * 8 + (i & 7)];
    p[k] = p[k + 1] = p[k + 2] = on ? 236 : 22; p[k + 3] = 255;
  }
  x.putImageData(d, 0, 0);
};

/* ---------- studio page ---------- */
const studio = (() => {
  const view = document.querySelector('.view-studio');
  const splitWords = (el) => {
    const t = el.textContent.trim(); el.setAttribute('aria-label', t);
    el.innerHTML = t.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    return [...el.querySelectorAll('.w>span')];
  };
  view.querySelectorAll('[data-words]').forEach(splitWords);
  const revealWords = [...view.querySelectorAll('[data-reveal]')].map((el) => ({ el, words: splitWords(el) }));

  // team: real people when supplied, neutral placeholders until then
  const cols = view.querySelector('.st-cols');
  const people = team.length ? team : Array.from({ length: teamPlaceholders }, () => null);
  cols.innerHTML = people.map((m, i) => `<li class="st-card c${i % 3}"><div class="st-ph"><canvas aria-hidden="true"></canvas>${m ? `<img src="${IMG}${m.photo}" alt="" hidden>` : ''}</div>
    <p class="st-name">${m ? `<strong>${esc(m.name)}</strong><span>${esc(m.role)}</span>` : '<strong>UPIX team</strong><span>Portrait to follow</span>'}</p></li>`).join('');
  if (!team.length) cols.closest('.st-team').classList.add('is-placeholder');
  const drawCards = () => cols.querySelectorAll('.st-card').forEach((c) => {
    const img = c.querySelector('img'); const cv = c.querySelector('canvas');
    if (img && !img.complete) { img.onload = () => ditherInto(cv, img); return; }
    ditherInto(cv, img || null);
  });

  // capabilities accordion
  const acc = view.querySelector('.st-acc');
  acc.innerHTML = capabilities.map((c, i) => `<div class="st-acc-item">
    <h3><button type="button" aria-expanded="false" aria-controls="cap-${i}" id="cap-b-${i}"><span class="st-acc-l" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span class="st-acc-t">${esc(c.title)}</span><span class="st-acc-i" aria-hidden="true"></span></button></h3>
    <div class="st-acc-p" id="cap-${i}" role="region" aria-labelledby="cap-b-${i}" hidden><div class="st-acc-in"><p>${esc(c.text)}</p><h4>What it covers</h4><ul>${c.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></div></div>`).join('');
  acc.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    b.setAttribute('aria-expanded', String(open));
    if (open) { panel.hidden = false; panel.style.height = '0px'; requestAnimationFrame(() => { panel.style.height = `${panel.firstElementChild.offsetHeight}px`; }); }
    else { panel.style.height = `${panel.offsetHeight}px`; requestAnimationFrame(() => { panel.style.height = '0px'; }); }
    const done = () => { panel.removeEventListener('transitionend', done); if (open) panel.style.height = 'auto'; else panel.hidden = true; };
    if (reduce.matches) { panel.style.height = open ? 'auto' : ''; panel.hidden = !open; } else panel.addEventListener('transitionend', done);
  }));

  cursor.attach(view.querySelector('.st-feat-card'), 'View');

  // reveal-on-view
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  view.querySelectorAll('[data-rise],[data-words],.st-card,.st-acc-item').forEach((n) => io.observe(n));

  // scroll: statement words appear one by one, then step back as the team passes over; columns move at different speeds
  const about = view.querySelector('.st-about');
  const pin = view.querySelector('.st-pin');
  const colEls = () => [...cols.children];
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
    const ar = about.getBoundingClientRect();
    const team = cols.getBoundingClientRect();
    pin.style.setProperty('--fade', reduce.matches || getComputedStyle(pin).position !== 'sticky' ? 0 : clamp01((vh * 0.85 - team.top) / (vh * 0.5)).toFixed(3));
    const desk = innerWidth >= 1024 && !reduce.matches;
    colEls().forEach((li) => {
      const k = { c0: 0.12, c1: -0.06, c2: 0.22 }[[...li.classList].find((c) => /^c\d$/.test(c))] || 0;
      li.style.transform = desk ? `translate3d(0,${(-(vh - ar.top) * k).toFixed(1)}px,0)` : '';
    });
  });

  return {
    show() {
      active = true;
      view.querySelector('.st-hero').classList.remove('in'); void view.offsetWidth;
      requestAnimationFrame(() => { view.querySelector('.st-hero').classList.add('in'); drawCards(); dispatchEvent(new Event('scroll')); });
    },
    hide() { active = false; },
    redraw: drawCards,
  };
})();
addEventListener('resize', () => { if (document.body.dataset.route === 'studio') studio.redraw(); });

/* ---------- router: Home <-> Work (hash based, works as a static preview) ---------- */
{
  const views = { home: document.querySelector('.view-home'), work: document.querySelector('.view-work'), case: document.querySelector('.view-case'), studio: document.querySelector('.view-studio') };
  const titles = { home: 'UPIX — Design and development studio, Novi Sad', work: 'Work — UPIX', studio: 'Studio — UPIX' };
  let current = null;
  let slug = null;
  const routeOf = (h) => {
    const m = h.match(/^#\/work\/([\w-]+)/);
    if (m && caseView.has(m[1])) return 'case';
    if (h.startsWith('#/studio')) return 'studio';
    return h.startsWith('#/work') ? 'work' : 'home';
  };
  // "Back to top" stays on the current page instead of routing home
  document.querySelector('.foot-totop').addEventListener('click', (e) => {
    if (current === 'home') return;
    e.preventDefault(); scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
  });
  const go = (first) => {
    const h = location.hash;
    const next = routeOf(h);
    const nextSlug = next === 'case' ? h.match(/^#\/work\/([\w-]+)/)[1] : null;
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
      document.title = next === 'case' ? caseView.title(nextSlug) : titles[next];
      document.querySelectorAll('a[data-route]').forEach((a) => {
        const r = a.dataset.route;
        if (r === next) a.setAttribute('aria-current', 'page');
        else if (r === 'work' && next === 'case') a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      document.body.classList.toggle('route-studio', next === 'studio');
      if (next === 'work') work.show(); else work.hide();
      if (next === 'studio') studio.show(); else studio.hide();
      current = next;
    }
    const id = h.replace(/^#\/?/, '');
    const target = next === 'home' && id && id !== 'top' ? document.getElementById(id) : null;
    if (target) {
      if (switching) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }));
    } else if (switching || h === '#/' || h === '#top') {
      scrollTo({ top: 0, behavior: switching ? 'instant' : 'smooth' });
    }
    if (switching && !first) {
      const h1 = { work: 'wk-title', case: 'cs-title', studio: 'st-title' }[next] ? document.getElementById({ work: 'wk-title', case: 'cs-title', studio: 'st-title' }[next]) : document.querySelector('.hero-logo');
      h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true });
      dispatchEvent(new Event('scroll'));
    }
  };
  addEventListener('hashchange', () => go(false));
  go(true);
}

/* ---------- showreel "Six Sides" (needs CX, defined above) ---------- */
initReel({ CX, IMG, reduce });
