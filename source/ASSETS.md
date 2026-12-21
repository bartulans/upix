# Asset manifest (preview only; nothing here is approved for public launch)

| File prefix | Project | Source | Notes / status |
|---|---|---|---|
| upix-logo.svg, favicon.svg | UPIX | traced from upix.rs/wp-content/uploads/2021/03/upix.png | Replace with original vector |
| hero-evol, work-evol, reel-evol | Evol. | upix.rs/.../2016/08/img-5.jpg | Older (2016) brand work; check latest version |
| hero-rentimo, work-rentimo, reel-rentimo-house | Rentimo | upix.rs/.../2023/08/image2.jpg | 3D render origin to confirm |
| reel-rentimo-office | Rentimo | upix.rs/.../2023/08/mckp1.jpg | Signage mockup; mockup licence to confirm |
| hero-naviroc, work-naviroc, reel-naviroc | NAVIROC | upix.rs/.../2023/08/mockup.jpg | Container mockup; licence to confirm |
| hero-oceanx, reel-oceanx-arrow | OceanX | upix.rs/.../2023/08/gif-1.gif (still) | Brand graphic |
| work-oceanx, reel-oceanx-web | OceanX | upix.rs/.../2023/08/page11.jpg | Website design; contains stock photo areas (cropped out of work card) |
| hero-caapa, work-caapa, reel-caapa | CAAPA | upix.rs/.../2023/08/img1-2.jpg | Building signage mockup; licence to confirm |
| reel-turkombi | Turkombi | upix.rs/.../2023/08/img3.png | Only 719px source; low priority |

Client permission for publication: confirmed scope only for Minglo. All other projects: scope, rights and release to confirm (see 04_Portfolio_Inventory).


## Minglo (v0.4): public/assets/img/minglo/
Source: Figma file "MINGLO" (hzvcZHIvsPwwqxtGyDy8VS), page "UPIX — Website Export — Claude" (node 9179:27416).
That page holds refined copies of the eight portfolio compositions from "UPIX — Portfolio Showcase — Claude" (9156:27416); original client pages were not touched.
Editorial headings, paragraphs and section labels were removed from the images and live as HTML in src/data.js (caseStudies.minglo).

| Files | Figma frame | Notes |
|---|---|---|
| cover-* , card-port-* | 01 Cover (9179:27417) | v0.5: wordmark and photo proportions corrected. Event photo: rights to confirm |
| overview-*, card-wide-* | 02 (9179:27453) + final participants screen from the live demo | Prototype phone replaced; demo data in UI |
| brand-* | 03 (9179:27710) | Original Minglo logo, mark, type and palette |
| website-* | Fresh capture of https://minglo.app/ hero, 1440×900 viewport at 2x (8 Dec 2026) | Replaces the low-res raster from 04 |
| platform-*, reel-platform-* | 05 (9179:28662) | Demo data in UI |
| mobile-*, card-land-*, reel-mobile-* | Frames 30, 148, 236 of the live product demo animation on minglo.app (hero), screens cropped at native resolution and composed on ink | Replaces the older prototype phones of 06. Touch indicator removed from 2 frames. Demo data in UI |
| details-* | 07 (9179:30918) | Tooltip re-exported on its own (export glitch) |
| whitelabel-* | 08 (9179:31009) | Tenant brands shown are event clients: permission to confirm |

## Studio (v0.6)
- No new image files. Team cards are generated placeholders (canvas gradient + ordered dither), not photographs of anyone.
- Featured Project card reuses minglo/card-port-*.webp (same source and status as above).
- Needed: team portraits (originals, any colour), names and roles as the team wants them shown; optional studio photos if the office strip should be added later.

## Evol. (v0.7): public/assets/img/evol/ + work-evol-*.webp
- Source: Figma file "Evol-brandbook" (G8TzCZzyQ9TT1SEAbZEEmU), new page "UPIX — Portfolio Showcase — Claude" (5306:2). Original pages untouched.
- Compositions: 01 Cover 5306:3 (cover-*, card-port-*), 02 Identity 5306:62 (identity-*, work-evol-*), 03 Pattern 5306:108, 04 Photography 5306:220 (photography-*, card-land-*), 05 Social 5308:2, 06 Website current 5308:10, 07 Applications 5308:288, 08 Website earlier versions 5308:291.
- Built only from UPIX originals in the file: logo vectors, pattern, brandbook photos (duotone), real social posts, website designs v1/v2/v3, van and stationery mockups. No AI generation, no stock downloads.
- Not used: ThemeForest reference frames, "ChatGPT Image" layers, lorem templates, posts that look AI-generated, QR-led sector stories, company profile pages (cropped), the brandbook web slide (uses a third-party site capture).
- Open: rights for photos inside the brandbook and on evolcargo.com (appear to be stock); partner logos and people in social posts; the stationery mockup in 07 shows brandbook placeholder text (lorem ipsum) on the letterhead and business card.
- Deferred: hero-evol-525.webp and reel-evol-*.webp are still the v0.6 images (Showreel + homepage hero updates postponed).

## Minglo overview (v0.7)
- Figma "MINGLO" (hzvcZHIvsPwwqxtGyDy8VS), page "UPIX — Website Export — Claude", frame 9191:31170: rasters (3x) of the original frames 9179:27490 (organiser calendar) and 9179:29953 (participants). Exports overview-800/1280/1600, card-wide-800/1270 (16:10 crop).

## Own.Solutions (v0.8.1): public/assets/img/own/
- Source: Figma file "OWN (Copy)" (NhzKpmWZh1PSuf7FgGntVv), page "UPIX — Portfolio Showcase — Claude" (4406:4). Original pages untouched. The rejected v0.8 frames stay on the same page, renamed "v0.8 rejected — ..." and moved down.
- v0.8.1 compositions: 01 Cover "The dot" 4413:2 (cover-*, card-port-*), 02 Identity 4413:9, 03 Own.Assistant bubble 4413:88 (assistant-*, card-land-*), 04 Halftone close-up 4413:132, 05 Website sections 4413:14132, 06 Website details 4413:15073.
- Built only from originals in the file: own. wordmark vectors (924:18397), logo family (917:593, 925:19, 1329:38, 1329:13), Own.Assistant icon set (3092:200, 3092:164), halftone texture (1328:3670), holiday ornament (670:4668) and LinkedIn post (687:23141), Own.AI page design 3283:3933 (sections cropped, no hero). "Aa" is set in Poppins, the website typeface. No AI generation, no stock downloads.
- Not used: mesh-heavy social and call graphics, email banner grids, Figma web hero (Adobe Stock watermark), "2 338994" smoke-ring image (stock-style file name), client logos (Harlequins, Jadrolinija, ICM, Resimac, CroAI, Cjenolovac), CEO and team photos, PPT stock photos, Old design, Aplauz/Gamigo/Barba AI/ICM material.
- Missing for a fuller story: physical applications, print, business cards and photography. None exist in "OWN (Copy)", upix.rs has no OWN page, and the UPIX Portfolio Figma file (QVBQuhlOTMRUUUbdCjlBqg) is blocked by the Figma Starter MCP limit.
- Open: confirm UPIX scope (design only, or development too); licence of the Adobe Stock hero on the site.

## Own.Solutions (v0.8.2): website showcase
- New: web-signature-*, web-product-*, web-live-* (800/1280/1920, 1920x1240 source). Removed: web-sections-*, web-details-* (v0.8.1, rejected; frames 4413:14132 and 4413:15073 kept in Figma, renamed "v0.8.1 rejected").
- W1 Signature section: Figma 4418:2, crop of the Own.AI page design (Frame 221, 1641:3936), no hero (stock-style image there).
- W2 Own.Assistant product: Figma 4418:73, crops of the Own.Assistant page design (1497:3966): headline card + dashboard.
- W3 Live on desktop and mobile: composed locally from captures of the live own.solutions site (desktop 1904 px, mobile 375x812 x3). Not in Figma: image upload to Figma is blocked from this environment. Sources in source-images/own/.
- Dashboard figures are the client's product UI shown as page design, not claimed as UPIX product work.

## Nordix (v0.9): public/assets/img/nordix/
- Source: Figma file "Nordix (Copy)" (BrY8pHNxQaSrEWnsZrfYhH), page "UPIX — Portfolio Showcase — Claude" (2004:2). Original pages (Logo, Pattern, Design) untouched; compositions are built from clones of original frames and vectors.
- N01 Cover "The X" 2004:3 (cover-*, card-port-*): X mark 169:56 and white logo 169:46 on the 2026 background 624:831.
- N02 Identity 2004:392 (identity-*, card-wide-*): colour logo 169:2, grid from Pattern slide 251:1546, module shape 251:2231 in the four logo colours (#14345C, #016AA6, #C60C32, #FFCB00).
- N03 Two editions 2004:1101 (editions-*): Save the date 251:604 (2025) and invitation 614:19 (2026), split by a 45 degree clip.
- N04 Roll-ups 2004:x "N04 — On site" (rollups-*, card-land-*): roll-ups 507:2270, 3404, 3782, 4160, 2648, 3026.
- N05 Event screen (stage-*): ultra-wide 2026 screen 596:558, full and detail.
- N06 Digital (digital-*): registration visual 146:2 and invitation email 35:2192.
- Not used: speaker photos and portrait cards, sponsor and partner logo walls, polo shirt mockup (generic stock mockup), early "e-cross forum" drafts and logo explorations, the Stockholm wayfinding map (third-party hotel logos).
- Open: rights for photography inside the designs (Stockholm skyline and square, prism images on roll-ups, conference photos in the email); NeX e-Commerce hub, Crossborderit and Epicenter logos appear as printed on the originals; UPIX scope inferred from the Figma file (confirm); no website design in the file and nordix-forum.com is offline, so the case has no web section; N05 assumes the 7904x1216 frames are event screens.

## Nettvia (v0.10): public/assets/img/nettvia/
- Source: Figma file "Nettvia" (FMWTJNqHvRz8b815Bs57Zd), Page 1 (design guide slides 00-05, Homepage 1:8001, About nettvia 1:8645). Compositions on new page "UPIX — Portfolio Showcase — Claude" (2:3), built from clones; originals untouched.
- N01 Cover 2:4 (cover-*, card-port-*): symbol vectors 1:6369 + 1:6372 from logo 1:6355, white logo 1:6391.
- N02 Identity 2:28 (identity-*): logo 1:6355, interlocking links 1:7000-1:7003 from Colors slide 1:6971.
- N03 Applications 2:101 (applications-*): business card and letterhead close-ups of the stationery mockup 1:6780.
- N04 Homepage 2:294 (homepage-*, card-wide-*): first screen of 1:8001.
- N05 Network diagrams 2:831 (network-*, card-land-*): The Problem / The Solution section of 1:8001.
- N06 About 2:1368 (about-*): hero and Vision/Mission of 1:8645.
- N07 Journey (journey-*): User Journey Timeline and comparison card of 1:8001.
- Not used: social templates (lorem ipsum placeholder copy, stock-style photos), partner logo rows (Allianz, Atradius, Coface, Plusius, Moank, Neutral Air Partner), dashboard mockup ("Hi, George", sample figures), stats band and footer (New York address on the design).
- Open: development and launch status of the website (presented as design only); rights for photos in the designs (portrait in About hero, stamp photo, globe image "7045133_Network_Interconnected", pexels photo); stationery is a mockup from the design guide, not a photographed print run; figures on the homepage cards (+40 hours, $4000, 100%) are the client's copy, not claimed as results.

## v0.10.1 — Nettvia (9 Dec 2026)
Figma FMWTJNqHvRz8b815Bs57Zd, page "UPIX — Portfolio Showcase — Claude" (2:3); editable masters, clones of Page 1 originals only:
- N01 cover 2:4 (960x1600): symbol 1000 wide, white logo 680 wide.
- N02 identity 2:28 (1920x1240): logo 640 wide, optically centred; links centred vertically.
- N03 stationery 2:101 (1920x1300): tight crops of mockup 1:6780 at 1.35x (business card back, envelope top without placeholder address, envelope with flap, letterhead) with live shadows. Front card (placeholder name) and pencils excluded.
- N04 homepage 2:294 (1920x1400): hero of 1:8001 at 0.88x bleeding right and bottom, blue link 1:7000 behind it.
- N05 problem/solution 2:831 (1920x1120): panels rebuilt from 1:8339/1:8340, diagrams 1:8394 (0.88x, uncropped) and 1:8351, captions single line, matched baselines.
- N06 About 2:1368 (1920x1760): hero of 1:8645 with bottom fade, Vision/Mission panel below at 0.729x.
- N07 journey 2:3473 (1920x1000): timeline (1:8001) bleeding left, comparison card 1:8172 tight crop beside it.
Sources: source-images/nettvia/p01–p07.png (full resolution).

## v0.11 — Equation (9 Dec 2026)
Figma vNeA8RANCo5duoTTdx905M (Equation Copy), new page "UPIX — Portfolio Showcase — Claude" (2003:16). Built only from clones/image fills of the Website page (5:66); originals untouched.
- E01 cover 2003:17 (960x1600): retail window photo (image fill of 254:518, 4096x2734, at 0.43x) in an arch, white badge 170:805, base grid 170:1121.
- E02 identity 2004:2 (1920x1240): badge 170:745 + base grid panel 170:557 with letters 231:30, 170:616, 170:618.
- E03 website 2005:2 (1920x1250): homepage 127:374 hero + marquee band, Retail Design 244:170 hero, at 0.85x.
- E04 photography 2004:272 (1920x1240): exhibition photo (264:454) in arch, leather detail (254:518), brass drops (265:548) in circles.
- E05 custom type 2004:122 (1440x1800): lettering 258:36 (projects), 254:516 (retail design), 269:735 (get in touch), line pattern 170:1077, palette 170:1071–1076.
- E06 closing 2005:325 (1920x1700): Retail Design 244:170 quote/footer at 1.2x bleeding left and bottom on navy, copper arc 170:1176.
Excluded: alternative stationery direction (purple "équatio" wordmark, Logo page 134:2), "Nogo" and "Direction" exploration sections, mood images on Logo page, lorem ipsum "About the project" blocks, the exhibition stand image 231:115 (looks like a render, origin unverified), photos with identifiable people.
Sources: source-images/equation/p01–p06.png (full resolution).

## v0.11.1 — Equation (10 Dec 2026)
- E01 2003:17: added "badge backing disc (presentation)" ellipse behind badge 170:805.
- E03 2005:2 (1920x1312): Retail Design dark 390:30, y 0–620 (hero) + y 1140–1812 (Louis Vuitton block), 1:1.
- E06 2005:325 (1920x1368): 390:30 y 2215–2885 (Berluti) + y 3290–3968 (Chanel), 1:1. Placeholder "About the project" lorem text excluded by the crops.
Sources: source-images/equation/ (v0.11.1 files replace p01, p03; p06-website-blocks replaces p06-closing).

## AERO (v0.12) — public/assets/img/aero/
Source: Figma fFo8cgQLTVsCvtug9F6zgj, page 6002:6136 (clones of original nodes; originals untouched).
- cover (A01 6002:6137) — display 3792:3011 imagery (sky/palms, plane cutout) + pattern 2609:200 + logo 3792:2988
- identity (A02 6002:6311) — pattern slide 2128:850 + logo 3792:2996
- applications (A03 6004:211) — stationery mockup from guide slide 2146:12 (MOCKUP) + certificate 3778:1255 (member name, logo, number, signature hidden)
- website (A04 6004:704) — homepage design 2394:967 y0–1000
- mallorca (A05 6004:1352) — agm promos 3617:2 + 3605:17
- badges (A06 6004:1444) — lanyard 3796:3851, namecards 3799:50/117/172
- sections (A07 6004:1780) — homepage 2394:967 y1734–2430 and y2664–3127
- campaign (A08 6004:3027) — 3654:2118, newsletters 3635:17, 2931:185 (top 760px)
- cards: card-home (A05 16:10), card-port (A01 3:4), card-land (A02 4:3)
Excluded: Bali 2027, sponsor rollups/logos, speaker cards, web metrics band, partner logos, testimonial, theme reference 2158:5597, aero app UI.
Rights open: photography in the designs (aircraft, hotel, people in web photos) is not UPIX work and not verified event photography.

## NAP Privé (v0.13) — public/assets/img/napprive/
Source: Figma a3mE8euV86TWwDqMi40WAQ, showcase page (clones of Page 1 nodes; originals untouched).
- cover (N01 5:660) — D Maris Bay photo from Experiences 1:3678 (2880x1816) + white logo 1:2034
- identity (N02 5:679) — light arcs 1:1456 from key visual 1:1455 + white logo 1:2034
- homepage (N03 5:700) — Homepage 1:2108 x10–1910 y0–1720 at 1.0105x. Nav typo "Beneftis" fixed in the Figma clone (v0.13.1): original label at opacity 0, "Benefits" rebuilt from reordered glyph slices; same fix in N04.
- investment (N04 5:890, v0.13.1) — The Investment Club 1:3789: hero x10–1910 y10–803 at 1.0105x, type detail x480–1440 y960–1400 (watermark graphic hidden), photo detail x67–1119 y1683–2272 at 0.72x with shadow
- experiences (N05 5:1080) — Homepage 1:2108 y3719–5239
- agenda (N06 5:1270) — agenda posts 1:1179 (Day 1) and 1:1475 (Day 3)
- closing (N07 5:1406, v0.13.1) — The Investment Club 1:3789 y2560–3330 + y3900–4710 at 1.0105x
- cards: card-home/card-port = cover 3:4 crop; card-land = identity 4:3 crop
Excluded: member dashboard/app screens (Valuemax template, sample data), Member Login, LinkedIn templates, AI/stock-looking slide backgrounds, unused event promo with different dates (05–07 Oct).
Rights open: photography (people, venues) not UPIX work; NAP symbol authorship (Neutral Air Partner).

## ACS (v0.14) — public/assets/img/acs/
Source: Figma YWJ9HEyr0ffa4P0TMVQ6CW, showcase page 3007:2 (clones of Logo/Web page nodes; originals untouched).
- cover (C01 3007:3) — red pattern 193:2 + white symbol 27:2140 at ~10x + white wordmark 27:2114
- pattern (C02 3007:263) — guide slide 06 Pattern examples 27:2395 at 1.3x, crop x150–1627 y170–1016, title hidden
- objects (C03 3007:575) — guide slide 07 Objects 27:874 at 1.35x, recoloured grid (#2A1A1D) on #190D0D, title hidden
- icons (C04 3007:858) — guide slide 09 Icons 27:2905 at 2.04x, crop x90–1030 y270–780, title/link hidden
- website (C05 3008:37) — homepage Frame 1 63:5 at 1.27x: hero y0–808 + About y930–1699
- social (C06 3008:884) — posts 5:604 (1080), 5:790 and 50:263 on wine #7F042A
- stationery (C07 3008:1057) — slide 11 Application 52:984 (mockup raster 4096px) at 1.48x; placeholder address, name and phone hidden
- services (C08 3008:2026) — services component 96:129 at 1.27x + four slider states 96:129/96:156/96:182/96:210 (card area only)
- cards: card-home = cover 4:5 crop; card-port = cover 3:4 crop; card-land = objects 4:3 crop
Excluded: social posts with lorem text (5:190, 5:662, 5:284, 5:369, 1:662), post with third-party airline livery (1:620), quote section (portrait), team section (stock portraits with names), footer (lorem, placeholder phone), AI-generated warehouse image 96:224, people photos in service slider states.
Rights open: aircraft and people photography in the designs is not UPIX work; live site aircargo-solutions.com matches the design, development scope unconfirmed (live: null).

## ACS (v0.14.1, 14 Dec 2026) — changed files only
- icons-800/1200/1600 (C04 3007:858, 1600x1840 portrait) — globe icon 30:3454 at 10.5x + row of parcel 29:3329, container 29:3391+29:3427, plane 29:3344, network 29:3375+30:3474, alarm 31:3636+31:3615 at 2.4x (icons-1280/1920 removed)
- website-800/1280/1920 (C05 3008:37, 1920x1995) — 63:5 hero y0–810 at 1.27x, original headline instance hidden and re-set in full from three clipped slices of a clone of 67:387; About text x140–700 y970–1660; 2016 column x735–1348 y1120–1699 at 1.6x
- services-800/1280/1920 (C08 3008:2026, 1920x1240) — Frame 123 260:140 (blob photo mask) at 1.1x + the four slider states 96:129/156/182/210 stacked as cards at 1.2x
- card-home-640/960 (K1 3017:501, 4:5), card-port-480/960 (K2 3017:761, 3:4), card-land-800/1280 (K3 3017:1021, 4:3) — separate art-directed masters, wordmark fully visible on both portrait formats

## ACS (v0.15, 14 Dec 2026) — case re-curated
Showcase page 3007:2, row y0 = sequence A01 cover 3007:3, A02 objects 3007:575, A03 website 3025:369 (new), A04 social 3008:884, A05 stationery 3008:1057; row y2000 = card masters K1–K3 (unchanged); row y9000 = retired v0.14.x frames.
- website-800/1280/1920 (A03, 1920x1600): clones of 63:5 — hero at 1.05x (headline re-set in full from slices of 67:387), About text x140–640 y940–1500 at 1.2x, mission ring badge 81:336 at 1.3x, services photo blob 260:136 + dot 260:138 at 1.0x overlapping the hero edge, Airfreight Wholesale card x891–1368 y3537–3947 at 0.8x
- Removed from the case and from public/: pattern-*, icons-*, services-*

## OceanX (v0.16, 14 Dec 2026)
Figma qZFSrx5osXeczkax90ozfT, page "UPIX — Portfolio Showcase — Claude" (4005:2). Original pages untouched; everything is cloned.
- cover-480/960 (O01 4005:3, 960x1600): clone of the old UPIX hero graphic 4001:1991 at 1.48x (blue half only) + teal module + white logo (463:1474)
- identity-800/1280/1920 (O02 4005:56): logo 463:1474 + symbol 463:1511 cropped at 1500 px on blue
- motion-1.webp, motion-2.webp: the two original animated WebPs from Stefan, unchanged (960x960, 961x960); motion-*-still.webp = one decoded frame each for Pause / reduced motion
- before-800/1280/1440 (O03a 4007:2) and after-800/1280/1440 (O03b 4007:4): top 1300 px of the old homepage raster 4001:1989 and the redesigned homepage raster 4001:1986, both scaled to 1440 wide
- modules-800/1280/1920 (O04 4007:6): redesigned homepage raster at 1:1, y1059–2151, on brand blue
- social-800/1280/1920 (O05 4007:9): invitations 1704:133 (São Paulo, Intermodal 2025) + 2322:2 (Member Dinner, Birmingham)
- tote-800/1280/1920 (O06 4007:114): KL 2023 bag back 463:1515 + front 463:1473 as a diptych
- card-home-800/1280 (K1 4009:2, 4:3), card-port-480/960 (K2 4008:55, 3:4), card-land-800/1280 (K3 4008:60, 4:3)
Excluded: founder video and portrait, Breakbulk ambassador visual, QR codes, Cairo "ox cover" (looks AI-generated), mandala pocket cloths, 2022 wireframes and lorem pages, third-party screen captures, Google Play screenshots.
Rights open: photography in the website and invitations is stock or third-party; Intermodal and Multimodal logos belong to the organisers; live site not verified in this round (live: null).

## OceanX (v0.16.1, 15 Dec 2026) — changed files
- before-800/1080 (O03a 4007:2, 1080x1040): raster 4001:1989 at 1:1, crop x260–1340, y20–1060
- after-800/1080 (O03b 4007:4, 1080x1040): raster 4001:1986 at 1:1, crop x160–1240, y0–1040
- social-800/1280/1920 (O05 4007:9, 1920x1200): 1704:133 at 1600 wide + 2322:2 at 820 wide, overlapping lower right with shadow
- Removed: before/after-1280/1440

## Neutral Air Partner (v0.17, 15 Dec 2026) — public/assets/img/nap/
- cover-480/960 (C2 16063:2, 960x1600, v0.18): NAP Overview 2026 turbine (hash 61c957a5) + six-segment rings (slide 10 12460:189), master logo negative, DISCOVER NAP lockup. Cards: card-home (16065:2, 1:1), card-port (16065:53, 3:4), card-land (16065:104, 4:3). Replaces the pentagon-mask cover N01 (archived).
- identity-800/1280/1920 (N02 16024:1836, 1920x1240): master logo 2515:6159 + network logos (NAC 8466:11, NAF 7028:615, NAX 8466:7, NAV 8466:10, NeX 15577:2, Pharma 12452:261) + pattern 351:3149
- homepage-800/1280/1920 (N03 16025:2, 1920x1960): live neutralairpartner.com captures (hero on the NAC DISCOVER slide, intro, networks)
- discover-800/1280/1920 (N04 16025:6, 1920x1505): DISCOVER campaign slides from the live hero slider; wordmarks from the live site
- networks-800/1280/1920 (N05 16025:11, 1920x2144): live homepage network sections (viewport segments)
- platforms-800/1280/1920 (N06 16025:15, 1920x1415): live NAF and NAP Pharma sites as overlapping bleed crops on dark
- comms-800/1280/1920 (N07 16027:2, 1920x998): press headers 13482:1158, 8075:388, 8075:608, 8075:1056, 8075:1274, 13351:879
- openap-800/1280/1920 (N08 16026:442, 1920x1970): OPENAP Asia 2025 Save the Date 5694:457, roll-ups 5449:1918/3166/3227, promos 5443:3, 5439:251
- card-home-800/1280 (K1 16028:2, 1:1), card-port-480/960 (K2 16028:875, 3:4), card-land-800/1280 (K3 16028:1768, 4:3)
Excluded: NAP Privé (pages 1:53, 1:60 and promos), Nettvia and other projects, OLD LOGOS, old NeX eCommerce hub header 8075:829, OPENAP 2026/2027 and China 2027 teaser, OPENAP Redesign 1:58, DraftsYard, Visa/Airwallex slide, member/airline logo carousels, empty PPT backgrounds.
Rights open: hero and campaign photography on the live site (stock or generated, not claimed), sponsor/association logos, development scope (claimed per upix.rs "Web Design, Web Development").

## reChocolize (v0.19, 15 Dec 2026) — public/assets/img/rechocolize/
- cover-480/960 (R01, 3:5), packaging-800/1280/1920 (R02), slider-1440.webp (animated, 8.3 s loop, 3.1 MB, recorded on rechocolize.com at 0.25x playback, staged on the site's gold pattern) + slider-1440-still.webp, story-800/1280/1440 (R04, 4:5 excerpt of live Our story panel), mobile-800/1280/1920 (R05), card-home-960/1440 (3:2), card-port-480/960, card-land-800/1280.
- Not UPIX work / not claimed: packaging and product photography (authorship unconfirmed), coffee table photo in Our story (likely stock). Excluded: old UPIX portfolio metrics (260%, 700K), its decorative covers, Instagram thumbnails, glass serving shots comp (archived).

## Turkombi (v0.20, 16 Dec 2026) — public/assets/img/turkombi/
- Sources: upix.rs/portfolio/turkombi/ (brief text, elongated-bear vector `turkombi.svg`, wordmark `turkombi.svg`) + Figma UPIX Portfolio file QVBQuhlOTMRUUUbdCjlBqg, page "Portfolio", frame "Turkombi" 24:89 (original, untouched; read-only). Full symbol vector 276:1805 (2043x590), wordmark group 41:2, Baloo 2 typeface, colours green #30B894 / ink #111325 / grey #DBDEE2.
- cover-480/960 (960x1600, dark split: the complete symbol wrapped across two lines like a sentence, green on ink). card-home-480/960 (4:5), card-port-480/960 (3:4), card-land-800/1280 (4:3): same wrap concept, re-art-directed per format.
- symbol-800/1280/1920 (full-length symbol, white on green, 1920x820).
- type-700/1200 (Baloo 2 type specimen + oversized lowercase "a", 1200x1500, "narrow" layout).
- vehicle-800/1280/1920: generic "Heavy-truck-mockup-03" 3D render (Figma hash d92435b5…, native 3000x1909), cropped to show the whole vehicle with intentional margins, native resolution, no upscale.
- office-800/1280/1920: generic "Meeting-room-02" 3D render (hash 9d22c2055c…, native 3000x2001), lightly cropped.
- stationery-800/1280/1920: composite built from the "Floating_Stationary_Mockup" render (hash 0477e766bc…, native 2000x1334): two business-card crops (dark + green, logo-only) recomposed with soft shadows on a neutral field. The card showing a placeholder name/address/lorem letterhead was excluded; nothing was added or invented.
- Not UPIX work / not claimed: the vehicle, office and stationery renders are generic 3D mockup templates (not UPIX photography or 3D work) — labelled "(render)" in the case. No website exists for this project; "Brand identity" is the only service claimed.
- Excluded: old UPIX portfolio lorem letterhead/signature/address, placeholder person name, stock-style forest-road photo (no clear compositional purpose found), old type-specimen sheet background photo.
