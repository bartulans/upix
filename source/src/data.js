// Content data. Sources and rights status: see ASSETS.md
import { PW_BRAND } from './pw-brand.js';
import { RT_BRAND } from './rt-brand.js';
import { AE_WORD, AE_WORD_M } from './ae-brand.js';
// Homepage Selected Work: the five projects shown, in this order (all projects stay on the Work page).
export const homeOrder = ['nline', 'equation', 'evol', 'minglo', 'nap'];
// Studio featured projects slider, in this order (covers from covers, port 3:4).
export const studioFeatured = ['minglo', 'equation', 'turkombi', 'nettvia', 'priority', 'acs'];
// Next project: a curated map by industry, services and visual identity (not the publishing order).
// Every case study points to one other and is pointed to by exactly one, so all 17 stay reachable.
export const nextMap = {
  nap: ['acs', 'Air cargo'],
  acs: ['aero', 'Air cargo networks'],
  aero: ['napprive', 'Networks and their events'],
  napprive: ['equation', 'Premium, editorial identity'],
  equation: ['rechocolize', 'Brands for products'],
  rechocolize: ['turkombi', 'Brand identity'],
  turkombi: ['evol', 'Freight forwarding'],
  evol: ['caapa', 'Logistics, brand and website'],
  caapa: ['priority', 'Logistics services'],
  priority: ['nline', 'Freight brands, social and web'],
  nline: ['oceanx', 'Ocean freight'],
  oceanx: ['nap', 'Logistics networks'],
  minglo: ['nordix', 'Events and community'],
  nordix: ['nettvia', 'Cross-border commerce'],
  nettvia: ['own', 'Digital products'],
  own: ['rentimo', 'Technology brands'],
  rentimo: ['minglo', 'Product and app design'],
};
export const projects = [
 {
  "id": "minglo",
  "name": "Minglo",
  "sector": "Event networking platform",
  "tags": [
   "Branding",
   "Website",
   "UI/UX",
   "Mobile app",
   "Development"
  ],
  "url": "https://minglo.app/",
  "case": "/work/minglo/",
  "sizes": "(max-width:820px) 78vw, 34vw"
 },
 {
  "id": "rentimo",
  "name": "Rentimo",
  "sector": "Vacation rental technology",
  "tags": [
   "Branding",
   "Web design",
   "App design",
   "Development"
  ],
  "url": null,
  "case": "/work/rentimo/",
  "sizes": "(max-width:820px) 78vw, 25vw"
 },
 {
  "id": "evol",
  "name": "Evol.",
  "sector": "International freight forwarding, Dubai",
  "tags": [
   "Branding",
   "Graphic design",
   "Web design",
   "Development"
  ],
  "url": "https://evolcargo.com/",
  "case": "/work/evol/",
  "sizes": "(max-width:820px) 86vw, 34vw"
 },
 {
  "id": "naviroc",
  "name": "NAVIROC",
  "sector": "Ocean freight, Morocco",
  "tags": [
   "Branding"
  ],
  "url": null,
  "sizes": "(max-width:820px) 92vw, 42vw"
 },
 {
  "id": "oceanx",
  "name": "OceanX",
  "sector": "Global ocean freight network",
  "tags": [
   "Branding",
   "Web design"
  ],
  "url": null,
  "case": "/work/oceanx/",
  "sizes": "(max-width:820px) 78vw, 34vw"
 },
 {
  "id": "caapa",
  "name": "CAAPA",
  "sector": "Fulfilment services",
  "tags": [
   "Branding",
   "Web design",
   "Development"
  ],
  "url": null,
  "case": "/work/caapa/",
  "sizes": "(max-width:820px) 92vw, 58vw"
 },
 {
  "id": "own",
  "name": "Own.Solutions",
  "sector": "AI and business software",
  "tags": [
   "Branding",
   "Campaigns",
   "Web design"
  ],
  "url": "https://own.solutions/",
  "case": "/work/own/",
  "sizes": "(max-width:820px) 78vw, 34vw"
 },
 {
  "id": "nordix",
  "name": "Nordix",
  "sector": "Cross-border e-commerce forum",
  "tags": [
   "Branding",
   "Campaigns",
   "Event design"
  ],
  "url": null,
  "case": "/work/nordix/",
  "sizes": "(max-width:820px) 92vw, 42vw"
 },
 {
  "id": "nettvia",
  "name": "Nettvia",
  "sector": "Freight payment network",
  "tags": [
   "Branding",
   "Web design"
  ],
  "url": null,
  "case": "/work/nettvia/",
  "sizes": "(max-width:820px) 92vw, 50vw"
 },
 {
  "id": "equation",
  "name": "Equation",
  "sector": "Fabrication, furniture and design",
  "tags": [
   "Branding",
   "Web design"
  ],
  "url": null,
  "case": "/work/equation/",
  "sizes": "(max-width:820px) 92vw, 34vw"
 },
 {
  "id": "aero",
  "name": "AERO",
  "sector": "Air freight network",
  "tags": [
   "Branding",
   "Event branding",
   "Web design"
  ],
  "url": null,
  "case": "/work/aero/",
  "sizes": "(max-width:820px) 92vw, 58vw"
 },
 {
  "id": "napprive",
  "name": "NAP Privé",
  "sector": "Invitation-only community",
  "tags": [
   "Web design",
   "Brand applications"
  ],
  "url": null,
  "case": "/work/napprive/",
  "sizes": "(max-width:820px) 92vw, 30vw"
 },
 {
  "id": "acs",
  "name": "ACS",
  "sector": "Air cargo logistics",
  "tags": [
   "Branding",
   "Web design"
  ],
  "url": null,
  "case": "/work/acs/",
  "sizes": "(max-width:820px) 92vw, 40vw"
 },
 {
  "id": "nap",
  "name": "Neutral Air Partner",
  "sector": "Air cargo logistics",
  "tags": [
   "Branding",
   "Web design",
   "Events"
  ],
  "url": null,
  "case": "/work/nap/",
  "sizes": "(max-width:820px) 92vw, 48vw"
 },
 {
  "id": "rechocolize",
  "name": "reChocolize",
  "sector": "Drinking chocolate",
  "tags": [
   "Web design",
   "Web development"
  ],
  "url": null,
  "case": "/work/rechocolize/",
  "sizes": "(max-width:820px) 92vw, 55vw"
 },
 {
  "id": "turkombi",
  "name": "Turkombi",
  "sector": "Freight forwarding",
  "tags": [
   "Brand identity"
  ],
  "url": null,
  "case": "/work/turkombi/",
  "sizes": "(max-width:820px) 92vw, 40vw"
 },
 {
  "id": "nline",
  "name": "NLINE",
  "sector": "Ocean freight consolidation",
  "tags": [
   "Brand identity",
   "Social media",
   "Web design"
  ],
  "url": null,
  "case": "/work/nline/",
  "sizes": "(max-width:820px) 92vw, 55vw"
 },
 {
  "id": "priority",
  "name": "Priority Worldwide",
  "sector": "International freight forwarding",
  "tags": [
   "Brand identity",
   "Social media",
   "Web design"
  ],
  "url": null,
  "case": "/work/priority/",
  "sizes": "(max-width:820px) 92vw, 47vw"
 }
];
// Montage order pairs related frames; hold = ms on screen before a hard cut.

// Work page (desktop): one cover per project on a 3840x2100 tile that repeats seamlessly in every direction.
// Curated as one collection: photographic, animated, dark and light covers are spread so no two similar covers touch
// (also across the tile edges). shape: p = portrait 380x507 (port cover), l = landscape 500x375 (land cover).
export const workTile = [3840, 2100];

/* ---------- project covers: one approved concept per project, in every placement (07 §A6) ----------
   Each project has ONE cover concept, composed separately for each format (never stretched, never a blind crop):
     port  3:4   Work canvas (shape p), Work list, Next project previews, Studio feature, Home cards without `home`
     land  4:3   Work canvas (shape l)
     home        Home Selected Work card in its own ratio (left out: the Home card uses port at 3/4)
     case  3:5   case study cover; bg fills any letterbox, native = shown whole on phones
     anim        motion layer shown in every placement of the project, one at a time and never with reduced motion:
                 video = transparent WebM over the still (WebKit keeps the still), bg = the field behind both,
                 ar = the video width / height, at = [left %, top %, height %] of the video per format; img = animated WebP per format;
                 enter = a layer that enters once along the 45-degree brand diagonal, per format.
   Replace a cover here and every placement follows. Case study images and Showreel scenes are not covers. */
const F = (id, name, ws) => ws.map(([w, h]) => [`${id}/${name}-${w}.webp`, w, h]);
// Minglo: the violet to coral gradient of the minglo.app hero (sampled from the 2x capture website-2760), as CSS,
// behind the transparent hand video and its transparent first-frame stills.
const MG_BG = 'linear-gradient(150deg,#7347f5 0%,#ba55e4 19%,#d166df 32%,#eb73d2 44%,#f07ac2 51%,#fc88b2 63%,#fe8da3 71%,#ff9591 77%,#ffa085 84%,#ffa87a 100%)';
const MG_ANIM = { video: 'minglo/qLTIXWB0_bOz1O5Umm8lgg.webm', bg: MG_BG, ar: 1230 / 1080, at: { port: [1, 10, 90], case: [-4, 33, 67] } };
export const covers = {
  nline: {
    alt: 'NLINE key art: rounded diagonal bars in orange, light blue and navy cross a deep blue gradient, the nearest sharp and the farthest softly blurred',
    port: F('nline', 'card-port', [[480, 640], [810, 1080]]),
    home: { ratio: '3/2', img: F('nline', 'card-home', [[480, 320], [960, 640], [1440, 960]]) },
    case: { img: F('nline', 'cover', [[480, 800], [648, 1080]]), alt: 'NLINE key art: rounded diagonal bars in orange, light blue and navy crossing a deep blue gradient, the nearest sharp and the farthest softly blurred', bg: '#1d3f7d', native: true },
  },
  equation: {
    alt: 'A copper and leather robot in a retail window, photographed through an arch, on the deep navy Equation grid',
    port: F('equation', 'work-port', [[480, 640], [960, 1280]]),
    // the cover's arch photo and badge without its small grid, transparent (clone 2014:2, alpha from black and white exports, 07 §A15)
    hero: F('equation', 'hero', [[480, 800], [960, 1600], [1440, 2400]]),
    home: { ratio: '2/3', img: F('equation', 'card-home', [[640, 960], [960, 1440]]), alt: 'A retail window photographed through an arch, a copper and leather robot among tailored jackets, with the white Equation badge below on deep navy' },
    case: { img: F('equation', 'cover', [[480, 800], [960, 1600]]), alt: 'A retail window seen through a tall arch: a copper and leather robot among tailored jackets and a leather bag, with the white Equation badge below on deep navy and a faint circular grid', fp: { l: '50% 22%' } },
  },
  acs: {
    alt: 'The white ACS symbol of connected dots at monumental scale, cropped by the frame, on a raspberry red field with a faint tone-on-tone circle pattern',
    port: F('acs', 'cv-port', [[480, 640], [960, 1280]]),
    case: { img: F('acs', 'cv-case', [[480, 800], [960, 1600]]), alt: 'The white ACS symbol of connected dots at monumental scale, cropped by the frame, on a raspberry red field with a faint tone-on-tone circle pattern', bg: '#EF0F4A', native: true },
  },
  minglo: {
    alt: 'A hand holds a phone running the Minglo app, with the participant list of an event on screen, on the violet to coral gradient of the Minglo website',
    port: F('minglo', 'cv-port', [[480, 640], [960, 1280], [1200, 1600]]),
    home: { ratio: '3/4' },
    case: { img: F('minglo', 'hand-full', [[615, 540], [1230, 1080]]), alt: 'A hand holds a phone running the Minglo app, with the participant list of an event on screen, on the violet to coral gradient of the Minglo website', bg: MG_BG },
    anim: MG_ANIM,
  },
  caapa: {
    alt: 'The CAAPA symbol at monumental scale on deep teal: an orange C and a teal arrow, with orange routes running through it down to locations on a world map',
    port: F('caapa', 'card-port', [[900, 1200]]),
    home: { ratio: '3/2', img: F('caapa', 'card-home', [[1500, 1000]]) },
    case: { img: F('caapa', 'cover', [[960, 1600]]), alt: 'The CAAPA symbol at monumental scale on deep teal: an orange C and a teal arrow, with fine orange routes running into it from above and out of it to locations in Asia on a world map', bg: '#0A2329', native: true },
  },
  nettvia: {
    alt: 'The blue Nettvia poster, One network. One settlement., in a steel frame on a concrete wall above a stairway, crossed by a diagonal shadow',
    port: F('nettvia', 'work-port', [[480, 640], [960, 1280]]),
    case: { hx: F('nettvia', 'hx', [[1100, 982], [1650, 1473], [2200, 1964]]), img: F('nettvia', 'cv-case', [[480, 800], [960, 1600]]), alt: 'The blue Nettvia poster, One network. One settlement., in a steel frame on a concrete wall above a stairway, crossed by a diagonal shadow', bg: '#3a3d40' },
  },
  rechocolize: {
    alt: 'The six reChocolize flavour swirls as circles on warm cream: Dark Orange, Wild Cherry, Hazelnut, Stevia, Dark and the gold White Vanilla scribble, several cut by the frame edge',
    port: F('rechocolize', 'card-port', [[480, 640], [960, 1280]]),
    land: F('rechocolize', 'card-land', [[800, 600], [1280, 960]]),
    home: { ratio: '3/2', img: F('rechocolize', 'card-home', [[960, 640], [1440, 960]]) },
    case: { img: F('rechocolize', 'cover', [[480, 800], [960, 1600]]), alt: 'The six reChocolize flavour swirls scattered as circles on warm cream: an orange swirl and a red Wild Cherry ring at the top, a large brown Hazelnut ring cut by the right edge, the dark green Stevia ring in the middle, and at the bottom the dark chocolate blob and the gold White Vanilla scribble, both cut by the frame', bg: '#f3ece2', native: true },
  },
  nap: {
    alt: 'Neutral Air Partner key art: a man in a suit tears open his shirt to show the blue NAP network badge on his chest',
    port: F('nap', 'work-port', [[480, 640], [960, 1280]]),
    land: F('nap', 'work-land', [[800, 600], [1280, 960]]),
    home: { ratio: '1/1', img: F('nap', 'cv-home', [[800, 800], [1220, 1220]]) },
    // the same photo whole (Figma 16129:6851, 2000 x 1500) for the full-bleed case hero (07 §A15)
    hero: F('nap', 'hero', [[1280, 960], [2000, 1500]]),
    case: { img: F('nap', 'cv-case', [[480, 800], [840, 1400]]), alt: 'Neutral Air Partner key art: a man in a suit tears open his shirt to show the blue NAP network badge on his chest', bg: '#0a1626', native: true },
  },
  turkombi: {
    alt: 'The Turkombi symbol, an elongated bear in brand green, split across two lines on dark ink',
    port: F('turkombi', 'work-port', [[480, 640], [960, 1280]]),
    land: F('turkombi', 'work-land', [[800, 600], [1280, 960]]),
    home: { ratio: '4/5', img: F('turkombi', 'card-home', [[480, 600], [960, 1200]]), alt: 'The Turkombi symbol, an elongated bear in brand green, split across two lines on dark ink: the body and rear leaving the frame at the top, the head and front legs entering it below' },
    case: { img: F('turkombi', 'cover', [[480, 800], [960, 1600]]), alt: 'The Turkombi symbol, an elongated green bear, split across two lines on dark ink like a sentence: the body and rear leg crossing the top line, the head and front legs entering the second line below, with the wordmark underneath', bg: '#111325', native: true, clear: true, fp: { p: '0% 50%' } },
  },
  rentimo: {
    alt: 'Rentimo key visual: a red sphere resting on a ledge inside the outline of a house, in soft white light',
    port: F('rentimo', 'card-port', [[480, 640], [900, 1200]]),
    home: { ratio: '4/5', img: F('rentimo', 'card-home', [[480, 600], [960, 1200]]) },
    case: { img: F('rentimo', 'cover', [[480, 800], [960, 1600]]), hx: F('rentimo', 'hx', [[1000, 1500], [1500, 2250], [2000, 3000]]), alt: 'Rentimo key visual: a glossy red sphere resting inside the outline of a house, in soft white light', bg: '#5B7591', native: true, fp: { l: '50% 62%' } },
  },
  napprive: {
    alt: 'Evening sun over a bay with islands and yachts, seen from a hotel terrace with palms and a pool',
    port: F('napprive', 'work-port', [[480, 640], [960, 1280]]),
    land: F('napprive', 'work-land', [[800, 600], [1280, 960]]),
    // the raw bay photo (2880 x 1816) for the full-bleed case hero (07 §A15)
    hero: F('napprive', 'hero', [[1280, 807], [1920, 1211], [2880, 1816]]),
    home: { ratio: '3/4', img: F('napprive', 'card-home', [[640, 853], [960, 1280]]), alt: 'The white NAP Privé logo over a calm evening sky above a bay with yachts, palms and a hotel pool' },
    case: { img: F('napprive', 'cover', [[480, 800], [960, 1600]]), alt: 'The white NAP Privé logo over a calm evening sky, above a bay with moored yachts, palms and a hotel pool' },
  },
  priority: {
    alt: 'The Priority Worldwide globe and arrow at monumental scale: a white globe outline and a yellow arrow on charcoal',
    port: F('priority', 'work-port', [[480, 640], [960, 1280]]),
    land: F('priority', 'work-land', [[800, 600], [1280, 960]]),
    case: { img: F('priority', 'cv-case', [[480, 800], [960, 1600]]), alt: 'The Priority Worldwide globe and arrow at monumental scale: a white globe outline and a yellow arrow on charcoal', bg: '#2D2D2D', native: true },
  },
  oceanx: {
    alt: 'A white OceanX arrow pointing up and right on deep ocean blue, with its long shadow',
    port: F('oceanx', 'work-port', [[480, 640], [720, 960]]),
    land: F('oceanx', 'work-land', [[800, 600], [960, 720]]),
    home: { ratio: '4/3', img: F('oceanx', 'card-home', [[800, 600], [1280, 960]]), alt: 'White OceanX arrows climbing diagonally towards a large arrow pointing up and right on deep ocean blue, with the white OceanX logo' },
    case: { img: F('oceanx', 'cover', [[480, 800], [960, 1600]]), alt: 'White arrows climbing towards a large arrow pointing up and right on deep ocean blue, a white cross and a teal square below, with the white OceanX logo', bg: '#015471', wide: 'land', clear: true, fp: { p: '0% 50%' } },
    anim: { img: { port: 'oceanx/work-port-motion.webp', land: 'oceanx/work-land-motion.webp' } },
  },
  nordix: {
    alt: 'Two attendees in conversation at a Nordix Cross-Border Forum meeting table, in navy duotone, cut by the Nordix X: its diagonal bar opens a window onto the colour photograph between a yellow and a red cut piece',
    port: F('nordix', 'cv-port', [[480, 640], [960, 1280]]),
    case: { hx: F('nordix', 'hx', [[1100, 982], [1650, 1473], [2200, 1964]]), hxx: F('nordix', 'hx-x', [[1100, 982], [1650, 1473], [2200, 1964]]), img: F('nordix', 'cv-case', [[480, 800], [960, 1600]]), alt: 'Two attendees in conversation at a Nordix Cross-Border Forum meeting table, in navy duotone, cut by the Nordix X: its diagonal bar opens a window onto the colour photograph between a yellow and a red cut piece', bg: '#061229', native: true },
    anim: { enter: { port: F('nordix', 'cv-port-x', [[480, 640], [960, 1280]]), case: F('nordix', 'cv-case-x', [[480, 800], [960, 1600]]) } },
  },
  own: {
    alt: 'The Own.Assistant speech bubble at monumental scale in black, green and white',
    port: F('own', 'work-port', [[480, 640], [960, 1280]]),
    land: F('own', 'card-land', [[800, 600], [1280, 960]]),
    case: { img: F('own', 'cover', [[480, 800], [960, 1600]]), alt: 'The white own. wordmark on black above a giant green dot whose edge dissolves into black halftone' },
  },
  evol: {
    alt: 'The Evol. winged bull in yellow, shown whole, standing on the brand\'s purple cube pattern',
    port: F('evol', 'card-port', [[480, 640], [900, 1200]]),
    home: { ratio: '4/5', img: F('evol', 'card-home', [[480, 600], [960, 1200]]) },
    case: { img: F('evol', 'cover', [[480, 800], [960, 1600]]), alt: 'The whole yellow winged bull of the Evol. mark on burgundy, standing on a field of tonal burgundy cubes', bg: '#8D225C', native: true },
  },
  aero: {
    alt: 'The AERO pattern: a mint wing module and teal triangles on a lattice of rounded hexagons, cut diagonally between white and dark grey',
    port: F('aero', 'card-port', [[480, 640], [900, 1200]]),
    land: F('aero', 'card-land', [[800, 600], [1200, 900]]),
    home: { ratio: '4/3', img: F('aero', 'card-land', [[800, 600], [1200, 900]]) },
    case: { img: F('aero', 'cover', [[480, 800], [960, 1600]]), alt: 'The AERO pattern at large scale: a mint wing module and teal triangles on a lattice of rounded hexagons, cut diagonally between white and dark grey, with the white AERO logo below', bg: '#2A2D34', native: true },
  },
  naviroc: { alt: 'Shipping container carrying the NAVIROC wordmark and triangle pattern', home: { ratio: '3/2', img: [['work-naviroc-800.webp', 800, 534], ['work-naviroc-1600.webp', 1600, 1067]] } },
};
for (const c of Object.values(covers)) if (c.home && !c.home.img) c.home.img = c.port;

export const workSlots = [
 { id: 'minglo', x: 132, y: 59, shape: 'p' },
 { id: 'turkombi', x: 715, y: 206, shape: 'l' },
 { id: 'equation', x: 1342, y: 49, shape: 'p' },
 { id: 'own', x: 2004, y: 64, shape: 'l' },
 { id: 'acs', x: 2703, y: 114, shape: 'p' },
 { id: 'nap', x: 3253, y: 272, shape: 'l' },
 { id: 'aero', x: 295, y: 794, shape: 'l' },
 { id: 'nline', x: 912, y: 751, shape: 'p' },
 { id: 'rechocolize', x: 1570, y: 847, shape: 'l' },
 { id: 'nettvia', x: 2200, y: 770, shape: 'p' },
 { id: 'priority', x: 2828, y: 881, shape: 'l' },
 { id: 'rentimo', x: 3571, y: 747, shape: 'p' },
 { id: 'nordix', x: 560, y: 1470, shape: 'p' },
 { id: 'oceanx', x: 1280, y: 1590, shape: 'l' },
 { id: 'evol', x: 2120, y: 1500, shape: 'p' },
 { id: 'napprive', x: 2840, y: 1600, shape: 'l' },
 { id: 'caapa', x: 3680, y: 1480, shape: 'p' },
];
// Work page list (tablet and mobile): Selected Work first, then alternating photographic, graphic and animated covers.
export const workList = ['nline', 'equation', 'acs', 'minglo', 'caapa', 'nettvia', 'rechocolize', 'nap', 'turkombi', 'rentimo', 'napprive', 'priority', 'oceanx', 'nordix', 'own', 'evol', 'aero'];

// Case studies. Images: refined exports from Figma file "MINGLO", page "UPIX — Website Export — Claude".
// Each block type is rendered by renderCase() in main.js and is meant to be reused by future case studies.
const M = (n, ws, h0) => ws.map(([w, h]) => [`minglo/${n}-${w}.webp`, w, h]);
const E = (n, ws) => ws.map(([w, h]) => [`evol/${n}-${w}.webp`, w, h]);
const V = (n, ws) => ws.map(([w, h]) => [`nettvia/${n}-${w}.webp`, w, h]);
const N = (n, ws) => ws.map(([w, h]) => [`nordix/${n}-${w}.webp`, w, h]);
const Q = (n, ws) => ws.map(([w, h]) => [`equation/${n}-${w}.webp`, w, h]);
const A = (n, ws) => ws.map(([w, h]) => [`aero/${n}-${w}.webp`, w, h]);
const P = (n, ws) => ws.map(([w, h]) => [`napprive/${n}-${w}.webp`, w, h]);
const C = (n, ws) => ws.map(([w, h]) => [`acs/${n}-${w}.webp`, w, h]);
const X = (n, ws) => ws.map(([w, h]) => [`oceanx/${n}-${w}.webp`, w, h]);
const NP = (n, ws) => ws.map(([w, h]) => [`nap/${n}-${w}.webp`, w, h]);
const RC = (n, ws) => ws.map(([w, h]) => [`rechocolize/${n}-${w}.webp`, w, h]);
const TK = (n, ws) => ws.map(([w, h]) => [`turkombi/${n}-${w}.webp`, w, h]);
const NL = (n, ws) => ws.map(([w, h]) => [`nline/${n}-${w}.webp`, w, h]);
const PW = (n, ws) => ws.map(([w, h]) => [`priority/${n}-${w}.webp`, w, h]);
const CP_ = (n, ws) => ws.map(([w, h]) => [`caapa/${n}-${w}.webp`, w, h]);
// route strands of the CAAPA hero (Figma 125:571, Vector 2-5): [x, y, path]
const CP_STRANDS = [[718.24, -670.68, "M 0 0 C 10.15 96.34 98.2 303.14 369.17 359.56 C 640.15 415.97 709.32 702.19 710.03 838.25"], [949.58, -672.81, "M 0 0 C 10.15 96.34 37.2 199.01 293.31 303.99 C 551.36 409.78 485.46 703.8 486.18 839.86"], [1172.9, -669.61, "M 0 0 C 17.1 182.72 147.39 160.79 280.49 273.01 C 413.59 385.23 270.69 700.59 271.4 836.65"], [1452.84, -667.47, "M 1.6 0 C 11.76 96.34 123.3 111.25 161.88 281.02 C 207.29 480.83 -0.71 698.45 0 834.51"]];
const RT = (n, ws) => ws.map(([w, h]) => [`rentimo/${n}-${w}.webp`, w, h]);
// one post: 540 and 720 wide everywhere, 1080 where the slot is large enough to need it
const PP = (n, big) => PW(n, big ? [[540, 590], [720, 787], [1080, 1180]] : [[540, 590], [720, 787]]);
const O = (n, ws) => ws.map(([w, h]) => [`own/${n}-${w}.webp`, w, h]);
export const caseStudies = {
  minglo: {
    id: 'minglo',
    name: 'Minglo',
    intro: 'At a busy conference, finding the right person is only half the job. Minglo helps people find a time to meet, too. We designed and built the web platform, mobile apps and website.',
    services: ['Product design', 'Web platform', 'iOS & Android', 'Website'],
    live: 'https://minglo.app/',
    blocks: [
      { type: 'text', n: 1, h: 'Networking, scheduled.', p: 'Minglo matches people by interests, goals and free time. Then it books the meeting: the time, the table and both calendars. upix designed and built the whole system. That means the web app for organisers, the attendee app for iOS and Android, and the marketing website.' },
      { type: 'image', layout: 'wide', img: M('overview', [[800, 600], [1280, 960], [1600, 1200]]), alt: 'Minglo organiser calendar on a lavender panel beside the attendee participant list on the brand violet-to-pink gradient', caption: 'Organiser web app and attendee app' },
      { type: 'statement', text: 'One engine for the whole event: who should meet, when they are both free, and which table they will sit at.' },
      { type: 'text', n: 2, h: 'Ink, violet and a hexagon.', p: "The identity runs from the app icon to the event floor. The hexagon mark also works as a photo window. Space Grotesk gives the brand its voice. In the product, green and amber are used only to show who is free.", side: 'right' },
      { type: 'image', layout: 'full', img: M('brand', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Minglo brand system: primary lockup on ink, cropped hexagon mark, social tile, type specimen and colour palette' },
      { type: 'text', n: 3, h: 'A website built to convert.', p: 'The marketing site sells a complex B2B product in one scroll. Below the hero, every feature gets a card of its own. The cards stack as you scroll, so one idea fills the screen at a time. Each card opens a deeper page, in a dark style built on the hexagon.' },
      { type: 'stack', url: 'minglo.app', d: [M('site-1', [[960, 600], [1440, 900], [2880, 1800]]), M('site-2', [[960, 513], [1440, 770], [2880, 1540]]), M('site-3', [[960, 513], [1440, 770], [2880, 1540]])], dhead: M('site-head', [[960, 87], [1440, 130], [2880, 260]]), m: M('site-m', [[585, 3615], [1170, 7230]]), mhead: M('site-mhead', [[585, 191], [1170, 381]]), alt: 'The live minglo.app homepage below its hero: three feature cards, the meeting scheduler with the participant list on a phone, event management with a check-in badge, and the event website builder with a speakers grid', caption: 'Live minglo.app, below the hero: the feature cards stack as the page scrolls.' },
      { type: 'text', n: 4, h: 'Behind every meeting.', p: 'Organisers and attendees use the same web app. Each one sees only what their role allows. The product comes down to three steps: read the event, match two calendars, hold the meeting.', side: 'right' },
      { type: 'image', layout: 'full', img: M('platform', [[800, 396], [1280, 633], [1920, 950]]), alt: 'Minglo web app: event analytics overview, two calendars matched side by side, a video meeting and a meeting invitation' },
      { type: 'text', n: 5, h: 'Find. Pick a slot. Meet.', p: "The attendee app turns a crowded floor into a short list. See who is there. Compare their free slots with yours. Then book the meeting, time and table, in a few taps." },
      { type: 'demo', bg: MG_BG, video: MG_ANIM.video, seg: [[0, 2.1], [2.3, 6.5], [6.6, 8.2]], steps: ['Find', 'Pick a slot', 'Meet'], alt: 'The live Minglo attendee app demo in a hand: the participant list, a profile with free slots and the calendar, then a booked meeting at 16:00',
        still: { img: M('mobile', [[800, 548], [1280, 877], [1650, 1130]]), alt: 'Three screens of the live Minglo attendee app: participant list, two calendars matched side by side, and a meeting confirmation with time and table' } },
      { type: 'text', n: 6, h: 'Why this list?', p: 'A tooltip shows which preferences shape the list, and people can change them there. Colour shows who is free, and the button labels tell people what happens next.', side: 'right' },
      { type: 'image', layout: 'right', img: M('details', [[800, 388], [1280, 621], [1910, 926]]), alt: 'Minglo interface details: time slots, action buttons, a preferences tooltip and a sponsor participant row' },
      { type: 'text', n: 7, h: 'Their brand on the door.', p: 'Each event runs Minglo under its own brand. The logo, banner, colours and sponsors change. The matching and scheduling engine stays the same. Here, one screen is shown in three live brands.' },
      { type: 'image', layout: 'full', img: M('whitelabel', [[800, 400], [1280, 640], [1920, 960]]), alt: 'The same Minglo participants screen shown under three different event brands' },
    ],
    credits: 'Design and development by upix: product design, organiser web platform, attendee apps for iOS and Android, and the marketing website.',
    next: 'evol',
  },
  evol: {
    id: 'evol',
    name: 'Evol.',
    intro: 'A shipping box gave us the pattern. A winged bull gave the brand its character. We created the identity for Dubai freight forwarder Evol. and designed and built its website.',
    services: ['Brand identity', 'Graphic design', 'Web design', 'Development'],
    live: 'https://evolcargo.com/',
    blocks: [
      { type: 'text', n: 1, h: 'Freight, in two colours.', p: 'Evol. moves cargo by air, sea and road. It also handles customs, warehousing and project cargo. We built the brand from the mark up. It has a winged bull in a burgundy box, a strong yellow, and a wordmark that ends in a full stop.' },
      { type: 'image', layout: 'full', img: E('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Evol. logo system: burgundy box with the yellow winged bull and wordmark on yellow, the white lockup on burgundy, the mark on black and the wordmark on white', caption: 'Logo system' },
      { type: 'statement', text: 'Burgundy, yellow and a stack of cubes: one system from a business card to a cargo van.' },
      { type: 'field', alt: 'The Evol. pattern built step by step: one isometric shipping box in yellow lines on burgundy repeats into a line pattern, fills into a field of tonal burgundy cubes, and the yellow winged bull charges in and stands on it', steps: ['It starts with a single shipping box.', 'Repeat the box to build a grid.', 'A bull takes shape against the burgundy cubes.', 'The winged bull stands on a floor of boxes.'] },
      { type: 'text', n: 2, h: 'Built from cubes.', p: 'The pattern starts from the shipping box. Its cubes are drawn in isometric view. They turn into line patterns, tonal fields and clusters in many colours. So each layout has a clear structure, even with no photo.', side: 'right' },
      { type: 'image', layout: 'right', img: E('pattern', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Evol. pattern: yellow isometric line cubes beside a cluster of burgundy, yellow and black cubes on white' },
      { type: 'text', n: 3, h: 'Every photo in the palette.', p: 'Photos are set in a duotone of the two brand colours. Images of planes, airports and cargo come from many sources. In the duotone, they all look like Evol.' },
      { type: 'image', layout: 'wide', img: E('photography', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Brand photography in duotone: a private jet in burgundy, and air cargo pallets being loaded in yellow', caption: 'Photography treatment' },
      { type: 'text', n: 4, h: 'A feed with a system.', p: 'Event news, greetings, service launches and route maps share one social media kit. It uses yellow and burgundy panels and the cube as a photo frame. The logo always sits in the same place.', side: 'right' },
      { type: 'image', layout: 'full', img: E('social', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Seven Evol. social posts on burgundy: a trade fair stand, Evol.Lux fine art handling, a Ramadan greeting, an East Africa route map, a golf event, a sales meeting and a sponsorship announcement' },
      { type: 'text', n: 5, h: 'A site that keeps evolving.', p: 'We designed and built evolcargo.com, and we keep working on it. The current version is dark and full of photos. It has pages for the company and its solutions. There are also pages for Evol.Lux white-glove handling and for Xpress.' },
      { type: 'image', layout: 'full', img: E('website', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Four pages of the current dark evolcargo.com: Who we are, Solutions, The White Gloves Experience and Xpress', caption: 'evolcargo.com, current version' },
      { type: 'text', n: 6, h: 'Where it started.', p: 'The first versions brought in the Cargo rEvolution line. They also added the burgundy and yellow tiles for each sector and service. The current site still builds on that grid.', side: 'right' },
      { type: 'image', layout: 'left', img: E('evolution', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Earlier versions of evolcargo.com on yellow: two light homepages with the Cargo rEvolution headline and a later homepage with a burgundy container', caption: 'Earlier versions' },
      { type: 'text', n: 7, h: 'On the road.', p: 'The brand also runs on vans, outdoor signs and a full set of stationery.' },
      { type: 'image', layout: 'full', img: E('applications', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'Evol. brand applications: a branded van under an overpass, a city light poster, van side and rear views, and a burgundy and yellow stationery set' },
    ],
    credits: 'Design and development by upix: brand identity, graphic design and social content, and the design and development of evolcargo.com, including its later versions.',
    next: 'own',
  },
  own: {
    id: 'own',
    name: 'Own.Solutions',
    intro: 'The dot in Own.Solutions gave us a starting point for a family of AI products. We designed the brand, product logos, campaign graphics and website.',
    services: ['Brand identity', 'Campaign graphics', 'Web design'],
    live: 'https://own.solutions/',
    blocks: [
      { type: 'text', n: 1, h: 'Built around a full stop.', p: 'The Own.Solutions wordmark is heavy and round, and it ends in a full stop. The same dot names each product: Own.AI and Own.Assistant. On the website, it comes back as a green mark behind a single word.' },
      { type: 'image', layout: 'full', img: O('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The stacked Own.Solutions logo beside the Own.Solutions, Own.AI and Own.Assistant lockups, with green, slate and black colour dots and the letters Aa', caption: 'Own.Solutions, Own.AI and Own.Assistant' },
      { type: 'text', n: 2, h: 'A mark that talks.', p: 'For Own.Assistant, the o in the wordmark becomes a speech bubble. A second green bubble answers behind it. The symbol works at a huge size. It still reads as a 16-pixel favicon.', side: 'right' },
      { type: 'image', layout: 'wide', img: O('assistant', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Own.Assistant speech-bubble symbol cropped huge in black and white on green, with the app icon at five sizes and the Own.Assistant lockup' },
      { type: 'statement', text: 'One green, one black, and a dot that carries the name.' },
      { type: 'text', n: 3, h: 'Halftone, up close.', p: 'Halftone turns plain shapes into texture. In the holiday campaign, the ornaments are made only of black dots on green. The closer you look, the more graphic they get.' },
      { type: 'image', layout: 'full', img: O('halftone', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'A halftone holiday ornament enlarged to fill a green panel, next to the Own.Solutions Happy Holidays post on black', caption: 'Holiday campaign: detail and LinkedIn post' },
      { type: 'halftone', alt: 'The green Own.Solutions dot on black dissolves from its edge inward into a halftone ball of green dots; moved over it, the pointer grows the dots back into solid green', caption: 'The full stop in halftone. Move over it, or touch it.' },
      { type: 'text', n: 4, h: 'Introducing Own.AI.', p: 'The Own.AI page opens with a simple promise, ‘Making AI Work for You’. Further down, a view of the product shows how the tools fit into everyday work.', side: 'right' },
      { type: 'pagescroll', theme: 'own', W: 1930, view: 1086, end: 3660, tiles: [0, 1, 2].map((i) => O(`web-ai-${i}`, [[1737, 1440], [3474, 2880]])), alt: 'The Own.AI page design, shown whole in a large frame: the own.solutions navigation, the Own.AI wordmark, the headline Making AI Work for You and the Get in touch button over a green dot wave. Then the page scrolls through the mint sections to the dark slate band, with a tablet showing the dashboard and the line You get practical, reliable AI technology.' },
      { type: 'text', n: 5, h: 'The product, up close.', p: 'The page shows the real Own.Assistant dashboard. Here its parts appear at true size: the top menu, the side rail, the three counters and the feedback chart. Each one reads at a glance, so visitors get the product without a long tour.' },
      { type: 'parts', theme: 'own', items: [
        { k: 'rail', img: O('dash-rail', [[56, 518]]), alt: 'The side rail: the Own.Assistant symbol and seven section icons' },
        { k: 'nav', img: O('dash-nav', [[1089, 54]]), alt: 'The top menu: Chatbots, Billing, Pricing, Blogs and an Add Chatbot button' },
        { k: 'kpi', img: O('dash-kpi', [[963, 173]]), alt: 'Three counters: Knowledge 323 information units, Chats 62, Messages 383' },
        { k: 'k1', img: O('dash-k1', [[291, 149]]), alt: 'Counter card: Knowledge, 323 information units' },
        { k: 'k2', img: O('dash-k2', [[291, 149]]), alt: 'Counter card: Chats, 62' },
        { k: 'k3', img: O('dash-k3', [[291, 149]]), alt: 'Counter card: Messages, 383, with 6 used out of 5000' },
        { k: 'chart', img: O('dash-chart', [[491, 470]]), alt: 'The feedback chart, a purple ring with its positive, negative and no feedback counts' },
      ], caption: 'Own.Assistant dashboard, as shown on the page' },
      { type: 'text', n: 6, h: 'What it does, card by card.', p: 'On the Own.Assistant page, a dark band lists what the assistant does. Each card holds one idea: fast answers, live data or routine work. A small green icon leads each card, and the text stays short.', side: 'right' },
      { type: 'cards', theme: 'own', items: [1, 2, 3].map((i) => O(`cap-${i}`, [[307, 296], [614, 592]])), alt: 'Three Own.Assistant capability cards on green: Instant, Accurate Answers; Always Up to Date; Automated Work and Tasks', caption: 'Capability cards from the Own.Assistant page' },
    ],
    credits: 'Design by upix: brand identity and product lockups, graphic language, campaign graphics and the design of the own.solutions website.',
    next: 'nordix',
  },
  nordix: {
    id: 'nordix',
    name: 'Nordix',
    intro: 'Nordix brings the Nordic e-commerce community to Stockholm to talk about selling across borders. We designed the forum’s identity, campaigns and event graphics for 2025 and 2026.',
    services: ['Brand identity', 'Campaigns', 'Event design'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A mark that crosses over.', p: 'The X at the end of NORDIX is made of three cut bars. One is a long diagonal. The two short pieces are yellow and red. Their 45-degree cuts became the module for the whole identity. It shapes everything from colour chips to the frames of each layout.' },
      { type: 'image', layout: 'full', img: N('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Nordix Cross-Border Forum logo on a pale diagonal grid, with four cut modules in the logo colours stepping up towards the X', caption: 'Logo, colours and module' },
      { type: 'text', n: 2, h: 'Two editions, one system.', p: 'The 2025 campaign is light: a white construction grid, the four logo colours and Stockholm at dusk. For 2026 the grid turns black, the blue turns electric and magenta and cyan join the palette. The angles stay the same.', side: 'right' },
      { type: 'cut45', alt: 'The six Nordix pattern modules, cut blue, yellow and red shapes, slide along a pale 45 degree grid into place on white. A diagonal cut then turns the lower half into the dark 2026 edition, where the same shapes glow electric blue, magenta and cyan over a blue band. The shapes leave, and the three bars of the Nordix X close the seam between 2025 and 2026.', caption: 'One pattern, two editions' },
      { type: 'image', layout: 'full', img: N('editions', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The 2025 Save the Date poster on a white grid beside the 2026 invitation on black, the two backgrounds split by a 45 degree diagonal', caption: 'Save the date, 2025, and invitation, 2026' },
      { type: 'statement', text: 'Every shape is cut at forty-five degrees.' },
      { type: 'text', n: 3, h: 'Six and a half times as wide as it is tall.', p: 'On the event screen, the forum headline sits on the left and the session title takes the centre. A diagonal cut gives the logo its own space.' },
      { type: 'image', layout: 'wide', img: N('stage', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The full ultra-wide Nordix 2026 event screen above an enlarged detail of the session title and the logo panel', caption: 'Event screen, 2026' },
      { type: 'text', n: 4, h: 'From feed to inbox.', p: 'Sign-ups opened with a campaign built on one image. It puts the Stockholm skyline under a blue slash. The email invite turns the event plan into five reasons to come. Each one has its own colour.', side: 'right' },
      { type: 'image', layout: 'full', img: N('digital', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Registration Now Open campaign visual with the Stockholm skyline beside the Nordix invitation email with its Why Attend? cards', caption: 'Registration campaign and invitation email, 2025' },
    ],
    credits: 'Design by upix: logo and visual identity, geometric pattern system, campaign graphics, print and event material, email design and event screens.',
    next: 'nettvia',
  },
  nettvia: {
    id: 'nettvia',
    name: 'Nettvia',
    intro: 'Nettvia helps freight forwarders offset what they owe each other and settle the balance. We designed its visual identity, stationery, homepage and About page.',
    services: ['Brand identity', 'Web design'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Cut on the diagonal.', p: 'The identity starts from one move in the logo: the diagonal cut that joins its two links. We scaled that cut up until it became the layout. Blue, violet and white fields meet on the same angle. Each ends in the round curve of a link, so you know the brand before the logo appears.' },
      { type: 'image', layout: 'full', img: V('opening', [[800, 1042], [1280, 1667], [1920, 2501]]), alt: 'The Nettvia logo above large diagonal fields of electric blue, violet and white, with rounded link ends, running down into a photograph of a blue Nettvia tote bag carried past a concrete wall striped with diagonal shadows', caption: 'Brand fields and tote' },
      { type: 'text', n: 2, h: 'Links that hold.', p: 'We wanted the mark to read as a link before it reads as a letter. Two round links, violet and electric blue, are joined by that one diagonal cut. The design guide lets the same links grow into full chain pieces that cross and lock. So each use of the brand can borrow a part of the symbol.', side: 'right' },
      { type: 'image', layout: 'full', img: V('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Nettvia logo beside large interlocking chain links in blue, violet, white and black', caption: 'Logo and interlocking links' },
      { type: 'text', n: 3, h: 'From a business card to an event wall.', p: 'At each scale, we show just enough of the link to suggest the whole shape. The poster introduces the line that opens the website.' },
      { type: 'image', layout: 'full', img: V('event', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'Silhouetted people in a dark hall facing a wide blue LED wall with the white Nettvia logo over diagonal brand fields', caption: 'Event screen' },
      { type: 'image', layout: 'wide', img: V('cards', [[800, 542], [1280, 867], [1920, 1300]]), alt: 'A close crop of two Nettvia business cards in mid-air: a white card with the colour logo over a black card with the white logo and a large violet and blue link running off its edge', caption: 'Business cards' },
      { type: 'statement', text: 'Drawn in links, not lines.' },
      { type: 'text', n: 4, h: 'One promise, on navy.', p: 'For the website, we set the brand on deep navy, so violet and blue stand out. The homepage leads with one line in two weights: one network, one settlement. The cards below it hold the detail.', side: 'right' },
      { type: 'image', layout: 'full', img: V('homepage', [[800, 583], [1280, 933], [1920, 1400]]), alt: 'The first screen of the Nettvia homepage design, with the headline Nettvia, One network. One settlement. and four cards below, set beside a large blue link from the identity', caption: 'Homepage design' },
      { type: 'text', n: 5, h: 'The problem, drawn.', p: 'The homepage does not explain netting in a long text. It draws it. The problem is shown as a tangle of currencies. The solution puts the same currencies in order around the wordmark. Two matching panels make the contrast clear at a glance.' },
      { type: 'netting', img: V('network', [[800, 467], [1280, 747], [1920, 1120]]), alt: 'The homepage network diagram played live: a tangle of JPY, GBP, EUR and USD nodes untangles, each currency moves to its place in a ring around the Nettvia wordmark, and dotted routes run out from the centre', caption: 'Homepage: The Problem becomes The Solution',
        stillAlt: 'Two network diagrams from the homepage: The Problem, a tangled web of JPY, GBP, EUR and USD nodes, and The Solution, the same currencies arranged around the Nettvia wordmark', stillCaption: 'Homepage: The Problem and The Solution' },
      { type: 'text', n: 6, h: 'A page with a face.', p: 'The About page tells the story through one person, a freight forwarder in Hamburg. That makes the problem feel real and specific. Vision and mission follow in two panels, one navy and one violet. They are built from the same round shapes as the links.', side: 'right' },
      { type: 'image', layout: 'wide', img: V('about', [[800, 733], [1280, 1173], [1920, 1760]]), alt: 'The About page design: Freight Forwarders are stuck in an inefficient payments mess, beside a curved portrait, with the navy Vision and violet Mission panels below', caption: 'About page design' },
    ],
    credits: 'Design by upix: logo and visual identity, link pattern, design guide, stationery and social templates, and the design of the Nettvia website (homepage and About page). The tote, event screen, poster and business card visuals are mockup renders showing the identity in use.',
    next: 'equation',
  },
  equation: {
    id: 'equation',
    name: 'Equation',
    intro: 'Equation designs and builds furniture, interiors and exhibitions. We designed its visual identity and website, taking our cues from the materials and shapes in its work. All the interiors, windows and exhibitions in the photos are by Equation.',
    services: ['Brand identity', 'Web design'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A circle that holds a word.', p: 'We wanted a mark that feels drawn rather than set. The name is broken into three short lines inside a ring, so it reads like a stamp on a finished piece. The same circles become an invisible base grid, and every graphic on the site is cut from it.' },
      { type: 'image', layout: 'full', img: Q('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The black Equation badge on ivory beside the navy base grid of circles, with letters, a copper arc and gold and teal shapes cut from it', caption: 'Badge and base grid' },
      { type: 'text', n: 2, h: 'Rooms first.', p: 'Equation’s own projects carry the brand, so our design stays quiet around them. Arches and circles from the grid frame the photos. The colours are navy, copper, gold and ivory. They are taken from the materials in the rooms.', side: 'right' },
      { type: 'arches', layout: 'full', img: Q('photography', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Equation exhibition and retail projects framed by the brand shapes: a museum room with portraits and a trunk in an arch, a leather bag on a lit shelf and brass drop chains in two circles', caption: 'Equation projects, framed by the brand shapes. Photography: Equation' },
      { type: 'statement', text: 'Geometry, softened by material.' },
      { type: 'text', n: 3, h: 'Lettering on the grid.', p: 'Page titles are drawn as custom lettering on the same circles as the badge. Letters borrow parts from each other and lean on accents. So each title reads as a small object, not a heading.' },
      { type: 'image', layout: 'left', img: Q('type', [[800, 1000], [1280, 1600], [1440, 1800]]), alt: 'Custom lettering for the website titles projects, retail design and get in touch, over the ivory line pattern with the five brand colours', caption: 'Custom lettering and palette' },
      { type: 'text', n: 4, h: 'Pages that open like rooms.', p: 'Each project starts with a drawn title on navy. A full-width photograph follows, with the project name set into a copper shape that overlaps its edge.', side: 'right' },
      { type: 'image', layout: 'full', img: Q('website', [[800, 547], [1280, 875], [1920, 1312]]), alt: 'The Retail Design page of the Equation website design: the badge and the drawn title retail design on navy, then a full-width Louis Vuitton exhibition with a copper shape carrying the project name', caption: 'Website design: Retail Design page' },
      { type: 'text', n: 5, h: 'One system, many rooms.', p: 'Further down, the same block repeats with a new project each time. The photos move from warm wood and leather to cool glass. The copper shape and the navy band keep the rhythm. So a long page of very different interiors still reads as one brand.' },
      { type: 'image', layout: 'wide', img: Q('retail', [[800, 570], [1280, 912], [1920, 1368]]), alt: 'Two project blocks from the Retail Design page design, Berluti and Chanel, each with full-width photographs and a copper shape carrying the project name', caption: 'Website design: project blocks. Photography: Equation' },
    ],
    credits: 'Design by upix: logo and visual identity, custom lettering, colour and type system, base grid and pattern, brand guide, and the design of the Equation website. Architecture, interiors, exhibitions and photography: Equation.',
    next: 'aero',
  },
  aero: {
    id: 'aero',
    name: 'AERO',
    intro: 'AERO connects independent air freight forwarders. A 30-degree cut runs through the identity we designed for the network, from its logo and website to the launch campaign and first assembly in Mallorca.',
    services: ['Brand identity', 'Social media', 'Event branding', 'Web design'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A wing inside the name.', p: 'We turned the leg of the R into a teal wing. Its angle sets the direction for the shapes that appear across the rest of the identity.' },
      { type: 'vector', layout: 'full', w: [1920, 1100], svg: AE_WORD, mob: AE_WORD_M, mw: [1440, 500], alt: 'The AERO wordmark in dark grey with the teal wing in the R, over a faint lattice of rounded hexagons', caption: 'Logo' },
      { type: 'text', n: 2, h: 'A network you can draw.', p: 'The pattern starts as a lattice of rounded hexagons. That is the simplest picture of a connected network. One line at 30 degrees cuts it into light and dark. Then shapes folded from the hexagon, the wing among them, settle into the cells. Scroll to watch it build.', side: 'right' },
      { type: 'lattice', steps: ['The lattice: rounded hexagons, one line weight', 'The cut: a dark plane at 30 degrees', 'The modules: wing, triangles and folded cells in teal, mint and slate'], alt: 'The AERO pattern assembling: hexagon lines draw on white, a dark plane slides up along a 30 degree diagonal, and teal, mint and slate modules settle into the cells', caption: 'Modular pattern' },
      { type: 'text', n: 3, h: 'Six posts, one surface.', p: 'The launch campaign uses the lattice as its layout grid. Each post carries one idea: a market outlook, trusted partners or three principles. Each one crops the pattern or a photo of an aircraft with the brand shapes. Side by side, they read as one surface, not six separate ads.' },
      { type: 'comp', layout: 'full', dock: true, w: [1920, 1220], bg: '#2A2D34', layers: [
        { img: A('social-bg', [[1920, 1220]]), x: 0, y: 0, w: 1920, mh: true, alt: '' },
        { img: A('posts', [[1380, 920], [1920, 1280], [2760, 1840]]), crop: [0, 0, 920, 920], x: 190, y: 120, w: 460, mw: 47.5, alt: 'AERO post: Air Cargo Market Outlook, Scaling your business requires trusted partners, in thin teal type over hexagon lines on dark grey' },
        { img: A('posts', [[1380, 920], [1920, 1280], [2760, 1840]]), crop: [920, 0, 920, 920], x: 690, y: 120, w: 460, mw: 47.5, ml: 52.5, mt: -53.6, alt: 'AERO post: Growth requires trusted partners, with an aircraft nose framed in a teal triangle' },
        { img: A('posts', [[1380, 920], [1920, 1280], [2760, 1840]]), crop: [1840, 0, 920, 920], x: 1190, y: 120, w: 460, mw: 47.5, alt: 'AERO post: New era of air freight networking, over a teal-toned engine and aircraft cut by a diagonal' },
        { img: A('posts', [[1380, 920], [1920, 1280], [2760, 1840]]), crop: [0, 920, 920, 920], x: 440, y: 640, w: 460, mw: 47.5, ml: 52.5, mt: -53.6, alt: 'AERO post: Built on three core principles, with mint and teal triangle modules on white' },
        { img: A('posts', [[1380, 920], [1920, 1280], [2760, 1840]]), crop: [920, 920, 920, 920], x: 940, y: 640, w: 460, mw: 47.5, alt: 'AERO post: Deepen relationships through our community, with hexagon lines and teal modules' },
        { img: A('posts', [[1380, 920], [1920, 1280], [2760, 1840]]), crop: [1840, 920, 920, 920], x: 1440, y: 640, w: 460, mw: 47.5, ml: 52.5, mt: -53.6, alt: 'AERO post: Stay competitive, with slate diagonal bands on dark grey' },
      ], caption: 'Launch campaign for social media' },
      { type: 'text', n: 4, h: 'A report with a horizon.', p: 'The network’s market report is called Global Air Cargo Outlook: The 2026 Horizon. On the cover, the same cut becomes a horizon line. Inside, the teal accent is kept for data and key findings.', side: 'right' },
      { type: 'image', layout: 'wide', img: A('report', [[1280, 733], [1920, 1100]]), alt: 'The AERO market report Global Air Cargo Outlook: The 2026 Horizon, shown closed and open on a light grey surface', caption: 'Market report' },
      { type: 'statement', text: 'One lattice, from the feed to the venue.' },
      { type: 'text', n: 5, h: 'Chapter I, in Mallorca.', p: 'For the network’s first assembly, the identity moved into the venue. A wide welcome wall greets delegates in the hall. The screens show two takes on the same system. In one, an aircraft crosses the lattice. In the other, the O of Mallorca becomes a target drawn from the network lines.' },
      { type: 'image', layout: 'full bleed', img: A('wall', [[1280, 853], [1440, 960], [1920, 1280]]), alt: 'A curved LED wall in a dark event hall reading Welcome delegates, The Mallorca Assembly, 11 to 14 October 2026, over an aerial crowd in teal, with chairs and a small stage in front', caption: 'Welcome wall, The Mallorca Assembly 2026' },
      { type: 'comp', layout: 'full', stagger: true, w: [1920, 640], bg: '#1F2228', layers: [
        { img: A('screen-plane', [[1600, 900]]), x: 70, y: 75, w: 870, mw: 100, alt: 'Event screen: Welcome delegates, The Mallorca Assembly, 11 to 14 October 2026, with an airliner crossing a teal lattice and palms' },
        { img: A('screen-target', [[960, 540], [1600, 900]]), x: 980, y: 75, w: 870, mw: 100, alt: 'Event screen: The Mallorca Assembly with the O of Mallorca drawn as a target in teal network lines, and agm.aerolog.net' },
      ], caption: 'Event screens, The Mallorca Assembly 2026' },
      { type: 'text', n: 6, h: 'A lanyard that reads across the room.', p: 'The lanyard repeats the wordmark and the triangles along one band. Laid on the 30-degree angle of the pattern, the strip becomes a graphic in its own right. When worn, it reads from across the room.', side: 'right' },
      { type: 'band', layout: 'full', w: [1920, 1200], panel: 1020, bg: '#2A2D34',
        strip: { img: A('strip', [[3000, 100]]), alt: 'The AERO lanyard artwork, a dark band with the white wordmark and teal triangles, laid diagonally twice across a dark panel' },
        bands: [{ cx: 653.7, cy: 627.7, len: 3067, a: -30, k: 6 }, { cx: 1013.7, cy: 747.7, len: 3067, a: -30, k: 3.5 }],
        photo: { img: A('lanyard', [[900, 1200], [1500, 2000]]), alt: 'An AERO lanyard with the white wordmark on dark grey, worn over a light shirt' },
        caption: 'Lanyard artwork and application' },
      { type: 'text', n: 7, h: 'A website built around membership.', p: 'The website explains the network, then makes the case for joining. It says who AERO is for, what members get and what it costs. The Mallorca Assembly has its own darker microsite with the agenda and the venue. Three pages, three lengths, one system.' },
      { type: 'cols', bg: '#E9EEEF', pages: [
        { img: A('web-home', [[600, 2908], [845, 4096]]), alt: 'AERO homepage design: Join the new era of airfreight networking over an aircraft in teal, four promises, the growth challenge in freight forwarding and a call to join' },
        { img: A('web-agm', [[600, 2584], [951, 4096]]), alt: 'The Mallorca Assembly microsite design: the hotel at night, The foundations of the best partnerships is trust, line illustrations and a golf course' },
        { img: A('web-member', [[600, 1950], [1260, 4096]]), alt: 'AERO membership page design: How much does AERO membership cost?, four membership tiers with annual fees, and what membership includes' },
      ], caption: 'Website design: homepage, assembly microsite and membership' },
      { type: 'image', layout: 'full', img: A('agm', [[1280, 787], [1440, 885], [1920, 1180]]), alt: 'The Mallorca Assembly page of the AERO website design: Built around what matters, with the venue, dates and registration', caption: 'Website design: The Mallorca Assembly page' },
    ],
    credits: 'Design by upix: logo and visual identity, modular pattern, launch campaign for social media, market report design, event branding for The Mallorca Assembly 2026 including screens, welcome wall and lanyard, and the design of the AERO website. The report, welcome wall and lanyard are shown as presentation mockups. Aircraft, venue and location photography used in the designs is not upix work. Web pages captured from aerolog.net in March 2026.',
    next: 'napprive',
  },
  napprive: {
    id: 'napprive',
    name: 'NAP Privé',
    intro: 'NAP Privé is an invitation-only community for founders, investors and senior leaders in global logistics. We designed a website and event materials that give this part of Neutral Air Partner the feel of a private club.',
    services: ['Web design', 'Brand applications', 'Event materials'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Calm, on purpose.', p: 'The lockup pairs the Neutral Air Partner symbol with a light, lowercase privé, so the name reads as an extension of a known network. On screens and slides it sits on deep black with thin arcs of light, and it never has to shout.' },
      { type: 'dawn', layout: 'full', img: P('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The white NAP Privé logo centred on black, framed by two thin arcs of blue and white light', caption: 'The NAP Privé lockup on its key visual' },
      { type: 'text', n: 2, h: 'An invitation to the club.', p: 'The homepage opens with members in conversation and the line ‘Beyond Networking. Into Ownership.’ A warm ivory panel introduces the community below.', side: 'right' },
      { type: 'image', layout: 'full', img: P('homepage', [[800, 720], [1280, 1151], [1920, 1727]]), alt: 'The NAP Privé homepage design: a dark hero with the serif headline Beyond Networking. Into Ownership. over a photograph of a private conversation, then an ivory section with Beyond Networking. Beyond Logistics. Beyond Business.', caption: 'Website design: homepage' },
      { type: 'statement', text: 'Serif, ivory and a lot of room.' },
      { type: 'text', n: 3, h: 'Capital, kept quiet.', p: 'The Investment Club page has to talk about money, but it must not sound like a fund. The hero shows members talking in a lounge. The serif states the order of things: Community First. Investment Platform Second. A sunlit meeting on a terrace sits between the two, like a pinned photo.' },
      { type: 'image', layout: 'full', img: P('investment', [[800, 583], [1280, 933], [1920, 1400]]), alt: 'The Investment Club page design: a hero of members talking in a lounge with the headline A Private Investment Platform Built on Trusted Relationships., then Community First. Investment Platform Second. on ivory beside a photograph of a terrace meeting by the sea', caption: 'Website design: The Investment Club' },
      { type: 'text', n: 4, h: 'Places before programmes.', p: 'Experiences move to deep green. Five narrow photos read like a contact sheet of dinners, yachts and retreats. Three short lines say what the events are not. The largest type on the page is kept for one sentence.', side: 'right' },
      { type: 'image', layout: 'full', img: P('experiences', [[800, 640], [1280, 1024], [1920, 1536]]), alt: 'The Experiences section of the homepage design on deep green: five tall photographs, the lines No exhibition halls. No crowded networking. No sales presentations. and the serif sentence Just exceptional people in exceptional places.', caption: 'Website design: Experiences' },
      { type: 'text', n: 5, h: 'An agenda worth keeping.', p: 'For the first gathering at D Maris Bay, each day of the programme has its own post. The light of the place sets the mood. A fine arc from the key visual crosses each image. Times, dress codes and places stay easy to scan.' },
      { type: 'image', layout: 'full', img: P('agenda', [[800, 417], [1280, 667], [1920, 1000]]), alt: 'Two agenda post designs for the NAP Privé gathering at D Maris Bay, Marmaris: Day 1, Arrival and Welcome, over a sunset bay, and Day 3, Investment, Capital and Strategic Partnerships, on black with arcs of light', caption: 'Event agenda posts, D Maris Bay' },
      { type: 'text', n: 6, h: 'Lines that hold the page.', p: 'Lower on the same page, the site turns to deep green. Sectors are listed as a quiet, numbered index. The platform is explained one step at a time beside a copper arch. The page ends on one serif sentence over the concentric lines that run through the whole system.', side: 'right' },
      { type: 'image', layout: 'full', img: P('closing', [[800, 665], [1280, 1065], [1920, 1597]]), alt: 'Deep green sections of The Investment Club page design: What We Look For as a numbered list of sectors, How the Platform Works with a copper arch, and the closing line Capital opens the door. Our community helps build what comes next. over faint concentric lines', caption: 'Website design: The Investment Club, closing sections' },
    ],
    credits: 'Design by upix: website design (homepage and inner pages), brand applications and event agenda materials. The NAP Privé mark builds on the Neutral Air Partner symbol. Photography used in the designs is not upix work.',
    next: 'acs',
  },
  acs: {
    id: 'acs',
    name: 'ACS',
    intro: 'Air Cargo Solutions is a neutral air freight provider based in Shanghai. We designed its identity and website from one grid of circles, which shapes the ACS mark, frames the photographs and draws the icons.',
    services: ['Visual identity', 'Web design', 'Brand applications'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A grid of circles, five reds.', p: 'The identity rests on one rule: a hidden grid of circles, joined dot to dot. The logo, the patterns and the larger brand shapes are all cut from it. So nothing has a sharp corner. For a neutral broker, we kept the colours in one family, from raspberry to maroon. They are warm, but never loud.' },
      { type: 'acsgrid', alt: 'The colour ACS logo on its base grid of dark circles: the eleven parts of the symbol in five reds, from maroon to raspberry, beside the white ACS wordmark and Air Cargo Solutions', caption: 'The logo on the base grid it is drawn from' },
      { type: 'text', n: 2, h: 'A website that keeps its shapes.', p: 'We let the identity shape the site. The hero is one field of raspberry with a large headline. The brand shape cuts through it like a tunnel filled with a photo. Further down, photos sit inside the linked circles instead of boxes. A ring of type carries the mission. Services appear one red card at a time, not as a grid of equal tiles.', side: 'right' },
      { type: 'image', layout: 'full', img: C('website', [[800, 667], [1280, 1067], [1920, 1600]]), alt: 'The ACS website design: the raspberry homepage hero with the headline Unleashing the Power of Neutral Air Cargo Solutions, the About us text beside a circular ring of type around an eye icon, an aircraft photographed from below inside a rounded brand shape, and a red service card for Airfreight Wholesale with two arrow buttons', caption: 'Website design: homepage hero, About and Services' },
      { type: 'text', n: 3, h: 'Photographs inside the shape.', p: 'On social media the same rule frames the image. Aircraft and sky are seen through the brand curves, and white space is cut to the grid, so a post reads as ACS before the logo appears.' },
      { type: 'image', layout: 'right', img: C('social', [[800, 533], [1280, 853], [1920, 1280]]), alt: 'Three ACS social media posts on wine red: an aircraft at sunset seen through translucent circle shapes, a white post with dark red ring shapes, and a post with large white type over a raspberry shape', caption: 'Social media posts' },
      { type: 'text', n: 4, h: 'Icons from the same circles.', p: 'A raspberry shape sits behind each fine outline, tying even the smallest icons to the ACS mark.', side: 'right' },
      { type: 'acsicons', layout: 'wide', alt: 'The nineteen ACS icons in two rows: outline icons for a parcel, a container, a plane, a globe, settings, people, routes, a location, folders, an eye, documents, a desk, a presentation, a globe with people, a box, an alarm clock, a shopping bag, a stopwatch and editing, each on a raspberry shape', caption: 'Icon set' },
      { type: 'text', n: 5, h: 'Quiet paper, loud edges.', p: 'The stationery stays mostly white, so letters are easy to write and read. The brand lives at the edges. The line pattern rises from the bottom of the letterhead and envelope. The back of the card and the envelope flap turn raspberry.', side: 'right' },
      { type: 'image', layout: 'wide', img: C('stationery', [[800, 542], [1280, 867], [1920, 1300]]), alt: 'ACS stationery: a white and a red business card, an envelope with a raspberry line pattern along its lower edge, the back of an envelope with a red patterned flap, and a letterhead with the same pattern at the bottom', caption: 'Stationery' },
    ],
    credits: 'Design by upix: logo and visual identity, pattern system, icon set, brand guide, social media templates, stationery and the design of the ACS website. The stationery is shown as a mockup. Photography used in the designs is not upix work.',
    next: 'oceanx',
  },
  oceanx: {
    id: 'oceanx',
    name: 'OceanX',
    intro: 'For OceanX, a global network of ocean freight specialists, we drew arrows and crosses on the same square grid. Those shapes give the brand its distinctive X and frame images on the website and event invitations.',
    services: ['Visual identity', 'Website redesign', 'Event and campaign design'],
    live: 'https://oceanx.network/',
    blocks: [
      { type: 'text', n: 1, h: 'A network that moves in every direction.', p: 'OceanX members move cargo between ports all over the world, so we built the identity on direction. In the logo, the X crosses its globe like two shipping routes. Around it, arrows, corners and crosses are cut from one square grid. They are set in deep ocean blue, with teal as the second colour.' },
      { type: 'image', layout: 'full', img: X('identity', [[800, 500], [1280, 800], [1920, 1200]]), alt: 'The OceanX logo in deep blue on white beside a monumental crop of its symbol: a teal globe crossed by a blue X', caption: 'Logo and symbol' },
      { type: 'climb', alt: 'On OceanX blue, a teal X module lands, then four white corner arrows climb the 45 degree diagonal one step at a time, and the last one grows into the big OceanX arrow pointing up and right', caption: 'The grid modules: from the X to the arrow, one step at a time' },
      { type: 'duo', layout: 'left', sp: true, items: [
        { src: 'oceanx/motion-1.webp', still: 'oceanx/motion-1-still.webp', w: 960, h: 960, alt: 'Animation: blue grid blocks with a white corner arrow cut to a white arrow pointing up and right, then to blue chevrons rising on teal' },
        { src: 'oceanx/motion-2.webp', still: 'oceanx/motion-2-still.webp', w: 961, h: 960, alt: 'Animation: a white arrow on blue blocks cuts to a white corner arrow, then to blue chevrons rising on teal' },
      ], caption: 'Brand motion: the grid modules as two short loops' },
      { type: 'text', n: 2, h: 'From panels to a route.', p: 'The old homepage was a row of separate panels and lists. In the redesign, we gave the page a direction. A short intro is cut by an arrow corner. Then comes one clear statement. Vision, Aim, Goal and Mission follow as blocks on the brand grid. Each arrow leads the eye down to Get in touch.', side: 'right' },
      { type: 'image', layout: 'full', sp: true, img: X('modules', [[800, 522], [1280, 836], [1920, 1254]]), alt: 'The Vision, Aim, Goal and Mission section of the redesigned homepage: dark blue and teal blocks with white arrows, short statements in white space and teal mountain shapes', caption: 'Homepage: Vision, Aim, Goal and Mission' },
      { type: 'text', n: 3, h: 'A window onto the host city.', p: 'For each trade fair or member dinner, the arrows frame a photograph of the city and leave room for the date, venue and RSVP details.' },
      { type: 'image', layout: 'wide', img: X('social', [[800, 500], [1280, 800], [1920, 1200]]), alt: 'Two OceanX invitations on deep blue: a large invitation to a reception in São Paulo during Intermodal South America 2025, with arrow and cross shapes cut into a photograph of a cable-stayed bridge, overlapped at the lower right by a smaller invitation to a Member Dinner in Birmingham', caption: 'Invitation designs for São Paulo and Birmingham' },
      { type: 'text', n: 4, h: 'Kuala Lumpur in yellow.', p: 'For the Annual General Meeting in Kuala Lumpur, we kept the blue and made the background a warm yellow. The tote bag has the city skyline on one side. The other side shows the symbol, cropped large.', side: 'right' },
      { type: 'image', layout: 'full', img: X('tote', [[800, 500], [1280, 800], [1920, 1200]]), alt: 'Tote bag artwork on yellow: the Kuala Lumpur skyline in OceanX blue with #KUL2023 on one side, and a large crop of the OceanX symbol on the other', caption: 'Tote bag artwork for the Kuala Lumpur AGM, 2023' },
    ],
    credits: 'Design by upix: visual identity, graphic system and brand motion, the homepage redesign, invitation designs and event materials for the Kuala Lumpur AGM. Photography used in the website and invitations is not upix work; event and partner logos belong to their owners.',
    next: 'nap',
  },
  nap: {
    id: 'nap',
    name: 'Neutral Air Partner',
    intro: 'How do you make six specialist networks feel like one family? For Neutral Air Partner, we gave each network its own colour and a shared visual identity across websites, campaigns and events.',
    services: ['Brand ecosystem', 'Website design and development', 'Campaign and event design'],
    live: 'https://neutralairpartner.com/',
    blocks: [
      { type: 'text', n: 1, h: 'One family, six specialisms.', p: 'NAP is not one company but a family of networks. Each has its own members and website. We built each network logo from the same striped symbol and the same neutral wordmark. Then we gave each one a colour of its own. Only the master brand carries the full spectrum, because it holds all the others.' },
      { type: 'stripes', alt: 'The thirteen stripes of the multicoloured Neutral Air Partner symbol fly in along their own diagonal, from violet to cyan, and lock into the round master symbol on dark blue', caption: 'The master symbol: every network colour in one mark' },
      { type: 'image', layout: 'full', img: NP('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The multicoloured Neutral Air Partner logo on a dark blue zigzag pattern beside a grid of six network logos: NAC in blue, NAF in lime, NAX 24/7 Time Critical in purple, NAP Pharma in teal, NAV in orange and NeX in crimson', caption: 'Master identity and the six network identities' },
      { type: 'text', n: 2, h: 'Finding the right network.', p: 'The About page introduces Neutral Air Partner and shows its global reach. Then all six specialist networks appear side by side, so each visitor can find the right one.', side: 'right' },
      // A (07 §A16): the live About NAP page (Figma 15541:17166, 1440 x 5634), at 1x in three tiles: a 2x clone broke its text spacing
      { type: 'napsite', W: 1440, stops: [[0, 'About NAP'], [1280, 'Global reach'], [4015, 'Six networks'], [4734, 'Join us']], tiles: [0, 1, 2].map((i) => NP(`web-about-${i}`, [[720, 939], [1440, 1878]])), alt: 'The About NAP page of neutralairpartner.com: the navigation, the headline Neutral Air Partner is the premier air cargo logistics ecosystem over a photo of the NAP stand at a trade fair, then Our Global Reach with 400+ partners, 150+ countries and 6 networks over a map, the NAP objectives, the six network logos on a blue band and the footer', caption: 'neutralairpartner.com, About NAP page' },
      { type: 'text', n: 3, h: 'The same frame for every announcement.', p: 'Press releases and member news use one header for the whole family. A photo, cut on a slant in the network colour, sits on the zigzag pattern. The logo is the only other part. So the network is clear at a glance.' },
      { type: 'image', layout: 'right', img: NP('comms', [[800, 416], [1280, 665], [1920, 998]]), alt: 'Six press release headers on dark zigzag backgrounds for NAP, NAC, NAV, NAF, NAX and NAP Pharma, each with a diagonal photo cut in its network colour', caption: 'Press release headers for the master brand and five networks' },
      { type: 'text', n: 4, h: 'Discover your air cargo DNA.', p: 'OPENAP Asia 2025 was the 9th Annual Global Meeting. It was held in Khao Lak, Thailand. For it, the campaign line became the event headline. The chevrons from the website frame the save-the-date display. The welcome screen for delegates uses the same line over the resort at dusk.', side: 'right' },
      { type: 'comp', layout: 'full', stagger: true, w: [1920, 801], bg: '#14161c', layers: [
        { img: NP('event-savedate', [[1280, 720], [2280, 1283]]), x: 80, y: 80, w: 1140, alt: 'OPENAP Asia 2025 save-the-date display: Discover your air cargo DNA, 23 to 27 February 2025, Khao Lak, Thailand, over limestone cliffs and a beach, with the master logo and coloured chevrons' },
        { img: NP('event-welcome', [[640, 360], [1200, 675]]), x: 1260, y: 80, w: 580, alt: 'OPENAP Asia 2025 welcome screen for delegates: Welcome delegates, Discover your air cargo DNA, over a Thai resort pavilion at dusk' },
        { img: NP('event-promo', [[640, 322], [1160, 583]]), x: 1260, y: 430, w: 580, alt: 'OPENAP Asia 2025 promo banner: 9th Annual Global Meeting, #OPENAP25THAI, 23 to 27 February 2025, Khao Lak, Thailand, over the coast from above' },
      ], caption: 'OPENAP Asia 2025: save-the-date display, welcome screen and promo banner' },
    ],
    credits: 'Design by upix: the Neutral Air Partner brand ecosystem with its network identities and patterns, the design of neutralairpartner.com and the network websites, the DISCOVER campaign, press and communication templates, and OPENAP Asia 2025 event materials. Photography and campaign imagery are not claimed as upix work; partner, sponsor and association logos belong to their owners.',
    next: 'rechocolize',
  },
  rechocolize: {
    id: 'rechocolize',
    name: 'reChocolize',
    intro: 'Stir a bar of reChocolize into hot milk and it melts into a cup of drinking chocolate. We designed and built a website that introduces the six flavours one bar at a time.',
    services: ['Web design and development'],
    live: 'https://rechocolize.com/',
    blocks: [
      { type: 'text', n: 1, h: 'Six flavours, one gesture.', p: 'The packaging already sets the rules. Each bar is white with a gold foil end and one swirl in the colour of the flavour. We used that swirl as the interface. The rest of the site stays white and gold, so the colour only ever comes from the chocolate.' },
      { type: 'flavours', layout: 'wide', img: RC('packaging-all', [[1280, 654], [1920, 981], [2430, 1241]]), bw: 1920, alt: 'Six reChocolize display boxes of twenty bars each, for Dark Orange, Wild Cherry, Hazelnut, Stevia, Dark and White Vanilla, each with a photograph of the finished drink on its raised lid', caption: 'The six flavours as retail display boxes',
        // box centres on the 2430 x 1241 composition (Figma clone 26:2 of R02 11:2, widened so all six boxes are whole, 07 §A15;
        // null: the whole composition). bw: the frame width the camera zoom is set from. Panel colours sampled from each box
        flavours: [{ n: 'Dark Orange', c: '#FC9141', t: '#fff', at: [407, 322] }, { n: 'Wild Cherry', c: '#D31624', t: '#fff', at: [1060, 322] }, { n: 'Hazelnut', c: '#814136', t: '#DFB13A', at: [1712, 322] },
          { n: 'Stevia', c: '#396318', t: '#fff', at: [722, 915] }, { n: 'Dark', c: '#171013', t: '#DFB13A', at: [1390, 915] }, { n: 'White Vanilla', c: '#F3EAD8', t: '#B38B2E', at: null }] },
      { type: 'text', n: 2, h: 'The bar stays. The flavour changes.', p: 'As you scroll, the bar stays in the centre while the wrapper, swirl and flavour notes change around it.', side: 'right' },
      { type: 'duo', layout: 'wide', items: [{ src: 'rechocolize/slider-1440.webp', still: 'rechocolize/slider-1440-still.webp', video: ['rechocolize/slider-1440.webm', 'rechocolize/slider-1440.mp4'], w: 1440, h: 900, alt: 'Recording of the rechocolize.com homepage: the bar stays in the centre while the scenes change from Stevia to Dark, Dark Orange, Wild Cherry, Hazelnut and White Vanilla, each with its own coloured swirl, gold flavour name, taste note, serving photo and cocoa percentage' }], caption: 'Homepage flavour slider, recorded on rechocolize.com' },
      { type: 'text', n: 3, h: 'Gold for type, wood for the story.', p: 'Flavour names, cocoa percentages and taste notes are set in the same gold as the foil. The short lines are quick to scan. The story section is the one dark moment on the site. It shows a table from above, so the visit ends with the cup, not the bar.' },
      { type: 'image', layout: 'full', img: RC('goldwood', [[800, 500], [1280, 800], [1920, 1200]]), mob: RC('goldwood-m', [[480, 880], [960, 1760]]), alt: 'Two excerpts from rechocolize.com side by side: on warm cream, the gold White Vanilla Drinking Chocolate Bar title above the 36% cocoa, white chocolate, sweeter line; on the right, the Our story section with white text over dark wood and a cup of hot chocolate seen from above', caption: 'Gold type from the flavour scenes, beside the Our story section' },
      { type: 'text', n: 4, h: 'On a phone, the scene becomes a stack.', p: 'On mobile, the slider turns into one long scroll. Each flavour keeps its title and bar side by side at the top. Then the taste note, the serving and the cocoa figures follow in a single column.', side: 'right' },
      { type: 'image', layout: 'full', img: RC('mobile', [[800, 542], [1280, 867], [1920, 1300]]), alt: 'Three mobile screens of rechocolize.com on a gold swirl pattern: the opening screen with a glass of hot chocolate being stirred, the Stevia scene and the Dark Orange scene with taste note, serving photo and 52% cocoa', caption: 'rechocolize.com on mobile' },
    ],
    credits: 'Design and development by upix: the rechocolize.com website. Packaging and product photography are shown as the brand\'s own materials, the starting point for the website, and are not claimed here as upix work.',
    next: 'turkombi',
  },
  turkombi: {
    id: 'turkombi',
    name: 'Turkombi',
    intro: 'How long can a bear get? For freight forwarder Turkombi, we stretched one to the proportions of a cargo hold and paired it with the rounded letters of Baloo 2.',
    services: ['Brand identity'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A bear long enough to carry a name.', p: 'The head and paws stay the same as the body stretches. Even at full length, the silhouette is unmistakably a bear.' },
      { type: 'stretch', layout: 'full', img: TK('symbol', [[800, 342], [1280, 547], [1920, 820]]), alt: 'The complete Turkombi symbol in white on the brand’s signature green, the bear’s body stretched into one long cargo-hold shape from its rear legs to its head', caption: 'The symbol at full length' },
      { type: 'text', n: 2, h: 'A rounded voice for a heavy industry.', p: 'The wordmark is set in Baloo 2, a soft, round typeface. It keeps the brand friendly, even though the company moves heavy freight. Ink and the brand’s green carry the whole identity. There is no second palette and no added pattern. Nothing competes with the one symbol.', side: 'right' },
      { type: 'image', layout: 'narrow', img: TK('type', [[700, 875], [1200, 1500]]), alt: 'A type specimen for Turkombi: the wordmark in Baloo 2 above an oversized green lowercase a, with the full alphabet and numerals set in ink below', caption: 'Baloo 2 and the wordmark' },
      { type: 'text', n: 3, h: 'One symbol, every surface.', p: 'The same mark has to read at a glance on a passing cab, across a meeting room and on a desk. upix kept its use simple on purpose: one colour and one placement rule. It repeats at whatever size the surface needs.' },
      { type: 'image', layout: 'full', img: TK('vehicle', [[800, 516], [1280, 826], [1920, 1239]]), alt: 'A render of a tractor-trailer in white and Turkombi green, the elongated bear symbol and wordmark on the trailer’s canvas side and repeated on the cab door', caption: 'Vehicle livery' },
      { type: 'image', layout: 'wide', img: TK('office', [[800, 496], [1280, 793], [1920, 1190]]), alt: 'A render of an office meeting room: the Turkombi symbol and wordmark applied in vinyl across a glass partition wall, with a conference table visible through the glass', caption: 'Office branding' },
      { type: 'image', layout: 'wide', img: TK('stationery', [[800, 534], [1280, 854], [1920, 1281]]), alt: 'A Turkombi stationery mockup: a dark letterhead and a brand-green letterhead, a matching envelope, two business cards and pencils, each carrying the symbol and wordmark', caption: 'Stationery' },
    ],
    credits: 'Brand identity by upix: the elongated symbol, wordmark and visual identity for Turkombi. The vehicle, office and stationery visuals are render mockups demonstrating the identity’s application, not upix photography. No website was designed for this project.',
    next: 'nline',
  },
  nline: {
    id: 'nline',
    name: 'NLINE',
    intro: 'NLINE brings shipments from different customers together in one container. We grouped diagonal bars of different lengths into a sphere, then carried that shape across the brand, social posts and website.',
    services: ['Brand identity', 'Social media', 'Web design'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Freight, set on one diagonal.', p: 'NLINE consolidates ocean freight. Cargo from many shippers travels as one load. upix gave the brand one simple shape to say this. Rounded bars run on the same diagonal, at different lengths and depths. In the same way, grouped shipments share one route. The symbol is just those bars gathered into a sphere.' },
      { type: 'image', layout: 'full', img: NL('brand', [[800, 500], [1280, 800], [1920, 1200]]), mob: NL('brand-m', [[480, 700], [960, 1400]]), alt: 'The NLINE wordmark in navy beside the brand symbol enlarged far beyond the frame: its rounded diagonal bars in navy, three blues and orange cut by the top and right edges', caption: 'The symbol at monumental scale' },
      { type: 'text', n: 2, h: 'Every image takes the same angle.', p: 'The bars of the symbol set the angle for everything else. In the key visual, aerial photos of container terminals are masked into the same rounded shapes. So you know the brand before you see the logo.', side: 'right' },
      { type: 'image', layout: 'full', img: NL('kv', [[800, 400], [1280, 640], [1440, 720], [1920, 960]]), alt: 'NLINE key visual on white: aerial photographs of a container terminal masked into large rounded diagonal bars, with the line Consolidating world of ocean freight and the NLINE logo', caption: 'Key visual' },
      { type: 'text', n: 3, h: 'A feed that never stands still.', p: 'For social media, upix designed a set of templates for daily posts. They cover destinations with port codes and transit days, holidays, shipping tips and news. Each one is locked to the same diagonal cut and orange route tags. Here they are shown in motion, the way they live in the feed, not as one still grid.' },
      { type: 'marquee', speed: [58, 64, 52], offset: [0.04, 0.37, 0.71], rows: [
        { n: 12, img: [['nline/social-row1-400.webp', 5040, 400], ['nline/social-row1-490.webp', 6174, 490], ['nline/social-row1-640.webp', 8064, 640], ['nline/social-row1-800.webp', 10080, 800]], alt: 'A row of 12 NLINE social media posts: Export to Argentina, ITGOA to ARBUE, 28 days transit; Happy Lunar New Year, the year of the water rabbit; From Vietnam to Italy in 29 days, pasta in the colours of both flags; Uruguay and Paraguay, ITGOA to UYMVD, 29 days transit; Powering neutrality in 2023, stay tuned; April Fools’ Day; Chicago to Italy, USCHI to ITMIL; Import from Singapore, SGSIN to ITGOA, 22 days transit; Import to China, ITGOA to CNNBG, 29 days transit; Export to Dubai, ITGOA to AEDXB, 15 days transit; Pura vida: simple life, simple logistics; Export to Chile, ITMIL to CLSAI, 40 days transit' },
        { n: 12, img: [['nline/social-row2-400.webp', 5040, 400], ['nline/social-row2-490.webp', 6174, 490], ['nline/social-row2-640.webp', 8064, 640], ['nline/social-row2-800.webp', 10080, 800]], alt: 'A row of 12 NLINE social media posts: Heroic service in 29 days, over a city skyline at dusk; India, INNSA to ITGOA, 28 days transit; Mexico, ITGOA to MXVER, 20 days transit; Brazil is an attractive destination for foreign investment; Hong Kong, HKHKG to ITGOA, 27 days transit; Export to the United States: New York, the most important centre of the world economy; Merry Christmas; Export to Shanghai, CNSHA to ITGOA, 32 days transit; Export from Brazil, ITGOA to BRSSZ, 22 days transit; Watermelon Day; Maritime fun facts; Happy New Year' },
        { n: 11, img: [['nline/social-row3-400.webp', 4620, 400], ['nline/social-row3-490.webp', 5660, 490], ['nline/social-row3-640.webp', 7392, 640], ['nline/social-row3-800.webp', 9240, 800]], alt: 'A row of 11 NLINE social media posts: China, CNNBG to ITGOA, 35 days transit; United States, USCHI to ITGOA, 22 days transit; Mexico, ITGOA to MXATM, 23 days transit; Argentina is home to one of the busiest ports in South America; China, CNNBG to ITMIL, 36 days transit; Happy Holi; Mexico to Italy, ITMIL to MXVER; Export to Mexico, ITGOA to MXATM, 19 days transit; World Music Day; Eco-friendly shipping; Happy Diwali' },
      ], caption: 'Social media posts for NLINE' },
      { type: 'text', n: 4, h: 'Stories, told frame by frame.', p: 'Instagram stories have their own system. Each series is one long artwork cut into 9:16 frames. Shapes and lines carry the viewer from one tap to the next. Here the series drift in columns, slower than the feed, so you can see their tall format.', side: 'right' },
      { type: 'stories', speed: [150, 170, 160, 180], offset: [0.08, 0.55, 0.3, 0.9], cols: [
        { img: [['nline/stories-col1-300.webp', 300, 3315], ['nline/stories-col1-420.webp', 420, 4641], ['nline/stories-col1-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Benefits of LCL shipping, stacked: Benefits of LCL shipping, title frame; LCL, less than container load, explained; Cost-effectiveness; Import from South Korea, KRPUS to ITGOA, 35 days transit; Flexibility in cargo volume; Reduced inventory costs' },
        { img: [['nline/stories-col2-300.webp', 300, 3315], ['nline/stories-col2-420.webp', 420, 4641], ['nline/stories-col2-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Maritime fun facts, stacked: Maritime fun facts, title frame; The largest ship can store 18,000 containers; Export to the United States, ITMIL to USNYC, 15 days transit; A container ship engine has about 1,000 times more power than a family car; Germany, Japan and Greece have the biggest fleets; Around 1.5 million seafarers work in global shipping' },
        { img: [['nline/stories-col3-300.webp', 300, 3315], ['nline/stories-col3-420.webp', 420, 4641], ['nline/stories-col3-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Consolidation service benefits, stacked: Consolidation service benefits, title frame; Cost savings; Increased efficiency; Improved customer service; Import from Singapore, SGSIN to ITMIL, 21 days transit; Access to global markets' },
        { img: [['nline/stories-col4-300.webp', 300, 3315], ['nline/stories-col4-420.webp', 420, 4641], ['nline/stories-col4-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Maritime fun facts, continued, stacked: 90% of the world’s commodities travel by sea; In one year a container ship travels 75% of the way to the moon and back; Export to Egypt, ITMIL to EGALY, 4 days transit; Around a third of crews have no means of communication; Only 2% of seafarers are female; Get in touch' },
      ], caption: 'Story series: Benefits of LCL, Maritime fun facts, Consolidation service benefits' },
      { type: 'text', n: 5, h: 'Eight frames, one drawing.', p: 'Each frame in the Summer shipping tips series ends halfway through a shape. Tap through all eight and the full illustration comes together.' },
      { type: 'pano', img: NL('pano', [[1920, 424], [2880, 637], [3840, 849]]), alt: 'The eight frames of the NLINE story series Summer shipping tips joined into one continuous artwork: orange and navy shapes flow across frame edges past a box, a route pin, snowy mountains with a flag, a gear and a recycling sign, with five tips and a closing line', caption: 'Summer shipping tips, eight story frames as one artwork' },
      { type: 'image', layout: 'wide', img: NL('pano-detail', [[800, 472], [1280, 755], [1920, 1132]]), alt: 'Detail of frames three to five of Summer shipping tips: Plan your route with a box and a route pin, Be aware of peak shipping season with snowy mountains and a flag on a navy cloud, and Rely on technology with an orange gear and a load-planning note', caption: 'Frames three to five, where the navy cloud carries the series across three taps' },
      { type: 'text', n: 6, h: 'The same wave online.', p: 'The website hero took the brand into campaigns that rotate. Each one sits on the brand’s blue wave with an orange edge. They cover global freight services, new export destinations and rates for China.', side: 'right' },
      { type: 'fade', layout: 'wide', items: [
        { img: NL('web-2', [[800, 400], [1280, 640], [1600, 800]]), alt: 'NLINE website hero: Global freight solutions, with an isometric plane, container ship and truck on a blue wave' },
        { img: NL('web-1', [[800, 400], [1280, 640], [1600, 800]]), alt: 'NLINE website hero announcing new export service destinations Egypt, Jebel Ali, Hong Kong and Shanghai over a map' },
        { img: NL('web-3', [[800, 400], [1280, 640], [1600, 800]]), alt: 'NLINE website hero: EXW rates for 60 places in China, with a glowing map of China and a Get quote button' },
      ], caption: 'Website hero slides' },
    ],
    credits: 'Design by upix: brand identity, social media and Instagram story templates, and website design for NLINE. Photography inside the posts and the key visual is the client’s material and is not claimed as upix photography.',
    next: 'priority',
  },
  priority: {
    id: 'priority',
    name: 'Priority Worldwide',
    intro: 'A pallet of relief supplies and a website have little in common. For Priority Worldwide, a global freight forwarder, we designed a globe and a yellow arrow that people could recognise on both.',
    services: ['Brand identity', 'Social media', 'Web design'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A globe already moving.', p: 'Over the years, Priority Worldwide had collected several marks. upix cut them down to two parts. One is a globe drawn in a few bold strokes. The other is a yellow arrow that runs through it. The arrow is the only colour in the mark. So wherever the logo appears, the eye lands on movement.' },
      { type: 'text', n: 2, h: 'Built for the airfield.', p: 'The identity has to work on hi-vis vests, banners and pallets as well as on screens. Charcoal, one yellow and a mark with no fine detail keep it clear from far away. It reads in the rain and in a hurry. That is where Priority’s people and its Emergency Response teams really use it.', side: 'right' },
      { type: 'image', layout: 'full bleed', img: PW('team', [[1280, 512], [1440, 576], [1920, 768], [2880, 1152]]), mob: PW('team-m', [[800, 400], [1280, 640]]), alt: 'The Priority Worldwide team in high-visibility vests on a wet airfield, standing and crouching in front of a passenger aircraft engine', caption: 'The Priority Worldwide team on the airfield' },
      { type: 'image', layout: 'right', sp: true, img: PW('relief', [[800, 450], [1280, 720], [1600, 900]]), alt: 'Pallets of UNHCR relief supplies on a truck, wrapped and strapped, with a Priority Worldwide Emergency Response banner on the front pallet', caption: 'Emergency Response banner on relief cargo' },
      { type: 'text', n: 3, h: 'Every opening, its own departure.', p: 'Priority opened offices in Dubai, Montreal and Sydney. Each city got a campaign led by its airport code. upix kept the system strict: yellow arcs, the arrow and heavy headlines. The photo and the city could change, but the voice stayed the same. Here the campaigns flip like a departure board.' },
      { type: 'flap', layout: 'full', cols: [
        { items: [
          { img: PP('dxb-1'), alt: 'Instagram post: DXB open now, over the Dubai skyline at night inside a large yellow arc' },
          { img: PP('dxb-2'), alt: 'Instagram post: DXB open now, with palms and a Dubai tower behind a yellow arc and the office address' },
          { img: PP('dxb-3'), alt: 'Instagram post: DXB open now, in charcoal on yellow with cream arcs' },
        ] },
        { items: [
          { img: PP('yul-1'), alt: 'Instagram post: YUL office open, 4th of July, over the new Montreal office reception with its address' },
          { img: PP('yul-2'), alt: 'Instagram post: YUL office open, 4th of July, over the office reception with a white arc' },
          { img: PP('yul-3'), alt: 'Instagram post: Priority Worldwide continues to expand internationally, over the Montreal office inside a yellow arc' },
        ] },
        { items: [
          { img: PP('syd-1'), alt: 'Instagram post: SYD open now, over Sydney Opera House at sunset with the Australian flag map' },
          { img: PP('syd-2'), alt: 'Instagram post: SYD office now open, over the Sydney skyline with the office address' },
          { img: PP('syd-3'), alt: 'Instagram post: Come on over, we’re here, over Sydney Opera House at dusk' },
        ] },
        { items: [
          { img: PP('aus-1'), alt: 'Instagram post: Come on over, we’re here, a hand holding a boomerang over yellow and charcoal arcs' },
          { img: PP('aus-2'), alt: 'Instagram post: Australia office, now open, over a white Opera House with yellow arcs' },
          { img: PP('aus-3'), alt: 'Instagram post: Come on over, we’re here, a boomerang and the Australian flag map on yellow' },
        ] },
      ], caption: 'Office opening campaigns: Dubai, Montreal, Sydney and Australia' },
      { type: 'text', n: 4, h: 'Circles that open the frame.', p: 'The yellow circle from the brand system became the frame for Priority’s values campaign. It crops photos of the fleet and warehouses. It holds the headline and leaves plenty of white space. Here each template opens into the next through that same circle.', side: 'right' },
      { type: 'iris', layout: 'full', slots: [
        { items: [
          { img: PP('c1-1', 1), o: [8, 46], alt: 'Instagram post: Come meet us and see how our work environment matches our core values of sustainability, environmental awareness and diversity, with Priority trucks inside a yellow circle' },
          { img: PP('c1-2', 1), o: [32, 28], alt: 'Instagram post: core values of sustainability, environmental awareness and diversity, with a forklift in a warehouse inside a circle' },
          { img: PP('c1-3', 1), o: [50, 92], alt: 'Instagram post: core values of sustainability, environmental awareness and diversity, in charcoal on yellow with cream circles' },
        ] },
        { items: [
          { img: PP('c2-1'), o: [72, 22], alt: 'Instagram post: Priority’s Canadian charter team supporting the pandemic relief efforts in India, over an aircraft fuselage with a yellow circle' },
          { img: PP('c2-2'), o: [72, 20], alt: 'Instagram post: core values of sustainability, environmental awareness and diversity, a forklift driver inside a circle above a charcoal circle' },
          { img: PP('c2-3'), o: [92, 90], alt: 'Instagram post: Come meet us and see how our work environment matches our core values, on white with a yellow circle' },
        ] },
        { items: [
          { img: PP('c3-1'), o: [62, 50], alt: 'Instagram post: core values of sustainability, environmental awareness and diversity, in a white circle on yellow' },
          { img: PP('c3-2'), o: [62, 42], alt: 'Instagram post: core values in a yellow circle over a forklift driver in a warehouse' },
          { img: PP('c3-3'), o: [86, 12], alt: 'Instagram post: core values of sustainability, environmental awareness and diversity, on white with grey and yellow circles' },
        ] },
      ], caption: 'Values campaign templates' },
      { type: 'text', n: 5, h: 'Four sectors, one line.', p: 'A single yellow line runs across each photograph in the ‘Priority Worldwide makes it happen’ campaign. It connects four areas of work, from humanitarian aid and defence to aerospace and business in Africa.' },
      { type: 'grid', layout: 'full', items: [
        { img: PP('mih-1'), alt: 'Instagram post: Priority Worldwide makes it happen, #HumanitarianAid, a line drawing of a netted aid pallet with a red cross' },
        { img: PP('mih-2'), alt: 'Instagram post: Priority Worldwide makes it happen, #DefenceIndustry, a line drawing of a fighter jet' },
        { img: PP('mih-3'), alt: 'Instagram post: Priority Worldwide makes it happen, #AfricanBusiness, a line drawing of a man leading a camel' },
        { img: PP('mih-4'), alt: 'Instagram post: Priority Worldwide makes it happen, #Aerospace, a line drawing of a spacecraft engine' },
      ], caption: 'Priority Worldwide makes it happen, campaign posts' },
      { type: 'text', n: 6, h: 'Straight to the people.', p: 'The website design opens on Priority’s own people and planes, not stock images. They are framed by the angled cut that runs through the whole site. The company’s key figures sit right below.', side: 'right' },
      { type: 'image', layout: 'wide', img: PW('web', [[800, 538], [1280, 860], [1920, 1290]]), alt: 'Priority Worldwide homepage design: Welcome to Priority Worldwide above a photograph of a staff member in an Emergency Response vest beside an aircraft at sunset, with four key figures below', caption: 'Homepage design' },
    ],
    credits: 'Design by upix: brand identity and logo system, social media campaigns and website design for Priority Worldwide. The photographs of the team and the relief cargo, and the photographs used inside the posts, are the client’s material and are not claimed as upix photography. The website is shown as upix’s design.',
    next: 'rentimo',
  },
  rentimo: {
    id: 'rentimo',
    name: 'Rentimo',
    intro: 'Rentimo helps holiday rental hosts manage bookings, prices and availability across multiple channels. We designed the brand, website and app they use to run their properties.',
    services: ['Brand identity', 'Web design', 'App design', 'Development'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Every property in its own orbit.', p: 'A host on Rentimo manages many homes at once. The mark turns that into a picture: six small houses circling a shared centre, one of them in red. As the ring turns into place, the system around it is set out, a confident red, a deep ink and three blues that carry the product from the logo to the last chart.' },
      { type: 'vector', layout: 'full', ring: true, svg: RT_BRAND.d, w: RT_BRAND.w, mob: RT_BRAND.m, mw: RT_BRAND.mw, alt: 'The Rentimo logo, a ring of six house shapes with one in red beside the wordmark Rentimo, above a band of the five brand colours: red, ink, blue, indigo and light blue', caption: 'Logo and colour palette' },
      { type: 'image', layout: 'wide', sp: true, img: RT('office', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'A bright office with the Rentimo logo mounted on a white wall above a long desk and chairs', caption: 'Office branding' },
      { type: 'text', n: 2, h: 'A friendlier way in.', p: 'Pricing and channel software can feel cold. The presentation used two drawings to explain the product in human terms. In one, a host pins homes on a map. In the other, a calendar shows demand, occupancy and price side by side. As the page scrolls, they move gently at different depths.', side: 'right' },
      { type: 'comp', layout: 'full', w: [1920, 1500], bg: '#fff', blend: true, layers: [
        { img: RT('ill-map', [[620, 406], [1240, 813]]), x: 110, y: 90, w: 1116, par: -24, alt: 'Illustration: a person standing beside a large map, placing location pins on rental properties, with price and percentile cards' },
        { img: RT('ill-cal', [[640, 420], [1280, 839]]), x: 812, y: 756, w: 998, par: 24, mw: 92, ml: 8, mt: -6, alt: 'Illustration: a calendar of price cards marked aggressive, demand and occupancy, beside a percentile chart' },
      ], caption: 'Presentation illustrations' },
      { type: 'text', n: 3, h: 'One calendar for every channel.', p: 'Rentimo’s Channel Manager lets a host post, sync and edit listings on several booking sites at once. upix gave the feature its own page. It has a short text and a drawing of the host, calm at the centre of all the channels. Three key benefits then lead to a demo request.' },
      { type: 'comp', layout: 'full bleed', w: [1920, 1800], layers: [
        { img: RT('web-photo', [[1280, 853], [1920, 1280], [2880, 1920]]), x: 0, y: 0, w: 1920, alt: 'Two travellers with suitcases walking through a bright modern hall' },
        { img: RT('web-page', [[800, 638], [1344, 1072], [1920, 1532]]), x: 408, y: 760, w: 1104, par: -40, shadow: true, mw: 88, ml: 6, mt: -18, alt: 'Rentimo Channel Manager page design: the headline Channel Manager beside an illustration of a host sitting calmly inside a ring of connected channels, key benefits and a Request Free Demo button' },
      ], caption: 'Channel Manager page design, with presentation photography' },
      { type: 'text', n: 4, h: 'The whole operation on one screen.', p: 'The dashboard, calendars, bookings, competition maps and analytics were designed as one family of screens. They share one grid, one green for actions and the same quiet greys. Side by side, they read as one product, not a set of tools.', side: 'right' },
      { type: 'drift', img: RT('app', [[1280, 943], [1920, 1415], [2880, 2122]]), mob: RT('app-m', [[800, 727], [1320, 1200]]), alt: 'Rentimo application screens in perspective: the revenue dashboard, a booking calendar, the competition map, the dynamic pricing calendar and an analytics chart', caption: 'Application screens' },
      { type: 'text', n: 5, h: 'Which number matters first?', p: 'On the dashboard, we gave the key figure the most space and grouped related numbers beside it. The same hierarchy guides the charts and property forms.' },
      { type: 'comp', layout: 'full', w: [1920, 1063], bg: '#EEF0F4', stagger: true, layers: [
        { img: RT('ui-a', [[1000, 813], [2000, 1626]]), x: 90, y: 90, w: 1000, alt: 'Rentimo dashboard detail: revenue for the last 30 days on a dark panel, a monthly revenue and occupancy bar chart, and a table of arrivals in the next 7 days' },
        { img: RT('ui-b', [[710, 409], [1420, 818]]), x: 1120, y: 90, w: 710, alt: 'Rentimo metrics chart: total revenue, number of bookings, average daily rate and occupancy rate plotted over five days' },
        { img: RT('ui-c', [[710, 444], [1420, 888]]), x: 1120, y: 529, w: 710, alt: 'Rentimo property details form: name, city and neighbourhood, max guests, beds, rooms and bathrooms, and a list of amenities' },
      ], caption: 'Interface details: dashboard, metrics and property' },
      { type: 'text', n: 6, h: 'Pricing that follows demand.', p: 'Dynamic pricing suggests a nightly rate. It is based on demand, occupancy and the competition. The host decides how aggressive the strategy should be. The pricing calendar shows the result day by day, so each suggested price is clear at a glance.', side: 'right' },
      { type: 'image', layout: 'full bleed', settle: true, img: RT('laptop', [[1280, 867], [1920, 1300]]), mob: RT('laptop-m', [[960, 1180]]), alt: 'Laptop showing the Rentimo dynamic pricing calendar for April 2020, with demand high, occupancy 65 percent and suggested nightly prices', caption: 'Dynamic pricing' },
    ],
    credits: 'Design by upix: brand identity, website design and application design for Rentimo. The office scene, laptop and application layouts are presentation renders; the 3D key visual, photography and illustrations are presentation imagery and are not claimed as upix photography or illustration. The website and application are shown as designed.',
    next: 'caapa',
  },
  caapa: {
    id: 'caapa',
    name: 'CAAPA',
    intro: 'A parcel, the letter C and an arrow form the CAAPA symbol. We designed the identity and website for a logistics company that handles everything from warehousing and customs to last-mile delivery.',
    services: ['Brand identity', 'Web design', 'Development'],
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A parcel, a letter and a direction.', p: 'The CAAPA symbol is drawn from three simple ideas. The first is the hexagon of a parcel seen in perspective. The second is the letter C cut into it. The third is a freight arrow pointing forward. They share one grid, so the mark reads as a box, a letter and a movement at once. Scroll to watch it build.' },
      { type: 'construct', steps: ['Three ideas: a parcel, the letter C and a freight arrow', 'One grid: the parcel sets the hexagon, the C is cut into it, the arrow points forward', 'Two colours: orange planes for the C, deep teal for the arrow', 'The lockup: the symbol beside the CAAPA wordmark'], alt: 'The CAAPA logo assembling: the outlines of a parcel, the letter C and an arrow move onto one hexagonal grid, fill with orange and teal, and become the CAAPA logo with the line Professional Fulfilment Service', caption: 'Logo construction' },
      { type: 'text', n: 2, h: 'From the facade to the business card.', p: 'Orange planes and one deep teal work at every size. They hold up on a lit sign over a warehouse entrance and on letterheads, envelopes and cards. The symbol is used large and cropped where there is room. Where there is not, it is small and precise.', side: 'right' },
      { type: 'image', layout: 'wide', sp: true, img: CP_('brand', [[1280, 733], [1920, 1100]]), alt: 'CAAPA signage on a building facade above a glass entrance, beside CAAPA letterhead, envelope and business cards on dark grey', caption: 'Facade signage and stationery' },
      { type: 'image', layout: 'full bleed', settle: true, img: CP_('trucks', [[1280, 853], [1440, 960], [1920, 1280]]), alt: 'Two white CAAPA trucks with the orange and teal logo on their trailers, parked at warehouse loading docks, seen from above', caption: 'Fleet livery' },
      { type: 'text', n: 3, h: 'The fulfilment chain in one line.', p: 'We drew the warehouse and the port in the same fine line, from the forklift between the racks to the cranes above the containers.' },
      { type: 'comp', layout: 'full', w: [1920, 1600], bg: '#F4F6F6', layers: [
        { img: CP_('ill', [[2400, 1162], [3200, 1549]]), crop: [1600, 0, 1600, 1549], x: 880, y: 100, w: 1100, par: 24, mw: 94, ml: 6, alt: 'Line illustration: a container port with a crane lifting a container, stacked containers, a warehouse and two trucks at the loading bay' },
        { img: CP_('ill', [[2400, 1162], [3200, 1549]]), crop: [0, 0, 1600, 1522], x: -60, y: 420, w: 1160, par: -24, mw: 94, ml: 0, mt: -8, alt: 'Line illustration: a support agent with a headset in front of warehouse racking with parcels, beside a forklift' },
      ], caption: 'Website illustrations' },
      { type: 'text', n: 4, h: 'A homepage that maps the network.', p: 'The homepage opens on the same routes that run through the logo. Then it follows the business down the page: the global network, fulfilment and contract logistics. Deep teal carries the brand. Orange is kept for routes, places and actions.', side: 'right' },
      { type: 'screen', bg: 'linear-gradient(180deg,#0A2329 0%,#123842 100%)', stage: [1920, 1400],
        strands: { box: [700, -690, 940, 870], x: 497.5, y: -191.3, w: 582.8, paths: CP_STRANDS },
        lap: { img: CP_('laptop', [[1920, 1113]]), x: 210, y: 330, w: 1500, alt: 'Laptop' },
        win: [422.27, 364.42, 1060.85, 742.70],
        page: { img: CP_('web-home', [[800, 4037], [1440, 7267]]), alt: 'CAAPA homepage design: Full potential of global businesses over a dark teal hero with the symbol and routes, a world map of locations, fulfilment with pick, pack, label and ship, and contract logistics' },
        stops: [0, 609, 1940, 4035],
        caption: 'Homepage design, scrolling inside the original laptop presentation' },
      { type: 'text', n: 5, h: 'Inner pages with room to breathe.', p: 'Contract logistics, last mile delivery and trucking share one template. A photo header is cut by a white panel. A short statement comes next. Then icons, galleries and proof follow in a calm rhythm. Orange appears only where the visitor can act.' },
      { type: 'comp', layout: 'full', w: [1920, 2440], bg: '#123842', layers: [
        { img: CP_('inner', [[1200, 3632], [1440, 4358]]), crop: [0, 0, 1440, 1440], x: 80, y: 100, w: 1080, shadow: true, alt: 'CAAPA Contract Logistics page design: a warehouse photograph with two workers behind the heading, a row of service icons, worldwide coverage, and receiving and shipment galleries' },
        { img: CP_('inner', [[1200, 3632], [1440, 4358]]), crop: [0, 1440, 1440, 1578], x: 1200, y: 300, w: 660, par: -40, shadow: true, alt: 'CAAPA Last Mile Delivery page design: a courier handing a CAAPA parcel to a customer, an introduction, and a global coverage band with regions and service icons' },
        { img: CP_('inner', [[1200, 3632], [1440, 4358]]), crop: [0, 3018, 1440, 1340], x: 680, y: 1260, w: 1160, par: -20, shadow: true, alt: 'CAAPA Trucking Solutions page design: a truck on a motorway at sunset behind the heading, an introduction beside the symbol and routes, and a gallery of trucks cut by orange shapes' },
      ], caption: 'Inner page designs: Contract Logistics, Last Mile Delivery, Trucking Solutions' },
      { type: 'text', n: 6, h: 'The same rhythm on a phone.', p: 'On mobile, the pages keep their order and their accents. Headers still use photos, and services become a row you can swipe. The teal coverage band still closes each page. The three screens scroll one after another.', side: 'right' },
      { type: 'phones', stage: [1920, 1180], mstage: [1000, 1840], pw: 360, mpw: 380, sprite: CP_('phones', [[720, 1450], [1080, 2175]]), phones: [
        { col: 0, h: 2175, x: 300, y: 170, mx: 40, my: 40, alt: 'CAAPA Customs page on mobile: We make customs easy for global trade, clearance services and a teal band with export clearance details' },
        { col: 1, h: 1810, x: 780, y: 90, mx: 580, my: 520, alt: 'CAAPA Last Mile Delivery page on mobile: introduction and a global coverage band with regions and delivery services' },
        { col: 2, h: 1775, x: 1260, y: 250, mx: 40, my: 980, alt: 'CAAPA Contract Logistics page on mobile: introduction, service icons, worldwide coverage and receiving and shipment galleries' },
      ], caption: 'Mobile page designs: Customs, Last Mile Delivery, Contract Logistics' },
    ],
    credits: 'Design by upix: brand identity and logo, brand applications and website design for CAAPA. The facade, stationery, fleet and laptop scenes are presentation mockups; the photographs inside the website pages are the client’s material and are not claimed as upix photography. The website is shown as designed.',
    next: 'minglo',
  },
};
// Studio page, Our Process (07 §A24): each photograph is shown only as the studio's 1-bit Bayer dither (drawBitmap in
// main.js), drawn from a small greyscale file. Images: see ASSETS.md.
export const process = [
  { title: 'Research', text: 'We ask who will use the product, what they need to do and where they get stuck.', img: F('studio', 'process-research-mono', [[480, 636]]) },
  { title: 'Design', text: 'We sketch the steps, refine the layout and work out how each screen should respond.', img: F('studio', 'process-design-mono', [[480, 636]]) },
  { title: 'Development', text: 'We build the site, test it on different screen sizes and get it ready for launch.', img: F('studio', 'process-development-mono', [[480, 636]]) },
];

export const capabilities = [
  { title: 'Web design', text: 'We design websites around what visitors need to find and what the business needs them to do. Structure comes first, then type, images and motion.', items: ['Site structure and content planning', 'Page design and responsive layouts', 'Motion and interaction direction', 'Design systems for growing sites'] },
  { title: 'Web development', text: 'We build fast, accessible websites and connect them to the tools your team uses to manage content.', items: ['Front-end development', 'CMS setup and integrations', 'Performance and accessibility', 'Launch and handover'] },
  { title: 'UI/UX design', text: 'We design how people move through an app, from their first sign-in to fixing a mistake.', items: ['User flows', 'Wireframes and prototypes', 'UI for web platforms and mobile apps', 'Component libraries'] },
  { title: 'Branding', text: 'Brand identities that stay easy to spot, from the app icon to a trade show stand.', items: ['Logo and visual identity', 'Typography and colour systems', 'Brand guidelines', 'Brand applications'] },
  { title: 'Graphic design', text: 'We adapt your visual identity for print, presentations, campaigns and events.', items: ['Presentations and sales material', 'Social media templates', 'Print and event material', 'Icons and graphic elements'] },
  { title: 'Website maintenance', text: 'Care after launch, so the site stays secure, quick and up to date.', items: ['Updates and security monitoring', 'Content changes and new pages', 'Performance checks', 'Ongoing design and development support'] },
];
