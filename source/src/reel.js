// upix Showreel "Six Sides": one continuous 48.9 s take at 120 BPM that loops without a seam, played full screen in the
// homepage hero. It opens with reChocolize (word, film, bar range);
// then the thread is the hexagon shared by upix logistics identities (CAAPA package, AERO lattice,
// Evol. cube); it opens into diagonals (NLINE and its posts) and circles (ACS), then into interfaces (websites, product screens)
// and closes back into the upix dot, while the letters of UI/UX turn into the upix logo.
// Every scene is drawn in a design space that is always 1080 units high and as wide as the screen's aspect ratio
// (1920 at 16:9, about 500 on a phone held upright). Landscape scenes keep the approved 16:9 choreography, centred;
// portrait screens get their own compositions (stacked cards, sequential windows, scaled marks) so no brand element is
// cropped. One clock (time -> state) drives everything, so pausing, stills and reduced motion read the same function.
import { AE_PAT } from './ae-brand.js';
import { EV_BULL, EV_CUBE } from './ev-brand.js';
import { UX, UX_W, UX_CAP } from './reel-morph.js';

const T = 48.9, H = 1080;
const cl = (v) => Math.max(0, Math.min(1, v));
const sg = (t, a, b) => cl((t - a) / (b - a));
const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const eo = (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));
const eb = (x) => { const c = 1.4; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const f1 = (v) => v.toFixed(1);

// the black line of reChocolize's Dark Orange swirl as one stroke, 20 units wide, over swirl-darkorange-394.webp (394 x 233).
// That image is cut at y 0: the two turns above it are completed here. On the orange of the flavour it stays sharp at any size
const RC_LINE = 'M165 38C176 62 198 86 232 86C262 86 273 72 269 48C263 14 232-40 172-44C104-48 50-14 55 54C60 128 118 206 218 213.5C300 217 350 160 346 92C343 40 318-8 284-44';

// caption: project on screen
const CAP = [[0, 'upix'], [1, 'reChocolize'], [10.5, 'CAAPA'], [13.2, 'AERO'], [16.8, 'Evol.'], [19.8, 'NLINE'], [24, 'ACS'], [27.4, 'Websites'], [30.6, 'Minglo'], [36.8, 'TIACA'], [38.6, 'KEBA'], [40, 'Jugoplastika'], [41.4, 'mySendle'], [46.5, 'upix']];
// text tone behind the hero copy at the bottom of the frame: d = dark scene (white copy), l = light scene (ink copy),
// ld = split scene: light behind the copy, dark behind the controls (AERO, whose cut runs between them);
// x = an edge crosses the copy (AERO's dark plane), so the copy inverts against it (black and white only, as in the header).
// Most changes fall on a cut, so the copy changes colour in .15 s (styles.css) and never lags behind the picture
const TONE = [[0, 'l'], [14.25, 'ld'], [16.8, 'd'], [25.8, 'l'], [27.4, 'd'], [44.75, 'l']];
// the still shown with reduced motion: the Evol. bull on its cube field
const STILL = 19.5;
// scene ranges [start, end) in seconds; overlaps let the next scene sit on top of the last (R, below)
// reChocolize: the six flavours of the bar range; client films (muted MP4, a still of the first frame below each).
// VID_END: where a film holds its last frame. The Minglo film ends on its logo, 627 units wide, centred at (961, 537)
const BARS = ['stevia', 'dark', 'darkorange', 'wildcherry', 'hazelnut', 'whitevanilla'];
const FILM = { film: 'rechocolize/reel-film', event: 'minglo/reel-event' }, VID_END = 4.48, EVT_LOGO = 627;
// the bars lean like the slanted sides of the CAAPA hexagon that follows (32 degrees from vertical)
const TILT = -32;
// interface screens: [seconds into the scene, main window, side window, side window]; each wipes over the one before it.
// The last one grows to the full frame, whose shipping box (UI_BOX, in its 1539 x 784 pixels) then fills the closing circle
const UI = [[0, 'minglo-calendar', 'minglo-checkin', 'minglo-attendees'], [1.9, 'tiaca-dashboard', 'tiaca-login', 'tiaca-geomeet'], [2.8, 'tiaca-network'],
  [3.7, 'keba-wheels', 'keba-jobs', 'keba-drive'], [5.1, 'jugoplastika-floor', 'jugoplastika-status', 'jugoplastika-teams'],
  [6.5, 'mysendle-shipments', 'mysendle-dashboard', 'mysendle-info'], [7.4, '', '', 'mysendle-dropoff'], [8.45, 'mysendle-send']];
const UI_GROW = [8.8, 9.35], UI_W = 1539, UI_H = 784, UI_BOX = [712, 335];
const R = { dot: [0, 1], iris: [1, 2.65], film: [2.15, 6.6], bars: [6.6, 10.7], cx: [10.2, 13.2], lat: [13.2, 16.8], evol: [16.8, 20.8], nline: [19.8, 24.45], posts: [21, 24.45], acs: [24, 25.8], sys: [25.8, 27.4], win: [27.4, 31], event: [30.4, 35.45], ui: [34.9, 44.5], if: [44.5, 46.5], upix: [46.5, 48.9] };
// media by scene group, in scene order. A group loads and decodes LEAD seconds before its first scene, one group at a
// time; if it is still not ready the reel holds the complete frame before it, HOLD_MAX ms at most
const GROUPS = [['film', ['film']], ['bars', ['bars']], ['nline', ['nline']], ['posts', ['posts']], ['acs', ['acs', 'sys']], ['win', ['win']], ['event', ['event']], ['ui', ['ui', 'if']]]
  .map(([name, scenes]) => ({ name, scenes, at: R[scenes[0]][0] }));
const GROUP_OF = Object.fromEntries(GROUPS.flatMap((g) => g.scenes.map((s) => [s, g.name])));
const LEAD = 14, HOLD_MAX = 4000;
// warm-up: each scene is drawn once, invisibly, before its turn, so its first real frame does not pay for shader
// compilation and image upload. Only in the QUIET windows, where the picture is still (a long frame is not seen);
// a scene still cold WARM_AT seconds before its start is drawn then
const QUIET = [[0.76, 1], [13, 13.2], [16.6, 16.8], [19.05, 19.8], [34.1, 34.8]];
const WARM_AT = 0.3, WARM = [0.04, 0.15, 0.3, 0.5, 0.7, 0.9]; // scene progress of each warm-up frame
const nextAt = (a, t) => a + T * (Math.floor((t - a) / T) + 1); // the next time the clock reaches scene time a

export function initReel({ CX, IMG, reduce, root }) {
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
    // iris: a circle beside (landscape) or below (portrait) the word "Branding": the reChocolize swirl, from whose middle the film opens
    l.ir = P ? { x: W / 2, y: Math.min(YC + 200, textTop - 50 - Math.min(360, W * 0.36)), r: Math.min(360, W * 0.36) } : { x: W - 160 - 360, y: 540, r: 360 };
    // Evol.: the bull on its two-row cube floor, as one group, lifted so the floor ends just above the copy; the copy
    // then sits on the flat brand magenta, never on the yellow bull or the busy cube tops
    const floorH = 990.97 + EV_CUBE.foot - 190; // from the top of the wings to the bottom of the second cube row
    const s = P ? Math.min(1, (W * 0.94) / 1000) : Math.min(1, (textTop - 24 - l.top) / floorH);
    l.ev = { s, tx: W / 2 - 960 * s, ty: textTop - 24 - (990.97 + EV_CUBE.foot) * s };
    // AERO: measured from the copy itself when the scene starts (latFit), see set.lat
    l.latD = P ? -230 : 150; l.latT = null;
    // websites: three windows side by side (landscape) or one after another, full width (portrait), above the copy
    if (!P) { const ww = Math.min(580, (W - 180) / 3), x0 = (W - 3 * ww - 60) / 2; l.wins = [0, 1, 2].map((k) => ({ x: x0 + k * (ww + 30), y: l.top, w: ww, h: band })); }
    else l.wins = [0, 1, 2].map(() => ({ x: 40, y: l.top, w: W - 80, h: band }));
    // reChocolize film: lifted so the bar in it ends above the copy; portrait screens show the bar's side of the picture
    l.filmUp = Math.max(0, 985 - textTop);
    // the bar range: columns that scroll up and down in turn on a tilted sheet large enough to cover the frame
    { const w = P ? 165 : 210, h = w * 549 / 206, gap = w * 0.36, p = h + gap * 0.6, a = Math.abs(TILT) * Math.PI / 180, sw = W * Math.cos(a) + H * Math.sin(a), sh = H * Math.cos(a) + W * Math.sin(a);
      const n = Math.ceil(sw / (w + gap)) + 1; l.bars = { n, w, h, gap, p, sh, rows: Math.ceil((sh + p) / p), cw: n * (w + gap) - gap }; }
    // NLINE: three rows of posts between the header and the copy
    { const gap = P ? 16 : 20, h = (textTop - 36 - l.top - 2 * gap) / 3; l.posts = { h, gap }; }
    // Minglo film: fills the frame; portrait screens show it smaller, so the logo at its end is not cut
    { const s = P ? Math.min(1, 0.84 * W / EVT_LOGO) : Math.max(1, W / 1920); l.evt = { w: 1920 * s, h: 1080 * s, x: W / 2 - 961 * s, y: P ? YC - 537 * s : (H - 1080 * s) / 2 }; l.evtC = l.evt.y + 537 * s; }
    // Minglo: the film opens from the middle window (portrait: the last one) to the full frame and ends on the Minglo
    // logo; the interface screens then open from that logo
    l.mgTo = P ? { x: 24, y: l.top, w: W - 48, h: band } : { x: 60, y: l.top, w: W - 120, h: band };
    { const f = l.mgTo, g = P ? 14 : 16, mw = P ? f.w : (f.w - g) * 0.635, hh = (f.h - g) / 2;
      l.ui = P ? [{ ...f, h: hh }, { ...f, y: f.y + hh + g, h: hh }] : [{ ...f, w: mw }, { x: f.x + mw + g, y: f.y, w: f.w - mw - g, h: hh }, { x: f.x + mw + g, y: f.y + hh + g, w: f.w - mw - g, h: hh }]; }
    l.mgFrom = P ? { x: 64, y: l.mgTo.y + 50, w: W - 128, h: l.mgTo.h - 100 } : l.wins[1];
    // UI/UX: the last interface screen rounds into a circle that becomes the upix dot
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
    const nlW = Math.max(2040, W + 120), nlH = nlW * 1360 / 2040, nlX = Math.min(-60, (1920 - W) / 2 - 60);
    const big = media.clientWidth * Math.min(2, devicePixelRatio || 1) > 1400;
    const film = (s, img, box) => `${im(`${FILM[s]}-still.webp`, img, box)}<video class="${img}" style="${box}" data-src="${IMG}${FILM[s]}-${big ? 1600 : 1280}.mp4" muted playsinline preload="auto"></video>`;
    // a: full picture down to here, b: gone (or down to `low`) by here; top: also clear of the header
    const fade = (a, b, low = 0, top = 0) => { const m = `linear-gradient(${top ? `transparent ${f1(top * 0.8)}px,#000 ${f1(top * 1.35)}px,` : ''}#000 ${f1(a)}px,rgba(0,0,0,${low}) ${f1(b)}px)`; return `-webkit-mask-image:${m};mask-image:${m}`; };
    const b = L.bars, e = L.evt, evtBox = `left:${f1(e.x)}px;top:${f1(e.y)}px;width:${f1(e.w)}px;height:${f1(e.h)}px`;
    // interface screens per window; portrait has two windows, the lower one takes both side screens in turn
    const col = (n) => UI.filter((u) => u[n]).map((u) => [u[0] + (n === 1 ? 0 : (n - 1) * 0.1), u[n]]);
    L.uiSeq = P ? [col(1), [...col(2), ...col(3).map(([a, f]) => [a + (f.startsWith('minglo') ? 0.95 : 0.7), f])].filter(([a]) => a < 8.4).sort((a, b) => a[0] - b[0])] : [col(1), col(2), col(3)];
    const screens = L.uiSeq.map((q, k) => `<div class="rl-u">${q.map(([, f]) => im(`ui/${f}-${k === 0 && big ? 'l' : 's'}.webp`)).join('')}</div>`).join('');
    const { logo } = L, box = (r, k) => `left:${f1(r.x)}px;top:${f1(r.y)}px;width:${f1(r.w)}px;height:${f1(r.h)}px;z-index:${k + 1}`;
    media.innerHTML = `<div class="rl" aria-hidden="true" style="width:${W}px;height:${H}px">
    <div class="rl-s" data-s="dot"><i class="rl-dot"></i></div>
    <div class="rl-s rl-iris" data-s="iris"><b class="rl-word rl-brands">Branding</b><div class="rl-iris-rc" style="left:${f1(L.ir.x - L.ir.r)}px;top:${f1(L.ir.y - L.ir.r)}px;width:${f1(2 * L.ir.r)}px;height:${f1(2 * L.ir.r)}px"><svg viewBox="46 -72 310 310"><path d="${RC_LINE}"/></svg></div></div>
    <div class="rl-s rl-film" data-s="film"><div class="rl-full" style="${fade(L.textTop - 70, L.textTop + 30)}">${film('film', 'rl-cover', `top:${f1(-L.filmUp)}px${P ? ';object-position:16% 50%' : ''}`)}</div></div>
    <div class="rl-s rl-bars" data-s="bars"><div class="rl-full" style="${fade(L.textTop - 110, L.textTop - 10, 0, L.top)}"><div class="rl-tilt" style="left:${f1((W - b.cw) / 2)}px;top:${f1((H - b.sh) / 2)}px;width:${f1(b.cw)}px;height:${f1(b.sh)}px;transform:rotate(${TILT}deg)">${Array.from({ length: b.n }, (_, k) => `<div class="rl-col" style="left:${f1(k * (b.w + b.gap))}px;width:${f1(b.w)}px">${Array.from({ length: b.rows }, (_, j) => im(`rechocolize/bar-${BARS[(k + j * 2) % 6]}-206.webp`, '', `top:${f1(j * b.p)}px;height:${f1(b.h)}px`)).join('')}</div>`).join('')}</div></div></div>
    <div class="rl-s rl-cx" data-s="cx">${CX.svg(P ? 't' : 'w')}</div>
    <div class="rl-s rl-lat" data-s="lat">${AE_PAT('rl-lat-')}</div>
    <div class="rl-s" data-s="evol"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.bg}"/>
      <g transform="translate(${f1(tx)} ${f1(ty)}) scale(${s.toFixed(4)})">${cubeSvg}
      <g class="rl-bull"><svg x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}" overflow="visible">${B.d.map((d, i) => `<path${i === 1 ? ' class="rl-wing"' : ''} fill="${B.fill}" d="${d}"/>`).join('')}</svg></g></g></svg></div>
    <div class="rl-s" data-s="nline"><svg class="rl-full" viewBox="${f1((1920 - W) / 2)} 0 ${W} ${H}"><defs><clipPath id="rl-pills">${[0, 1, 2].map(() => '<rect class="rl-pill" rx="0" width="2800" height="10"/>').join('')}</clipPath></defs>
      <image class="rl-nl" href="" data-href="${IMG}nline/card-home-1440.webp" x="${f1(nlX)}" y="${f1(-80 - (nlH - 1360) / 2)}" width="${f1(nlW)}" height="${f1(nlH)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#rl-pills)"/></svg></div>
    <div class="rl-s rl-posts" data-s="posts">${[1, 2, 3].map((n, k) => im(`nline/reel-row${n}.webp`, 'rl-row', `top:${f1(L.top + k * (L.posts.h + L.posts.gap))}px;height:${f1(L.posts.h)}px`)).join('')}</div>
    <div class="rl-s rl-acs" data-s="acs">${im('acs/objects-1920.webp', 'rl-cover')}</div>
    <div class="rl-s rl-sys" data-s="sys"><b class="rl-word rl-mask"${P ? ' style="margin-top:-1.04em"' : ''} data-bg="${IMG}acs/objects-1920.webp">Design${P ? '<br>' : ' '}systems</b></div>
    <div class="rl-s rl-win" data-s="win">${['aero/web-home-845.webp', 'caapa/web-home-1440.webp', 'aero/web-member-1260.webp'].map((src, k) => `<div class="rl-w" style="${box(L.wins[k], k)}">${im(src)}</div>`).join('')}</div>
    <div class="rl-s rl-event" data-s="event"><div class="rl-ev-c"><div class="rl-full" style="${P ? fade(L.textTop - 130, L.textTop + 20) : fade(L.textTop - 190, L.textTop + 20, 0.3)}">${film('event', 'rl-evv', evtBox)}</div></div></div>
    <div class="rl-s rl-ui" data-s="ui"><div class="rl-full">${screens}</div></div>
    <div class="rl-s rl-if" data-s="if"><svg class="rl-full rl-ifw" viewBox="0 0 ${W} ${H}"><path/></svg><div class="rl-if-c"><div class="rl-u" style="${box(L.mgTo, 0)}">${im(`ui/mysendle-send-${big ? 'l' : 's'}.webp`)}</div></div></div>
    <div class="rl-s" data-s="upix"><svg class="rl-full" viewBox="0 0 ${W} ${H}"><g transform="translate(${f1(logo.x)} ${f1(logo.y)}) scale(${logo.k.toFixed(5)}) translate(-29.38 -18.68)">${UX.map(() => '<path class="rl-lg"/>').join('')}</g></svg><i class="rl-dot rl-dot2"></i></div>
  </div>`;
    stage = media.querySelector('.rl');
    S = Object.fromEntries([...stage.children].map((el) => [el.dataset.s, el]));
    stage.querySelectorAll('.rl-s').forEach((el) => { el.style.zIndex = Object.keys(R).indexOf(el.dataset.s) + 1; });
    fitWords();
    wire(cubes);
    fit();
    started.forEach(loadGroup);
  };

  // the display words are sized to the free width beside their circle (landscape) or to the screen (portrait)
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
    // UI/UX is drawn as shapes, not set as text: its letters turn into the logo at the end. b: baseline
    { const s = Math.min(P ? 1 : 0.215, (P ? W - 96 : ic.x - ic.r - 140) / UX_W), w = UX_W * s; L.wI = { s, w, x: P ? (W - w) / 2 : 80, b: (P ? YC - 230 : 540) + UX_CAP * s / 2 }; }
    // portrait: the circle fits between the bottom of the word above it and the copy below (short phones shrink it)
    const el = stage.querySelector('.rl-brands');
    if (P) [[parseFloat(el.style.top) + parseFloat(el.style.fontSize) * 0.86, ir], [L.wI.b + 224 * L.wI.s, ic]].forEach(([wb, c]) => {
      c.r = Math.max(90, Math.min(c.r, (L.textTop - 50 - wb - 36) / 2)); c.y = Math.min(c.y, L.textTop - 50 - c.r);
    });
    // the circle can have shrunk: its box follows
    Object.assign(stage.querySelector('.rl-iris-rc').style, { left: `${f1(ir.x - ir.r)}px`, top: `${f1(ir.y - ir.r)}px`, width: `${f1(2 * ir.r)}px`, height: `${f1(2 * ir.r)}px` });
    const m = stage.querySelector('.rl-mask'); m.style.left = `${f1(L.wS.x)}px`; m.style.backgroundSize = `${W + 240}px auto`; // wider than the stage: the scene pans it 200px
  };

  // the last screen covers a w x h window from its top left corner (portrait: with the shipping box in the middle);
  // k 1 moves the box to the point (x, y) of that window
  const lastAt = (el, w, h, k = 0, x = 0, y = 0) => {
    const s = Math.max(w / UI_W, h / UI_H), bx = UI_BOX[0] * s, ox = P ? -Math.max(0, Math.min(UI_W * s - w, bx - w / 2)) : 0;
    el.style.cssText = `width:${f1(UI_W * s)}px;height:${f1(UI_H * s)}px;transform:translate(${f1(lerp(ox, x - bx, k))}px,${f1(lerp(0, y - UI_BOX[1] * s, k))}px)`;
  };
  // a film follows the timeline: plays while the reel plays, holds the exact frame when paused or seeked
  const filmAt = (s, want) => {
    want = Math.min(want, VID_END);
    const v = S[s].querySelector('video'); if (!v || !v.src || warm?.s === s) return;
    if (live() && want !== VID_END) { if (v.paused) v.play().catch(() => {}); if (Math.abs(v.currentTime - want) > 0.35) v.currentTime = want; }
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
    const rows = qa('posts', '.rl-row'), uiWin = qa('ui', '.rl-u'), uiLast = uiWin[0].lastElementChild;
    const cols = qa('bars', '.rl-col'), wins = qa('win', '.rl-w');
    // UI/UX -> upix, in logo coordinates (the group in the upix scene); k 0 = the word where the UI/UX scene left it
    const { wI, logo } = L, toLogo = (x, y) => [(wI.x + x * wI.s - logo.x) / logo.k + 29.38, (wI.b + y * wI.s - logo.y) / logo.k + 18.68];
    const from = UX.map((s) => s.map(([x, y]) => toLogo(x, y)));
    const ring = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;
    // the middle of the U and of the bowl it becomes: that letter also turns a quarter to the left on its way
    const mid = (pts) => [0, 1].map((n) => { const v = pts.map((p) => p[n]); return (Math.min(...v) + Math.max(...v)) / 2; });
    const c0 = mid(from[3]), c1 = mid(UX[3].map((p) => p.slice(2)));
    const morph = (i, k) => ring(UX[i].map(([, , X, Y], n) => {
      const [x, y] = from[i][n];
      if (i !== 3) return [lerp(x, X, k), lerp(y, Y, k)];
      const u = lerp(x - c0[0], c1[1] - Y, k), v = lerp(y - c0[1], X - c1[0], k), a = -k * Math.PI / 2; // both ends in the frame of the upright U
      return [lerp(c0[0], c1[0], k) + u * Math.cos(a) - v * Math.sin(a), lerp(c0[1], c1[1], k) + u * Math.sin(a) + v * Math.cos(a)];
    }));
    const word = q('if', '.rl-ifw path'); word.setAttribute('d', UX.map((s) => ring(s.map(([x, y]) => [wI.x + x * wI.s, wI.b + y * wI.s]))).join(''));
    const logoParts = qa('upix', '.rl-lg'), dot2 = q('upix', '.rl-dot2'), dot1 = q('dot', '.rl-dot'), shown = [];
    const dotAt = (el, x, y, r, col = '#000') => { el.style.transform = `translate(${f1(x - r)}px,${f1(y - r)}px)`; el.style.width = el.style.height = `${f1(r * 2)}px`; el.style.background = col; };
    const { dot0, ir, ifc, dot } = L, cx0 = W / 2, rcC = far(cx0, 540);
    const ev = L.ev, drop = 980 + ev.ty / ev.s;
    set = {
      dot(t) { const p = 1 + 0.16 * Math.exp(-(((t - 0.5) / 0.09) ** 2)); dotAt(dot1, dot0.x, dot0.y, dot0.r * p); },
      iris(t) {
        const open = eo(sg(t, 0, 0.55)), mv = e3(sg(t, 0.1, 0.6));
        // the dot opens into the swirl; the film then opens from the middle of that circle
        const rc = q('iris', '.rl-iris-rc'), x = lerp(dot0.x, ir.x, mv), y = lerp(dot0.y, ir.y, mv);
        rc.style.transform = `translate(${f1(x - ir.x)}px,${f1(y - ir.y)}px) scale(${(lerp(36, ir.r, open) / ir.r).toFixed(4)})`;
        rc.firstElementChild.style.transform = `rotate(${f1(-70 * (1 - eo(sg(t, 0, 1.2))))}deg)`;
        const w = L.wB; q('iris', '.rl-brands').style.transform = `translateX(${f1(lerp(-w.w - 120, w.x, eo(sg(t, 0.15, 0.75))) - (w.x + w.w * 0.75) * e3(sg(t, 1.1, 1.5)))}px)`;
      },
      film(t) {
        const o = e3(sg(t, 0, 0.45)); // opens out of the swirl's circle
        S.film.style.clipPath = `circle(${f1(rcC * o)}px at ${f1(lerp(ir.x, cx0, o))}px ${f1(lerp(ir.y, 540, o))}px)`;
        S.film.firstElementChild.style.opacity = (1 - sg(t, 4.15, 4.42)).toFixed(3); // the film fades to white itself; this makes it exact
        filmAt('film', t);
      },
      bars(t) {
        // the columns shoot in, odd ones from below and even ones from above, and keep scrolling the way they came
        const b = L.bars, run = b.p * 0.24 * t;
        cols.forEach((c, k) => {
          const inn = (1 - eo(sg(t, k * 0.04, 1 + k * 0.04))) * (b.sh + b.p * 1.2);
          c.style.transform = `translateY(${f1(k % 2 ? b.sh - b.rows * b.p - inn + run : inn - run)}px)`;
        });
      },
      cx(t) {
        S.cx.style.clipPath = `circle(${f1(rcC * e3(sg(t, 0, 0.45)))}px at ${f1(cx0)}px 540px)`;
        CX.set(cxSvgEl, cl(sg(t, 0.3, 2.8)));
        cxSvgEl.style.transform = `scale(${(1 + 0.6 * (1 - eo(sg(t, 0.2, 0.8)))).toFixed(3)})`;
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
      posts(t) {
        // over the blue of the scene before: the rows shoot in from both sides and keep moving
        const { h } = L.posts;
        rows.forEach((el, k) => {
          const w = h * (k === 2 ? 4620 : 5040) / 400, run = Math.min(P ? 130 : 170, (w - W) / 3.6) * t, inn = (1 - eo(sg(t, k * 0.1, 0.9 + k * 0.1))) * (W + 80);
          el.style.transform = `translateX(${f1(k % 2 ? W - w - 40 + run - inn : 40 - run + inn)}px)`;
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
      event(t) {
        const k = e3(sg(t, 0, 0.5)), a = L.mgFrom;
        S.event.firstElementChild.style.clipPath = rect({ x: lerp(a.x, 0, k), y: lerp(a.y, 0, k), w: lerp(a.w, W, k), h: lerp(a.h, H, k) }, 10 * (1 - k));
        filmAt('event', t);
      },
      ui(t) {
        // opens from the logo at the end of the film; the film stays below until then, its ground turns into this one
        const k = e3(sg(t, 0, 0.5)), b = L.mgTo, g = sg(t, 0.5, 1), grow = e3(sg(t, ...UI_GROW));
        S.ui.style.backgroundColor = k < 1 ? 'transparent' : `rgb(${[13, 23, 30].map((v) => Math.round(lerp(v, 17, g))).join(',')})`;
        S.ui.firstElementChild.style.clipPath = rect({ x: lerp(W / 2, b.x, k), y: lerp(L.evtC, b.y, k), w: b.w * k, h: b.h * k }, 10);
        uiWin.forEach((el, n) => {
          const r = L.ui[n], q = L.uiSeq[n], m = n === 0 ? grow : 0;
          const w = lerp(r.w, b.w, m), h = lerp(r.h, b.h, m);
          el.style.cssText = `left:${f1(r.x)}px;top:${f1(r.y)}px;width:${f1(w)}px;height:${f1(h)}px;z-index:${n === 0 && m > 0 ? 2 : 1}`;
          if (n === 0) lastAt(uiLast, w, h);
          let cur = 0; while (cur + 1 < q.length && t >= q[cur + 1][0]) cur++;
          [...el.children].forEach((img, j) => {
            const o = j ? e3(sg(t, q[j][0], q[j][0] + 0.45)) : 1;
            img.style.visibility = j === cur || j === cur - 1 ? 'visible' : 'hidden';
            img.style.clipPath = j === cur && o < 1 ? (n === 0 ? `inset(${f1((1 - o) * 100)}% 0 0 0)` : `inset(0 0 ${f1((1 - o) * 100)}% 0)`) : 'none';
          });
        });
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
        lastAt(q('if', '.rl-u img'), a.w, a.h, k, ifc.x - a.x, ifc.y - a.y); // the shipping box moves into the circle
        q('if', '.rl-ifw').style.transform = `translateX(${f1(-(wI.x + wI.w + 120) * (1 - eo(sg(t, 0.15, 0.75))))}px)`; // it stays: the next scene turns it into the logo
      },
      upix(t) {
        const go = e3(sg(t, 0, 0.65)), back = e3(sg(t, 1.7, 2.4));
        const x = lerp(lerp(ifc.x, dot.x, go), dot0.x, back), y = lerp(lerp(ifc.y, dot.y, go) - Math.sin(go * Math.PI) * 140, dot0.y, back), r = lerp(dot.r, dot0.r, back);
        dotAt(dot2, x, y, r);
        logoParts.forEach((p, i) => {
          const k = e3(sg(t, i * 0.03, 0.75 + i * 0.03)), o = e3(sg(t, 1.65 + i * 0.04, 2.1 + i * 0.04));
          if (shown[i] !== k) { shown[i] = k; p.setAttribute('d', morph(i, k)); }
          p.style.transform = `translateY(${f1(o * 60)}px)`; p.style.opacity = (1 - o).toFixed(3);
        });
      },
    };
  };

  // a scene that left the screen: its film stops and goes back to its first frame, ready for the next loop
  const rest = (s) => { const v = S[s].querySelector('video'); if (!v) return; v.pause(); if (v.src) v.currentTime = 0; };

  let cap = -1, tone = '';
  const render = (tt) => {
    tt = ((tt % T) + T) % T;
    for (const [s, [a, b]] of Object.entries(R)) {
      const on = tt >= a && tt < b;
      if (on) warmed.add(s); // a scene on screen needs no warm-up
      if (warm?.s === s) { if (!on) continue; endWarm(); } // its start has arrived
      if (on !== !S[s].hidden) { S[s].hidden = !on; if (!on) rest(s); }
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
    // films: enough of the file to play through; a browser that will not preload (iOS) starts from the still
    if (FILM[name]) { const v = S[name].querySelector('video'); jobs.push(new Promise((ok) => { ['canplaythrough', 'error'].forEach((e) => v.addEventListener(e, ok, { once: true })); setTimeout(ok, 3000); v.src = v.dataset.src; })); }
    Promise.allSettled(jobs).then(() => { if (of === gen) { ready.add(name); pump(); } });
  };
  const loadAll = () => {
    GROUPS.forEach((g) => { if (!started.has(g.name)) loadGroup(g.name); });
  };
  // starts whatever is due: only while the reel runs on screen, and only after the first paint
  const pump = () => {
    if (!painted || !live()) return;
    if ([...started].some((n) => !ready.has(n))) return;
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
