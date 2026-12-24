// upix Showreel "Six Sides": one continuous 32 s take at 120 BPM that loops without a seam, played full screen in the
// homepage hero. The thread is the hexagon shared by upix logistics identities (NAP rings, CAAPA package, AERO lattice,
// Evol. cube); it opens into diagonals (NLINE, Priority) and circles (ACS), then into interfaces (websites, Minglo)
// and closes back into the upix dot.
// Every scene is drawn in a design space that is always 1080 units high and as wide as the screen's aspect ratio
// (1920 at 16:9, about 500 on a phone held upright). Landscape scenes keep the approved 16:9 choreography, centred;
// portrait screens get their own compositions (stacked cards, sequential windows, scaled marks) so no brand element is
// cropped. One clock (time -> state) drives everything, so pausing, stills and reduced motion read the same function.
import { AE_PAT } from './ae-brand.js';
import { PW_BRAND } from './pw-brand.js';
import { EV_BULL, EV_CUBE } from './ev-brand.js';

const T = 32, H = 1080;
const cl = (v) => Math.max(0, Math.min(1, v));
const sg = (t, a, b) => cl((t - a) / (b - a));
const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const eo = (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));
const eb = (x) => { const c = 1.4; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const f1 = (v) => v.toFixed(1);

// upix logo without its dot (the dot travels on its own); viewBox 29.38 18.68 373.46 170.86
const LOGO = ['M206.26,159.73c-9.4,0-16.85-2.66-22.7-8.16v37.97h-30.52v-120.65h27.85v9.23c5.5-7.63,14.02-11.35,25.37-11.35,24.84,0,42.58,19.33,42.58,46.3S230.75,159.73,206.26,159.73ZM200.23,94.44c-9.4,0-17.21,6.57-17.21,18.63s7.81,18.98,17.21,18.98,17.39-6.92,17.39-18.8S209.99,94.44,200.23,94.44Z',
  'M29.38,68.89h30.52v41.34c0,13.31,8.69,21.47,21.29,21.47s21.29-8.16,21.29-21.47v-41.34h30.51v39.04c0,30.87-22.17,51.8-51.8,51.8s-51.81-20.58-51.81-51.8V68.89Z',
  'M264.28 68.89h30.51v88.71h-30.51z',
  'M368.95,157.6l-15.25-23.24-15.08,23.24h-33.89l32.11-45.59-30.34-43.12h33.89l13.31,20.94,13.48-20.94h33.89l-30.34,43.12,32.11,45.59H368.95Z'];

// caption: project on screen
const CAP = [[0, 'upix'], [1, 'Neutral Air Partner'], [4.6, 'CAAPA'], [7.4, 'AERO'], [11, 'Evol.'], [14, 'NLINE'], [15.6, 'Priority Worldwide'], [19.2, 'ACS'], [22.6, 'Websites'], [25.6, 'Minglo'], [29.6, 'upix']];
// text tone behind the hero copy at the bottom of the frame: d = dark scene (white copy), l = light scene (ink copy),
// ld = split scene: light behind the copy, dark behind the controls (AERO, whose cut runs between them);
// x = the Priority ring crosses the copy, so the copy inverts against it (black and white only, the same rule as the header).
// Most changes fall on a cut, so the copy changes colour in .15 s (styles.css) and never lags behind the picture;
// 4.53: halfway through the NAP fade, where the ground has turned light
const TONE = [[0, 'l'], [2.25, 'd'], [4.53, 'l'], [8.45, 'ld'], [11, 'd'], [15.8, 'x'], [17.2, 'd'], [21, 'l'], [22.6, 'd'], [27.85, 'l']];
// the still shown with reduced motion: the Evol. bull on its cube field
const STILL = 13.7;
// scene ranges [start, end) in seconds; overlaps let the next scene sit on top of the last (the Priority cards stay
// until the ACS circle covers the frame: without them the white copy sat on the pale stage)
// Minglo capture size and its hand video
// portrait: the capture is recomposed as a tall screen, its logo and headline over the site's own gradient with the
// hand and phone below. The hand still is 960 × 1280 with the phone from y 128 to 1068, centred on x 408
const MG_H1 = 774 / 236, MG_LG = 260 / 88, HD_W = 960, HD_H = 1280, PH = { top: 128, h: 940, x: 408 };
const MG_W = 1920, MG_H = 1078, MG_VID = 'minglo/qLTIXWB0_bOz1O5Umm8lgg.webm';
const R = { dot: [0, 1], iris: [1, 2.6], nap: [2.6, 4.6], cx: [4.6, 7.4], lat: [7.4, 11], evol: [11, 15], nline: [14, 15.6], pw: [15.6, 17.2], flap: [17.2, 19.65], acs: [19.2, 21], sys: [21, 22.6], win: [22.6, 26.2], mg: [25.6, 27.6], if: [27.6, 29.6], upix: [29.6, 32] };
// media by scene group, in scene order. A group loads and decodes LEAD seconds before its first scene, one group at a
// time (the Minglo video follows the last one); if it is still not ready the reel holds the complete frame before it,
// HOLD_MAX ms at most
const GROUPS = [['nap', ['iris', 'nap']], ['nline', ['nline']], ['flap', ['flap']], ['acs', ['acs', 'sys']], ['win', ['win']], ['mg', ['mg', 'if']]]
  .map(([name, scenes]) => ({ name, scenes, at: R[scenes[0]][0] }));
const GROUP_OF = Object.fromEntries(GROUPS.flatMap((g) => g.scenes.map((s) => [s, g.name])));
const LEAD = 14, VIDEO_AT = 12, HOLD_MAX = 4000;
// warm-up: each scene is drawn once, invisibly, before its turn, so its first real frame does not pay for shader
// compilation and image upload. Only in the QUIET windows, where the picture is still (a long frame is not seen);
// a scene still cold WARM_AT seconds before its start is drawn then
const QUIET = [[0.76, 1], [3.7, 4.1], [7.2, 7.4], [10.8, 11], [13.25, 14], [16.85, 17.2], [18.9, 19.2]];
const WARM_AT = 0.3, WARM = [0.04, 0.15, 0.3, 0.5, 0.7, 0.9]; // scene progress of each warm-up frame
const nextAt = (a, t) => a + T * (Math.floor((t - a) / T) + 1); // the next time the clock reaches scene time a

export function initReel({ CX, IMG, reduce, root, video = false }) {
  const media = root.querySelector('.reel-media');
  const nameEl = root.querySelector('.reel-name');
  const btn = root.querySelector('.reel-toggle');
  const im = (src, cls = '', st = '') => `<img class="${cls}" data-src="${IMG}${src}" alt="" decoding="async" style="${st}">`;

  let W = 1920, P = false, YC = 540, L = {}, S = {}, stage = null, set = {}, t = 0, live = () => false;
  // started groups outlive a rebuild; ready and warmed belong to the current nodes (gen)
  const started = new Set(), ready = new Set(), warmed = new Set(), holds = {};
  let gen = 0, painted = false, warm = null, holding = null, held = 0;
  const rect = (r, rad) => `inset(${f1(r.y)}px ${f1(W - r.x - r.w)}px ${f1(H - r.y - r.h)}px ${f1(r.x)}px round ${f1(rad)}px)`;
  const far = (x, y) => Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 12; // radius that covers the frame

  const layout = () => {
    const w = media.clientWidth || innerWidth, h = media.clientHeight || innerHeight;
    W = Math.max(420, Math.round(H * w / h)); P = W < 1000; YC = P ? 470 : 540;
    // where the hero copy and the controls sit, in design units: compositions keep their key marks clear of them
    const k = H / h, bar = root.querySelector('.hero-bar'), ctrl = root.querySelector('.hero-ctrl');
    const textTop = Math.min(H - 160, bar.offsetTop * k), ctrlTop = (bar.offsetTop + ctrl.offsetTop) * k;
    const l = { dot0: { x: W / 2, y: YC, r: 36 }, textTop, ctrlTop, top: P ? Math.max(100, 78 * k) : 110 }; // portrait: never less than 78 css px, clear of the header on short phones
    const band = textTop - 40 - l.top; // free height between the header and the copy
    // iris: NAP opens inside a circle beside (landscape) or below (portrait) the word "Brands"
    l.ir = P ? { x: W / 2, y: Math.min(YC + 200, textTop - 50 - Math.min(360, W * 0.36)), r: Math.min(360, W * 0.36) } : { x: W - 160 - 360, y: 540, r: 360 };
    l.turb = P ? Math.round(W * 1.15) : 1180;
    // Evol.: the bull on its two-row cube floor, as one group, lifted so the floor ends just above the copy; the copy
    // then sits on the flat brand magenta, never on the yellow bull or the busy cube tops
    const floorH = 990.97 + EV_CUBE.foot - 190; // from the top of the wings to the bottom of the second cube row
    const s = P ? Math.min(1, (W * 0.94) / 1000) : Math.min(1, (textTop - 24 - l.top) / floorH);
    l.ev = { s, tx: W / 2 - 960 * s, ty: textTop - 24 - (990.97 + EV_CUBE.foot) * s };
    // AERO: measured from the copy itself when the scene starts (latFit), see set.lat
    l.latD = P ? -230 : 150; l.latT = null;
    // Priority: the wordmark sits in the bottom right corner of the artwork; lift the artwork clear of the controls
    // (portrait artwork 960 × 1400, wordmark bottom at y 1336: scaled so the wordmark ends above the copy)
    l.pwK = Math.min(W / 960, (textTop - 30) / 1336);
    l.pwLift = P ? 0 : Math.max(0, 1010 - (ctrlTop - 110));
    // Priority flap cards: a row of three (landscape) or an overlapping stack (portrait), between header and copy
    if (!P) { const ch = Math.min(525, band), cw = Math.min(ch * 480 / 525, (W - 300) / 3), h2 = cw * 525 / 480, gap = cw / 8, x0 = (W - 3 * cw - 2 * gap) / 2; l.cards = [0, 1, 2].map((k) => ({ x: x0 + k * (cw + gap), y: l.top + (band - h2) / 2, w: cw, h: h2 })); }
    else { const cw = Math.min(W * 0.62, 340, (band + l.top - 100) * 0.62 * 480 / 525), ch = cw * 525 / 480, step = (band - ch) / 2; l.cards = [0, 1, 2].map((k) => ({ x: (W - cw) / 2 + (k - 1) * W * 0.07, y: l.top + k * step, w: cw, h: ch })); }
    // websites: three windows side by side (landscape) or one after another, full width (portrait), above the copy
    if (!P) { const ww = Math.min(580, (W - 180) / 3), x0 = (W - 3 * ww - 60) / 2; l.wins = [0, 1, 2].map((k) => ({ x: x0 + k * (ww + 30), y: l.top, w: ww, h: band })); }
    else l.wins = [0, 1, 2].map(() => ({ x: 40, y: l.top, w: W - 80, h: band }));
    // Minglo: the website opens from the middle window into one large frame above the copy (portrait: grows out of
    // the last window), on the dark ground of the website scene
    l.mgTo = P ? { x: 24, y: l.top, w: W - 48, h: band } : { x: 60, y: l.top, w: W - 120, h: band };
    if (P) {
      const { w, h } = l.mgTo, pad = w * 0.065, lw = Math.min(w * 0.36, h * 0.28), hw = Math.min(w - 2 * pad, h * 0.78);
      const hy = pad * 0.9 + lw / MG_LG + h * 0.04, py = hy + hw / MG_H1 + h * 0.04; // headline top, phone top
      const s = Math.max(Math.min(w / HD_W, (h * 0.955 - py) / PH.h), 0.62 * w / HD_W); // short frames: the phone runs off the bottom edge
      l.mgp = { pad, lw, hw, hy, s, x: w - HD_W * s, y: py - PH.top * s };
    }
    l.mgFrom = P ? { x: 64, y: l.mgTo.y + 50, w: W - 128, h: l.mgTo.h - 100 } : l.wins[1];
    // Interfaces: the Minglo frame rounds into a circle that becomes the upix dot
    l.ifc = P ? { x: W / 2, y: Math.min(YC + 200, textTop - 60 - Math.min(190, W * 0.3)), r: Math.min(190, W * 0.3) } : { x: W - 250, y: 540, r: 190 };
    // upix logo at the end
    const lw = P ? W * 0.8 : Math.min(1200, W * 0.625), lk = lw / 373.46, lh = 170.86 * lk;
    l.logo = { x: (W - lw) / 2, y: YC - lh / 2 - (P ? 0 : 15), k: lk };
    l.dot = { x: l.logo.x + (117.06 - 29.38) * lk, y: l.logo.y + (37.4 - 18.68) * lk, r: 18.72 * lk };
    L = l;
  };

  // AERO: the dark plane slides along its normal n = (.5, .866) and its cut is the line n · (p - (21.07, 1175.42)) = d
  // in pattern units (1920 × 1080, sliced into the frame). latFit measures how far along n the copy and the controls
  // reach, then rests the plane so the cut runs between them (landscape: clear of every line of the copy, nearer the
  // copy only when the controls leave no room; portrait: the plane covers the whole copy). The copy is measured when
  // the scene starts, so font loading and the intro animation never leave a stale value.
  const latFit = () => {
    if (!media.clientHeight) return; // the hero was hidden within this frame (route change): nothing to measure
    const h = media.clientHeight || innerHeight, k = H / h, sc = Math.max(W / 1920, 1), ox = (W - 1920 * sc) / 2, oy = (H - 1080 * sc) / 2;
    const hr = root.getBoundingClientRect();
    const along = (x, y) => 0.5 * (((x - hr.left) * k - ox) / sc - 21.07) + 0.866 * (((y - hr.top) * k - oy) / sc - 1175.42);
    const ext = (rs) => { const v = rs.flatMap((r) => [along(r.left, r.top), along(r.right, r.top), along(r.left, r.bottom), along(r.right, r.bottom)]); return { min: Math.min(...v), max: Math.max(...v) }; };
    const rg = document.createRange(); rg.selectNodeContents(root.querySelector('.hero-intro'));
    const tx = ext([...rg.getClientRects()].filter((r) => r.width > 1)), c = ext([...root.querySelectorAll('.hero-ctrl > *')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 1));
    L.latT = tx; L.latC = c;
    L.latD = P ? Math.min(-230, tx.min - 60) : tx.max + Math.max(24, Math.min(90, (c.min - tx.max) / 2));
  };

  const cubeField = () => {
    const C = EV_CUBE, { s, tx, ty } = L.ev, out = [];
    const xmin = -tx / s - 2 * C.hw, xmax = (W - tx) / s + 2 * C.hw, ymax = (H - ty) / s + C.up;
    for (let r = 0; ; r++) {
      const cy = 824.02 + r * 166.95, x0 = r % 2 ? 79.62 : 180.89;
      if (r > 1 || cy - C.up > ymax) break; // the original two-row floor; the copy sits on the flat field below it
      for (let k = Math.floor((xmin - x0) / C.pitch); k <= Math.ceil((xmax - x0) / C.pitch); k++) out.push({ cx: x0 + k * C.pitch, cy, r });
    }
    return out;
  };

  const build = () => {
    gen++; warm = null; holding = null; ready.clear(); warmed.clear();
    layout();
    const C = EV_CUBE, B = EV_BULL, cubes = cubeField(), { s, tx, ty } = L.ev;
    const cubeSvg = cubes.map(({ cx, cy }) => `<g class="rl-cube">
      <path fill="${C.left}" d="M${f1(cx - C.hw)} ${f1(cy)}V${f1(cy + C.side)}L${f1(cx)} ${f1(cy + C.foot)}V${f1(cy + C.dn)}Z"/>
      <path fill="${C.right}" d="M${f1(cx)} ${f1(cy + C.dn)}L${f1(cx + C.hw)} ${f1(cy)}V${f1(cy + C.side)}L${f1(cx)} ${f1(cy + C.foot)}Z"/>
      <path fill="${C.top}" d="M${f1(cx - C.hw)} ${f1(cy)}L${f1(cx)} ${f1(cy + C.dn)}L${f1(cx + C.hw)} ${f1(cy)}L${f1(cx)} ${f1(cy - C.up)}Z"/></g>`).join('');
    // portrait shows the whole mobile artwork (ring, chevron and wordmark, nothing cut) above the copy, on its own ground
    const pk = L.pwK, pwBox = P ? ` style="left:${f1((W - 960 * pk) / 2)}px;top:0;width:${f1(960 * pk)}px;height:${f1(1400 * pk)}px"` : '';
    const pw = (P ? PW_BRAND.m : PW_BRAND.d).replace('<svg ', `<svg preserveAspectRatio="${P ? 'xMidYMid meet' : 'xMaxYMid slice'}" class="rl-full"${pwBox} `); // landscape: narrow screens keep the wordmark edge
    const nlW = Math.max(2040, W + 120), nlH = nlW * 1360 / 2040, nlX = Math.min(-60, (1920 - W) / 2 - 60);
    const fr = `left:${f1(L.mgTo.x)}px;top:${f1(L.mgTo.y)}px;width:${f1(L.mgTo.w)}px;height:${f1(L.mgTo.h)}px`;
    // Minglo: the minglo.app capture with the site's own transparent hand video laid over its phone (matched to the
    // capture: x 950, y 42, 1262 wide on 1920 × 1078), so the app screens change as on the live site; WebKit keeps the still
    const m = L.mgp, vid = video ? `<video class="rl-mgv" data-src="${IMG}${MG_VID}" muted playsinline preload="auto"></video>` : '';
    const mgf = P ? `<div class="rl-frame rl-mgf rl-mgp" style="${fr}"><div class="rl-mgt">${im('minglo/reel-m-logo.webp', '', `left:${f1(m.pad)}px;top:${f1(m.pad * 0.9)}px;width:${f1(m.lw)}px`)}${im('minglo/reel-m-head.webp', '', `left:${f1(m.pad)}px;top:${f1(m.hy)}px;width:${f1(m.hw)}px`)}</div>
      <div class="rl-mgh" style="left:${f1(m.x)}px;top:${f1(m.y)}px;width:${f1(HD_W * m.s)}px;height:${f1(HD_H * m.s)}px">${im('minglo/cv-port-960.webp')}${vid}</div></div>`
      : `<div class="rl-frame rl-mgf" style="${fr}"><div class="rl-mgi">${im('minglo/website-1920.webp')}${video ? `${vid}<i class="rl-mgb" data-bg="${IMG}minglo/website-1920.webp"></i>` : ''}</div></div>`; // rl-mgb: the site's header button, which sits above the phone
    const { logo } = L, box = (r, k) => `left:${f1(r.x)}px;top:${f1(r.y)}px;width:${f1(r.w)}px;height:${f1(r.h)}px;z-index:${k + 1}`;
    media.innerHTML = `<div class="rl" aria-hidden="true" style="width:${W}px;height:${H}px">
    <div class="rl-s" data-s="dot"><i class="rl-dot"></i></div>
    <div class="rl-s rl-nap" data-s="nap"><div class="rl-nap-in">${im(`nap/card-home-${P ? 800 : 1280}.webp`, 'rl-turb', `width:${L.turb}px;height:${L.turb}px`)}</div></div>
    <div class="rl-s rl-iris" data-s="iris"><b class="rl-word rl-brands">Brands</b><div class="rl-iris-c"><div class="rl-nap-in">${im(`nap/card-home-${P ? 800 : 1280}.webp`, 'rl-turb', `width:${L.turb}px;height:${L.turb}px`)}</div></div></div>
    <div class="rl-s rl-cx" data-s="cx">${CX.svg(P ? 't' : 'w')}</div>
    <div class="rl-s rl-lat" data-s="lat">${AE_PAT('rl-lat-')}</div>
    <div class="rl-s" data-s="evol"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.bg}"/>
      <g transform="translate(${f1(tx)} ${f1(ty)}) scale(${s.toFixed(4)})">${cubeSvg}
      <g class="rl-bull"><svg x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}" overflow="visible">${B.d.map((d, i) => `<path${i === 1 ? ' class="rl-wing"' : ''} fill="${B.fill}" d="${d}"/>`).join('')}</svg></g></g></svg></div>
    <div class="rl-s" data-s="nline"><svg class="rl-full" viewBox="${f1((1920 - W) / 2)} 0 ${W} ${H}"><defs><clipPath id="rl-pills">${[0, 1, 2].map(() => '<rect class="rl-pill" rx="0" width="2800" height="10"/>').join('')}</clipPath></defs>
      <image class="rl-nl" href="" data-href="${IMG}nline/card-home-1440.webp" x="${f1(nlX)}" y="${f1(-80 - (nlH - 1360) / 2)}" width="${f1(nlW)}" height="${f1(nlH)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#rl-pills)"/></svg></div>
    <div class="rl-s rl-pw" data-s="pw">${pw}</div>
    <div class="rl-s rl-fl" data-s="flap">${['dxb', 'yul', 'syd'].map((c, k) => `<div class="rl-card" style="${box(L.cards[k], k)}">${[1, 2, 3].map((n) => im(`priority/${c}-${n}-720.webp`)).join('')}</div>`).join('')}</div>
    <div class="rl-s rl-acs" data-s="acs">${im('acs/objects-1920.webp', 'rl-cover')}</div>
    <div class="rl-s rl-sys" data-s="sys"><b class="rl-word rl-mask" data-bg="${IMG}acs/objects-1920.webp">Systems</b></div>
    <div class="rl-s rl-win" data-s="win">${['aero/web-home-845.webp', 'caapa/web-home-1440.webp', 'aero/web-member-1260.webp'].map((src, k) => `<div class="rl-w" style="${box(L.wins[k], k)}">${im(src)}</div>`).join('')}</div>
    <div class="rl-s rl-mg" data-s="mg"><div class="rl-mg-c">${mgf}</div></div>
    <div class="rl-s rl-if" data-s="if"><b class="rl-word rl-ifw">Interfaces</b><div class="rl-if-c">${mgf}</div></div>
    <div class="rl-s" data-s="upix"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><g transform="translate(${f1(logo.x)} ${f1(logo.y)}) scale(${logo.k.toFixed(5)}) translate(-29.38 -18.68)">${LOGO.map((d) => `<path class="rl-lg" d="${d}"/>`).join('')}</g></svg><i class="rl-dot rl-dot2"></i></div>
  </div>`;
    stage = media.querySelector('.rl');
    S = Object.fromEntries([...stage.children].map((el) => [el.dataset.s, el]));
    stage.querySelectorAll('.rl-s').forEach((el) => { el.style.zIndex = Object.keys(R).indexOf(el.dataset.s) + 1; });
    fitWords();
    wire(cubes);
    fit();
    started.forEach((n) => (n === 'video' ? loadVideo() : loadGroup(n)));
  };

  // the three display words are sized to the free width beside their circle (landscape) or to the screen (portrait)
  const fitWords = () => {
    const word = (sel, base, avail, x, y) => {
      const el = stage.querySelector(sel), sc = el.closest('.rl-s'), hid = sc.hidden;
      sc.hidden = false; el.style.fontSize = `${base}px`; const w0 = el.offsetWidth; sc.hidden = hid;
      const fs = base * Math.min(1, avail / Math.max(1, w0)), ww = w0 * fs / base;
      el.style.fontSize = `${f1(fs)}px`; el.style.top = `${f1(y)}px`;
      return { x: x === null ? (W - ww) / 2 : x, w: ww };
    };
    const ir = L.ir, ic = L.ifc;
    L.wB = P ? word('.rl-brands', 300, W - 64, null, YC - 250) : word('.rl-brands', 300, ir.x - ir.r - 60 - 80, 80, 540);
    L.wS = word('.rl-mask', 440, W - 80, P ? null : 40, YC);
    L.wI = P ? word('.rl-ifw', 250, W - 64, null, YC - 230) : word('.rl-ifw', 250, ic.x - ic.r - 60 - 80, 80, 540);
    // portrait: the circle fits between the bottom of the word above it and the copy below (short phones shrink it)
    if (P) [['.rl-brands', ir], ['.rl-ifw', ic]].forEach(([sel, c]) => {
      const el = stage.querySelector(sel), wb = parseFloat(el.style.top) + parseFloat(el.style.fontSize) * 0.86;
      c.r = Math.max(90, Math.min(c.r, (L.textTop - 50 - wb - 36) / 2)); c.y = Math.min(c.y, L.textTop - 50 - c.r);
    });
    const m = stage.querySelector('.rl-mask'); m.style.left = `${f1(L.wS.x)}px`; m.style.backgroundSize = `${W + 240}px auto`; // wider than the stage: the scene pans it 200px
  };

  const mgAt = (el, px) => {
    const { w, h } = L.mgTo, k = Math.max(w / MG_W, h / MG_H), iw = MG_W * k, ih = MG_H * k;
    el.style.cssText = `left:${f1((w - iw) * px)}px;top:0;width:${f1(iw)}px;height:${f1(ih)}px`;
  };
  // the hand video follows the timeline: plays while the reel plays, holds the exact frame when paused or seeked
  const mgVid = (s, want) => {
    const v = S[s].querySelector('video'); if (!v || !v.src || warm?.s === s) return;
    if (live()) { if (v.paused) v.play().catch(() => {}); if (Math.abs(v.currentTime - want) > 0.35) v.currentTime = want; }
    else { if (!v.paused) v.pause(); if (Math.abs(v.currentTime - want) > 0.04) v.currentTime = want; }
  };
  const wire = (cubes) => {
    const q = (s, sel) => S[s].querySelector(sel), qa = (s, sel) => [...S[s].querySelectorAll(sel)];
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
    const cards = qa('flap', '.rl-card'), wins = qa('win', '.rl-w');
    const logoParts = qa('upix', '.rl-lg'), dot2 = q('upix', '.rl-dot2'), dot1 = q('dot', '.rl-dot');
    const dotAt = (el, x, y, r, col = '#000') => { el.style.transform = `translate(${f1(x - r)}px,${f1(y - r)}px)`; el.style.width = el.style.height = `${f1(r * 2)}px`; el.style.background = col; };
    const { dot0, ir, ifc, dot } = L, cx0 = W / 2, rcC = far(cx0, 540);
    const ev = L.ev, drop = 980 + ev.ty / ev.s;
    set = {
      dot(t) { const p = 1 + 0.16 * Math.exp(-(((t - 0.5) / 0.09) ** 2)); dotAt(dot1, dot0.x, dot0.y, dot0.r * p); },
      iris(t) {
        const open = eo(sg(t, 0, 0.55)), mv = e3(sg(t, 0.1, 0.6)), full = e3(sg(t, 1.15, 1.6));
        const x = lerp(lerp(dot0.x, ir.x, mv), cx0, full), y = lerp(lerp(dot0.y, ir.y, mv), 540, full);
        const r = lerp(lerp(36, ir.r, open), rcC, full);
        q('iris', '.rl-iris-c').style.clipPath = `circle(${f1(r)}px at ${f1(x)}px ${f1(y)}px)`;
        q('iris', '.rl-iris-c .rl-nap-in').style.transform = `translate(${f1(x - cx0)}px,${f1(y - 540)}px) rotate(${f1(-50 + 10 * open)}deg)`;
        const w = L.wB; q('iris', '.rl-brands').style.transform = `translateX(${f1(lerp(-w.w - 120, w.x, eo(sg(t, 0.15, 0.75))) - (w.x + w.w * 0.75) * e3(sg(t, 1.1, 1.5)))}px)`;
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
        if (!L.latT || t < 0.05) latFit();
        const p = sg(t, 0, 3.4), s3 = (a, b) => cl((p - a) / (b - a));
        lat.lines.forEach((ln, k) => { ln.style.strokeDashoffset = (1 - e3(s3(0.02 + k * 0.012, 0.22 + k * 0.012))).toFixed(4); });
        const w = e3(s3(0.3, 0.52)), d = (1 - w) * 900;
        const dd = d + L.latD; L.dd = dd; lat.pl.setAttribute('transform', `translate(${f1(dd * 0.5)} ${f1(dd * 0.866)})`);
        lat.dk.forEach((h) => { h.style.opacity = s3(0.42, 0.56).toFixed(3); });
        const n = lat.mods.length;
        lat.mods.forEach((m, k) => { const qq = e3(s3(0.48 + k * (0.38 / n), 0.6 + k * (0.38 / n))), o = (1 - qq) * 130; m.setAttribute('transform', `translate(${f1(-o * 0.866)} ${f1(o * 0.5)})`); m.style.opacity = qq.toFixed(3); });
      },
      evol(t) {
        cubeEls.forEach((g, i) => { const c = cubes[i], a = 0.04 + cl((c.cx * ev.s + ev.tx) / W) * 0.45 + c.r * (P ? 0.07 : 0.12), k = eo(sg(t, a, a + 0.5)); g.style.transform = `translateY(${f1((1 - k) * 420)}px)`; });
        bull.style.transform = `translateY(${f1(-(1 - eb(sg(t, 1.05, 1.6))) * drop)}px)`;
        wing.style.transform = `rotate(${f1(-22 * (1 - eb(sg(t, 1.4, 2.2))))}deg)`;
      },
      nline(t) {
        // three pills slide in along the 30 degree axis, then swell until the frame is NLINE blue
        const ang = 32 * Math.PI / 180, ux = Math.cos(ang), uy = Math.sin(ang);
        const lanes = [[-260, 230], [120, 330], [520, 260]];
        pills.forEach((p, i) => {
          const k = eo(sg(t, 0.05 + i * 0.12, 0.6 + i * 0.12)), grow = e3(sg(t, 0.55, 1.0));
          const h = lerp(lanes[i][1], 2600 + W, grow), off = lerp(-3200, -600, k) - 1800 * grow;
          const nx = -uy, ny = ux, c = lanes[i][0] - 300 * grow;
          const x0 = 960 + nx * c + ux * off, y0 = 540 + ny * c + uy * off;
          p.setAttribute('height', f1(h)); p.setAttribute('width', f1(2800 + 2400 * grow + W)); p.setAttribute('rx', f1(lerp(lanes[i][1] / 2, 0, grow)));
          p.setAttribute('transform', `translate(${f1(x0)} ${f1(y0)}) rotate(32) translate(0 ${f1(-h / 2)})`);
        });
        nl.setAttribute('transform', `translate(${f1(-40 * sg(t, 0, 1.6))} ${f1(-25 * sg(t, 0, 1.6))})`);
      },
      pw(t) {
        S.pw.style.clipPath = `circle(${f1(lerp(0, rcC, e3(sg(t, 0, 0.45))))}px at ${f1(cx0)}px 540px)`;
        pwSvg.style.transform = `translateY(${f1(-L.pwLift)}px) scale(${(1.08 - 0.08 * eo(sg(t, 0, 1.2))).toFixed(4)})`;
        if (arrow) { const k = eo(sg(t, 0.35, 1.0)); arrow.style.transform = `translate(${f1(-240 * (1 - k))}px,${f1(240 * (1 - k))}px)`; arrow.style.opacity = k.toFixed(3); }
      },
      flap(t) {
        cards.forEach((c, k) => {
          const inn = eo(sg(t, k * 0.08, 0.5 + k * 0.08));
          c.style.transform = `translateY(${f1((1 - inn) * 80)}px)`; c.style.opacity = inn.toFixed(3);
          const tt = t - 0.45 - k * 0.1, n = Math.max(0, Math.floor(tt / 0.5)), ph = tt - n * 0.5, cur = Math.min(n, 2);
          [...c.children].forEach((img, j) => {
            img.style.zIndex = j === cur ? 2 : j === cur - 1 ? 1 : 0;
            img.style.visibility = j === cur || j === cur - 1 ? 'visible' : 'hidden';
            img.style.clipPath = j === cur && n > 0 && n <= 2 ? `inset(0 0 ${f1((1 - eo(cl(ph / 0.2))) * 100)}% 0)` : 'none';
          });
        });
      },
      acs(t) {
        S.acs.style.clipPath = `circle(${f1(lerp(0, rcC, e3(sg(t, 0, 0.45))))}px at ${f1(cx0)}px 540px)`;
        q('acs', 'img').style.transform = `scale(${(1.14 - 0.14 * e3(sg(t, 0, 1.8))).toFixed(4)})`;
      },
      sys(t) {
        const w = q('sys', '.rl-word'), k = eo(sg(t, 0, 0.5));
        w.style.clipPath = `inset(${f1((1 - k) * 100)}% 0 0 0)`; w.style.transform = `translateY(${f1((1 - k) * 90)}px) scale(${(1 + 0.06 * e3(sg(t, 1.1, 1.6))).toFixed(4)})`;
        w.style.backgroundPosition = `${f1(-L.wS.x - 200 * sg(t, 0, 1.6))}px 50%`;
      },
      win(t) {
        wins.forEach((w, k) => {
          // landscape: the three open together; portrait: each one wipes over the last
          const a = P ? k * 1.15 : k * 0.08, o = e3(sg(t, a, a + 0.45)), img = w.firstElementChild;
          w.style.clipPath = `inset(${f1((1 - o) * 50)}% 0 ${f1((1 - o) * 50)}% 0 round 10px)`;
          const max = Math.max(0, img.offsetHeight - w.offsetHeight);
          img.style.transform = `translateY(${f1(-max * e3(P ? sg(t, a + 0.3, a + 1.6) : sg(t, 0.3, 3.3)))}px)`;
        });
      },
      mg(t) {
        const k = e3(sg(t, 0, 0.5)), a = L.mgFrom, b = L.mgTo;
        q('mg', '.rl-mg-c').style.clipPath = rect({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) }, 10);
        if (P) q('mg', '.rl-mgt').style.opacity = sg(t, 0.25, 0.5).toFixed(3); // after the frame has opened, so no word is cut
        if (P) q('mg', '.rl-mgh').style.transform = `translateY(${f1((1 - eo(sg(t, 0.1, 0.9))) * 0.16 * b.h)}px)`; // the hand rises into the frame
        else { q('mg', '.rl-frame').style.transform = `scale(${(1 + 0.05 * e3(sg(t, 0.5, 2))).toFixed(4)})`; mgAt(q('mg', '.rl-mgi'), 0.5); }
        mgVid('mg', t);
      },
      if(t) {
        // the frame rounds into a circle on the right (an inset rectangle whose corner radius reaches half its side),
        // the ground turns from the dark of the website scene to the light of the end, then the circle becomes the dot
        const k = e3(sg(t, 0, 0.6)), out = e3(sg(t, 1.35, 1.95)), a = L.mgTo, rr = lerp(ifc.r, dot.r, out);
        const cxk = lerp(a.x + a.w / 2, ifc.x, k), cyk = lerp(a.y + a.h / 2, ifc.y, k);
        const w = lerp(a.w, 2 * rr, k), h = lerp(a.h, 2 * rr, k);
        const c = q('if', '.rl-if-c'); c.style.clipPath = rect({ x: cxk - w / 2, y: cyk - h / 2, w, h }, lerp(10, rr, k));
        c.style.setProperty('--ink', out.toFixed(3));
        const g = sg(t, 0, 0.45); S.if.style.backgroundColor = `rgb(${Math.round(lerp(17, 239, g))},${Math.round(lerp(17, 238, g))},${Math.round(lerp(17, 234, g))})`;
        if (P) { // the copy leaves and the phone moves to the centre of the circle
          const m = L.mgp; q('if', '.rl-mgt').style.opacity = (1 - sg(t, 0, 0.2)).toFixed(3);
          q('if', '.rl-mgh').style.transform = `translate(${f1((ifc.x - a.x - m.x - PH.x * m.s) * k)}px,${f1((ifc.y - a.y - m.y - (PH.top + PH.h / 2) * m.s) * k)}px)`;
        } else { q('if', '.rl-frame').style.transform = `scale(${(1.05 - 0.05 * k).toFixed(4)})`; mgAt(q('if', '.rl-mgi'), 0.5); }
        mgVid('if', R.mg[1] - R.mg[0] + t);
        const wi = L.wI; q('if', '.rl-ifw').style.transform = `translateX(${f1(lerp(-wi.w - 120, wi.x, eo(sg(t, 0.15, 0.75))) - (wi.x + wi.w + 120) * e3(sg(t, 1.3, 1.85)))}px)`;
      },
      upix(t) {
        const go = e3(sg(t, 0, 0.65)), back = e3(sg(t, 1.7, 2.4));
        const x = lerp(lerp(ifc.x, dot.x, go), dot0.x, back), y = lerp(lerp(ifc.y, dot.y, go) - Math.sin(go * Math.PI) * 140, dot0.y, back), r = lerp(dot.r, dot0.r, back);
        dotAt(dot2, x, y, r);
        logoParts.forEach((p, i) => { const a = 0.3 + i * 0.07, k = eo(sg(t, a, a + 0.6)), o = e3(sg(t, 1.65 + i * 0.04, 2.1 + i * 0.04)); p.style.transform = `translateY(${f1((1 - k) * 60 + o * 60)}px)`; p.style.opacity = (k * (1 - o)).toFixed(3); });
      },
    };
  };

  let cap = -1, tone = '';
  const render = (tt) => {
    tt = ((tt % T) + T) % T;
    for (const [s, [a, b]] of Object.entries(R)) {
      const on = tt >= a && tt < b;
      if (on) warmed.add(s); // a scene on screen needs no warm-up
      if (warm?.s === s) { if (!on) continue; endWarm(); } // its start has arrived
      if (on !== !S[s].hidden) { S[s].hidden = !on; if (!on) S[s].querySelector('video')?.pause(); }
      if (on) set[s](tt - a);
    }
    let c = 0; while (c + 1 < CAP.length && tt >= CAP[c + 1][0]) c++;
    if (c !== cap) { cap = c; nameEl.textContent = CAP[c][1]; }
    let k = 0; while (k + 1 < TONE.length && tt >= TONE[k + 1][0]) k++;
    // AERO ('ld'): the tone follows where the dark plane really is. Copy wholly on the plane: white; partly on it: the
    // copy inverts against it (x); clear of it: ink, with white controls once the plane lies behind them
    let tk = TONE[k][1];
    if (tk === 'ld' && L.latT && L.dd != null && !S.lat.hidden) {
      const d = L.dd, c = L.latT, g = L.latC;
      tk = d <= c.min - 6 ? 'd' : d < c.max + 6 ? 'x' : g && d <= g.min - 6 ? 'ld' : 'l';
    }
    if (tk !== tone) { tone = tk; root.dataset.tone = tone; }
  };

  // fit the stage to the frame: always the full height, the design width follows the aspect ratio
  const fit = () => { L.latT = null; stage.style.transform = `scale(${(media.clientHeight / H).toFixed(5)})`; };

  // set the sources and decode; a failure counts as settled, so it never blocks the reel
  const loadGroup = (name) => {
    started.add(name);
    const of = gen, { scenes } = GROUPS.find((g) => g.name === name);
    const jobs = scenes.flatMap((s) => [...S[s].querySelectorAll('img[data-src]')].map((el) => { el.src = el.dataset.src; return el.decode(); }));
    // the SVG image and the CSS backgrounds have no decode of their own: decode the file first, then hand it over
    const via = (src, use) => { const i = new Image(); i.src = src; jobs.push(i.decode().catch(() => {}).then(() => { if (of === gen) use(); })); };
    if (name === 'nline') { const nl = S.nline.querySelector('.rl-nl'); via(nl.dataset.href, () => nl.setAttribute('href', nl.dataset.href)); }
    if (name === 'acs') { const m = S.sys.querySelector('.rl-mask'); via(m.dataset.bg, () => { m.style.backgroundImage = `url(${m.dataset.bg})`; }); }
    if (name === 'mg') stage.querySelectorAll('.rl-mgb').forEach((b) => via(b.dataset.bg, () => { b.style.backgroundImage = `url(${b.dataset.bg})`; }));
    Promise.allSettled(jobs).then(() => { if (of === gen) { ready.add(name); pump(); } });
  };
  // the second copy of the hand video waits for the first, so it comes from the cache; the still covers both until then
  const loadVideo = () => {
    started.add('video');
    const [a, b] = ['mg', 'if'].map((s) => S[s].querySelector('video')); if (!a) return;
    const next = () => { if (!b.src) b.src = b.dataset.src; };
    a.addEventListener('canplaythrough', next, { once: true }); a.addEventListener('error', next, { once: true });
    a.src = a.dataset.src;
  };
  const loadAll = () => {
    GROUPS.forEach((g) => { if (!started.has(g.name)) loadGroup(g.name); });
    started.add('video'); stage.querySelectorAll('video[data-src]').forEach((v) => { if (!v.src) v.src = v.dataset.src; });
  };
  // starts whatever is due: only while the reel runs on screen, and only after the first paint
  const pump = () => {
    if (!painted || !live()) return;
    if (!started.has('video') && ready.has('mg') && t >= VIDEO_AT) loadVideo();
    if ([...started].some((n) => n !== 'video' && !ready.has(n))) return;
    // upcoming groups first; after a start mid-timeline (reduced motion, then Play) the earlier ones follow
    const tm = t % T, rest = GROUPS.filter((g) => !started.has(g.name)), g = rest.find((x) => x.at >= tm) || rest[0];
    if (g && !(g.at - tm > LEAD)) loadGroup(g.name);
  };

  // one scene at a time, six frames at nearly zero opacity over the running one
  const endWarm = () => { if (!warm) return; S[warm.s].classList.remove('rl-warm'); S[warm.s].hidden = true; warm = null; };
  const warmStep = () => {
    if (!warm) {
      const tm = t % T, keys = Object.keys(R);
      const cold = (k) => k !== 'dot' && !warmed.has(k) && S[k].hidden && (!GROUP_OF[k] || ready.has(GROUP_OF[k]));
      const s = keys.find((k) => cold(k) && nextAt(R[k][0], t) - t <= WARM_AT) || (QUIET.some(([a, b]) => tm >= a && tm < b) && keys.find(cold));
      if (!s) return;
      warm = { s, n: 0 }; S[s].hidden = false; S[s].classList.add('rl-warm');
    }
    const { s, n } = warm;
    if (n === WARM.length) { warmed.add(s); endWarm(); return; }
    const { latT, latC, latD, dd } = L; // set.lat keeps its measurement and position in L: a warm-up must leave none
    set[s](WARM[n] * (R[s][1] - R[s][0])); warm.n++;
    Object.assign(L, { latT, latC, latD, dd });
  };

  // the clock may not cross a group's start while its media are missing. If they arrive during the hold, it also
  // waits for the warm-up, the picture being still already
  const advance = (dt) => {
    const was = holding; let nt = t + Math.min(0.05, dt); holding = null;
    for (const g of GROUPS) {
      const at = nextAt(g.at, t);
      if (nt < at || holds[g.name] >= HOLD_MAX || (ready.has(g.name) && (was !== g.name || warmed.has(g.scenes[0])))) continue;
      const ms = Math.min(0.25, dt) * 1000; holds[g.name] = (holds[g.name] || 0) + ms; held += ms;
      holding = g.name; nt = at - 0.001;
    }
    t = nt;
  };

  // rebuild only when the aspect ratio really changes (mobile toolbars change the height by a few pixels)
  let lastAR = 0;
  new ResizeObserver(() => {
    if (stage && !media.clientWidth) return; // hidden on another route: keep the stage as it is
    const ar = media.clientWidth / Math.max(1, media.clientHeight);
    if (!stage || Math.abs(ar - lastAR) / Math.max(lastAR, 0.01) > 0.02) { lastAR = ar; build(); render(t); } else fit();
  }).observe(media);
  if (!stage) { lastAR = media.clientWidth / Math.max(1, media.clientHeight); build(); }
  document.fonts?.ready.then(() => { build(); render(t); }); // the copy size decides where compositions sit

  // clock: runs only while playing, the hero is in view and the tab is visible
  let last = 0, raf = 0, playing = !reduce.matches, inView = root.offsetHeight > 0; // on another route: request nothing
  const tick = (now) => { if (last) advance((now - last) / 1000); last = now; render(t); warmStep(); pump(); raf = requestAnimationFrame(tick); };
  live = () => playing && inView && !document.hidden;
  const run = () => { cancelAnimationFrame(raf); last = 0; if (live()) { raf = requestAnimationFrame(tick); pump(); } else { endWarm(); stage?.querySelectorAll('video').forEach((v) => v.pause()); } };
  const setBtn = () => { btn.setAttribute('aria-label', playing ? 'Pause showreel' : 'Play showreel'); btn.classList.toggle('is-paused', !playing); root.classList.toggle('reel-paused', !playing); };
  const toggle = () => { playing = !playing; setBtn(); run(); };
  btn.addEventListener('click', toggle);
  // the visible playback button is removed from the hero (kept for keyboard users: hidden until it receives focus);
  // clicking the showreel itself is the sighted/pointer alternative, so playback stays reachable without a visible control
  root.querySelector('.hero-reel').addEventListener('click', toggle);
  document.addEventListener('visibilitychange', run);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }).observe(root);
  // media start loading right after the first paint; the opening dot needs none
  requestAnimationFrame(() => setTimeout(() => { painted = true; pump(); }, 60));

  // reduced motion: no autoplay; a strong still, with Play available for anyone who wants the motion
  const mode = () => { root.classList.toggle('rm', reduce.matches); if (reduce.matches) { playing = false; setBtn(); run(); t = STILL; render(t); } };
  reduce.addEventListener?.('change', mode);
  // the site-wide "Pause animations" switch (main.js); with reduced motion the reel keeps its still
  document.addEventListener('upix:motion', () => { if (reduce.matches) return; playing = !document.documentElement.classList.contains('motion-off'); setBtn(); run(); });
  // QA hook: root.dispatchEvent(new CustomEvent('reel:seek', { detail: seconds })) holds a frame
  root.addEventListener('reel:seek', (e) => { playing = false; setBtn(); run(); loadAll(); t = +e.detail || 0; render(t); });
  setBtn(); t = reduce.matches ? STILL : 0; render(t); mode(); run();
  return { render, stats: () => ({ t, W, P, nodes: stage.querySelectorAll('*').length, held: Math.round(held), loaded: [...started], warmed: [...warmed] }) };
}
