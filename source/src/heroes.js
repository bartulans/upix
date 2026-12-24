// Case study heroes (07 §A11, 22 Dec 2026): one composition per project. The copy (All work, title, intro, services)
// is real HTML laid into the artwork's own negative space; the art is built from each brand's original vectors where
// they exist, otherwise the approved cover image is shown whole (never enlarged past its native width, never cut
// through a brand element). Landscape screens (wider than 1:1, from 1024 px) use .hx-d, portrait and narrow screens
// .hx-m above the copy. Every entrance runs once; the reduced-motion state is the finished composition.
import { ACS_LOGO } from './acs-brand.js';
import { AE_PAT } from './ae-brand.js';
import { EV_BULL, EV_CUBE } from './ev-brand.js';
import { OX_BLUE, OX_TEAL, OX_STEP, OX_CROSS, OX_CORNER, OX_ARROW } from './ox-brand.js';
import { PW_BRAND } from './pw-brand.js';
import { TK_GREEN, TK_INK, TK_BEAR } from './tk-brand.js';

const f1 = (n) => Math.round(n * 10) / 10;
const lab = (alt) => (alt ? `role="img" aria-label="${alt.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"');
const svg = (cls, vb, par, inner, alt) => `<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="${par}" ${lab(alt)} focusable="false">${inner}</svg>`;

// Equation: the brand's thin grid of arches and circles (Figma 170:1121), enlarged across the whole hero as one
// continuous SVG pattern (07 §A15). Tile 220.687 x 386.204 from the grid's own spacing; each element is also drawn in
// the neighbouring tiles, so nothing is cut at a tile edge; the pattern is centred on the middle of the hero
const EQ_W = 220.687, EQ_H = 386.204, EQ_R = 110.343;
const eqGrid = (id, k, cls = 'hx-d') => {
  const cell = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => { const x = f1(i * EQ_W * 100) / 100, y = f1(j * EQ_H * 100) / 100;
    return `<rect x="${x}" y="${y}" width="${EQ_W}" height="441.374" rx="${EQ_R}"/><circle cx="${x}" cy="${f1((y + 165.517) * 100) / 100}" r="${EQ_R}"/>`; })).join('');
  return `<svg class="${cls} hx-eqp" aria-hidden="true" focusable="false"><defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="50%" y="0" width="${f1(EQ_W * k * 100) / 100}" height="${f1(EQ_H * k * 100) / 100}"><g transform="scale(${k})" fill="none" stroke="#808080" stroke-opacity=".34" stroke-width="${f1(100 / k) / 100}">${cell}</g></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
};

// NLINE: the rounded bars of the key art (colours sampled from it), on the 38-degree diagonal of the brand
const NL = { o: '#f79e1a', b: '#65a1d7', n: '#102659' };
const pills = (list) => {
  const [ux, uy] = [Math.cos(38 * Math.PI / 180), Math.sin(38 * Math.PI / 180)];
  return list.map(([x, y, L, t, c, blur], i) => `<line class="nl-p" x1="${x}" y1="${y}" x2="${f1(x + L * ux)}" y2="${f1(y + L * uy)}" stroke="${NL[c]}" stroke-width="${t}" stroke-linecap="round"${blur ? ` filter="url(#nl-b${blur})"` : ''} style="--i:${i}"/>`).join('');
};
const nlDefs = '<defs><filter id="nl-b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter><filter id="nl-b6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter></defs>';

// CAAPA: the UPIX key visual exactly as in Figma 608:3703 (UPIX Portfolio file, frame 1928 x 1081, 07 §A13): map 608:3712,
// routes 608:4120-4127 (2.137 dotted, #1B687C), seven markers 608:4128-4176, symbol 608:3707. Frame coordinates throughout.
// Each route is drawn along its own geometry: a solid copy of the path in a mask grows from its start (stroke-dashoffset
// on pathLength 1), so the dots appear in travel order. The four inbound routes run down into the symbol; the four
// outbound ones leave from under it, and each marker lights when its route reaches it
const CP_ROUTES = [
  [818.24, -670.68, 'M 0 0 C 10.15 96.34 98.2 303.14 369.17 359.56 C 640.15 415.97 709.32 702.19 710.03 838.25', 0.2],
  [1049.58, -672.81, 'M 0 0 C 10.15 96.34 37.2 199.01 293.31 303.99 C 551.36 409.78 485.46 703.8 486.18 839.86', 0.32],
  [1272.9, -669.61, 'M 0 0 C 17.1 182.72 147.39 160.79 280.49 273.01 C 413.59 385.23 270.69 700.59 271.4 836.65', 0.44],
  [1552.84, -667.47, 'M 1.6 0 C 11.76 96.34 123.3 111.25 161.88 281.02 C 207.29 480.83 -0.71 698.45 0 834.51', 0.56],
  [613.62, 309.16, 'M 909.84 0 C 908.95 74.97 886.34 170.96 809.4 218.51 C 628.82 330.12 189.13 204.62 0 457.33', 1.75],
  [1515.98, 309.16, 'M 37.4 0 C 36.51 74.97 39.79 138.68 48.62 170.43 C 103.11 366.5 104.71 450.38 0 621.34', 1.9],
  [997.22, 309.16, 'M 535.86 0 C 534.97 74.97 521.97 192.33 445.04 239.88 C 264.46 351.49 102.58 284.76 0 417.26', 2.05],
  [993.48, 309.16, 'M 549.22 0 C 548.33 74.97 546.08 283.25 371.84 429.54 C 315.21 477.09 52.89 583.41 0 751.17', 2.2],
];
// centre and the second each marker lights: US, Paris, Germany, Italy, Shanghai, Hong Kong, Singapore
const CP_MARKS = [[601.33, 785.18, 3.0], [1033.01, 695.42, 3.05], [1060.79, 678.33, 3.15], [1068.27, 732.82, 3.25], [1583.3, 798, 2.8], [1561.93, 840.74, 3.0], [1504.23, 952.94, 3.4]];
const CP_SYM = [['#EF7335', 'M80.87 32.86L99.84 0H44.06C41.59 0 39.25 0.81 37.34 2.23L57.19 33.94C58.41 33.24 59.81 32.85 61.27 32.85H80.87V32.86Z'],
  ['#1B687C', 'M152.23 62.44L125.70 16.49L106.72 49.36L115.15 63.97C116.61 66.51 116.61 69.64 115.15 72.17L106.04 87.97L125.01 120.83L152.22 73.71C154.23 70.23 154.23 65.93 152.22 62.45L152.23 62.44Z'],
  ['#FF8135', 'M54.16 99.19L38.57 72.17C37.10 69.63 37.10 66.50 38.57 63.97L54.16 36.96C54.90 35.67 55.95 34.65 57.18 33.94L37.34 2.23C36.13 3.13 35.09 4.27 34.31 5.63L1.50 62.44C-0.50 65.92 -0.50 70.22 1.50 73.70L34.31 130.52C35.42 132.44 37.05 133.93 38.96 134.91L57.97 102.58C56.40 101.89 55.05 100.71 54.16 99.17V99.19Z'],
  ['#EF7335', 'M98.48 136.16L79.50 103.29H61.26C60.11 103.29 58.99 103.04 57.97 102.59L38.96 134.92C40.52 135.71 42.26 136.16 44.06 136.16H98.48Z']];
const caapa = (IMG, k) => `<image href="${IMG}caapa/map-3516.webp" x="178.67" y="400" width="1757.33" height="680.7" opacity=".2"/>
  <defs>${CP_ROUTES.map(([, , d], i) => `<mask id="${k}${i}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1100" height="1000"><path class="cp-dm" d="${d}" pathLength="1" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="1 1" style="--d:${CP_ROUTES[i][3]}s"/></mask>`).join('')}</defs>
  <g fill="none" stroke="#1b687c" stroke-width="2.137" stroke-dasharray="2.137 2.137">${CP_ROUTES.map(([x, y, d], i) => `<g transform="translate(${x} ${y})" mask="url(#${k}${i})"><path d="${d}"/></g>`).join('')}</g>
  ${CP_MARKS.map(([x, y, t]) => `<g class="cp-mk" style="--d:${t}s"><circle cx="${x}" cy="${y}" r="6.41" fill="#ef7335"/>${[10.685, 13.89, 19.235].map((r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ef7335" stroke-width=".855"/>`).join('')}</g>`).join('')}
  <g transform="translate(1468.97 168.65)"><g class="cp-s">${CP_SYM.map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('')}</g></g>`;

// ACS: the white symbol on its base grid of circles, tone on tone (logo group 244:2, circles on a 31.5 grid)
const acs = (id, x, y, k) => {
  const p = 31.5 * k / 2, ox = ((x + 8 * k - p / 2) % p + p) % p, oy = ((y + 8 * k - p / 2) % p + p) % p;
  return `<defs><pattern id="${id}" x="${f1(ox)}" y="${f1(oy)}" width="${f1(p)}" height="${f1(p)}" patternUnits="userSpaceOnUse"><circle cx="${f1(p / 2)}" cy="${f1(p / 2)}" r="${f1(6.2 * k)}" fill="#E20C46"/></pattern></defs>
  <rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#${id})"/>
  <g transform="translate(${x} ${y}) scale(${k})"><g class="acs-s">${ACS_LOGO.sym.map(([, d], i) => `<path d="${d}" fill="#fff" style="--i:${i}"/>`).join('')}</g></g>`;
};

// Turkombi: the whole elongated bear (Figma 276:1805), one vector at its own proportions, walking in once (07 §A15)
const bear = (id, x0, y, s) => `<defs><path id="${id}b" d="${TK_BEAR}" fill="${TK_GREEN}" fill-rule="evenodd"/></defs><g class="tk-w"><use href="#${id}b" transform="translate(${f1(x0 + 751 * s)} ${y}) scale(${s})"/></g>`;

// Evol: the original two-row floor of tonal cubes and the whole winged bull standing on it
const evol = (xmin, xmax, bx) => {
  const C = EV_CUBE, B = EV_BULL, out = [];
  [[824.02, 180.89], [990.97, 79.62]].forEach(([cy, x0], r) => {
    for (let k = Math.floor((xmin - x0) / C.pitch) - 1; k <= Math.ceil((xmax - x0) / C.pitch) + 1; k++) {
      const cx = x0 + k * C.pitch;
      out.push(`<g class="ev-c" style="--i:${r * 3 + Math.abs(Math.round((cx - bx - 500) / C.pitch)) % 6}"><path fill="${C.left}" d="M${f1(cx - C.hw)} ${f1(cy)}V${f1(cy + C.side)}L${f1(cx)} ${f1(cy + C.foot)}V${f1(cy + C.dn)}Z"/><path fill="${C.right}" d="M${f1(cx)} ${f1(cy + C.dn)}L${f1(cx + C.hw)} ${f1(cy)}V${f1(cy + C.side)}L${f1(cx)} ${f1(cy + C.foot)}Z"/><path fill="${C.top}" d="M${f1(cx - C.hw)} ${f1(cy)}L${f1(cx)} ${f1(cy + C.dn)}L${f1(cx + C.hw)} ${f1(cy)}L${f1(cx)} ${f1(cy - C.up)}Z"/></g>`);
    }
  });
  return `${out.join('')}<g class="ev-b"><svg x="${bx}" y="${B.y}" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}" overflow="visible">${B.d.map((d) => `<path fill="${B.fill}" d="${d}"/>`).join('')}</svg></g>`;
};

// OceanX: corner arrows climbing the 45-degree diagonal (original step) to the big arrow, the X module and a teal square
const ocean = (n) => {
  const p = (o, d) => `<path transform="translate(${-o[0]} ${-o[1]})" d="${d}"/>`;
  const at = (x, y, inner, i) => `<g class="ox-e" style="--i:${i}"><g transform="translate(${f1(x)} ${f1(y)})">${inner}</g></g>`;
  const corners = Array.from({ length: n }, (_, k) => at(OX_CORNER.o[0] - k * OX_STEP[0], OX_CORNER.o[1] - k * OX_STEP[1], p(OX_CORNER.o, OX_CORNER.d), n - k));
  return `<g fill="#fff">${corners.join('')}${at(OX_ARROW.o[0], OX_ARROW.o[1], p(OX_ARROW.o, OX_ARROW.d), n + 1)}${at(OX_CROSS.o[0], OX_CROSS.o[1], p(OX_CROSS.o, OX_CROSS.d), 0)}</g>
    <g class="ox-e" style="--i:${n + 2}"><rect x="1705" y="760" width="215" height="215" fill="${OX_TEAL}"/></g>`;
};

// Own: the green full stop at monumental scale, its edge dissolving into halftone (vector dots, so it stays sharp)
const own = (cx, cy, R, pitch, W, H) => {
  const dots = [], inner = R - pitch * 6, outer = R + pitch * 5;
  for (let y = pitch / 2; y < H + pitch; y += pitch) for (let x = pitch / 2; x < W + pitch; x += pitch) {
    const d = Math.hypot(x - cx, y - cy); if (d < inner || d > outer) continue;
    const t = Math.min(1, Math.max(0, (outer - d) / (outer - inner))), r = pitch * 0.56 * Math.pow(t, 0.9);
    if (r > 0.6) dots.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/>`);
  }
  return `<g class="own-d" fill="#00FFB6"><circle cx="${cx}" cy="${cy}" r="${f1(inner + pitch * 0.4)}"/>${dots.join('')}</g>`;
};

// Priority: the white globe and the yellow arrow of the logo (2077:41), whole, from the PW_BRAND vectors. On wide screens
// the symbol is its own element, centred on the same middle line as the copy (07 §A15, chosen over a shared baseline)
const pwLogo = (() => {
  const g = PW_BRAND.d.match(/scale\(1\.926760\)">(.*?)<\/g>/)[1];
  return (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="pw-l">${g}</g></g>`;
})();

const img = (IMG, set, sizes, alt, cls) => { const L = set[set.length - 1]; return `<img class="${cls}" src="${IMG}${set[0][0]}" srcset="${set.map(([s, w]) => `${IMG}${s} ${w}w`).join(', ')}" sizes="${sizes}" width="${L[1]}" height="${L[2]}" alt="${alt.replace(/"/g, '&quot;')}" fetchpriority="high" decoding="async" draggable="false">`; };
const RC = (n, w) => `rechocolize/swirl-${n}-${w}.webp`;

// h: { IMG, covers, coverImg, coverBox }
export const heroFor = (id, h) => {
  const { IMG, covers } = h, c = covers[id], alt = c.case.alt;
  switch (id) {
    case 'nline': return { bg: 'linear-gradient(160deg,#3169ad 0%,#1b4f9b 52%,#0a4594 100%)', art:
      svg('hx-d', '0 0 1920 1080', 'xMaxYMid slice', nlDefs + pills([[1880, 150, 320, 92, 'o', 6], [1250, 60, 90, 26, 'b', 2], [1520, 92, 420, 74, 'b'], [1180, 250, 560, 128, 'o'], [1150, 520, 50, 10, 'b'], [1260, 640, 640, 160, 'n'], [1700, 640, 170, 40, 'o'], [1640, 980, 60, 12, 'b']]), 'NLINE key art: rounded bars in orange, light blue and navy crossing a deep blue field on one diagonal, the farthest softly blurred')
      + svg('hx-m', '0 0 800 640', 'xMidYMid slice', nlDefs + pills([[690, 40, 200, 70, 'o', 6], [470, 30, 260, 52, 'b'], [250, 140, 330, 92, 'o'], [90, 300, 40, 10, 'b'], [160, 380, 420, 120, 'n'], [600, 400, 120, 30, 'o']]), 'NLINE key art: rounded bars in orange, light blue and navy crossing a deep blue field on one diagonal') };
    case 'equation': return { bg: '#1e2a34', art: eqGrid('eqd', 1.6) + eqGrid('eqm', 1, 'hx-m') + img(IMG, c.hero, '(min-width:1024px) 36vw, 70vw', alt, 'hx-im hx-eq') };
    case 'acs': return { bg: '#EF0F4A', art:
      svg('hx-d', '0 0 1920 1080', 'xMaxYMid slice', acs('ac-p', 1120, 205, 8.6), 'The white ACS symbol, eleven connected circles, large on a raspberry field with a tone-on-tone grid of circles')
      + svg('hx-m', '0 0 800 640', 'xMidYMid slice', acs('ac-q', 152, 78, 6.2), 'The white ACS symbol, eleven connected circles, on a raspberry field with a tone-on-tone grid of circles') };
    case 'minglo': {
      const box = h.coverBox(id, 'case', { bg: false });
      return { mod: 'r', ink: '#1d0f33', bg: 'linear-gradient(100deg,#7347f5 0%,#ba55e4 14%,#d166df 26%,#eb73d2 38%,#f07ac2 46%,#fc88b2 58%,#fe8da3 68%,#ff9591 76%,#ffa085 86%,#ffa87a 100%)', mbg: c.case.bg, art:
        `<div class="hx-mg"${box.attr}${box.style ? ` style="${box.style}"` : ''}>${h.coverImg(id, 'case', '(min-width:1024px) 62vw, 154vw', { alt, eager: true })}</div>` };
    }
    case 'caapa': return { bg: '#133139', art:
      svg('hx-d', '0 0 1928 1081', 'xMaxYMid slice', caapa(IMG, 'cpd'), 'The CAAPA key visual: dotted routes run down into the orange and teal CAAPA symbol and out of it to locations in North America, Europe and Asia on a faint world map')
      + svg('hx-m', '870 -40 850 1040', 'xMidYMid slice', caapa(IMG, 'cpm'), 'The CAAPA key visual: dotted routes run down into the orange and teal CAAPA symbol and out of it to locations in Europe and Asia on a faint world map') };
    // the whole poster photograph as a full-height panel beside the copy (07 §A13): the poster about 50% larger than before
    case 'nettvia': return { mod: 'r', bg: '#0D1026', art: img(IMG, c.case.hx, '(min-width:1024px) 54vw, 100vw', alt, 'hx-im hx-nv') };
    // three of the six swirls, spaced apart (07 §A13): the Stevia and Hazelnut rings whole, the dark chocolate blob rising
    // from the bottom edge. Never wider than their sources; nothing touches another swirl or the header
    case 'rechocolize': {
      const s = [['stevia', 315], ['hazelnut', 434], ['dark', 551]].map(([n, w], i) => `<img class="rc-s rc-${n}" style="--i:${i}" src="${IMG}${RC(n, w)}" width="${w}" alt="" decoding="async" draggable="false">`).join('');
      return { ink: '#2b1810', bg: '#f3ece2', art: `<div class="hx-rc" role="img" aria-label="Three reChocolize flavour swirls on warm cream beside the title: the green Stevia ring, the larger Hazelnut ring and the dark chocolate blob rising from the bottom edge">${s}</div>` };
    }
    // NAP and NAP Privé (07 §A15): the original photograph full-bleed, the copy in its free side over a soft directional shade
    case 'nap': return { mod: 'r', bg: '#0a1626', art: img(IMG, c.hero, '100vw', 'Neutral Air Partner key art: a man in a suit tears open his shirt to show the blue network badge on his chest', 'hx-im hx-fb hx-fb--nap') };
    case 'turkombi': return { bg: TK_INK, art:
      svg('hx-d', '0 0 1920 1080', 'xMaxYMid slice', bear('tkd', 690, 225, 0.565), 'The whole green Turkombi bear, its body stretched long, walking across the dark ink field above the title')
      + svg('hx-m', '0 0 800 640', 'xMidYMid meet', bear('tkm', 40, 216, 0.3524), 'The whole green Turkombi bear, its body stretched long, on dark ink') };
    // the whole original render (2000 x 3000) with the house outline placed from its Figma transform (07 §A13): larger, the sphere
    // near a third of the width; the render's right edge fades into a ground sampled from its own wall, so there is no seam
    case 'rentimo': return { mod: 'r', bg: 'linear-gradient(180deg,#5d7893 0%,#55708b 40%,#56718c 60%,#4e6780 100%)', art: img(IMG, c.case.hx, '(min-width:1024px) min(59vw, 124svh), 150vw', alt, 'hx-im hx-rt') };
    case 'napprive': return { bg: '#173534', art: img(IMG, c.hero, '100vw', 'The bay at dusk from the NAP Privé hotel: a pool and palms in the foreground, moored yachts and wooded islands under a pale sky', 'hx-im hx-fb hx-fb--np') };
    case 'priority': return { mod: 'pw', bg: '#2D2D2D', art:
      svg('hx-d hx-pw', '0 0 986.1 986.1', 'xMidYMid meet', pwLogo(0, 0, 1), 'The Priority Worldwide symbol: a white globe outline crossed by a yellow arrow, on charcoal')
      + svg('hx-m', '0 0 800 700', 'xMidYMid meet', pwLogo(110, 60, 0.6), 'The Priority Worldwide symbol: a white globe outline crossed by a yellow arrow, on charcoal') };
    case 'oceanx': return { bg: OX_BLUE, art:
      svg('hx-d', '0 0 1920 1080', 'xMaxYMid slice', `<g class="ox-sc">${ocean(3)}</g>`, 'White corner arrows climb a diagonal to a large arrow pointing up and right on ocean blue, with a white cross and a teal square')
      + svg('hx-m', '760 -260 1190 1430', 'xMidYMid meet', ocean(3), 'White corner arrows climb a diagonal to a large arrow pointing up and right on ocean blue') };
    // the cover concept recomposed as a wide panel (07 §A13): the duotone forum photo, then the Nordix X arrives along its
    // own 45-degree diagonal: the bar opens the colour window, with the yellow and red cut pieces
    case 'nordix': {
      const S = '(min-width:1024px) 54vw, 100vw';
      return { bg: '#061229', art: `<div class="hx-nxw">${img(IMG, c.case.hx, S, alt, 'hx-im')}${img(IMG, c.case.hxx, S, '', 'hx-nxx')}</div>` };
    }
    case 'own': return { bg: '#000', art:
      svg('hx-d', '0 0 1920 1080', 'xMaxYMax slice', own(1700, 1000, 520, 20, 1920, 1080), 'The green full stop of own. at monumental scale in the corner of a black field, its edge dissolving into halftone dots')
      + svg('hx-m', '0 0 800 700', 'xMidYMax slice', own(560, 720, 420, 16, 800, 700), 'The green full stop of own., its edge dissolving into halftone dots') };
    case 'evol': return { mod: 'top', bg: EV_CUBE.bg, art:
      svg('hx-d', '0 0 1920 1080', 'xMaxYMax slice', `<g class="ev-sc" transform="translate(268.8 151.2) scale(.86)">${evol(-400, 2300, 865)}</g>`, 'The whole yellow winged bull of the Evol. mark standing on a floor of tonal burgundy cubes')
      + svg('hx-m', '840 60 1060 1230', 'xMidYMax meet', evol(700, 2100, 865), 'The whole yellow winged bull of the Evol. mark standing on a floor of tonal burgundy cubes') };
    case 'aero': {
      let n = 0; const pat = (p) => AE_PAT(p).replace('xMidYMid slice', 'xMidYMax slice').replace(/class="l-m"/g, () => `class="l-m" style="--i:${n++ % 19}"`);
      return { mod: 'band', bg: '#2A2D34', art: `<div class="hx-ae" role="img" aria-label="The AERO pattern at large scale: mint wing modules and teal triangles on a lattice of rounded hexagons, cut diagonally between white and dark grey">${pat('hx-ae-')}</div>` };
    }
    default: return { bg: c.case.bg || '#111', art: img(IMG, c.case.img, '50vw', alt, 'hx-im') };
  }
};
