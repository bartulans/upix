// Content data. Sources and rights status: see ASSETS.md
import { PW_BRAND } from './pw-brand.js';
import { RT_BRAND } from './rt-brand.js';
import { AE_WORD, AE_WORD_M } from './ae-brand.js';
// Homepage Selected Work: the five projects shown, in this order (all projects stay on the Work page).
export const homeOrder = ['nline', 'equation', 'evol', 'minglo', 'nap'];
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
  "case": "#/work/minglo",
  "ratio": "3/4",
  "img": [
   [
    "minglo/card-port-900.webp",
    900,
    1200
   ],
   [
    "minglo/card-port-1200.webp",
    1200,
    1600
   ]
  ],
  "sizes": "(max-width:820px) 78vw, 34vw",
  "alt": "Minglo key visual: a B2B meeting area sign at a busy event, framed in a rounded hexagon above the white minglo wordmark on deep violet"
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
  "case": "#/work/rentimo",
  "ratio": "4/5",
  "img": [
   [
    "rentimo/card-home-480.webp",
    480,
    600
   ],
   [
    "rentimo/card-home-960.webp",
    960,
    1200
   ]
  ],
  "sizes": "(max-width:820px) 78vw, 25vw",
  "alt": "Rentimo key visual: a red sphere resting on a ledge inside the outline of a house, in soft white light"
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
  "case": "#/work/evol",
  "ratio": "4/5",
  "img": [
   [
    "evol/card-home-480.webp",
    480,
    600
   ],
   [
    "evol/card-home-960.webp",
    960,
    1200
   ]
  ],
  "sizes": "(max-width:820px) 86vw, 34vw",
  "alt": "The Evol. winged bull in yellow, shown whole, standing on the brand's purple cube pattern"
 },
 {
  "id": "naviroc",
  "name": "NAVIROC",
  "sector": "Ocean freight, Morocco",
  "tags": [
   "Branding"
  ],
  "url": null,
  "ratio": "3/2",
  "img": [
   [
    "work-naviroc-800.webp",
    800,
    534
   ],
   [
    "work-naviroc-1600.webp",
    1600,
    1067
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 42vw",
  "alt": "Shipping container carrying the NAVIROC wordmark and triangle pattern"
 },
 {
  "id": "oceanx",
  "name": "OceanX",
  "sector": "Global seafreight network",
  "tags": [
   "Branding",
   "Web design"
  ],
  "url": null,
  "case": "#/work/oceanx",
  "ratio": "4/3",
  "img": [
   [
    "oceanx/card-home-800.webp",
    800,
    600
   ],
   [
    "oceanx/card-home-1280.webp",
    1280,
    960
   ]
  ],
  "sizes": "(max-width:820px) 78vw, 34vw",
  "alt": "White OceanX arrows climbing diagonally towards a large arrow pointing up and right on deep ocean blue, with the white OceanX logo"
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
  "case": "#/work/caapa",
  "ratio": "3/2",
  "img": [
   [
    "caapa/card-home-1500.webp",
    1500,
    1000
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 58vw",
  "alt": "The CAAPA symbol at monumental scale on deep teal: an orange C and a teal arrow, with orange routes running through it down to locations on a world map"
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
  "case": "#/work/own",
  "ratio": "4/5",
  "img": [
   [
    "own/card-port-480.webp",
    480,
    600
   ],
   [
    "own/card-port-960.webp",
    960,
    1200
   ]
  ],
  "sizes": "(max-width:820px) 78vw, 34vw",
  "alt": "The white own. wordmark on black above a giant green dot with a halftone edge"
 },
 {
  "id": "nordix",
  "name": "Nordix",
  "sector": "Cross-border eCommerce forum",
  "tags": [
   "Branding",
   "Campaigns",
   "Event design"
  ],
  "url": null,
  "case": "#/work/nordix",
  "ratio": "16/10",
  "img": [
   [
    "nordix/card-wide-800.webp",
    800,
    500
   ],
   [
    "nordix/card-wide-1280.webp",
    1280,
    800
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 42vw",
  "alt": "The Nordix Cross-Border Forum wordmark on a pale diagonal grid above four cut colour modules in navy, blue, red and yellow"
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
  "case": "#/work/nettvia",
  "ratio": "16/10",
  "img": [
   [
    "nettvia/card-wide-800.webp",
    800,
    500
   ],
   [
    "nettvia/card-wide-1280.webp",
    1280,
    800
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 50vw",
  "alt": "The dark Nettvia homepage design, One network. One settlement., beside a large blue link from the identity"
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
  "case": "#/work/equation",
  "ratio": "2/3",
  "img": [
   [
    "equation/card-home-640.webp",
    640,
    960
   ],
   [
    "equation/card-home-960.webp",
    960,
    1440
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 34vw",
  "alt": "A retail window photographed through an arch, a copper and leather robot among tailored jackets, with the white Equation badge below on deep navy"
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
  "case": "#/work/aero",
  "ratio": "4/3",
  "img": [
   [
    "aero/card-land-800.webp",
    800,
    600
   ],
   [
    "aero/card-land-1200.webp",
    1200,
    900
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 58vw",
  "alt": "The AERO pattern: a mint wing module and teal triangles on a lattice of rounded hexagons, cut diagonally between white and dark grey"
 },
 {
  "id": "napprive",
  "name": "NAP Privé",
  "sector": "Private members community",
  "tags": [
   "Web design",
   "Brand applications"
  ],
  "url": null,
  "case": "#/work/napprive",
  "ratio": "3/4",
  "img": [
   [
    "napprive/card-home-640.webp",
    640,
    853
   ],
   [
    "napprive/card-home-960.webp",
    960,
    1280
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 30vw",
  "alt": "The white NAP Privé logo over a calm evening sky above a bay with yachts, palms and a hotel pool"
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
  "case": "#/work/acs",
  "ratio": "4/5",
  "img": [
   [
    "acs/card-home-640.webp",
    640,
    800
   ],
   [
    "acs/card-home-960.webp",
    960,
    1200
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 40vw",
  "alt": "The white ACS wordmark above a monumental white symbol of connected dots on a raspberry red field with a tone-on-tone circle pattern"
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
  "case": "#/work/nap",
  "ratio": "1/1",
  "img": [
   [
    "nap/card-home-800.webp",
    800,
    800
   ],
   [
    "nap/card-home-1280.webp",
    1280,
    1280
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 48vw",
  "alt": "A jet engine seen head-on, framed by three concentric six-segment hexagonal rings in the Neutral Air Partner colours, with the multicoloured logo above and the DISCOVER NAP wordmark below"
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
  "case": "#/work/rechocolize",
  "ratio": "3/2",
  "img": [
   [
    "rechocolize/card-home-960.webp",
    960,
    640
   ],
   [
    "rechocolize/card-home-1440.webp",
    1440,
    960
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 55vw",
  "alt": "The six reChocolize flavour swirls as circles on warm cream: Dark Orange, Wild Cherry, Hazelnut, Stevia, Dark and the gold White Vanilla scribble, several cut by the frame edge"
 },
 {
  "id": "turkombi",
  "name": "Turkombi",
  "sector": "Freight forwarding",
  "tags": [
   "Brand identity"
  ],
  "url": null,
  "case": "#/work/turkombi",
  "ratio": "4/5",
  "img": [
   [
    "turkombi/card-home-480.webp",
    480,
    600
   ],
   [
    "turkombi/card-home-960.webp",
    960,
    1200
   ]
  ],
  "sizes": "(max-width:820px) 92vw, 40vw",
  "alt": "The Turkombi symbol, an elongated bear in brand green, split across two lines on dark ink: the body and rear leaving the frame at the top, the head and front legs entering it below"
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
  "case": "#/work/nline",
  "ratio": "3/2",
  "img": [
   ["nline/card-home-480.webp", 480, 320],
   ["nline/card-home-960.webp", 960, 640],
   ["nline/card-home-1440.webp", 1440, 960]
  ],
  "sizes": "(max-width:820px) 92vw, 55vw",
  "alt": "NLINE key art: rounded diagonal bars in orange, light blue and navy cross a deep blue gradient, the nearest sharp and the farthest softly blurred"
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
  "case": "#/work/priority",
  "ratio": "3/2",
  "img": [
   ["priority/card-home-480.webp", 480, 320],
   ["priority/card-home-960.webp", 960, 640],
   ["priority/card-home-1231.webp", 1231, 821]
  ],
  "sizes": "(max-width:820px) 92vw, 47vw",
  "alt": "Priority Worldwide business cards floating on charcoal: yellow cards with the charcoal globe-and-arrow logo, a black card and a grey card with the white logo"
 }
];
// Montage order pairs related frames; hold = ms on screen before a hard cut.

// Work page (desktop): one cover per project on a 3840x2100 tile that repeats seamlessly in every direction.
// Curated as one collection: graphic covers first, light, dark and photographic covers spread so no two similar
// covers touch (also across the tile edges). shape: p = portrait 380x507, l = landscape 500x375.
export const workTile = [3840, 2100];
export const workSlots = [
 { id: 'nettvia', x: 132, y: 59, shape: 'p', img: [['nettvia/card-port-480.webp', 480], ['nettvia/card-port-960.webp', 960]] },
 { id: 'rechocolize', x: 715, y: 206, shape: 'l', img: [['rechocolize/card-land-800.webp', 800], ['rechocolize/card-land-1280.webp', 1280]] },
 { id: 'rentimo', x: 1342, y: 49, shape: 'p', img: [['rentimo/card-port-480.webp', 480], ['rentimo/card-port-900.webp', 900]] },
 { id: 'nap', x: 2004, y: 64, shape: 'l', img: [['nap/card-land-800.webp', 800], ['nap/card-land-1280.webp', 1280]] },
 { id: 'napprive', x: 2703, y: 114, shape: 'p', img: [['napprive/card-port-480.webp', 480], ['napprive/card-port-960.webp', 960]] },
 { id: 'turkombi', x: 3253, y: 272, shape: 'l', img: [['turkombi/card-land-800.webp', 800], ['turkombi/card-land-1280.webp', 1280]] },
 { id: 'oceanx', x: 295, y: 794, shape: 'l', img: [['oceanx/card-land-800.webp', 800], ['oceanx/card-land-1280.webp', 1280]] },
 { id: 'minglo', x: 912, y: 751, shape: 'p', img: [['minglo/card-port-480.webp', 480], ['minglo/card-port-900.webp', 900], ['minglo/card-port-1200.webp', 1200]] },
 { id: 'equation', x: 1570, y: 847, shape: 'l', img: [['equation/card-land-800.webp', 800], ['equation/card-land-1280.webp', 1280]] },
 { id: 'nline', x: 2200, y: 770, shape: 'p', img: [['nline/card-port-480.webp', 480], ['nline/card-port-810.webp', 810]] },
 { id: 'priority', x: 2828, y: 881, shape: 'l', img: [['priority/card-land-800.webp', 800], ['priority/card-land-1095.webp', 1095]] },
 { id: 'acs', x: 3571, y: 747, shape: 'p', img: [['acs/card-port-480.webp', 480], ['acs/card-port-960.webp', 960]] },
 { id: 'nordix', x: 620, y: 1455, shape: 'p', img: [['nordix/card-port-480.webp', 480], ['nordix/card-port-960.webp', 960]] },
 { id: 'own', x: 1130, y: 1601, shape: 'l', img: [['own/card-land-800.webp', 800], ['own/card-land-1280.webp', 1280]] },
 { id: 'evol', x: 1916, y: 1514, shape: 'p', img: [['evol/card-port-480.webp', 480], ['evol/card-port-900.webp', 900]] },
 { id: 'naviroc', x: 2399, y: 1587, shape: 'l', img: [['work-naviroc-800.webp', 800], ['work-naviroc-1600.webp', 1600]] },
 { id: 'caapa', x: 3185, y: 1490, shape: 'p', img: [['caapa/card-port-900.webp', 900]] },
 { id: 'aero', x: 3679, y: 1496, shape: 'l', img: [['aero/card-land-800.webp', 800], ['aero/card-land-1200.webp', 1200]] },
];
// Work page list (tablet and mobile): one entry per project, Selected Work first, then the Work page order.
export const workList = [
 { id: 'nline',   img: [['nline/card-port-480.webp', 480], ['nline/card-port-810.webp', 810]] },
 { id: 'equation', img: [['equation/card-port-480.webp', 480], ['equation/card-port-960.webp', 960]] },
 { id: 'acs',     img: [['acs/card-port-480.webp', 480], ['acs/card-port-960.webp', 960]] },
 { id: 'minglo',  img: [['minglo/card-port-480.webp', 480], ['minglo/card-port-900.webp', 900], ['minglo/card-port-1200.webp', 1200]] },
 { id: 'caapa',   img: [['caapa/card-port-900.webp', 900]] },
 { id: 'nettvia', img: [['nettvia/card-port-480.webp', 480], ['nettvia/card-port-960.webp', 960]] },
 { id: 'rechocolize', img: [['rechocolize/card-port-480.webp', 480], ['rechocolize/card-port-960.webp', 960]] },
 { id: 'rentimo', img: [['rentimo/card-port-480.webp', 480], ['rentimo/card-port-900.webp', 900]] },
 { id: 'nap',     img: [['nap/card-port-480.webp', 480], ['nap/card-port-960.webp', 960]] },
 { id: 'napprive', img: [['napprive/card-port-480.webp', 480], ['napprive/card-port-960.webp', 960]] },
 { id: 'turkombi', img: [['turkombi/card-port-480.webp', 480], ['turkombi/card-port-960.webp', 960]] },
 { id: 'oceanx',  img: [['oceanx/card-port-480.webp', 480], ['oceanx/card-port-960.webp', 960]] },
 { id: 'priority', img: [['priority/card-port-480.webp', 480], ['priority/card-port-616.webp', 616]] },
 { id: 'nordix',  img: [['nordix/card-port-480.webp', 480], ['nordix/card-port-960.webp', 960]] },
 { id: 'own',     img: [['own/card-port-480.webp', 480], ['own/card-port-960.webp', 960]] },
 { id: 'evol',    img: [['evol/card-port-480.webp', 480], ['evol/card-port-900.webp', 900]] },
 { id: 'naviroc', img: [['hero-naviroc-480.webp', 480], ['hero-naviroc-757.webp', 757]] },
 { id: 'aero',    img: [['aero/card-port-480.webp', 480], ['aero/card-port-900.webp', 900]] },
];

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
// one post: 720 wide everywhere, 1080 where the slot is large enough to need it
const CP_ = (n, ws) => ws.map(([w, h]) => [`caapa/${n}-${w}.webp`, w, h]);
// route strands of the CAAPA hero (Figma 125:571, Vector 2-5): [x, y, path]
const CP_STRANDS = [[718.24, -670.68, "M 0 0 C 10.15 96.34 98.2 303.14 369.17 359.56 C 640.15 415.97 709.32 702.19 710.03 838.25"], [949.58, -672.81, "M 0 0 C 10.15 96.34 37.2 199.01 293.31 303.99 C 551.36 409.78 485.46 703.8 486.18 839.86"], [1172.9, -669.61, "M 0 0 C 17.1 182.72 147.39 160.79 280.49 273.01 C 413.59 385.23 270.69 700.59 271.4 836.65"], [1452.84, -667.47, "M 1.6 0 C 11.76 96.34 123.3 111.25 161.88 281.02 C 207.29 480.83 -0.71 698.45 0 834.51"]];
const RT = (n, ws) => ws.map(([w, h]) => [`rentimo/${n}-${w}.webp`, w, h]);
const PP = (n, big) => PW(n, big ? [[720, 787], [1080, 1180]] : [[720, 787]]);
const O = (n, ws) => ws.map(([w, h]) => [`own/${n}-${w}.webp`, w, h]);
export const caseStudies = {
  minglo: {
    id: 'minglo',
    name: 'Minglo',
    title: 'Minglo — UPIX',
    intro: 'An event networking platform designed and developed end to end by UPIX: matchmaking, 1:1 meeting scheduling and event management for conferences, trade shows and B2B events.',
    services: ['Product design', 'Web platform', 'iOS & Android', 'Website'],
    cover: { img: M('cover', [[480, 800], [960, 1600]]), alt: 'Minglo wordmark under a hexagon-framed photo of a busy event floor with a B2B Meeting Area sign' },
    live: 'https://minglo.app/',
    blocks: [
      { type: 'text', n: 1, h: 'Networking, scheduled.', p: 'Minglo matches attendees by interests, objectives and availability, then books the meeting: time, table and both calendars. UPIX designed and built the whole ecosystem, from the organiser web app and the attendee app for iOS and Android to the marketing website.' },
      { type: 'image', layout: 'wide', img: M('overview', [[800, 600], [1280, 960], [1600, 1200]]), alt: 'Minglo organiser calendar on a lavender panel beside the attendee participant list on the brand violet-to-pink gradient', caption: 'Organiser web app and attendee app' },
      { type: 'statement', text: 'One engine for the whole event: who should meet, when they are both free, and which table they will sit at.' },
      { type: 'text', n: 2, h: 'Ink, violet and a hexagon.', p: "Minglo's identity runs from the app icon to the event floor: a hexagon mark that doubles as a photo window, Space Grotesk for voice, and a product palette where green and amber only ever mean availability.", side: 'right' },
      { type: 'image', layout: 'full', img: M('brand', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Minglo brand system: primary lockup on ink, cropped hexagon mark, social tile, type specimen and colour palette' },
      { type: 'text', n: 3, h: 'A website built to convert.', p: 'The marketing site sells a complex B2B product in one scroll: a gradient hero that puts the attendee app in hand, feature cards that each open into a dedicated page, and a dark, hexagon-led system for the deep-dive pages.' },
      { type: 'image', layout: 'right', img: M('website', [[800, 449], [1280, 719], [1920, 1078], [2760, 1550]]), alt: 'Live minglo.app homepage hero: The Networking Platform for Conferences, Trade Shows and B2B Events, with the attendee app on a phone held in hand' },
      { type: 'text', n: 4, h: 'Behind every meeting.', p: 'Organisers and attendees work in the same web app, seen through different permissions. Three moments carry the product: read the event, match two calendars, hold the meeting.', side: 'right' },
      { type: 'image', layout: 'full', img: M('platform', [[800, 396], [1280, 633], [1920, 950]]), alt: 'Minglo web app: event analytics overview, two calendars matched side by side, a video meeting and a meeting invitation' },
      { type: 'text', n: 5, h: 'Find. Pick a slot. Meet.', p: "The attendee app turns a crowded floor into a short list: browse who is there, compare their free slots with yours, and lock the meeting, time and table, in a couple of taps." },
      { type: 'image', layout: 'left', img: M('mobile', [[800, 548], [1280, 877], [1650, 1130]]), alt: 'Three screens of the live Minglo attendee app: participant list, two calendars matched side by side, and a meeting confirmation with time and table' },
      { type: 'text', n: 6, h: 'Small parts, strict rules.', p: 'Every state reads at a glance. Colour is reserved for availability, labels say exactly what will happen, and the matchmaking explains itself instead of hiding behind an algorithm.', side: 'right' },
      { type: 'image', layout: 'right', img: M('details', [[800, 388], [1280, 621], [1910, 926]]), alt: 'Minglo interface details: time slots, action buttons, a preferences tooltip and a sponsor participant row' },
      { type: 'text', n: 7, h: 'Their brand on the door.', p: 'Each event runs Minglo under its own identity. Logo, banner, colours and sponsors swap in, while the matching and scheduling engine underneath stays the same. One screen, three live brands.' },
      { type: 'image', layout: 'full', img: M('whitelabel', [[800, 400], [1280, 640], [1920, 960]]), alt: 'The same Minglo participants screen shown under three different event brands' },
    ],
    credits: 'Design and development by UPIX: product design, organiser web platform, attendee apps for iOS and Android, and the marketing website.',
    next: 'evol',
  },
  evol: {
    id: 'evol',
    name: 'Evol.',
    title: 'Evol. — UPIX',
    intro: 'A complete identity and web presence for Evol., a Dubai-based international freight forwarding and supply-chain company. UPIX designed the brand, its graphic system and every version of evolcargo.com, and built the site.',
    services: ['Brand identity', 'Graphic design', 'Web design', 'Development'],
    coverNative: true, coverBg: '#8D225C',
    cover: { img: E('cover', [[480, 800], [960, 1600]]), alt: 'The whole yellow winged bull of the Evol. mark on burgundy, standing on a field of tonal burgundy cubes' },
    live: 'https://evolcargo.com/',
    blocks: [
      { type: 'text', n: 1, h: 'Freight, in two colours.', p: 'Evol. moves cargo by air, ocean and road, and handles customs, warehousing and project cargo. UPIX built the brand from the mark up: a winged bull in a burgundy box, a confident yellow, and a wordmark that ends in a full stop.' },
      { type: 'image', layout: 'full', img: E('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Evol. logo system: burgundy box with the yellow winged bull and wordmark on yellow, the white lockup on burgundy, the mark on black and the wordmark on white', caption: 'Logo system' },
      { type: 'statement', text: 'Burgundy, yellow and a stack of cubes: one system from a business card to a cargo van.' },
      { type: 'text', n: 2, h: 'Built from cubes.', p: 'The pattern turns the shipping box into a graphic language. Isometric cubes become line patterns, tonal surfaces and multicolour clusters, so every layout has structure even without a photo.', side: 'right' },
      { type: 'image', layout: 'right', img: E('pattern', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Evol. pattern: yellow isometric line cubes beside a cluster of burgundy, yellow and black cubes on white' },
      { type: 'text', n: 3, h: 'Every photo in the palette.', p: 'Photography is set in a duotone of the two brand colours, so aviation, airport and cargo images from different sources read as one Evol. voice.' },
      { type: 'image', layout: 'wide', img: E('photography', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Brand photography in duotone: a private jet in burgundy, and air cargo pallets being loaded in yellow', caption: 'Photography treatment' },
      { type: 'text', n: 4, h: 'A feed with a system.', p: 'Event announcements, greetings, service launches and route maps share one social toolkit: yellow and burgundy panels, the cube as a frame for photography, and the lockup always in the same place.', side: 'right' },
      { type: 'image', layout: 'full', img: E('social', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Seven Evol. social posts on burgundy: a trade fair stand, Evol.Lux fine art handling, a Ramadan greeting, an East Africa route map, a golf event, a sales meeting and a sponsorship announcement' },
      { type: 'text', n: 5, h: 'A site that keeps evolving.', p: 'UPIX designed and developed evolcargo.com and keeps moving it forward. The current version is dark and photographic, with dedicated pages for the company, its solutions, Evol.Lux white-glove handling and Xpress.' },
      { type: 'image', layout: 'full', img: E('website', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Four pages of the current dark evolcargo.com: Who we are, Solutions, The White Gloves Experience and Xpress', caption: 'evolcargo.com, current version' },
      { type: 'text', n: 6, h: 'Where it started.', p: 'The earlier versions introduced the Cargo rEvolution line and the burgundy and yellow tiles for verticals and services, the grid the current site still builds on.', side: 'right' },
      { type: 'image', layout: 'left', img: E('evolution', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Earlier versions of evolcargo.com on yellow: two light homepages with the Cargo rEvolution headline and a later homepage with a burgundy container', caption: 'Earlier versions' },
      { type: 'text', n: 7, h: 'On the road.', p: 'The identity carries onto vehicle livery, outdoor signage and a full stationery set.' },
      { type: 'image', layout: 'full', img: E('applications', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'Evol. brand applications: a branded van under an overpass, a city light poster, van side and rear views, and a burgundy and yellow stationery set' },
    ],
    credits: 'Design and development by UPIX: brand identity, graphic design and social content, and the design and development of evolcargo.com, including its later versions.',
    next: 'own',
  },
  own: {
    id: 'own',
    name: 'Own.Solutions',
    title: 'Own.Solutions — UPIX',
    intro: 'Brand identity and digital design for Own.Solutions, a software company bringing AI into real business operations. UPIX designed the identity and its product family, the halftone graphic language, campaign graphics and the own.solutions website.',
    services: ['Brand identity', 'Campaign graphics', 'Web design'],
    cover: { img: O('cover', [[480, 800], [960, 1600]]), alt: 'The white own. wordmark on black above a giant green dot whose edge dissolves into black halftone' },
    live: 'https://own.solutions/',
    blocks: [
      { type: 'text', n: 1, h: 'Built around a full stop.', p: 'The Own.Solutions wordmark is heavy, round and ends in a full stop. The same dot names every product, Own.AI and Own.Assistant, and returns on the website as a green highlight behind a single word.' },
      { type: 'image', layout: 'full', img: O('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The stacked Own.Solutions logo beside the Own.Solutions, Own.AI and Own.Assistant lockups, with green, slate and black colour dots and the letters Aa', caption: 'Own.Solutions, Own.AI and Own.Assistant' },
      { type: 'text', n: 2, h: 'A mark that talks.', p: 'For Own.Assistant, the o of the wordmark becomes a speech bubble, with a second green bubble answering behind it. The symbol holds up as a giant graphic and still reads as a 16 pixel favicon.', side: 'right' },
      { type: 'image', layout: 'wide', img: O('assistant', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Own.Assistant speech-bubble symbol cropped huge in black and white on green, with the app icon at five sizes and the Own.Assistant lockup' },
      { type: 'statement', text: 'One green, one black, and a dot that carries the name.' },
      { type: 'text', n: 3, h: 'Halftone, up close.', p: 'Halftone turns simple shapes into texture. In the holiday campaign the ornaments are built only from black dots on green, and the closer you look, the more graphic they become.' },
      { type: 'image', layout: 'full', img: O('halftone', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'A halftone holiday ornament enlarged to fill a green panel, next to the Own.Solutions Happy Holidays post on black', caption: 'Holiday campaign: detail and LinkedIn post' },
      { type: 'text', n: 4, h: 'A page with a pulse.', p: 'On the Own.AI page, soft mint sections give way to a dark slate band where the argument lands: a product view breaking out of its panel, a single clear statement, then three reasons the approach is different.', side: 'right' },
      { type: 'image', layout: 'full', img: O('web-signature', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Own.AI page design: a tablet with a dashboard breaking across the edge of a dark slate band, a statement in white and three mint feature cards under What Makes Own.AI Different', caption: 'Own.AI page design' },
      { type: 'text', n: 5, h: 'The product, made clear.', p: 'For Own.Assistant, the page gives the platform room to speak: one headline with the green dot, then the control center at a size where every figure can be read.' },
      { type: 'image', layout: 'wide', img: O('web-product', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Own.Assistant page design: the Platform Dashboard and Control Center headline over a large view of the dashboard with knowledge, chats, messages and feedback figures', caption: 'Own.Assistant page design' },
      { type: 'text', n: 6, h: 'Live, at every width.', p: 'On a phone the same page keeps its hierarchy. The lockup, the green dot and the slate band hold their character in a single column, with the Own.Assistant chat always one tap away.', side: 'right' },
      { type: 'image', layout: 'full', img: O('web-live', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The live own.solutions homepage on desktop beside two mobile screens: the Own.AI hero with the chat assistant, and the What Makes Own.AI Different section', caption: 'own.solutions, live on desktop and mobile' },
    ],
    credits: 'Design by UPIX: brand identity and product lockups, graphic language, campaign graphics and the design of the own.solutions website.',
    next: 'nordix',
  },
  nordix: {
    id: 'nordix',
    name: 'Nordix',
    title: 'Nordix — UPIX',
    intro: 'Identity and event design for Nordix Cross-Border Forum, a conference on cross-border eCommerce in the Nordics, held in Stockholm. UPIX designed the logo and its geometric system, and carried it through campaigns, print, email and on-site screens for the 2025 and 2026 editions.',
    services: ['Brand identity', 'Campaigns', 'Event design'],
    cover: { img: N('cover', [[480, 800], [960, 1600]]), alt: 'The X of the Nordix logo enlarged across a black triangular grid: a white diagonal bar with yellow and red cut pieces, the white Nordix Cross-Border Forum logo below' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A mark that crosses over.', p: 'The X at the end of NORDIX is built from three cut bars: one long diagonal and two short pieces in yellow and red. Their 45 degree cuts became the module for the whole identity, from colour chips to the shapes that frame every layout.' },
      { type: 'image', layout: 'full', img: N('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Nordix Cross-Border Forum logo on a pale diagonal grid, with four cut modules in the logo colours stepping up towards the X', caption: 'Logo, colours and module' },
      { type: 'text', n: 2, h: 'Two editions, one system.', p: 'The 2025 campaign is light: a white construction grid, the four logo colours and Stockholm at dusk. For 2026 the grid turns black, the blue turns electric and magenta and cyan join the palette. The angles stay the same.', side: 'right' },
      { type: 'image', layout: 'full', img: N('editions', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The 2025 Save the Date poster on a white grid beside the 2026 invitation on black, the two backgrounds split by a 45 degree diagonal', caption: 'Save the date, 2025, and invitation, 2026' },
      { type: 'statement', text: 'Every shape is cut at forty-five degrees.' },
      { type: 'text', n: 3, h: 'One stand, six colours.', p: 'The roll-up banners share one layout: grid at the top, a diagonal colour field rising from the bottom, the logo set in white. Changed colour by colour, they work as a family across the venue.' },
      { type: 'image', layout: 'full', img: N('rollups', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Six Nordix roll-up banners in blue, black, yellow, grey, red and navy, stepping up in a diagonal line', caption: 'Roll-up banners, 2025' },
      { type: 'text', n: 4, h: 'At screen scale.', p: 'The ultra-wide event screen is six and a half times as wide as it is tall. The 2026 system holds across it: the forum headline on the left, the session title in the middle, the logo on a pale panel cut by the diagonal.', side: 'right' },
      { type: 'image', layout: 'wide', img: N('stage', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The full ultra-wide Nordix 2026 event screen above an enlarged detail of the session title and the logo panel', caption: 'Event screen, 2026' },
      { type: 'text', n: 5, h: 'From feed to inbox.', p: 'Registration opened with a campaign built on one image: the Stockholm skyline under a blue diagonal. The invitation email turns the programme into five colour-coded reasons to attend.' },
      { type: 'image', layout: 'full', img: N('digital', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Registration Now Open campaign visual with the Stockholm skyline beside the Nordix invitation email with its Why Attend? cards', caption: 'Registration campaign and invitation email, 2025' },
    ],
    credits: 'Design by UPIX: logo and visual identity, geometric pattern system, campaign graphics, print and event material, email design and event screens.',
    next: 'nettvia',
  },
  nettvia: {
    id: 'nettvia',
    name: 'Nettvia',
    title: 'Nettvia — UPIX',
    intro: 'Brand identity and website design for Nettvia, a payment network for freight forwarders built around netting. UPIX designed the logo and its link system, the design guide and stationery, and the homepage and About page of the website.',
    services: ['Brand identity', 'Web design'],
    cover: { img: V('cover', [[480, 800], [960, 1600]]), alt: 'The Nettvia symbol enlarged on deep navy: a violet and an electric blue link joined by one diagonal cut, the white Nettvia logo below' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Cut on the diagonal.', p: 'The identity starts from one move in the logo: the diagonal cut that joins its two links. We scaled that cut up until it became the layout. Blue, violet and white fields meet on the same angle and end in the rounded curve of a link, so the brand is recognisable before the logo appears.' },
      { type: 'image', layout: 'full', img: V('opening', [[800, 1042], [1280, 1667], [1920, 2501]]), alt: 'The Nettvia logo above large diagonal fields of electric blue, violet and white, with rounded link ends, running down into a photograph of a blue Nettvia tote bag carried past a concrete wall striped with diagonal shadows', caption: 'Brand fields and tote (mockup)' },
      { type: 'text', n: 2, h: 'Links that hold.', p: 'We wanted the mark to read as a connection before it reads as a letter. Two rounded links, violet and electric blue, are joined by that single diagonal cut. The design guide lets the same links grow into full chain pieces that cross and lock, so every application can borrow a part of the symbol.', side: 'right' },
      { type: 'image', layout: 'full', img: V('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The Nettvia logo beside large interlocking chain links in blue, violet, white and black', caption: 'Logo and interlocking links' },
      { type: 'text', n: 3, h: 'At every scale.', p: 'The same fields work as a lit event wall, a poster on concrete and a pair of business cards. Blue stays the dominant colour, white carries the logo, and only part of the symbol is shown each time. The poster carries the brand line, one network, one settlement, which also opens the website.' },
      { type: 'image', layout: 'full', img: V('event', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'Silhouetted people in a dark hall facing a wide blue LED wall with the white Nettvia logo over diagonal brand fields', caption: 'Event screen (mockup)' },
      { type: 'image', layout: 'narrow', img: V('poster', [[700, 933], [1200, 1600]]), alt: 'A framed blue Nettvia poster on a concrete wall above a stairway, with the logo and the line One network. One settlement.', caption: 'Poster (mockup)' },
      { type: 'image', layout: 'wide', img: V('cards', [[800, 542], [1280, 867], [1920, 1300]]), alt: 'A close crop of two Nettvia business cards in mid-air: a white card with the colour logo over a black card with the white logo and a large violet and blue link running off its edge', caption: 'Business cards (mockup)' },
      { type: 'statement', text: 'Drawn in links, not lines.' },
      { type: 'text', n: 4, h: 'One promise, on navy.', p: 'For the website we set the brand on deep navy, so violet and blue carry all the emphasis. The homepage leads with a single line in two weights, one network, one settlement, and leaves the detail to the cards below it.', side: 'right' },
      { type: 'image', layout: 'full', img: V('homepage', [[800, 583], [1280, 933], [1920, 1400]]), alt: 'The first screen of the Nettvia homepage design, with the headline Nettvia, One network. One settlement. and four cards below, set beside a large blue link from the identity', caption: 'Homepage design' },
      { type: 'text', n: 5, h: 'The problem, drawn.', p: 'Instead of explaining netting in a paragraph, the homepage draws it. The problem is a tangle of currencies; the solution puts the same currencies in order around the wordmark. Two matching panels let the comparison work at a glance.' },
      { type: 'image', layout: 'full', img: V('network', [[800, 467], [1280, 747], [1920, 1120]]), alt: 'Two network diagrams from the homepage: The Problem, a tangled web of JPY, GBP, EUR and USD nodes, and The Solution, the same currencies arranged around the Nettvia wordmark', caption: 'Homepage: The Problem and The Solution' },
      { type: 'text', n: 6, h: 'A page with a face.', p: 'The About page tells the story through one person, a freight forwarder in Hamburg, so the problem feels specific rather than abstract. Vision and mission follow in two contrasting panels, navy and violet, built from the same rounded shapes as the links.', side: 'right' },
      { type: 'image', layout: 'wide', img: V('about', [[800, 733], [1280, 1173], [1920, 1760]]), alt: 'The About page design: Freight Forwarders are stuck in an inefficient payments mess, beside a curved portrait, with the navy Vision and violet Mission panels below', caption: 'About page design' },
    ],
    credits: 'Design by UPIX: logo and visual identity, link pattern, design guide, stationery and social templates, and the design of the Nettvia website (homepage and About page). The tote, event screen, poster and business card visuals are mockup renders showing the identity in use.',
    next: 'equation',
  },
  equation: {
    id: 'equation',
    name: 'Equation',
    title: 'Equation — UPIX',
    intro: 'Brand identity and website design for Equation, an atelier for fabrication, furniture and design working on retail, residential and exhibition projects. UPIX designed the circular badge and its lettering, the colour and type system, the base grid and pattern, the brand guide and the design of the website. The interiors, windows and exhibitions in the photographs are Equation’s own work.',
    services: ['Brand identity', 'Web design'],
    cover: { img: Q('cover', [[480, 800], [960, 1600]]), alt: 'A retail window seen through a tall arch: a copper and leather robot among tailored jackets and a leather bag, with the white Equation badge below on deep navy and a faint circular grid' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A circle that holds a word.', p: 'We wanted a mark that feels drawn rather than set. The name is broken into three short lines inside a ring, so it reads like a stamp on a finished piece. The same circles become an invisible base grid, and every graphic on the site is cut from it.' },
      { type: 'image', layout: 'full', img: Q('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The black Equation badge on ivory beside the navy base grid of circles, with letters, a copper arc and gold and teal shapes cut from it', caption: 'Badge and base grid' },
      { type: 'text', n: 2, h: 'Rooms first.', p: 'Equation’s own projects carry the brand, so the identity stays quiet around them. Arches and circles from the grid frame the photographs, and the palette of navy, copper, gold and ivory is taken from the materials in the rooms.', side: 'right' },
      { type: 'image', layout: 'full', img: Q('photography', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Equation exhibition and retail projects framed by the brand shapes: a museum room with portraits and a trunk in an arch, a leather bag on a lit shelf and brass drop chains in two circles', caption: 'Equation projects, framed by the brand shapes. Photography: Equation' },
      { type: 'statement', text: 'Geometry, softened by material.' },
      { type: 'text', n: 3, h: 'Lettering on the grid.', p: 'Page titles are drawn as custom lettering on the same circles as the badge. Letters borrow parts from each other and lean on accents, so each title reads as a small object rather than a heading.' },
      { type: 'image', layout: 'left', img: Q('type', [[800, 1000], [1280, 1600], [1440, 1800]]), alt: 'Custom lettering for the website titles projects, retail design and get in touch, over the ivory line pattern with the five brand colours', caption: 'Custom lettering and palette' },
      { type: 'text', n: 4, h: 'Pages that open like rooms.', p: 'The website is designed around the projects. Each page opens with the badge and a drawn title on navy, then gives the photographs the full width. One copper shape from the grid carries the project name and cuts into the image above it, so every block reads as a single composed spread.', side: 'right' },
      { type: 'image', layout: 'full', img: Q('website', [[800, 547], [1280, 875], [1920, 1312]]), alt: 'The Retail Design page of the Equation website design: the badge and the drawn title retail design on navy, then a full-width Louis Vuitton exhibition with a copper shape carrying the project name', caption: 'Website design: Retail Design page' },
      { type: 'text', n: 5, h: 'One system, many rooms.', p: 'Further down, the same block repeats with a different project each time. The photographs change from warm wood and leather to cool glass, while the copper shape and the navy band keep the rhythm, so a long page of very different interiors still reads as one brand.' },
      { type: 'image', layout: 'wide', img: Q('retail', [[800, 570], [1280, 912], [1920, 1368]]), alt: 'Two project blocks from the Retail Design page design, Berluti and Chanel, each with full-width photographs and a copper shape carrying the project name', caption: 'Website design: project blocks. Photography: Equation' },
    ],
    credits: 'Design by UPIX: logo and visual identity, custom lettering, colour and type system, base grid and pattern, brand guide, and the design of the Equation website. Architecture, interiors, exhibitions and photography: Equation.',
    next: 'aero',
  },
  aero: {
    id: 'aero',
    name: 'AERO',
    title: 'AERO — UPIX',
    intro: 'Brand identity, social media, event branding and website design for AERO, a network that connects independent air freight forwarders. UPIX designed the logo and the modular pattern, the launch campaign, the identity for the network’s first assembly in Mallorca and the design of the website, all from one lattice and one 30 degree cut.',
    services: ['Brand identity', 'Social media', 'Event branding', 'Web design'],
    coverBg: '#2A2D34',
    coverNative: true,
    cover: { img: A('cover', [[480, 800], [960, 1600]]), alt: 'The AERO pattern at large scale: a mint wing module and teal triangles on a lattice of rounded hexagons, cut diagonally between white and dark grey, with the white AERO logo below' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A wing inside the name.', p: 'The wordmark is set in four wide, geometric letters. The leg of the R is cut away and returns as a teal wing, the only angled stroke in the name, so the whole word leans forward on it. Everything else in the identity is built from that one slanted shape.' },
      { type: 'vector', layout: 'full', w: [1920, 1100], svg: AE_WORD, mob: AE_WORD_M, mw: [1440, 500], alt: 'The AERO wordmark in dark grey with the teal wing in the R, over a faint lattice of rounded hexagons', caption: 'Logo' },
      { type: 'text', n: 2, h: 'A network you can draw.', p: 'The pattern starts as a lattice of rounded hexagons, the plainest picture of a connected network. A single diagonal at 30 degrees cuts it into light and dark, and modules folded from the hexagon, the wing among them, settle into the cells. Scroll to watch it assemble.', side: 'right' },
      { type: 'lattice', steps: ['The lattice: rounded hexagons, one line weight', 'The cut: a dark plane at 30 degrees', 'The modules: wing, triangles and folded cells in teal, mint and slate'], alt: 'The AERO pattern assembling: hexagon lines draw on white, a dark plane slides up along a 30 degree diagonal, and teal, mint and slate modules settle into the cells', caption: 'Modular pattern' },
      { type: 'text', n: 3, h: 'Six posts, one surface.', p: 'The launch campaign uses the lattice as its layout grid. Each post carries one idea, a market outlook, trusted partners, three principles, and crops the pattern or an aircraft photograph with the brand shapes. Side by side they read as one continuous surface rather than six separate ads.' },
      { type: 'comp', layout: 'full', dock: true, w: [1920, 1220], bg: '#2A2D34', layers: [
        { img: A('social-bg', [[1920, 1220]]), x: 0, y: 0, w: 1920, mh: true, alt: '' },
        { img: A('posts', [[2760, 1840]]), crop: [0, 0, 920, 920], x: 190, y: 120, w: 460, mw: 47.5, alt: 'AERO post: Air Cargo Market Outlook, Scaling your business requires trusted partners, in thin teal type over hexagon lines on dark grey' },
        { img: A('posts', [[2760, 1840]]), crop: [920, 0, 920, 920], x: 690, y: 120, w: 460, mw: 47.5, ml: 52.5, mt: -53.6, alt: 'AERO post: Growth requires trusted partners, with an aircraft nose framed in a teal triangle' },
        { img: A('posts', [[2760, 1840]]), crop: [1840, 0, 920, 920], x: 1190, y: 120, w: 460, mw: 47.5, alt: 'AERO post: New era of air freight networking, over a teal-toned engine and aircraft cut by a diagonal' },
        { img: A('posts', [[2760, 1840]]), crop: [0, 920, 920, 920], x: 440, y: 640, w: 460, mw: 47.5, ml: 52.5, mt: -53.6, alt: 'AERO post: Built on three core principles, with mint and teal triangle modules on white' },
        { img: A('posts', [[2760, 1840]]), crop: [920, 920, 920, 920], x: 940, y: 640, w: 460, mw: 47.5, alt: 'AERO post: Deepen relationships through our community, with hexagon lines and teal modules' },
        { img: A('posts', [[2760, 1840]]), crop: [1840, 920, 920, 920], x: 1440, y: 640, w: 460, mw: 47.5, ml: 52.5, mt: -53.6, alt: 'AERO post: Stay competitive, with slate diagonal bands on dark grey' },
      ], caption: 'Launch campaign for social media' },
      { type: 'text', n: 4, h: 'A report with a horizon.', p: 'For the network’s market report, Global Air Cargo Outlook: The 2026 Horizon, the cover uses the same cut as a horizon line, and the inside pages keep the teal accent for data and key findings.', side: 'right' },
      { type: 'image', layout: 'wide', img: A('report', [[1280, 733], [1920, 1100]]), alt: 'The AERO market report Global Air Cargo Outlook: The 2026 Horizon, shown closed and open on a light grey surface', caption: 'Market report (presentation mockup)' },
      { type: 'statement', text: 'One lattice, from the feed to the venue.' },
      { type: 'text', n: 5, h: 'Chapter I, in Mallorca.', p: 'For the network’s first assembly, the identity moved into the venue. A wide welcome wall greets delegates in the hall, and the screens carry two cuts of the same system: one with an aircraft crossing the lattice, one where the O of Mallorca becomes a target drawn from the network lines.' },
      { type: 'image', layout: 'full bleed', img: A('wall', [[1280, 853], [1920, 1280]]), alt: 'A curved LED wall in a dark event hall reading Welcome delegates, The Mallorca Assembly, 11 to 14 October 2026, over an aerial crowd in teal, with chairs and a small stage in front', caption: 'Welcome wall, The Mallorca Assembly 2026 (presentation mockup)' },
      { type: 'comp', layout: 'full', dock: true, w: [1920, 1500], bg: '#1F2228', layers: [
        { img: A('screen-plane', [[1600, 900]]), x: 120, y: 110, w: 1120, mw: 88, alt: 'Event screen: Welcome delegates, The Mallorca Assembly, 11 to 14 October 2026, with an airliner crossing a teal lattice and palms' },
        { img: A('screen-target', [[1600, 900]]), x: 680, y: 770, w: 1120, mw: 88, ml: 12, mt: -4, alt: 'Event screen: The Mallorca Assembly with the O of Mallorca drawn as a target in teal network lines, and agm.aerolog.net' },
      ], caption: 'Event screens, The Mallorca Assembly 2026' },
      { type: 'text', n: 6, h: 'A lanyard that reads across the room.', p: 'The lanyard repeats the wordmark and the triangles along one band. Laid on the 30 degree axis of the pattern, the same strip becomes a graphic in its own right, and on the delegate it reads from across the room.', side: 'right' },
      { type: 'band', layout: 'full', w: [1920, 1200], panel: 1020, bg: '#2A2D34',
        strip: { img: A('strip', [[3000, 100]]), alt: 'The AERO lanyard artwork, a dark band with the white wordmark and teal triangles, laid diagonally twice across a dark panel' },
        bands: [{ cx: 653.7, cy: 627.7, len: 3067, a: -30, k: 6 }, { cx: 1013.7, cy: 747.7, len: 3067, a: -30, k: 3.5 }],
        photo: { img: A('lanyard', [[900, 1200], [1500, 2000]]), alt: 'An AERO lanyard with the white wordmark on dark grey, worn over a light shirt' },
        caption: 'Lanyard artwork and application (presentation mockup)' },
      { type: 'text', n: 7, h: 'A website built around membership.', p: 'The website explains the network, then makes the case for joining: who AERO is for, what membership includes and what it costs. The Mallorca Assembly has its own darker microsite with the agenda and the venue. Three pages, three lengths, one system.' },
      { type: 'cols', bg: '#E9EEEF', pages: [
        { img: A('web-home', [[845, 4096]]), alt: 'AERO homepage design: Join the new era of airfreight networking over an aircraft in teal, four promises, the growth challenge in freight forwarding and a call to join' },
        { img: A('web-agm', [[951, 4096]]), alt: 'The Mallorca Assembly microsite design: the hotel at night, The foundations of the best partnerships is trust, line illustrations and a golf course' },
        { img: A('web-member', [[1260, 4096]]), alt: 'AERO membership page design: How much does AERO membership cost?, four membership tiers with annual fees, and what membership includes' },
      ], caption: 'Website design: homepage, assembly microsite and membership' },
      { type: 'image', layout: 'full', img: A('agm', [[1280, 733], [1920, 1100]]), alt: 'The Mallorca Assembly page of the AERO website design: Built around what matters, with the venue, dates and registration', caption: 'Website design: The Mallorca Assembly page' },
    ],
    credits: 'Design by UPIX: logo and visual identity, modular pattern, launch campaign for social media, market report design, event branding for The Mallorca Assembly 2026 including screens, welcome wall and lanyard, and the design of the AERO website. Aircraft, venue and location photography used in the designs is not UPIX work. Web pages captured from aerolog.net in March 2026.',
    next: 'napprive',
  },
  napprive: {
    id: 'napprive',
    name: 'NAP Privé',
    title: 'NAP Privé — UPIX',
    intro: 'Website design and brand applications for NAP Privé, an invitation-only community for founders, investors and senior leaders in global logistics, built on the Neutral Air Partner network. The brief was quiet confidence: a site that feels like a private club rather than a trade network.',
    services: ['Web design', 'Brand applications', 'Event materials'],
    cover: { img: P('cover', [[480, 800], [960, 1600]]), alt: 'The white NAP Privé logo over a calm evening sky, above a bay with moored yachts, palms and a hotel pool' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Calm, on purpose.', p: 'The lockup pairs the Neutral Air Partner symbol with a light, lowercase privé, so the name reads as an extension of a known network. On screens and slides it sits on deep black with thin arcs of light, and it never has to shout.' },
      { type: 'image', layout: 'full', img: P('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The white NAP Privé logo centred on black, framed by two thin arcs of blue and white light', caption: 'The NAP Privé lockup on its key visual' },
      { type: 'text', n: 2, h: 'A first screen for principals.', p: 'The homepage opens on people, not logistics. A high-contrast serif carries the promise, Beyond Networking. Into Ownership., and a warm ivory section below sets the tone in short, measured lines.', side: 'right' },
      { type: 'image', layout: 'full', img: P('homepage', [[800, 720], [1280, 1151], [1920, 1727]]), alt: 'The NAP Privé homepage design: a dark hero with the serif headline Beyond Networking. Into Ownership. over a photograph of a private conversation, then an ivory section with Beyond Networking. Beyond Logistics. Beyond Business.', caption: 'Website design: homepage' },
      { type: 'statement', text: 'Serif, ivory and a lot of room.' },
      { type: 'text', n: 3, h: 'Capital, kept quiet.', p: 'The Investment Club page has to talk about money without sounding like a fund. A lounge of members in conversation carries the hero, the serif states the order of things, Community First. Investment Platform Second., and a sunlit terrace meeting sits between the two like a pinned photograph.' },
      { type: 'image', layout: 'full', img: P('investment', [[800, 583], [1280, 933], [1920, 1400]]), alt: 'The Investment Club page design: a hero of members talking in a lounge with the headline A Private Investment Platform Built on Trusted Relationships., then Community First. Investment Platform Second. on ivory beside a photograph of a terrace meeting by the sea', caption: 'Website design: The Investment Club' },
      { type: 'text', n: 4, h: 'Places before programmes.', p: 'Experiences move to deep green. Five narrow photographs read like a contact sheet of dinners, yachts and retreats, three short lines say what the gatherings are not, and the largest type on the page is kept for one sentence.', side: 'right' },
      { type: 'image', layout: 'full', img: P('experiences', [[800, 640], [1280, 1024], [1920, 1536]]), alt: 'The Experiences section of the homepage design on deep green: five tall photographs, the lines No exhibition halls. No crowded networking. No sales presentations. and the serif sentence Just exceptional people in exceptional places.', caption: 'Website design: Experiences' },
      { type: 'text', n: 5, h: 'An agenda worth keeping.', p: 'For the first gathering at D Maris Bay, each day of the programme has its own post. The light of the location sets the mood, a fine arc from the key visual crosses every image, and times, dress codes and places stay easy to scan.' },
      { type: 'image', layout: 'full', img: P('agenda', [[800, 417], [1280, 667], [1920, 1000]]), alt: 'Two agenda post designs for the NAP Privé gathering at D Maris Bay, Marmaris: Day 1, Arrival and Welcome, over a sunset bay, and Day 3, Investment, Capital and Strategic Partnerships, on black with arcs of light', caption: 'Event agenda posts, D Maris Bay (designs)' },
      { type: 'text', n: 6, h: 'Lines that hold the page.', p: 'Lower on the same page the site turns to deep green. Sectors are listed as a quiet numbered index, the platform is explained one step at a time beside a copper arch, and the page closes on a single serif sentence over the concentric lines that run through the whole system.', side: 'right' },
      { type: 'image', layout: 'full', img: P('closing', [[800, 665], [1280, 1065], [1920, 1597]]), alt: 'Deep green sections of The Investment Club page design: What We Look For as a numbered list of sectors, How the Platform Works with a copper arch, and the closing line Capital opens the door. Our community helps build what comes next. over faint concentric lines', caption: 'Website design: The Investment Club, closing sections' },
    ],
    credits: 'Design by UPIX: website design (homepage and inner pages), brand applications and event agenda materials. The NAP Privé mark builds on the Neutral Air Partner symbol. Photography used in the designs is not UPIX work.',
    next: 'acs',
  },
  acs: {
    id: 'acs',
    name: 'ACS',
    title: 'ACS — UPIX',
    intro: 'Visual identity and website design for Air Cargo Solutions (ACS), a neutral airfreight provider headquartered in Shanghai and founded in Hong Kong in 2016. We built the identity on a single rule, a grid of circles joined dot to dot, so that one system could carry the logo, the brand shapes, the photography and the website.',
    services: ['Visual identity', 'Web design', 'Brand applications'],
    coverBg: '#EF0F4A',
    cover: { img: C('cover', [[480, 800], [960, 1600]]), alt: 'A monumental white ACS symbol of connected dots on a raspberry red field with a tone-on-tone circle pattern, and the white ACS wordmark' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A grid of circles, five reds.', p: 'The identity rests on one rule: an invisible grid of circles, joined dot to dot. The logo, the patterns and the larger brand objects are all cut from it, so nothing has a sharp corner. For a neutral broker we kept the palette inside one family, from raspberry to maroon: warm, never loud.' },
      { type: 'image', layout: 'wide', img: C('objects', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'Rounded crosses, corners and blocks in raspberry, carmine, rose and maroon, cut from the circle grid on a near-black background', caption: 'Brand objects on the base grid' },
      { type: 'text', n: 2, h: 'A website that keeps its shapes.', p: 'We let the identity structure the site. The hero is one field of raspberry with the headline set large and the brand shape cut through it as a tunnel of photography. Further down, photographs sit inside the connected circles instead of boxes, a ring of type carries the mission, and services appear one red card at a time rather than as a grid of equal tiles.', side: 'right' },
      { type: 'image', layout: 'full', img: C('website', [[800, 667], [1280, 1067], [1920, 1600]]), alt: 'The ACS website design: the raspberry homepage hero with the headline Unleashing the Power of Neutral Air Cargo Solutions, the About us text beside a circular ring of type around an eye icon, an aircraft photographed from below inside a rounded brand shape, and a red service card for Airfreight Wholesale with two arrow buttons', caption: 'Website design: homepage hero, About and Services' },
      { type: 'text', n: 3, h: 'Photographs inside the shape.', p: 'On social media the same rule frames the image. Aircraft and sky are seen through the brand curves, and white space is cut to the grid, so a post reads as ACS before the logo appears.' },
      { type: 'image', layout: 'right', img: C('social', [[800, 533], [1280, 853], [1920, 1280]]), alt: 'Three ACS social media posts on wine red: an aircraft at sunset seen through translucent circle shapes, a white post with dark red ring shapes, and a post with large white type over a raspberry shape', caption: 'Social media posts' },
      { type: 'text', n: 4, h: 'Quiet paper, loud edges.', p: 'Stationery stays mostly white so letters remain easy to write and read. The brand lives at the edges: the line pattern rises from the bottom of the letterhead and envelope, while the card back and the envelope flap switch to raspberry.', side: 'right' },
      { type: 'image', layout: 'wide', img: C('stationery', [[800, 542], [1280, 867], [1920, 1300]]), alt: 'ACS stationery: a white and a red business card, an envelope with a raspberry line pattern along its lower edge, the back of an envelope with a red patterned flap, and a letterhead with the same pattern at the bottom', caption: 'Stationery (mockup)' },
    ],
    credits: 'Design by UPIX: logo and visual identity, pattern system, icon set, brand guide, social media templates, stationery and the design of the ACS website. Photography used in the designs is not UPIX work.',
    next: 'oceanx',
  },
  oceanx: {
    id: 'oceanx',
    name: 'OceanX',
    title: 'OceanX — UPIX',
    intro: 'Visual identity, website redesign and event communication for OceanX, a non-exclusive global network of independent ocean freight specialists founded in Switzerland. We gave the network one directional language, arrows and crosses cut from the same square grid, so that the logo, the website and every invitation point the same way.',
    services: ['Visual identity', 'Website redesign', 'Event and campaign design'],
    coverBg: '#015471',
    cover: { img: X('cover', [[480, 800], [960, 1600]]), alt: 'White arrows climbing towards a large arrow pointing up and right on deep ocean blue, a white cross and a teal square below, with the white OceanX logo' },
    live: 'https://oceanx.network/',
    blocks: [
      { type: 'text', n: 1, h: 'A network that moves in every direction.', p: 'OceanX members move cargo between every port, so we built the identity on direction. In the logo, the X crosses its globe like two shipping routes. Around it, arrows, corners and crosses are cut from one square grid, set in deep ocean blue, with teal as the second voice.' },
      { type: 'image', layout: 'full', img: X('identity', [[800, 500], [1280, 800], [1920, 1200]]), alt: 'The OceanX logo in deep blue on white beside a monumental crop of its symbol: a teal globe crossed by a blue X', caption: 'Logo and symbol' },
      { type: 'duo', layout: 'left', sp: true, items: [
        { src: 'oceanx/motion-1.webp', still: 'oceanx/motion-1-still.webp', w: 960, h: 960, alt: 'Animation: blue grid blocks with a white corner arrow cut to a white arrow pointing up and right, then to blue chevrons rising on teal' },
        { src: 'oceanx/motion-2.webp', still: 'oceanx/motion-2-still.webp', w: 961, h: 960, alt: 'Animation: a white arrow on blue blocks cuts to a white corner arrow, then to blue chevrons rising on teal' },
      ], caption: 'Brand motion: the grid modules as two short loops' },
      { type: 'text', n: 2, h: 'From panels to a route.', p: 'The earlier homepage was a sequence of separate panels and lists. In the redesign we gave the page a direction: a short introduction cut by an arrow corner, one clear statement, then Vision, Aim, Goal and Mission as modules on the brand grid, where every arrow leads the eye down towards Get in touch. Drag the slider to compare.', side: 'right' },
      { type: 'compare', layout: 'wide', before: X('before', [[800, 770], [1080, 1040]]), after: X('after', [[800, 770], [1080, 1040]]),
        beforeAlt: 'The earlier OceanX homepage: a container ship photo panel titled Industry expertise beside a list of member specialisations, followed by a three-column list of membership benefits',
        afterAlt: 'The redesigned OceanX homepage: navigation, an introduction with a photo cut by a blue arrow corner, the headline Innovating the ocean freight industry, and the first dark blue modules with white arrows',
        caption: 'Homepage before and after the 2023 redesign, shown at original size' },
      { type: 'image', layout: 'full', sp: true, img: X('modules', [[800, 522], [1280, 836], [1920, 1254]]), alt: 'The Vision, Aim, Goal and Mission section of the redesigned homepage: dark blue and teal blocks with white arrows, short statements in white space and teal mountain shapes', caption: 'Homepage: Vision, Aim, Goal and Mission' },
      { type: 'text', n: 3, h: 'The shape frames the city.', p: 'For trade fairs and member dinners the system works as a frame. Arrow and cross shapes cut into the host city photograph and leave a clean white field for date, place and RSVP, so every invitation is clearly OceanX while the city changes.' },
      { type: 'image', layout: 'wide', img: X('social', [[800, 500], [1280, 800], [1920, 1200]]), alt: 'Two OceanX invitations on deep blue: a large invitation to a reception in São Paulo during Intermodal South America 2025, with arrow and cross shapes cut into a photograph of a cable-stayed bridge, overlapped at the lower right by a smaller invitation to a Member Dinner in Birmingham', caption: 'Invitation designs for São Paulo and Birmingham' },
      { type: 'text', n: 4, h: 'Kuala Lumpur in yellow.', p: 'For the Annual General Meeting in Kuala Lumpur we kept the blue and changed the ground to a warm yellow. The tote bag carries the city skyline on one side and the symbol, cropped large, on the other.', side: 'right' },
      { type: 'image', layout: 'full', img: X('tote', [[800, 500], [1280, 800], [1920, 1200]]), alt: 'Tote bag artwork on yellow: the Kuala Lumpur skyline in OceanX blue with #KUL2023 on one side, and a large crop of the OceanX symbol on the other', caption: 'Tote bag artwork for the Kuala Lumpur AGM, 2023' },
    ],
    credits: 'Design by UPIX: visual identity, graphic system and brand motion, the homepage redesign, invitation designs and event materials for the Kuala Lumpur AGM. Photography used in the website and invitations is not UPIX work; event and partner logos belong to their owners.',
    next: 'nap',
  },
  nap: {
    id: 'nap',
    name: 'Neutral Air Partner',
    title: 'Neutral Air Partner — UPIX',
    intro: 'Brand ecosystem, websites and event communication for Neutral Air Partner (NAP), an air cargo logistics ecosystem founded in Hong Kong in 2016 that brings more than 400 vetted partners together in specialised networks. We gave the master brand and every network one shared language, so a forwarder, a GSSA or a pharma specialist meets the same family wherever NAP appears.',
    services: ['Brand ecosystem', 'Website design and development', 'Campaign and event design'],
    coverBg: '#0a1626',
    coverNative: true, // mobile: show the art-directed 3:5 cover whole, no letterbox (ring tips meet the frame edge)
    cover: { img: NP('cover', [[480, 800], [960, 1600]]), alt: 'A jet engine seen head-on in dark blue, its fan framed by three concentric six-segment hexagonal rings in blue, crimson, orange, grey, purple and lime, with the multicoloured Neutral Air Partner logo above and the DISCOVER NAP wordmark below' },
    live: 'https://neutralairpartner.com/',
    blocks: [
      { type: 'text', n: 1, h: 'One family, six specialisms.', p: 'NAP is not one company but a family of networks, each with its own members and website. We built every network logo from the same striped symbol and the same neutral wordmark, then gave each one a single colour of its own. The master brand is the only one that carries the full spectrum, because it holds all the others.' },
      { type: 'image', layout: 'full', img: NP('identity', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'The multicoloured Neutral Air Partner logo on a dark blue zigzag pattern beside a grid of six network logos: NAC in blue, NAF in lime, NAX 24/7 Time Critical in purple, NAP Pharma in teal, NAV in orange and NeX in crimson', caption: 'Master identity and the six network identities' },
      { type: 'text', n: 2, h: 'A homepage that opens the ecosystem.', p: 'The homepage has to introduce NAP and route every visitor to the right network. A full-width slider opens with the DISCOVER line, then the scale of the ecosystem is set in one large figure, 400+, beside a short introduction. On a phone the same order holds: discover first, then the facts.', side: 'right' },
      { type: 'image', layout: 'full', img: NP('homepage', [[800, 817], [1280, 1307], [1920, 1960]]), alt: 'The live neutralairpartner.com homepage on desktop: navigation over a photograph of climbers at sunrise with the DISCOVER NAC wordmark, then the 400+ air cargo partners figure and the introduction, with the same page on a phone overlapping the lower right', caption: 'neutralairpartner.com homepage, desktop and mobile' },
      { type: 'text', n: 3, h: 'DISCOVER, in every colour.', p: 'One headline carries the whole campaign. The O of DISCOVER is replaced by the striped symbol, and only the network name inside it changes. Each slide pairs the line with one image and one network colour, so the series reads as a family before any name is read.' },
      { type: 'image', layout: 'wide', img: NP('discover', [[800, 627], [1280, 1003], [1920, 1505]]), alt: 'Four slides of the DISCOVER homepage slider: a runner with teal wings above a mountain range, a woman with a phone in amber light for NAF, a sprinter with a purple cape for NAX, and a man with an orange cape behind a chessboard for NAV', caption: 'DISCOVER slider on the live homepage' },
      { type: 'image', layout: 'full', sp: true, img: NP('networks', [[800, 893], [1280, 1429], [1920, 2144]]), alt: 'The Our Networks section of the live homepage on desktop and phone: on a dark blue zigzag ground, each network has its logo, a short description and a link, beside an image cut into a diamond and chevrons in its own colour', caption: 'Our Networks section, desktop and mobile' },
      { type: 'text', n: 4, h: 'Each network, its own site.', p: 'Every network also has its own website built on the same structure as the master site: the same navigation, the same zigzag ground, the same chevron. Only the colour, the copy and the people change, which keeps six sites consistent and easy to run.', side: 'right' },
      { type: 'image', layout: 'wide', img: NP('platforms', [[800, 590], [1280, 943], [1920, 1415]]), alt: 'The live NAF Airfreight Associates homepage in lime overlapped by the live NAP Pharma homepage in teal, both on dark zigzag backgrounds, with a lime and a teal chevron', caption: 'NAF and NAP Pharma websites' },
      { type: 'text', n: 5, h: 'The same frame for every announcement.', p: 'Press releases and member news use one header for the whole family. A diagonal photo cut in the network colour sits on the zigzag pattern, and the logo is the only other element, so the network is clear at a glance.' },
      { type: 'image', layout: 'right', img: NP('comms', [[800, 416], [1280, 665], [1920, 998]]), alt: 'Six press release headers on dark zigzag backgrounds for NAP, NAC, NAV, NAF, NAX and NAP Pharma, each with a diagonal photo cut in its network colour', caption: 'Press release headers for the master brand and five networks' },
      { type: 'text', n: 6, h: 'Discover your air cargo DNA.', p: 'For OPENAP Asia 2025, the 9th Annual Global Meeting in Khao Lak, Thailand, the campaign line became the event headline. The chevrons from the website frame the save-the-date display, and the sponsor tiers each get one material: diamond blue, platinum grey and gold.', side: 'right' },
      { type: 'image', layout: 'full', img: NP('openap', [[800, 821], [1280, 1313], [1920, 1970]]), alt: 'OPENAP Asia 2025 materials: a Save the Date display reading Discover your air cargo DNA, 23 to 27 February 2025, Khao Lak, Thailand, over a coastal landscape with coloured chevrons, below it diamond, platinum and gold sponsor roll-ups and two #OPENAP25THAI promo banners', caption: 'OPENAP Asia 2025: display, sponsor roll-ups and promos' },
    ],
    credits: 'Design by UPIX: the Neutral Air Partner brand ecosystem with its network identities and patterns, the design of neutralairpartner.com and the network websites, the DISCOVER campaign, press and communication templates, and OPENAP Asia 2025 event materials. Photography and campaign imagery are not claimed as UPIX work; partner, sponsor and association logos belong to their owners.',
    next: 'rechocolize',
  },
  rechocolize: {
    id: 'rechocolize',
    name: 'reChocolize',
    title: 'reChocolize — UPIX',
    intro: 'Website for reChocolize, drinking chocolate in bar form: one bar stirred into a cup of hot milk, in six flavours from Stevia to White Vanilla. We designed and built a site that behaves like the product, one bar at a time, with each flavour taking over the whole screen.',
    services: ['Web design and development'],
    coverBg: '#f3ece2',
    coverNative: true, // mobile: show the art-directed 3:5 cover whole, no letterbox
    cover: { img: RC('cover', [[480, 800], [960, 1600]]), alt: 'The six reChocolize flavour swirls scattered as circles on warm cream: an orange swirl and a red Wild Cherry ring at the top, a large brown Hazelnut ring cut by the right edge, the dark green Stevia ring in the middle, and at the bottom the dark chocolate blob and the gold White Vanilla scribble, both cut by the frame' },
    live: 'https://rechocolize.com/',
    blocks: [
      { type: 'text', n: 1, h: 'Six flavours, one gesture.', p: 'The packaging already sets the rules: the same white bar with a gold foil end, and a single swirl in the colour of the flavour. We treated that swirl as the interface. Everything else on the site stays white and gold, so the colour only ever comes from the chocolate.' },
      { type: 'image', layout: 'wide', img: RC('packaging', [[800, 517], [1280, 827], [1920, 1240]]), alt: 'Six reChocolize display boxes of twenty bars each, for Dark Orange, Wild Cherry, Hazelnut, Stevia, Dark and White Vanilla, each with a photograph of the finished drink on its raised lid', caption: 'The six flavours as retail display boxes' },
      { type: 'text', n: 2, h: 'The bar stays, the flavour changes.', p: 'The homepage is a vertical slider of full-screen product scenes. As you scroll, the bar holds the centre of the screen while its wrapper, the swirl behind it and the copy change around it, so moving through the range feels like turning one product in your hand.', side: 'right' },
      { type: 'duo', layout: 'wide', items: [{ src: 'rechocolize/slider-1440.webp', still: 'rechocolize/slider-1440-still.webp', w: 1440, h: 900, alt: 'Recording of the rechocolize.com homepage: the bar stays in the centre while the scenes change from Stevia to Dark, Dark Orange, Wild Cherry, Hazelnut and White Vanilla, each with its own coloured swirl, gold flavour name, taste note, serving photo and cocoa percentage' }], caption: 'Homepage flavour slider, recorded on rechocolize.com' },
      { type: 'text', n: 3, h: 'Gold for type, wood for the story.', p: 'Flavour names, cocoa percentages and taste notes are set in the same gold as the foil, in short lines that are quick to scan. The story section is the one dark moment on the site: a table seen from above, so the visit ends with the cup rather than the bar.' },
      { type: 'image', layout: 'full', img: RC('goldwood', [[800, 500], [1280, 800], [1920, 1200]]), mob: RC('goldwood-m', [[480, 880], [960, 1760]]), alt: 'Two excerpts from rechocolize.com side by side: on warm cream, the gold White Vanilla Drinking Chocolate Bar title above the 36% cocoa, white chocolate, sweeter line; on the right, the Our story section with white text over dark wood and a cup of hot chocolate seen from above', caption: 'Gold type from the flavour scenes, beside the Our story section' },
      { type: 'text', n: 4, h: 'On a phone, the scene becomes a stack.', p: 'On mobile the slider turns into one continuous scroll. Each flavour keeps its title and bar side by side at the top, then the taste note, the serving and the cocoa figures follow in a single column.', side: 'right' },
      { type: 'image', layout: 'full', img: RC('mobile', [[800, 542], [1280, 867], [1920, 1300]]), alt: 'Three mobile screens of rechocolize.com on a gold swirl pattern: the opening screen with a glass of hot chocolate being stirred, the Stevia scene and the Dark Orange scene with taste note, serving photo and 52% cocoa', caption: 'rechocolize.com on mobile' },
    ],
    credits: 'Design and development by UPIX: the rechocolize.com website. Packaging and product photography are shown as the brand\'s own materials, the starting point for the website, and are not claimed here as UPIX work.',
    next: 'turkombi',
  },
  turkombi: {
    id: 'turkombi',
    name: 'Turkombi',
    title: 'Turkombi — UPIX',
    intro: 'Brand identity for Turkombi, a freight-forwarding company. UPIX built the identity around a single elongated bear, stretched into the shape of a cargo hold, and paired it with Baloo 2’s rounded letterforms.',
    services: ['Brand identity'],
    coverBg: '#111325',
    coverNative: true, // mobile: show the art-directed 3:5 cover whole, no letterbox
    cover: { img: TK('cover', [[480, 800], [960, 1600]]), alt: 'The Turkombi symbol, an elongated green bear, split across two lines on dark ink like a sentence: the body and rear leg crossing the top line, the head and front legs entering the second line below, with the wordmark underneath' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A bear long enough to carry a name.', p: 'Freight forwarding is a crowded market, and Turkombi needed one idea strong enough to cut through it. UPIX took a single animal and stretched it into a 3.5:1 symbol, long enough that no frame holds it whole: it reads as much as cargo as it does a creature, and it never fits without being cropped, which is the point.' },
      { type: 'image', layout: 'full', img: TK('symbol', [[800, 342], [1280, 547], [1920, 820]]), alt: 'The complete Turkombi symbol in white on the brand’s signature green, the bear’s body stretched into one long cargo-hold shape from its rear legs to its head', caption: 'The symbol at full length' },
      { type: 'text', n: 2, h: 'A rounded voice for a heavy industry.', p: 'The wordmark is set in Baloo 2, a soft, rounded typeface that keeps the brand approachable despite the scale of what it moves. Ink and the brand’s green carry the whole identity: no secondary palette, no added pattern, nothing to compete with the one symbol.', side: 'right' },
      { type: 'image', layout: 'narrow', img: TK('type', [[700, 875], [1200, 1500]]), alt: 'A type specimen for Turkombi: the wordmark in Baloo 2 above an oversized green lowercase a, with the full alphabet and numerals set in ink below', caption: 'Baloo 2 and the wordmark' },
      { type: 'text', n: 3, h: 'One symbol, every surface.', p: 'The same mark has to read at a glance from a passing cab, across a meeting room and on a desk. UPIX kept the application simple on purpose: one colour, one placement rule, repeated at whatever scale the surface asks for.' },
      { type: 'image', layout: 'full', img: TK('vehicle', [[800, 516], [1280, 826], [1920, 1239]]), alt: 'A render of a tractor-trailer in white and Turkombi green, the elongated bear symbol and wordmark on the trailer’s canvas side and repeated on the cab door', caption: 'Vehicle livery (render)' },
      { type: 'image', layout: 'wide', img: TK('office', [[800, 496], [1280, 793], [1920, 1190]]), alt: 'A render of an office meeting room: the Turkombi symbol and wordmark applied in vinyl across a glass partition wall, with a conference table visible through the glass', caption: 'Office branding (render)' },
      { type: 'image', layout: 'wide', img: TK('stationery', [[800, 534], [1280, 854], [1920, 1281]]), alt: 'A Turkombi stationery mockup: a dark letterhead and a brand-green letterhead, a matching envelope, two business cards and pencils, each carrying the symbol and wordmark', caption: 'Stationery (render)' },
    ],
    credits: 'Brand identity by UPIX: the elongated symbol, wordmark and visual identity for Turkombi. The vehicle, office and stationery visuals are render mockups demonstrating the identity’s application, not UPIX photography. No website was designed for this project.',
    next: 'nline',
  },
  nline: {
    id: 'nline',
    name: 'NLINE',
    title: 'NLINE — UPIX',
    intro: 'Brand identity, social media and web design for NLINE, an ocean-freight consolidation service. UPIX built the brand on one diagonal gesture and carried it through a large library of social posts, story series and the website.',
    services: ['Brand identity', 'Social media', 'Web design'],
    coverBg: '#1d3f7d',
    coverNative: true,
    cover: { img: NL('cover', [[480, 800], [648, 1080]]), alt: 'NLINE key art: rounded diagonal bars in orange, light blue and navy crossing a deep blue gradient, the nearest sharp and the farthest softly blurred' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Freight, set on one diagonal.', p: 'NLINE consolidates ocean freight: cargo from many shippers travelling as one. UPIX gave the brand a single gesture to say it. Rounded bars run on the same diagonal at different lengths and depths, the way consolidated shipments share one route, and the symbol is simply those bars gathered into a sphere.' },
      { type: 'image', layout: 'full', img: NL('brand', [[800, 500], [1280, 800], [1920, 1200]]), mob: NL('brand-m', [[480, 700], [960, 1400]]), alt: 'The NLINE wordmark in navy beside the brand symbol enlarged far beyond the frame: its rounded diagonal bars in navy, three blues and orange cut by the top and right edges', caption: 'The symbol at monumental scale' },
      { type: 'text', n: 2, h: 'Every image takes the same angle.', p: 'The symbol’s bars set the angle for everything else. In the key visual, aerial photographs of container terminals are masked into the same rounded shapes, so the brand reads before the logo does.', side: 'right' },
      { type: 'image', layout: 'full', img: NL('kv', [[800, 400], [1280, 640], [1920, 960]]), alt: 'NLINE key visual on white: aerial photographs of a container terminal masked into large rounded diagonal bars, with the line Consolidating world of ocean freight and the NLINE logo', caption: 'Key visual' },
      { type: 'text', n: 3, h: 'A feed that never stands still.', p: 'For social media UPIX designed a template system built for daily posting: destination posts with port codes and transit days, holidays, shipping tips and announcements, each locked to the same diagonal cut and orange route tags. They are shown here the way they live, in motion, never as one static grid.' },
      { type: 'marquee', speed: [58, 64, 52], offset: [0.04, 0.37, 0.71], rows: [
        { n: 12, img: [['nline/social-row1-400.webp', 5040, 400], ['nline/social-row1-800.webp', 10080, 800]], alt: 'A row of 12 NLINE social media posts: Export to Argentina, ITGOA to ARBUE, 28 days transit; Happy Lunar New Year, the year of the water rabbit; From Vietnam to Italy in 29 days, pasta in the colours of both flags; Uruguay and Paraguay, ITGOA to UYMVD, 29 days transit; Powering neutrality in 2023, stay tuned; April Fools’ Day; Chicago to Italy, USCHI to ITMIL; Import from Singapore, SGSIN to ITGOA, 22 days transit; Import to China, ITGOA to CNNBG, 29 days transit; Export to Dubai, ITGOA to AEDXB, 15 days transit; Pura vida: simple life, simple logistics; Export to Chile, ITMIL to CLSAI, 40 days transit' },
        { n: 12, img: [['nline/social-row2-400.webp', 5040, 400], ['nline/social-row2-800.webp', 10080, 800]], alt: 'A row of 12 NLINE social media posts: Heroic service in 29 days, over a city skyline at dusk; India, INNSA to ITGOA, 28 days transit; Mexico, ITGOA to MXVER, 20 days transit; Brazil is an attractive destination for foreign investment; Hong Kong, HKHKG to ITGOA, 27 days transit; Export to the United States: New York, the most important centre of the world economy; Merry Christmas; Export to Shanghai, CNSHA to ITGOA, 32 days transit; Export from Brazil, ITGOA to BRSSZ, 22 days transit; Watermelon Day; Maritime fun facts; Happy New Year' },
        { n: 11, img: [['nline/social-row3-400.webp', 4620, 400], ['nline/social-row3-800.webp', 9240, 800]], alt: 'A row of 11 NLINE social media posts: China, CNNBG to ITGOA, 35 days transit; United States, USCHI to ITGOA, 22 days transit; Mexico, ITGOA to MXATM, 23 days transit; Argentina is home to one of the busiest ports in South America; China, CNNBG to ITMIL, 36 days transit; Happy Holi; Mexico to Italy, ITMIL to MXVER; Export to Mexico, ITGOA to MXATM, 19 days transit; World Music Day; Eco-friendly shipping; Happy Diwali' },
      ], caption: 'Social media posts for NLINE' },
      { type: 'text', n: 4, h: 'Stories, told frame by frame.', p: 'Instagram stories have their own system. Each series is one long artwork cut into 9:16 frames, so shapes and lines carry the viewer from one tap to the next. Here the series drift in columns, slower than the feed, to keep their native vertical format in view.', side: 'right' },
      { type: 'stories', speed: [150, 170, 160, 180], offset: [0.08, 0.55, 0.3, 0.9], cols: [
        { img: [['nline/stories-col1-300.webp', 300, 3315], ['nline/stories-col1-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Benefits of LCL shipping, stacked: Benefits of LCL shipping, title frame; LCL, less than container load, explained; Cost-effectiveness; Import from South Korea, KRPUS to ITGOA, 35 days transit; Flexibility in cargo volume; Reduced inventory costs' },
        { img: [['nline/stories-col2-300.webp', 300, 3315], ['nline/stories-col2-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Maritime fun facts, stacked: Maritime fun facts, title frame; The largest ship can store 18,000 containers; Export to the United States, ITMIL to USNYC, 15 days transit; A container ship engine has about 1,000 times more power than a family car; Germany, Japan and Greece have the biggest fleets; Around 1.5 million seafarers work in global shipping' },
        { img: [['nline/stories-col3-300.webp', 300, 3315], ['nline/stories-col3-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Consolidation service benefits, stacked: Consolidation service benefits, title frame; Cost savings; Increased efficiency; Improved customer service; Import from Singapore, SGSIN to ITMIL, 21 days transit; Access to global markets' },
        { img: [['nline/stories-col4-300.webp', 300, 3315], ['nline/stories-col4-600.webp', 600, 6630]], alt: 'Six NLINE Instagram story frames from the series Maritime fun facts, continued, stacked: 90% of the world’s commodities travel by sea; In one year a container ship travels 75% of the way to the moon and back; Export to Egypt, ITMIL to EGALY, 4 days transit; Around a third of crews have no means of communication; Only 2% of seafarers are female; Get in touch' },
      ], caption: 'Story series: Benefits of LCL, Maritime fun facts, Consolidation service benefits' },
      { type: 'text', n: 5, h: 'Eight frames, one drawing.', p: 'Laid side by side, the eight frames of the Summer shipping tips series show how every story was built: a single panorama in which frame edges fall in the middle of shapes, so a frame never feels finished until the next tap.' },
      { type: 'pano', img: NL('pano', [[1920, 424], [2880, 637], [3840, 849]]), alt: 'The eight frames of the NLINE story series Summer shipping tips joined into one continuous artwork: orange and navy shapes flow across frame edges past a box, a route pin, snowy mountains with a flag, a gear and a recycling sign, with five tips and a closing line', caption: 'Summer shipping tips, eight story frames as one artwork' },
      { type: 'image', layout: 'wide', img: NL('pano-detail', [[800, 472], [1280, 755], [1920, 1132]]), alt: 'Detail of frames three to five of Summer shipping tips: Plan your route with a box and a route pin, Be aware of peak shipping season with snowy mountains and a flag on a navy cloud, and Rely on technology with an orange gear and a load-planning note', caption: 'Frames three to five, where the navy cloud carries the series across three taps' },
      { type: 'text', n: 6, h: 'The same wave online.', p: 'The website hero carried the identity into rotating campaigns, each set on the brand’s blue wave with an orange edge: global freight services, new export destinations and rates for China.', side: 'right' },
      { type: 'fade', layout: 'wide', items: [
        { img: NL('web-2', [[800, 400], [1280, 640], [1600, 800]]), alt: 'NLINE website hero: Global freight solutions, with an isometric plane, container ship and truck on a blue wave' },
        { img: NL('web-1', [[800, 400], [1280, 640], [1600, 800]]), alt: 'NLINE website hero announcing new export service destinations Egypt, Jebel Ali, Hong Kong and Shanghai over a map' },
        { img: NL('web-3', [[800, 400], [1280, 640], [1600, 800]]), alt: 'NLINE website hero: EXW rates for 60 places in China, with a glowing map of China and a Get quote button' },
      ], caption: 'Website hero slides' },
    ],
    credits: 'Design by UPIX: brand identity, social media and Instagram story templates, and website design for NLINE. Photography inside the posts and the key visual is the client’s material and is not claimed as UPIX photography.',
    next: 'priority',
  },
  priority: {
    id: 'priority',
    name: 'Priority Worldwide',
    title: 'Priority Worldwide — UPIX',
    intro: 'Brand identity, social media and web design for Priority Worldwide, an international freight forwarder with its own Emergency Response division. UPIX reduced earlier marks to a globe and a single yellow arrow, then built a system that carries every office opening, campaign and page.',
    services: ['Brand identity', 'Social media', 'Web design'],
    coverBg: '#2D2D2D',
    coverNative: true,
    cover: { img: PW('cover', [[300, 500], [492, 821]]), alt: 'Priority Worldwide business cards on charcoal: a black card with the white globe-and-arrow logo, a grey card with the white horizontal logo and yellow cards printed in charcoal' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A globe already moving.', p: 'Priority Worldwide had collected several earlier marks over the years. UPIX reduced them to two gestures: a globe drawn in a few confident strokes, and a yellow arrow travelling through it. The arrow is the only colour in the mark, so wherever the logo appears, the eye lands on movement.' },
      { type: 'vector', layout: 'full', bg: '#2D2D2D', svg: PW_BRAND.d, w: PW_BRAND.w, mob: PW_BRAND.m, mw: PW_BRAND.mw, alt: 'The Priority Worldwide globe drawn in white on charcoal at monumental scale and cut by the frame, the yellow arrow inside it, and the wordmark Priority Worldwide, Priorité Mondiale in the corner', caption: 'The mark at monumental scale' },
      { type: 'text', n: 2, h: 'Built for the airfield.', p: 'The identity has to work on hi-vis vests, banners and pallets as much as on screens. Charcoal, one yellow and a mark with no fine detail keep it legible at a distance, in rain and in a hurry, which is where Priority’s people and its Emergency Response teams actually use it.', side: 'right' },
      { type: 'image', layout: 'full bleed', img: PW('team', [[1280, 512], [1920, 768], [2880, 1152]]), mob: PW('team-m', [[800, 400], [1280, 640]]), alt: 'The Priority Worldwide team in high-visibility vests on a wet airfield, standing and crouching in front of a passenger aircraft engine', caption: 'The Priority Worldwide team on the airfield (client photograph)' },
      { type: 'image', layout: 'right', sp: true, img: PW('relief', [[800, 450], [1280, 720], [1600, 900]]), alt: 'Pallets of UNHCR relief supplies on a truck, wrapped and strapped, with a Priority Worldwide Emergency Response banner on the front pallet', caption: 'Emergency Response banner on relief cargo (client photograph)' },
      { type: 'text', n: 3, h: 'Every opening, its own departure.', p: 'When Priority opened offices in Dubai, Montreal and Sydney, each city got a campaign led by its airport code. UPIX kept the system strict, yellow arcs, the arrow and heavy headlines, so the photograph and the city could change while the voice stayed the same. Here the campaigns flip like a departure board.' },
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
      { type: 'text', n: 4, h: 'Circles that open the frame.', p: 'The yellow circle from the brand system became the framing device for Priority’s values campaign: it crops photographs of the fleet and warehouses, holds the headline and leaves generous white space. Here each template opens into the next through that same circle.', side: 'right' },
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
      { type: 'text', n: 5, h: 'Four sectors, one line.', p: 'For “Priority Worldwide makes it happen”, humanitarian aid, defence, African business and aerospace are each drawn as a single yellow line over a softened photograph. Very different industries end up reading as one company with one hand.' },
      { type: 'grid', layout: 'full', items: [
        { img: PP('mih-1'), alt: 'Instagram post: Priority Worldwide makes it happen, #HumanitarianAid, a line drawing of a netted aid pallet with a red cross' },
        { img: PP('mih-2'), alt: 'Instagram post: Priority Worldwide makes it happen, #DefenceIndustry, a line drawing of a fighter jet' },
        { img: PP('mih-3'), alt: 'Instagram post: Priority Worldwide makes it happen, #AfricanBusiness, a line drawing of a man leading a camel' },
        { img: PP('mih-4'), alt: 'Instagram post: Priority Worldwide makes it happen, #Aerospace, a line drawing of a spacecraft engine' },
      ], caption: 'Priority Worldwide makes it happen, campaign posts' },
      { type: 'text', n: 6, h: 'Straight to the people.', p: 'The website design opens on Priority’s own people and aircraft rather than stock imagery, framed by the angled cut that runs through the whole site, with the company’s key figures set directly beneath.', side: 'right' },
      { type: 'image', layout: 'wide', img: PW('web', [[800, 538], [1280, 860], [1920, 1290]]), alt: 'Priority Worldwide homepage design: Welcome to Priority Worldwide above a photograph of a staff member in an Emergency Response vest beside an aircraft at sunset, with four key figures below', caption: 'Homepage design' },
    ],
    credits: 'Design by UPIX: brand identity and logo system, social media campaigns and website design for Priority Worldwide. The photographs of the team and the relief cargo, and the photographs used inside the posts, are the client’s material and are not claimed as UPIX photography. The website is shown as UPIX’s design.',
    next: 'rentimo',
  },
  rentimo: {
    id: 'rentimo',
    name: 'Rentimo',
    title: 'Rentimo — UPIX',
    intro: 'Brand identity, website and application design for Rentimo, a platform that lets vacation rental hosts run calendars, channels, pricing and analytics from one place. UPIX shaped the identity around a ring of houses and designed the product screens hosts work in every day.',
    services: ['Brand identity', 'Web design', 'App design', 'Development'],
    coverBg: '#5B7591',
    coverNative: true,
    cover: { img: RT('cover', [[480, 800], [960, 1600]]), alt: 'Rentimo key visual: a glossy red sphere resting inside the outline of a house, in soft white light' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'Every property in its own orbit.', p: 'A host on Rentimo manages many homes at once. The mark turns that into a picture: six small houses circling a shared centre, one of them in red. As the ring turns into place, the system around it is set out, a confident red, a deep ink and three blues that carry the product from the logo to the last chart.' },
      { type: 'vector', layout: 'full', ring: true, svg: RT_BRAND.d, w: RT_BRAND.w, mob: RT_BRAND.m, mw: RT_BRAND.mw, alt: 'The Rentimo logo, a ring of six house shapes with one in red beside the wordmark Rentimo, above a band of the five brand colours: red, ink, blue, indigo and light blue', caption: 'Logo and colour palette' },
      { type: 'image', layout: 'wide', sp: true, img: RT('office', [[800, 450], [1280, 720], [1920, 1080]]), alt: 'A bright office with the Rentimo logo mounted on a white wall above a long desk and chairs', caption: 'Office branding (render)' },
      { type: 'text', n: 2, h: 'A friendlier way in.', p: 'Pricing and channel software can feel cold. The presentation used two illustrations to explain the product in human terms: a host pinning properties on a map, and a calendar where demand, occupancy and price sit side by side. They move gently at different depths as the page scrolls.', side: 'right' },
      { type: 'comp', layout: 'full', w: [1920, 1500], bg: '#fff', blend: true, layers: [
        { img: RT('ill-map', [[620, 406], [1240, 813]]), x: 110, y: 90, w: 1116, par: -24, alt: 'Illustration: a person standing beside a large map, placing location pins on rental properties, with price and percentile cards' },
        { img: RT('ill-cal', [[640, 420], [1280, 839]]), x: 812, y: 756, w: 998, par: 24, mw: 92, ml: 8, mt: -6, alt: 'Illustration: a calendar of price cards marked aggressive, demand and occupancy, beside a percentile chart' },
      ], caption: 'Presentation illustrations' },
      { type: 'text', n: 3, h: 'One calendar for every channel.', p: 'Rentimo’s Channel Manager lets a host distribute, sync and edit listings on several booking platforms at once. UPIX gave the feature its own page: a short explanation, an illustration of the host at the calm centre of every channel, and three key benefits leading to a demo request.' },
      { type: 'comp', layout: 'full bleed', w: [1920, 1800], layers: [
        { img: RT('web-photo', [[1280, 853], [1920, 1280], [2880, 1920]]), x: 0, y: 0, w: 1920, alt: 'Two travellers with suitcases walking through a bright modern hall' },
        { img: RT('web-page', [[800, 638], [1344, 1072], [1920, 1532]]), x: 408, y: 760, w: 1104, par: -40, shadow: true, mw: 88, ml: 6, mt: -18, alt: 'Rentimo Channel Manager page design: the headline Channel Manager beside an illustration of a host sitting calmly inside a ring of connected channels, key benefits and a Request Free Demo button' },
      ], caption: 'Channel Manager page design, with presentation photography' },
      { type: 'text', n: 4, h: 'The whole operation on one screen.', p: 'Dashboard, calendars, reservations, competition maps and analytics were designed as one family of screens, with the same grid, the same green for actions and the same quiet greys. Laid out together, they read as one product rather than a set of tools.', side: 'right' },
      { type: 'drift', img: RT('app', [[1280, 943], [1920, 1415], [2880, 2122]]), mob: RT('app-m', [[800, 727], [1320, 1200]]), alt: 'Rentimo application screens in perspective: the revenue dashboard, a booking calendar, the competition map, the dynamic pricing calendar and an analytics chart', caption: 'Application screens (presentation render)' },
      { type: 'text', n: 5, h: 'Details hosts read every day.', p: 'Up close, the dashboard, the metrics chart and the property form show how much each screen holds without feeling crowded: one number leads, supporting figures sit beside it, and green is kept for actions and good news.' },
      { type: 'comp', layout: 'full', w: [1920, 1063], bg: '#EEF0F4', stagger: true, layers: [
        { img: RT('ui-a', [[1000, 813], [2000, 1626]]), x: 90, y: 90, w: 1000, alt: 'Rentimo dashboard detail: revenue for the last 30 days on a dark panel, a monthly revenue and occupancy bar chart, and a table of arrivals in the next 7 days' },
        { img: RT('ui-b', [[710, 409], [1420, 818]]), x: 1120, y: 90, w: 710, alt: 'Rentimo metrics chart: total revenue, number of bookings, average daily rate and occupancy rate plotted over five days' },
        { img: RT('ui-c', [[710, 444], [1420, 888]]), x: 1120, y: 529, w: 710, alt: 'Rentimo property details form: name, city and neighbourhood, max guests, beds, rooms and bathrooms, and a list of amenities' },
      ], caption: 'Interface details: dashboard, metrics and property' },
      { type: 'text', n: 6, h: 'Pricing that follows demand.', p: 'Dynamic pricing suggests a nightly rate from demand, occupancy and the competition, and the host decides how aggressive the strategy should be. The pricing calendar lays the result out day by day, so every suggested price is visible at a glance.', side: 'right' },
      { type: 'image', layout: 'full bleed', settle: true, img: RT('laptop', [[1280, 867], [1920, 1300]]), mob: RT('laptop-m', [[960, 1180]]), alt: 'Laptop showing the Rentimo dynamic pricing calendar for April 2020, with demand high, occupancy 65 percent and suggested nightly prices', caption: 'Dynamic pricing (presentation render)' },
    ],
    credits: 'Design by UPIX: brand identity, website design and application design for Rentimo. The office scene, laptop and application layouts are presentation renders; the 3D key visual, photography and illustrations are presentation imagery and are not claimed as UPIX photography or illustration. The website and application are shown as designed.',
    next: 'caapa',
  },
  caapa: {
    id: 'caapa',
    name: 'CAAPA',
    title: 'CAAPA — UPIX',
    intro: 'Brand identity and website design for CAAPA, a professional fulfilment service covering contract logistics, customs, last mile delivery and trucking. UPIX built the symbol from the business itself, a parcel, the letter C and a freight arrow, and carried it from the facade to every page.',
    services: ['Brand identity', 'Web design', 'Development'],
    coverBg: '#0A2329',
    coverNative: true,
    cover: { img: CP_('cover', [[960, 1600]]), alt: 'The CAAPA symbol at monumental scale on deep teal: an orange C and a teal arrow, with fine orange routes running into it from above and out of it to locations in Asia on a world map' },
    live: null,
    blocks: [
      { type: 'text', n: 1, h: 'A parcel, a letter and a direction.', p: 'The CAAPA symbol is drawn from three simple ideas: the hexagon of a parcel seen in perspective, the letter C cut into it, and a freight arrow pointing forward. They share one grid, so the mark reads as a box, an initial and a movement at once. Scroll to watch it assemble.' },
      { type: 'construct', steps: ['Three ideas: a parcel, the letter C and a freight arrow', 'One grid: the parcel sets the hexagon, the C is cut into it, the arrow points forward', 'Two colours: orange planes for the C, deep teal for the arrow', 'The lockup: the symbol beside the CAAPA wordmark'], alt: 'The CAAPA logo assembling: the outlines of a parcel, the letter C and an arrow move onto one hexagonal grid, fill with orange and teal, and become the CAAPA logo with the line Professional Fulfilment Service', caption: 'Logo construction' },
      { type: 'text', n: 2, h: 'From the facade to the business card.', p: 'Orange planes and one deep teal survive every scale, from illuminated signage over a warehouse entrance to letterheads, envelopes and cards. The symbol is used large and cropped where there is room, and small and precise where there is not.', side: 'right' },
      { type: 'image', layout: 'wide', sp: true, img: CP_('brand', [[1920, 1100]]), alt: 'CAAPA signage on a building facade above a glass entrance, beside CAAPA letterhead, envelope and business cards on dark grey', caption: 'Facade signage and stationery (presentation mockups)' },
      { type: 'image', layout: 'full bleed', settle: true, img: CP_('trucks', [[1920, 1280]]), alt: 'Two white CAAPA trucks with the orange and teal logo on their trailers, parked at warehouse loading docks, seen from above', caption: 'Fleet livery (presentation mockup)' },
      { type: 'text', n: 3, h: 'The fulfilment chain in one line.', p: 'For the website, the work behind fulfilment is told in single-ink line illustrations: a warehouse with racking, a forklift and a support agent, and a port with cranes, containers and trucks. Here the warehouse stands in front of the port, and the two move at slightly different depths.' },
      { type: 'comp', layout: 'full', w: [1920, 1600], bg: '#F4F6F6', layers: [
        { img: CP_('ill', [[3200, 1549]]), crop: [1600, 0, 1600, 1549], x: 880, y: 100, w: 1100, par: 24, mw: 94, ml: 6, alt: 'Line illustration: a container port with a crane lifting a container, stacked containers, a warehouse and two trucks at the loading bay' },
        { img: CP_('ill', [[3200, 1549]]), crop: [0, 0, 1600, 1522], x: -60, y: 420, w: 1160, par: -24, mw: 94, ml: 0, mt: -8, alt: 'Line illustration: a support agent with a headset in front of warehouse racking with parcels, beside a forklift' },
      ], caption: 'Website illustrations' },
      { type: 'text', n: 4, h: 'A homepage that maps the network.', p: 'The homepage opens on the same routes that run through the logo, then follows the business down the page: the global network, fulfilment, and contract logistics. Deep teal carries the brand, orange is kept for routes, locations and actions.', side: 'right' },
      { type: 'screen', bg: 'linear-gradient(180deg,#0A2329 0%,#123842 100%)', stage: [1920, 1400],
        strands: { box: [700, -690, 940, 870], x: 497.5, y: -191.3, w: 582.8, paths: CP_STRANDS },
        lap: { img: CP_('laptop', [[1920, 1113]]), x: 210, y: 330, w: 1500, alt: 'Laptop' },
        win: [422.27, 364.42, 1060.85, 742.70],
        page: { img: CP_('web-home', [[1440, 7267]]), alt: 'CAAPA homepage design: Full potential of global businesses over a dark teal hero with the symbol and routes, a world map of locations, fulfilment with pick, pack, label and ship, and contract logistics' },
        stops: [0, 609, 1940, 4035],
        caption: 'Homepage design, scrolling inside the original laptop presentation' },
      { type: 'text', n: 5, h: 'Inner pages with room to breathe.', p: 'Contract logistics, last mile delivery and trucking share one template: a photographic header cut by a white panel, a short statement, then icons, galleries and proof in a calm rhythm. The orange accent appears only where the visitor can act.' },
      { type: 'comp', layout: 'full', w: [1920, 2440], bg: '#123842', layers: [
        { img: CP_('inner', [[1440, 4358]]), crop: [0, 0, 1440, 1440], x: 80, y: 100, w: 1080, shadow: true, alt: 'CAAPA Contract Logistics page design: a warehouse photograph with two workers behind the heading, a row of service icons, worldwide coverage, and receiving and shipment galleries' },
        { img: CP_('inner', [[1440, 4358]]), crop: [0, 1440, 1440, 1578], x: 1200, y: 300, w: 660, par: -40, shadow: true, alt: 'CAAPA Last Mile Delivery page design: a courier handing a CAAPA parcel to a customer, an introduction, and a global coverage band with regions and service icons' },
        { img: CP_('inner', [[1440, 4358]]), crop: [0, 3018, 1440, 1340], x: 680, y: 1260, w: 1160, par: -20, shadow: true, alt: 'CAAPA Trucking Solutions page design: a truck on a motorway at sunset behind the heading, an introduction beside the symbol and routes, and a gallery of trucks cut by orange shapes' },
      ], caption: 'Inner page designs: Contract Logistics, Last Mile Delivery, Trucking Solutions' },
      { type: 'text', n: 6, h: 'The same rhythm on a phone.', p: 'On mobile the pages keep their order and their accents: headers stay photographic, services become a swipeable row, and the teal coverage band still closes each page. The three screens scroll one after another.', side: 'right' },
      { type: 'phones', stage: [1920, 1180], mstage: [1000, 1840], pw: 360, mpw: 380, sprite: CP_('phones', [[1080, 2175]]), phones: [
        { col: 0, h: 2175, x: 300, y: 170, mx: 40, my: 40, alt: 'CAAPA Customs page on mobile: We make customs easy for global trade, clearance services and a teal band with export clearance details' },
        { col: 1, h: 1810, x: 780, y: 90, mx: 580, my: 520, alt: 'CAAPA Last Mile Delivery page on mobile: introduction and a global coverage band with regions and delivery services' },
        { col: 2, h: 1775, x: 1260, y: 250, mx: 40, my: 980, alt: 'CAAPA Contract Logistics page on mobile: introduction, service icons, worldwide coverage and receiving and shipment galleries' },
      ], caption: 'Mobile page designs: Customs, Last Mile Delivery, Contract Logistics' },
    ],
    credits: 'Design by UPIX: brand identity and logo, brand applications and website design for CAAPA. The facade, stationery, fleet and laptop scenes are presentation mockups; the photographs inside the website pages are the client’s material and are not claimed as UPIX photography. The website is shown as designed.',
    next: 'minglo',
  },
};
// Studio page. Team: add real people only. Each entry: { name, role, photo: 'team/<file>.jpg' }.
// Photos are converted at runtime into the studio's bitmap (ordered dither) style, see ditherInto() in main.js.
// Until photos are supplied, the page shows neutral dithered placeholders without names.
export const team = [];
export const teamPlaceholders = 3;

export const capabilities = [
  { title: 'Web design', text: 'Websites designed around what visitors need to find and what the business needs them to do. Structure first, then type, image and motion.', items: ['Site structure and content planning', 'Page design and responsive layouts', 'Motion and interaction direction', 'Design systems for growing sites'] },
  { title: 'Web development', text: 'Fast, accessible front ends and the systems behind them, built by the same team that designed them.', items: ['Front-end development', 'CMS setup and integrations', 'Performance and accessibility', 'Launch and handover'] },
  { title: 'UI/UX design', text: 'Interfaces for platforms and apps where people have work to get done: clear flows, honest states and screens that explain themselves.', items: ['User flows', 'Wireframes and prototypes', 'UI for web platforms and mobile apps', 'Component libraries'] },
  { title: 'Branding', text: 'Identities that stay recognisable from the app icon to a trade show stand.', items: ['Logo and visual identity', 'Typography and colour systems', 'Brand guidelines', 'Brand applications'] },
  { title: 'Graphic design', text: 'Print and digital material that carries the brand consistently.', items: ['Presentations and sales material', 'Social media templates', 'Print and event material', 'Icons and graphic elements'] },
  { title: 'Website maintenance', text: 'Care after launch, so the site stays secure, quick and up to date.', items: ['Updates and security monitoring', 'Content changes and new pages', 'Performance checks', 'Ongoing design and development support'] },
];
