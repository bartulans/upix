// UPIX Showreel "Six Sides": one continuous 32 s take at 120 BPM that loops without a seam.
// The thread is the hexagon shared by UPIX logistics identities (NAP rings, CAAPA package, AERO lattice, Evol. cube);
// it opens into diagonals (NLINE, Priority) and circles (ACS), then into interfaces (websites, Minglo) and closes back
// into the UPIX dot. Every scene is drawn in a 1920 x 1080 design space from original vectors and existing exports,
// driven by one clock (time -> state), so pausing, stepping and reduced motion all read the same function.
import { AE_PAT } from './ae-brand.js';
import { PW_BRAND } from './pw-brand.js';
import { EV_BULL, EV_CUBE } from './ev-brand.js';

const T = 32, W = 1920, H = 1080;
const cl = (v) => Math.max(0, Math.min(1, v));
const sg = (t, a, b) => cl((t - a) / (b - a));
const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const eo = (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));
const eb = (x) => { const c = 1.4; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const f1 = (v) => v.toFixed(1);

// UPIX logo without its dot (the dot travels on its own); viewBox 29.38 18.68 373.46 170.86
const LOGO = ['M206.26,159.73c-9.4,0-16.85-2.66-22.7-8.16v37.97h-30.52v-120.65h27.85v9.23c5.5-7.63,14.02-11.35,25.37-11.35,24.84,0,42.58,19.33,42.58,46.3S230.75,159.73,206.26,159.73ZM200.23,94.44c-9.4,0-17.21,6.57-17.21,18.63s7.81,18.98,17.21,18.98,17.39-6.92,17.39-18.8S209.99,94.44,200.23,94.44Z',
  'M29.38,68.89h30.52v41.34c0,13.31,8.69,21.47,21.29,21.47s21.29-8.16,21.29-21.47v-41.34h30.51v39.04c0,30.87-22.17,51.8-51.8,51.8s-51.81-20.58-51.81-51.8V68.89Z',
  'M264.28 68.89h30.51v88.71h-30.51z',
  'M368.95,157.6l-15.25-23.24-15.08,23.24h-33.89l32.11-45.59-30.34-43.12h33.89l13.31,20.94,13.48-20.94h33.89l-30.34,43.12,32.11,45.59H368.95Z'];
const LK = 1200 / 373.46, LX = 360, LY = 250; // logo placement in the frame
const DOT = { x: LX + (117.06 - 29.38) * LK, y: LY + (37.4 - 18.68) * LK, r: 18.72 * LK };
const DOT0 = { x: 960, y: 540, r: 36 };

// caption: project on screen and act
const CAP = [[0, 'UPIX', 'I'], [1, 'Neutral Air Partner', 'I'], [4.6, 'CAAPA', 'I'], [7.4, 'AERO', 'I'], [11, 'Evol.', 'II'], [14, 'NLINE', 'II'], [15.6, 'Priority Worldwide', 'II'], [19.2, 'ACS', 'II'], [22.6, 'Websites', 'III'], [25.6, 'Minglo', 'III'], [29.6, 'UPIX', 'III']];
// still frames for reduced motion (one per chapter)
const KEYS = [3.9, 6.9, 10.8, 13.7, 15.3, 16.9, 18.3, 20.7, 22.2, 24.6, 27.2, 28.9, 30.9, 0.6];

export function initReel({ CX, IMG, reduce }) {
  const sec = document.querySelector('.reel');
  const frame = sec.querySelector('.reel-frame');
  const media = sec.querySelector('.reel-media');
  const nameEl = sec.querySelector('.reel-name');
  const countEl = sec.querySelector('.reel-count');
  const btn = sec.querySelector('.reel-toggle');
  const im = (src, cls = '', st = '') => `<img class="${cls}" data-src="${IMG}${src}" alt="" decoding="async" style="${st}">`;

  // --- cube field (Evol.)
  const C = EV_CUBE, cubes = [];
  C.rows.forEach(([cy, x0], r) => { for (let k = -1; k < 11; k++) { const cx = x0 + k * C.pitch; if (cx - C.hw > W || cx + C.hw < 0) continue; cubes.push({ cx, cy, r }); } });
  const cubeSvg = cubes.map(({ cx, cy }, i) => `<g class="rl-cube" data-i="${i}">
    <path fill="${C.left}" d="M${f1(cx - C.hw)} ${f1(cy)}V${f1(cy + C.side)}L${f1(cx)} ${f1(cy + C.foot)}V${f1(cy + C.dn)}Z"/>
    <path fill="${C.right}" d="M${f1(cx)} ${f1(cy + C.dn)}L${f1(cx + C.hw)} ${f1(cy)}V${f1(cy + C.side)}L${f1(cx)} ${f1(cy + C.foot)}Z"/>
    <path fill="${C.top}" d="M${f1(cx - C.hw)} ${f1(cy)}L${f1(cx)} ${f1(cy + C.dn)}L${f1(cx + C.hw)} ${f1(cy)}L${f1(cx)} ${f1(cy - C.up)}Z"/></g>`).join('');
  const B = EV_BULL;
  const pw = PW_BRAND.d.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" class="rl-full" ');

  media.innerHTML = `<div class="rl" aria-hidden="true">
    <div class="rl-s" data-s="dot"><i class="rl-dot"></i></div>
    <div class="rl-s rl-nap" data-s="nap"><div class="rl-nap-in">${im('nap/card-home-1280.webp', 'rl-turb')}</div></div>
    <div class="rl-s rl-iris" data-s="iris"><b class="rl-word rl-brands">Brands</b><div class="rl-iris-c"><div class="rl-nap-in">${im('nap/card-home-1280.webp', 'rl-turb')}</div></div></div>
    <div class="rl-s rl-cx" data-s="cx">${CX.svg('w')}</div>
    <div class="rl-s rl-lat" data-s="lat">${AE_PAT('rl-lat-')}</div>
    <div class="rl-s" data-s="evol"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.bg}"/>${cubeSvg}
      <g class="rl-bull"><svg x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}" overflow="visible">${B.d.map((d, i) => `<path${i === 1 ? ' class="rl-wing"' : ''} fill="${B.fill}" d="${d}"/>`).join('')}</svg></g></svg></div>
    <div class="rl-s" data-s="nline"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><defs><clipPath id="rl-pills">${[0, 1, 2].map((i) => `<rect class="rl-pill" rx="0" width="2800" height="10"/>`).join('')}</clipPath></defs>
      <image class="rl-nl" href="" data-href="${IMG}nline/card-home-1440.webp" x="-60" y="-80" width="2040" height="1360" preserveAspectRatio="xMidYMid slice" clip-path="url(#rl-pills)"/></svg></div>
    <div class="rl-s rl-pw" data-s="pw">${pw}</div>
    <div class="rl-s rl-fl" data-s="flap">${['dxb', 'yul', 'syd'].map((c, k) => `<div class="rl-card" style="left:${180 + k * 540}px">${[1, 2, 3].map((n) => im(`priority/${c}-${n}-720.webp`)).join('')}</div>`).join('')}</div>
    <div class="rl-s rl-acs" data-s="acs">${im('acs/objects-1920.webp', 'rl-cover')}</div>
    <div class="rl-s rl-sys" data-s="sys"><b class="rl-word rl-mask" data-bg="${IMG}acs/objects-1920.webp">Systems</b></div>
    <div class="rl-s rl-win" data-s="win">${[['aero/web-home-845.webp', 60], ['caapa/web-home-1440.webp', 670], ['aero/web-member-1260.webp', 1280]].map(([s, x]) => `<div class="rl-w" style="left:${x}px">${im(s)}</div>`).join('')}</div>
    <div class="rl-s rl-mg" data-s="mg">${im('minglo/website-1920.webp', 'rl-cover')}</div>
    <div class="rl-s rl-if" data-s="if"><b class="rl-word rl-ifw">Interfaces</b><div class="rl-if-c">${im('minglo/website-1920.webp', 'rl-cover')}</div></div>
    <div class="rl-s" data-s="upix"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><g transform="translate(${f1(LX)} ${f1(LY)}) scale(${LK.toFixed(5)}) translate(-29.38 -18.68)">${LOGO.map((d) => `<path class="rl-lg" d="${d}"/>`).join('')}</g></svg><i class="rl-dot rl-dot2"></i></div>
  </div>`;
  const stage = media.querySelector('.rl');
  const S = Object.fromEntries([...stage.children].map((el) => [el.dataset.s, el]));
  const q = (s, sel) => S[s].querySelector(sel), qa = (s, sel) => [...S[s].querySelectorAll(sel)];

  // scene ranges [start, end) in seconds; overlaps let the next scene sit on top of the last
  const R = { dot: [0, 1], iris: [1, 2.6], nap: [2.6, 4.6], cx: [4.6, 7.4], lat: [7.4, 11], evol: [11, 15], nline: [14, 15.6], pw: [15.6, 17.2], flap: [17.2, 19.2], acs: [19.2, 21], sys: [21, 22.6], win: [22.6, 26.2], mg: [25.6, 27.6], if: [27.6, 29.6], upix: [29.6, 32] };
  stage.querySelectorAll('.rl-s').forEach((el) => { el.style.zIndex = Object.keys(R).indexOf(el.dataset.s) + 1; });

  // AERO lattice parts (same choreography as the case study block)
  const latSvg = q('lat', 'svg'); latSvg.setAttribute('viewBox', '0 0 1920 1080');
  let lat = null;
  const latInit = () => {
    const mods = qa('lat', '.l-m').map((m) => { const bb = m.getBBox(); return { m, c: bb.x + bb.width / 2 - (bb.y + bb.height / 2) * 0.58 }; }).sort((a, b) => a.c - b.c).map((o) => o.m);
    lat = { lines: qa('lat', '.l-ln'), dk: qa('lat', '.l-dk'), pl: q('lat', '.l-pl'), mods };
  };
  const cxSvgEl = q('cx', 'svg');
  const cubeEls = qa('evol', '.rl-cube'), bull = q('evol', '.rl-bull'), wing = q('evol', '.rl-wing');
  const pills = qa('nline', '.rl-pill'), nl = q('nline', '.rl-nl');
  const arrow = q('pw', '.v-enter'), pwSvg = q('pw', 'svg');
  const cards = qa('flap', '.rl-card');
  const wins = qa('win', '.rl-w');
  const logoParts = qa('upix', '.rl-lg'), dot2 = q('upix', '.rl-dot2'), dot1 = q('dot', '.rl-dot');
  const dotAt = (el, x, y, r, col = '#000') => { el.style.transform = `translate(${f1(x - r)}px,${f1(y - r)}px)`; el.style.width = el.style.height = `${f1(r * 2)}px`; el.style.background = col; };

  const set = {
    dot(t) { const p = 1 + 0.16 * Math.exp(-(((t - 0.5) / 0.09) ** 2)); dotAt(dot1, DOT0.x, DOT0.y, DOT0.r * p); },
    iris(t) {
      const open = eo(sg(t, 0, 0.55)), full = e3(sg(t, 1.15, 1.6));
      const cx = lerp(lerp(960, 1400, e3(sg(t, 0.1, 0.6))), 960, full), r = lerp(lerp(36, 360, open), 1150, full);
      q('iris', '.rl-iris-c').style.clipPath = `circle(${f1(r)}px at ${f1(cx)}px 540px)`;
      q('iris', '.rl-iris-c .rl-nap-in').style.transform = `translateX(${f1(cx - 960)}px) rotate(${f1(-50 + 10 * open)}deg)`;
      const w = q('iris', '.rl-brands'); w.style.transform = `translateX(${f1(lerp(-1100, 80, eo(sg(t, 0.15, 0.75))) - 700 * e3(sg(t, 1.1, 1.5)))}px)`;
    },
    nap(t) {
      const lock = eb(sg(t, 0, 1.1)), zoom = e3(sg(t, 1.55, 2));
      q('nap', '.rl-nap-in').style.transform = `rotate(${f1(-40 * (1 - lock))}deg) scale(${(1 + 2.4 * zoom).toFixed(3)})`;
      S.nap.style.opacity = (1 - sg(t, 1.85, 2)).toFixed(3);
    },
    cx(t) {
      CX.set(cxSvgEl, cl(sg(t, 0.1, 2.6)));
      cxSvgEl.style.transform = `scale(${(1 + 0.6 * (1 - eo(sg(t, 0, 0.6)))).toFixed(3)})`;
    },
    lat(t) {
      if (!lat) latInit();
      const p = sg(t, 0, 3.4), s3 = (a, b) => cl((p - a) / (b - a));
      lat.lines.forEach((ln, k) => { ln.style.strokeDashoffset = (1 - e3(s3(0.02 + k * 0.012, 0.22 + k * 0.012))).toFixed(4); });
      const w = e3(s3(0.3, 0.52)), d = (1 - w) * 900;
      lat.pl.setAttribute('transform', `translate(${f1(d * 0.5)} ${f1(d * 0.866)})`);
      lat.dk.forEach((h) => { h.style.opacity = s3(0.42, 0.56).toFixed(3); });
      const n = lat.mods.length;
      lat.mods.forEach((m, k) => { const qq = e3(s3(0.48 + k * (0.38 / n), 0.6 + k * (0.38 / n))), o = (1 - qq) * 130; m.setAttribute('transform', `translate(${f1(-o * 0.866)} ${f1(o * 0.5)})`); m.style.opacity = qq.toFixed(3); });
    },
    evol(t) {
      cubeEls.forEach((g, i) => { const c = cubes[i], a = 0.04 + (c.cx / W) * 0.45 + c.r * 0.12, k = eo(sg(t, a, a + 0.5)); g.style.transform = `translateY(${f1((1 - k) * 420)}px)`; });
      const drop = sg(t, 1.05, 1.6); bull.style.transform = `translateY(${f1(-(1 - eb(drop)) * 980)}px)`;
      wing.style.transform = `rotate(${f1(-22 * (1 - eb(sg(t, 1.4, 2.2))))}deg)`;
    },
    nline(t) {
      // three pills slide in along the 30 degree axis, then swell until the frame is NLINE blue
      const ang = 32 * Math.PI / 180, ux = Math.cos(ang), uy = Math.sin(ang);
      const lanes = [[-260, 230], [120, 330], [520, 260]];
      pills.forEach((p, i) => {
        const k = eo(sg(t, 0.05 + i * 0.12, 0.6 + i * 0.12)), grow = e3(sg(t, 0.55, 1.0));
        const h = lerp(lanes[i][1], 2600, grow), off = lerp(-3200, -600, k) - 1800 * grow;
        const nx = -uy, ny = ux, c = lanes[i][0] - 300 * grow; // lane offset across the axis
        const x0 = 960 + nx * c + ux * off, y0 = 540 + ny * c + uy * off;
        p.setAttribute('height', f1(h)); p.setAttribute('width', f1(2800 + 2400 * grow)); p.setAttribute('rx', f1(lerp(lanes[i][1] / 2, 0, grow)));
        p.setAttribute('transform', `translate(${f1(x0)} ${f1(y0)}) rotate(32) translate(0 ${f1(-h / 2)})`);
      });
      nl.setAttribute('transform', `translate(${f1(-40 * sg(t, 0, 1.6))} ${f1(-25 * sg(t, 0, 1.6))})`);
    },
    pw(t) {
      S.pw.style.clipPath = `circle(${f1(lerp(0, 1150, e3(sg(t, 0, 0.45))))}px at 960px 540px)`;
      pwSvg.style.transform = `scale(${(1.08 - 0.08 * eo(sg(t, 0, 1.2))).toFixed(4)})`;
      if (arrow) { const k = eo(sg(t, 0.35, 1.0)); arrow.style.transform = `translate(${f1(-240 * (1 - k))}px,${f1(240 * (1 - k))}px)`; arrow.style.opacity = k.toFixed(3); }
    },
    flap(t) {
      cards.forEach((c, k) => {
        const inn = eo(sg(t, k * 0.08, 0.5 + k * 0.08));
        c.style.transform = `translateY(${f1((1 - inn) * 80)}px)`; c.style.opacity = inn.toFixed(3);
        const ims = c.children, tt = t - 0.45 - k * 0.1, n = Math.max(0, Math.floor(tt / 0.5)), ph = tt - n * 0.5, cur = Math.min(n, 2);
        [...ims].forEach((img, j) => {
          img.style.zIndex = j === cur ? 2 : j === cur - 1 ? 1 : 0;
          img.style.visibility = j === cur || j === cur - 1 ? 'visible' : 'hidden';
          img.style.clipPath = j === cur && n > 0 && n <= 2 ? `inset(0 0 ${f1((1 - eo(cl(ph / 0.2))) * 100)}% 0)` : 'none';
        });
      });
    },
    acs(t) {
      S.acs.style.clipPath = `circle(${f1(lerp(0, 1150, e3(sg(t, 0, 0.45))))}px at 960px 540px)`;
      q('acs', 'img').style.transform = `scale(${(1.14 - 0.14 * e3(sg(t, 0, 1.8))).toFixed(4)})`;
    },
    sys(t) {
      const w = q('sys', '.rl-word'), k = eo(sg(t, 0, 0.5));
      w.style.clipPath = `inset(${f1((1 - k) * 100)}% 0 0 0)`; w.style.transform = `translateY(${f1((1 - k) * 90)}px) scale(${(1 + 0.06 * e3(sg(t, 1.1, 1.6))).toFixed(4)})`;
      w.style.backgroundPosition = `${f1(-200 * sg(t, 0, 1.6))}px 50%`;
    },
    win(t) {
      wins.forEach((w, k) => {
        const o = e3(sg(t, k * 0.08, 0.45 + k * 0.08)), img = w.firstElementChild;
        w.style.clipPath = `inset(${f1((1 - o) * 50)}% 0 ${f1((1 - o) * 50)}% 0 round 10px)`;
        const max = Math.max(0, img.offsetHeight - 960);
        img.style.transform = `translateY(${f1(-max * e3(sg(t, 0.3, 3.3)))}px)`;
      });
    },
    mg(t) {
      const k = e3(sg(t, 0, 0.5));
      S.mg.style.clipPath = `inset(${f1(60 * (1 - k))}px ${f1(670 * (1 - k))}px ${f1(60 * (1 - k))}px ${f1(670 * (1 - k))}px round ${f1(10 * (1 - k))}px)`;
      q('mg', 'img').style.transform = `scale(${(1 + 0.1 * e3(sg(t, 0.5, 2))).toFixed(4)})`;
    },
    if(t) {
      const k = e3(sg(t, 0, 0.6)), out = e3(sg(t, 1.35, 1.95));
      const cx = lerp(960, 1670, k), r = lerp(lerp(1150, 190, k), DOT.r, out);
      const c = q('if', '.rl-if-c'); c.style.clipPath = `circle(${f1(r)}px at ${f1(cx)}px 540px)`;
      c.style.setProperty('--ink', out.toFixed(3));
      q('if', 'img').style.transform = `scale(${(1.1 - 0.1 * k).toFixed(4)})`;
      q('if', '.rl-ifw').style.transform = `translateX(${f1(lerp(-1500, 80, eo(sg(t, 0.15, 0.75))) - 1500 * e3(sg(t, 1.3, 1.85)))}px)`;
    },
    upix(t) {
      const go = e3(sg(t, 0, 0.65)), back = e3(sg(t, 1.7, 2.4));
      const x = lerp(lerp(1670, DOT.x, go), DOT0.x, back), y = lerp(lerp(540, DOT.y, go) - Math.sin(go * Math.PI) * 140, DOT0.y, back), r = lerp(DOT.r, DOT0.r, back);
      dotAt(dot2, x, y, r);
      logoParts.forEach((p, i) => { const a = 0.3 + i * 0.07, k = eo(sg(t, a, a + 0.6)), o = e3(sg(t, 1.65 + i * 0.04, 2.1 + i * 0.04)); p.style.transform = `translateY(${f1((1 - k) * 60 + o * 60)}px)`; p.style.opacity = (k * (1 - o)).toFixed(3); });
    },
  };

  let cap = -1;
  const render = (t) => {
    t = ((t % T) + T) % T;
    for (const [s, [a, b]] of Object.entries(R)) {
      const on = t >= a && t < b;
      if (on !== !S[s].hidden) S[s].hidden = !on;
      if (on) set[s](t - a);
    }
    let c = 0; while (c + 1 < CAP.length && t >= CAP[c + 1][0]) c++;
    if (c !== cap) { cap = c; nameEl.textContent = CAP[c][1]; countEl.textContent = `Act ${CAP[c][2]}`; }
  };

  // fit the 1920 x 1080 stage to the frame
  const fit = () => { stage.style.transform = `scale(${(media.clientWidth / W).toFixed(5)})`; };
  new ResizeObserver(fit).observe(media); fit();

  // load images only when the section is near
  let loaded = false;
  const load = () => {
    if (loaded) return; loaded = true;
    stage.querySelectorAll('img[data-src]').forEach((img) => { img.src = img.dataset.src; });
    nl.setAttribute('href', nl.dataset.href);
    const m = q('sys', '.rl-mask'); m.style.backgroundImage = `url(${m.dataset.bg})`;
  };

  // clock: runs only while playing, in view and the tab is visible
  let t = 0, last = 0, raf = 0, playing = !reduce.matches, inView = false, ki = 0;
  const tick = (now) => { if (last) t += Math.min(0.05, (now - last) / 1000); last = now; render(t); raf = requestAnimationFrame(tick); };
  const run = () => { cancelAnimationFrame(raf); last = 0; if (playing && inView && !document.hidden) raf = requestAnimationFrame(tick); };
  const setBtn = () => { btn.setAttribute('aria-pressed', String(!playing)); btn.setAttribute('aria-label', playing ? 'Pause showreel' : 'Play showreel'); frame.classList.toggle('paused', !playing); };
  btn.addEventListener('click', () => { playing = !playing; setBtn(); run(); });
  document.addEventListener('visibilitychange', run);
  new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '1200px 0px' }).observe(frame);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }).observe(frame);

  // reduced motion: no autoplay; step through still frames, one per chapter
  const steps = sec.querySelector('.reel-steps');
  const still = (d) => { ki = (ki + d + KEYS.length) % KEYS.length; t = KEYS[ki]; render(t); };
  steps?.querySelector('.rs-prev').addEventListener('click', () => { playing = false; setBtn(); run(); still(-1); });
  steps?.querySelector('.rs-next').addEventListener('click', () => { playing = false; setBtn(); run(); still(1); });
  const mode = () => { sec.classList.toggle('rm', reduce.matches); if (reduce.matches) { playing = false; setBtn(); run(); t = KEYS[ki]; render(t); } };
  reduce.addEventListener?.('change', mode);
  // QA hook: dispatch new CustomEvent('reel:seek', { detail: seconds }) on the section to hold a frame
  sec.addEventListener('reel:seek', (e) => { playing = false; setBtn(); run(); load(); t = +e.detail || 0; render(t); });
  setBtn(); render(reduce.matches ? KEYS[0] : 0); mode();
  return { render, stats: () => ({ t, nodes: stage.querySelectorAll('*').length }) };
}
