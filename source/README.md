# UPIX website source (v0.28.2, 17 Dec 2026, plus local changes from 21 Dec 2026)

Home (Hero, Statement, Selected Work, Showreel, Contact, Footer), Work (/work/), 17 case studies (/work/<id>/) and Studio (/studio/), each a prerendered HTML page. Live at https://upix.rs/: a push to main that changes site/ deploys it (.github/workflows/deploy.yml).
The heading above originally read "v0.7, 8 Dec 2026"; the changelog below runs from v0.2 to v0.28.2.

## Run
    npm ci              # first time
    npm run dev         # local dev server, http://localhost:5173, reloads on save
    npm run build       # builds to dist/ (relative paths)
    npm run build:live  # production build to dist-live/ (indexable, robots.txt, sitemap.xml, .htaccess, api/contact.php)
    npm run check:site  # compares dist-live/ with ../site
    npm run build:site  # builds and replaces ../site
`vite.config.js` generates index.html from index.template.html: it injects the original logo shapes and
normalises line endings to LF. This is the Node port of the former Python step, so Python is no longer needed.
See ../CLAUDE.md for current project rules. The changelog below is history: recount case studies from src/data.js.

## Structure
- index.template.html  source markup (logo placeholder; vite.config.js writes index.html, git-ignored)
- vite.config.js       logo injection + dev/preview ports
- scripts/             compare-site.mjs (dist-live vs ../site), publish-site.mjs (dist-live -> ../site), readability.mjs (Flesch)
- src/styles.css       tokens, layout, responsive rules, reduced-motion rules
- src/render.js        markup of every page as strings, shared by the browser and the build (no DOM access)
- src/pages.js         complete HTML page per route: head, structured data, 404, sitemap (build and dev server only)
- server/              contact form endpoint, example settings, .htaccess and the hosting setup guide (README.md)
- src/main.js          router, nav letter roll, menu, header auto-hide, hero controls, statement fill, type band, Selected Work, Work canvas, case template, Studio, form
- src/reel.js          Showreel "Six Sides": the full-screen hero (v0.28, hero since 21 Dec)
- src/*-brand.js       original vector paths: ae (AERO), pw (Priority), rt (Rentimo), cp (CAAPA), ev (Evol.)
- src/seo.js           title and description of every route
- src/data.js          projects, homeOrder, nextMap, workTile/workSlots/workList, caseStudies, team, capabilities
- public/assets/       self-hosted Inter variable font, UPIX logo SVG, WebP images
- ASSETS.md            source and rights status of every image

## Dependencies
Build only: Vite 6.3.5. No runtime libraries. Font: Inter (SIL OFL), self-hosted.

## Known gaps
- Contact form posts to /api/contact.php. It works once the settings file exists on the server (server/README.md); the preview has no endpoint and shows the email fallback.
- Images are re-captured from upix.rs / minglo.app at max 1600px; replace with originals from Figma.
- Budget options (USD, confirmed 24 Dec 2026) are listed in index.template.html and in BUDGETS in server/contact.php: change both together. Timeline options are placeholders to confirm.

## v0.2 changes
- Original UPIX logo vector (logo_final.svg) replaces the traced version; favicon rebuilt from it.
- Hero: pixel effects removed; static four-card stack (-20/-10/-5/+5 deg), staggered entrance, cursor-follow arrow, fast exit on scroll.
- Desktop nav with letter-roll hover (menu below 1200px), fixed Novi Sad local time label.
- Statement assembles from scattered words as you scroll.
- Work: service pills removed. Showreel: hard cuts with edited hold times, no Ken Burns. White typographic footer.
- Location: Novi Sad, Serbia only.

## v0.3: Work page
- Route: /work/ (real addresses since 24 Dec 2026; the #/work links in the version notes below are the old form and redirect).
- Desktop (>=1200px): fixed oversized "Work" title; 12 project cards on a 2600x2300 tile that repeats endlessly; pan with wheel/trackpad (both axes), drag with inertia, or arrow keys on the focused canvas. Hover: cursor circle + project name rising letter by letter.
- Tablet and mobile (<1200px): single-column list, one entry per project with name and sector.
- Each project appears twice on the canvas with two different existing images; no new visuals were made.
- Page change: short fade, focus moves to the new page heading, nav WORK marked as current.
- Only Minglo links out (minglo.app); other cards are marked "case study coming soon".


## v0.4: Minglo case study (#/work/minglo)
- Data-driven template: `caseStudies` in src/data.js, rendered by `caseView` in src/main.js. Block types: `text` (heading, paragraph, pale "/ n" index, left or right), `image` (layouts full, wide, left, right, optional caption), `statement` (word-by-word rise). Hero (tall cover with slow parallax, title, intro, services), credits with Live project pill, and a Next link are fixed parts of the template. A new case study = one more entry in `caseStudies` plus `case: '#/work/<id>'` on the project.
- Motion: cover opens upward, images reveal with a clip and slight settle, text rises, statement words lift. All off with reduced motion.
- All Minglo cards (Selected Work, Work canvas, Work list) link to the case study; minglo.app is linked only from the Live project pill.
- Temporary Minglo images replaced by exports from the Figma page "UPIX — Website Export — Claude" (see ASSETS.md).
- Work page: headings focused by the router no longer show an outline (keyboard focus rings unchanged); on desktop the header and time label sit on white over the moving cards.


## v0.5: image fixes
- Distortion source: the Minglo cover composition in Figma. The wordmark had been resized non-uniformly (33% too tall) and the event photo used a crop that squeezed it to 75% width. Both fixed on "UPIX — Website Export — Claude" (wordmark back to the lockup ratio 3.47:1, photo set to proportional Fill, sign copy re-placed on the signs). CSS containers were already proportional.
- Website image: fresh 2x capture of the live minglo.app hero (2760×1550), replacing the blurry raster.
- Mobile image: three screens from the live product demo on minglo.app (participants, matched calendars, meeting confirmation), replacing the older Figma prototype screens. The demo's touch indicator dot was removed from two frames; UI untouched.
- Overview and homepage card: the old phone prototype in composition 02 is replaced by the final participants screen.

## Image rule (all portfolio projects)
1. Never stretch. An image is shown either at its own ratio (`height:auto`) or inside a frame with `object-fit: cover` (intentional crop) or `contain`.
2. For cards and cropped frames, export a dedicated crop at the target ratio (art-directed), e.g. card-wide 16:10, card-land 4:3, card-port 3:4, reel 16:10.
3. In Figma, scale only proportionally (Shift / `rescale`), and use Fill or Fit for image fills, never a free Crop that changes the ratio.
4. QA: `qa/stretch.py` checks every rendered image on every route at four widths and fails if a box with `object-fit: fill` differs from the image ratio by more than 1%.

## v0.6: Studio page (#/studio)
Layout follows the Möbius studio page: sticky display title ("We are / UPIX") with a side note and link, intro copy at column 3; a sticky statement that reveals word by word on scroll and fades as the team cards rise over it; three staggered team columns with parallax (desktop only); a principles list (A/ B/ C/) beside a sticky side panel; a Capabilities section with an accordion (replaces Möbius "Careers"); a Featured Project marquee linking to the Minglo case study.
- Skipped on purpose: the Möbius office photo strip (no studio photos yet) and careers/job listings (none verified).
- Team: no people are invented. Three neutral placeholder cards ("UPIX team / Portrait to follow") until real portraits arrive.
- Adding team members: fill `team` in src/data.js with `{ name, role, photo }` (photo = path under public/assets/img/). Placeholders disappear automatically, and so does the "portraits are being photographed" note.
- Bitmap treatment: `ditherInto()` in src/main.js draws every portrait into a canvas with an 8x8 Bayer ordered dither (two tones, 3px cells), cover-fitted proportionally (never stretched) and fading into solid ink at the base so names stay legible. Supply colour or greyscale originals; no pre-processing needed.
- Capabilities copy uses only services UPIX offers and sectors already shown in Work (airfreight broker, ocean freight, seafreight network, fulfilment, events, rental technology). No statistics, awards, clients counts or testimonials.
- Nav, menu and footer "Studio" links now open #/studio (aria-current="page" there). The Home statement anchor (#studio) is unchanged.
- Tested (Playwright, Chrome): 1920/1440/1200/1024/768/390/320, no console errors, no horizontal scroll, heading focus on route change, accordion by mouse and keyboard, reduced motion (all words visible, no parallax), featured card opens #/work/minglo. Regressions: Home interactions, Work, Minglo case study and the image stretch audit (now including #/studio) all pass.

## v0.7: Evol. case study (#/work/evol) + Minglo overview
- Evol. case study uses the same data-driven template: add an entry to `caseStudies` in src/data.js (helper `E()` for evol/ images). 7 text blocks, statement, 8 images, credits, Live project (evolcargo.com).
- New optional `next` field on a case study: the Next link goes to that project (Minglo -> Evol. -> Minglo); without it, Next goes to All work.
- Evol. cards (Home Selected Work, Work grid, Work list) now open the case study. New card images: work-evol-*.webp (16:10), evol/card-port-* (4:5), evol/card-land-* (16:10).
- Minglo overview replaced: a two-panel composition (organiser calendar, attendee participants screen on the brand gradient) exported sharp from the original vector UI. Home Minglo card uses a 16:10 crop of it.
- Deferred by request: Showreel frames and the homepage hero collage keep their v0.6 Evol. images until all case studies are done.
- Tests this round (targeted): Evol. route at 1440/1024/390 (cards link, title, focus, reveals, no overflow, live link, Next/back, no console or network errors); image-stretch audit on Home, Work, both case studies and Studio at 1920/1440/1024/390: 0 issues. Full regression is planned for the end.

## v0.8: Own.Solutions case study (#/work/own)
- New `caseStudies.own` entry (helper `O()` for own/ images): 5 text blocks, statement, 6 images, credits, Live project (own.solutions). Next chain: Minglo -> Evol. -> Own.Solutions -> Minglo.
- Own.Solutions added as the 7th project: Home Selected Work (col 3, below CAAPA), Work grid (portrait + landscape card; tile widened from 2600 to 3000 px, `TILE` in src/main.js), Work list.
- Copy describes only what is visible in the Figma file: identity, mesh and halftone graphics, social and email system, website design. Development of own.solutions is not claimed (scope to be confirmed).
- Deferred by request: Showreel and homepage hero untouched.
- Tests this round (targeted): Own route at 1440/1024/390 (cards link, title, focus, 12 reveals + statement, no overflow, live link noopener, Next/back, no console or network errors); Evol. route regression; image-stretch audit on Home, Work, all three case studies and Studio at 1920/1440/1024/390: 0 issues.

## v0.8.1: Own.Solutions rework
- v0.8 OWN presentation rejected; replaced with a cover and five new compositions (identity, Own.Assistant symbol, halftone close-up, website sections, website details). Mesh graphics no longer lead; the cover is built on the brand's dot.
- Case copy rewritten (5 text blocks, statement, 5 images). New Home/Work card images from the new cover and the Own.Assistant composition.
- Hero, Showreel and other projects unchanged.
- Tests (targeted): Own route at 1440/1024/390 (11/11 reveals, links, Next/back, focus, 0 console or network errors); image-stretch audit on all routes at 4 widths: 0 issues.

## v0.8.2: Own.Solutions website showcase + homepage statement
- OWN website section redesigned as three different compositions (05-07 in the case study); the first part of the case (cover, identity, Own.Assistant, statement, halftone) is unchanged.
  - 05 "A page with a pulse.": the Own.AI signature section (tablet breaking out of the slate band, statement, Difference cards) as one large sheet on a dark ground.
  - 06 "The product, made clear.": Own.Assistant headline card layered over a large, readable Control Center dashboard on mint.
  - 07 "Live, at every width.": the live own.solutions homepage on desktop overlapped by two mobile screens on brand green.
- Homepage statement: the scattered-word animation is removed. Words never move; the sentence sits in readable grey (#8c8c8c) and fills to ink word by word as it is scrolled through (`data-read`, src/main.js). Reduced motion shows it fully in ink. Global rule: no animation for its own sake.
- Hero, Showreel and other projects unchanged.
- Tests (targeted): Own route at 1440/1024/390 (reveals, links, Next/back, focus, 0 console or network errors); statement at 1440/390 (progressive fill, no transforms, 0 errors); image-stretch audit on all routes at 4 widths: 0 issues.

## v0.9: Nordix case study (#/work/nordix)
- New `caseStudies.nordix` entry (helper `N()` for nordix/ images): 5 text blocks, statement, 5 images, credits. No Live project link (the original website is offline). Next chain: Minglo -> Evol. -> Own.Solutions -> Nordix -> Minglo.
- Nordix added as the 8th project: Home Selected Work (col 8, 16:10 card, `.project:nth-child(8)`), Work grid (landscape + portrait card; tile widened from 3000 to 3400 px, `TILE` in src/main.js), Work list.
- Compositions: Figma file "Nordix (Copy)" (BrY8pHNxQaSrEWnsZrfYhH), new page "UPIX — Portfolio Showcase — Claude" (2004:2), frames N01-N06.
- Deferred by request: Showreel and homepage hero untouched.
- Tests (targeted): Nordix route at 1440/1024/390 (cards link, title, focus, 11/11 reveals + statement, no overflow, Next/back, no console or network errors); Own route Next now goes to Nordix; Work tile card overlap check; image-stretch audit on all routes (now including #/work/nordix) at 4 widths: 0 issues.

## v0.10: Nettvia case study (#/work/nettvia)
- New `caseStudies.nettvia` entry (helper `V()` for nettvia/ images): 6 text blocks, statement, 6 images, credits. No Live project link: development and launch are not confirmed, so the website is presented as design. Next chain: Minglo -> Evol. -> Own.Solutions -> Nordix -> Nettvia -> Minglo.
- Nettvia added as the 9th project: Home Selected Work (`.project:nth-child(9)`, 16:10 homepage card), Work grid (portrait + landscape card; tile widened from 3400 to 3800 px, `TILE` in src/main.js), Work list.
- Compositions: Figma file "Nettvia" (FMWTJNqHvRz8b815Bs57Zd), new page "UPIX — Portfolio Showcase — Claude" (2:3), frames N01-N07.
- Deferred by request: Showreel and homepage hero untouched.
- Tests (targeted): Nettvia route at 1440/1024/390 (cards link, title, focus, 13/13 reveals + statement, no overflow, Next/back, no console or network errors); Nordix Next now goes to Nettvia; Work tile card overlap check: 0; image-stretch audit on all routes (now including #/work/nettvia) at 4 widths: 0 issues.

## v0.10.1 — Nettvia final (9 Dec 2026)
- Nettvia case study refined; only Nettvia images, copy and cards changed. Hero, Showreel and other projects untouched.
- Compositions now vary in proportion: cover 3:5, identity 1920x1240, stationery 1920x1300, homepage 1920x1400, problem/solution 1920x1120, About 1920x1760 (wide layout), journey 1920x1000.
- Copy rewritten around design intent; removed the globe animation claim and the "settled once" functionality phrasing.
- Cards regenerated: card-port (cover crop 3:4), card-wide (homepage 16:10), card-land (problem/solution on navy, 4:3, padded with the composition's own background, never cropped).

## v0.11 — Equation (9 Dec 2026)
- New case study #/work/equation (10th project): Home Selected Work (nth-child(10), 2:3 portrait, col 9 span 4; tablet col 7 span 6) and Work (TILE 4200x2300, two new slots, list view).
- Next chain: ... Nordix -> Nettvia -> Equation -> Minglo.
- Six compositions with varied ratios: cover 3:5 (photo in arch), identity 1920x1240, photography 1920x1240, custom type 1440x1800 (left layout), website spread 1920x1250, closing 1920x1700 (wide).
- Copy separates UPIX scope (identity, lettering, grid, guide, website design) from Equation's own architecture, interiors, exhibitions and photography. Website shown as design (no live link).

## v0.11.1 — Equation refinement (10 Dec 2026)
- E01 cover: navy backing disc behind the white badge (presentation element) so it separates from the photograph.
- E03 website: Retail Design page (dark) at 1:1, hero + Louis Vuitton block; placeholder copy cut out between the two excerpts. 1920x1312.
- E06 replaced: the footer composition is gone; now Berluti and Chanel project blocks of the same page at 1:1 (photography, copper shapes, navy bands), placeholder copy excluded. Asset renamed closing-* -> retail-* (1920x1368).
- Copy for blocks 4 and 5 rewritten around the page system. Cover cards regenerated. E02, E04, E05 unchanged.

## v0.12 — AERO (10 Dec 2026)
- New case study `#/work/aero` (data in `caseStudies.aero`, helper `A`), 11th card on Home (`.project:nth-child(11)`), two Work slots + list entry; Work tile now 4700x2300.
- Next chain: Minglo → Evol → OWN → Nordix → Nettvia → Equation → AERO → Minglo.
- Figma: file fFo8cgQLTVsCvtug9F6zgj, page "UPIX — Portfolio Showcase — Claude" (6002:6136), compositions A01–A08.

## v0.13 — NAP Privé (10 Dec 2026)
- New case study `#/work/napprive` (data in `caseStudies.napprive`, helper `P`), 12th card on Home (`.project:nth-child(12)`, 3:4), two Work slots + list entry; Work tile now 5200x2300.
- Next chain: ... Equation → AERO → NAP Privé → Minglo.
- Figma: file a3mE8euV86TWwDqMi40WAQ, page "UPIX — Portfolio Showcase — Claude", compositions N01–N07.
- v0.13.1: N04 now The Investment Club (hero + type + photo detail), N07 now the Investment Club closing sections; explore/community assets removed. Nav "Benefits" fixed in the Figma masters.

## v0.14 — ACS (10 Dec 2026)
- New case study `#/work/acs` (data in `caseStudies.acs`, helper `C`), 13th card on Home (`.project:nth-child(13)`, 4:5), two Work slots + list entry; Work tile now 5700x2300.
- Next chain: ... AERO → NAP Privé → ACS → Minglo.
- Figma: file YWJ9HEyr0ffa4P0TMVQ6CW, page "UPIX — Portfolio Showcase — Claude" (3007:2), compositions C01–C08.

## v0.14.1 — ACS refinement (14 Dec 2026)
- A04 icons: portrait composition, one monumental icon + icon row (left layout)
- A05 website: hero headline shown in full, editorial hero + About/2016 composition (full layout)
- A08 services: photo-in-shape + stacked slider cards (full layout)
- Separate card masters per format (Home 4:5, Work 3:4 and 4:3)
- Case layouts now full / wide / left / full / right / wide / full; copy rewritten around UPIX design decisions
- Tests: acs.py (1440/1024/390) no errors, no bad images, no horizontal overflow; stretch.py 48 routes 0 bad; wkov 18 cards 0 overlaps

## v0.15 — ACS re-curated (14 Dec 2026)
- Sequence: cover, brand objects (wide), website (full), social (right), stationery (wide); grid/pattern and icon compositions removed
- One new website composition (hero, About, mission badge, services photo shape and card), replacing both earlier website images
- Copy rewritten around UPIX decisions, sections renumbered /1–/4, statement removed
- Case template: optional `coverBg` per case (mobile cover letterbox colour); ACS uses raspberry, other cases keep the default
- Tests: acs.py (1440/1024/390) no errors, no bad images, no overflow; stretch.py 48 routes 0 bad; wkov 18 cards 0 overlaps; cards checked at 1440/1024/390

## v0.16 — OceanX (14 Dec 2026)
- New case study `#/work/oceanx` (data in `caseStudies.oceanx`, helper `X`). OceanX was already the 5th Home card and had two Work slots: they now link to the case and use new art-directed masters (Home 4:3, Work 3:4 and 4:3, list 3:4). Home layout, hero card stack and Showreel unchanged (hero-oceanx-* and reel-oceanx-* still used there).
- Next chain: ... NAP Privé → ACS → OceanX → Minglo.
- New block types in the case template:
  - `compare`: before/after slider. Two equal-size exports stacked; a native range input covers the image (pointer drag, tap, arrow keys; `aria-valuetext`), `touch-action: pan-y` keeps vertical scrolling on touch.
  - `duo`: two images side by side at their own proportions (used for the two original animated WebPs) with a Pause/Play animation button; with prefers-reduced-motion the stills load first.
- Sequence: cover, identity (full), brand motion duo (left), homepage before/after (full), homepage modules (full), invitations (wide), KL tote (full).
- Figma: file qZFSrx5osXeczkax90ozfT, page "UPIX — Portfolio Showcase — Claude" (4005:2), O01–O06 + K1–K3 + note.
- Tests: oceanx.py (1440/1024/390) no errors, no bad images, no horizontal overflow; slider keyboard/pointer/touch and pause button (oxinter.py); stretch.py 52 routes 0 bad; wkov 20 cards 0 overlaps; cards at 1440/1024/390.

## v0.16.1 — OceanX refinement (15 Dec 2026)
- Before/after: both states re-cropped 1:1 from the original screenshots (1080x1040, content-centred), shown wide; after layer is clipped too, so no 1px bleed at the left edge.
- Invitations: São Paulo dominant (1600 px), Birmingham layered at the lower right with a soft shadow; 1920x1200.
- Rhythm: optional block flag `sp` adds space when two figures follow each other (used before the GIF duo and the modules); other cases unchanged.
- Live project link: https://oceanx.network/ (verified 15 Dec; the live homepage is a later version than the 2023 redesign shown).
- Review captures: qa/capture.py neutralises reveal, parallax and transitions in the capture browser only, waits for every image, then saves full-page PNG/JPG at 1440 and 390.

## v0.17 — Neutral Air Partner (15 Dec 2026)
- New case study `#/work/nap` (data in `caseStudies.nap`, helper `NP`), 14th Home card (`nth-child(14)`, 1:1, beside ACS) and two Work slots (3:4 and 4:3); Work tile widened to 6200x2300 (28 slots); list card added.
- Next chain: ... ACS → OceanX → Neutral Air Partner → Minglo.
- Sequence: cover (navy coverBg), ecosystem identity (full), homepage (full), DISCOVER campaign (wide), network sections (full, sp), network platforms (wide), communication templates (right), OPENAP Asia 2025 (full). Live link https://neutralairpartner.com/.
- Sources: Figma 543JwzRsytQTqDedC886sD (CURRENT LOGOS, patterns, letterhead, OPENAP 2025) cross-checked with the live neutralairpartner.com and the six network sites (viewport captures, Playwright).
- Figma: page "UPIX — Portfolio Showcase — Claude" (16023:2), N01–N08 + K1–K3 + note.
- Home hero card stack and Showreel unchanged; all other cases unchanged.
- Tests: nap.py (1440/1024/390) no errors, no bad images, no horizontal overflow, Live link _blank/noopener, Next and back nav; stretch.py 56 routes 0 bad; wkov 22 cards 0 overlaps; Home card 14 at 1440/1024; capture.py review JPGs 1440/390.

## v0.18 — NAP cover refinement (15 Dec 2026)
- New featured image and Home 1:1 / Work 3:4 / Work 4:3 cards from Figma C2 (16063:2) and cards 16065:2/53/104: turbine + six-segment ring system, master logo, DISCOVER lockup. Rest of the NAP case unchanged.
- `coverNative: true` (per case): on mobile the cover frame uses the image's own 3:5 ratio instead of the 4:5 letterbox.
- Fix: long project names wrapping to two lines on 3:4 Work cards no longer show at rest (`.wk-card.p .wk-name .ch` hides at 230%).
- Tests: nap.py 1440/1024/390 no errors, no bad images, no overflow; stretch.py 56 routes 0 bad; wkov 22 cards 0 overlaps; capture.py review JPGs 1440/390.
- Published as v0.18. Backup ZIP upix-website-preview-v0.18-nap.zip.


## v0.19 — reChocolize case study (15 Dec 2026)
- Route #/work/rechocolize. 15th Home card (nth-child(15), 3:2, grid 2/span 7; tablet 1/span 9) + 2 Work slots (p 6290,820; l 6200,1880). Work TILE 6200 -> 6700 (30 slots, no overlaps incl. wrap). Next chain ...NAP -> reChocolize -> Minglo.
- Sources: no original design file. Live rechocolize.com (fresh Playwright captures, desktop 2x per slider section, mobile 3x; cookie bar #moove_gdpr_cookie_info_bar hidden in capture only) + original product photography / packaging from the site's media library (native sizes, no upscaling beyond ~1.4x, no generation).
- Figma GePcNt1pOIdUjBxWhQuHAF "reChocolize — UPIX Portfolio Showcase", page "UPIX — Portfolio Showcase — Claude" (1:3): R01 cover 9:2, R02 packaging 11:2, R03 slider (still on gold) 11:9, R04 Our story 15:2, R05 mobile triptych 12:4, K1 Home 3:2 13:247, K2 Work 3:4 13:2, K3 Work 4:3 13:124, archive section 14:2.
- Template additions: image layout `narrow` (7/span 5; tablet 5/span 7; mobile like right); `duo` with one item renders full width (class `one`), used for the recorded slider (animated WebP + still + Pause, still under reduced motion).
- Sequence: cover (gold, coverNative 3:5), packaging (wide), slider motion (wide), Our story (narrow), mobile (full). No metrics; credits claim website design and development only.
- v0.19.1 (15 Dec): cover + Home/Work cards replaced with the circles composition after the old UPIX reChocolize hero (cover13.jpg): six flavour emblems cropped from that hero, multiplied on cream #f3ece2 (coverBg). Figma R01 17:8, K1 17:15, K2 17:22, K3 17:29; tumbling-bars versions archived.
- v0.19.2 (16 Dec): reChocolize section 03 replaced by one full-width split (goldwood-*: gold White Vanilla type on cream beside the Our story wood panel; goldwood-m-* stacked phone version). Image blocks accept `mob` sizes, rendered as <picture> with a (max-width:600px) source and --arm aspect ratio. Figma R04 v2 21:4, R04m 22:2; old R04 15:2 archived.
- v0.20 (16 Dec): Turkombi #/work/turkombi, 16th case (brand identity only, no website). 16th on Home (nth-child(16), 4/5) + Work (32 slots on a 7300x2300 tile, TILE widened from 6700). Next chain ...reChocolize->Turkombi->Minglo. Uses the brand's own elongated-bear symbol (original vector from the Turkombi Figma project, not redrawn) split across two lines like a sentence for the cover and cards; full-length symbol and a Baloo 2 type poster; vehicle livery, office glass branding and a stationery composite (two business-card crops recomposed on a neutral field, labelled "(render)" since they come from generic 3D mockup templates, not photography). `narrow` image layout used for the first time (typography poster). Figma showcase "Turkombi — UPIX Portfolio Showcase — Claude" in file QVBQuhlOTMRUUUbdCjlBqg. Details portfolio-turkombi.md.
- v0.21 (16 Dec): Nettvia branding revision. New opening (original diagonal-cut fields + tote), event LED wall, poster (narrow), business-card detail; flat guide stationery and user journey removed from the case (files kept). Figma page 'Nettvia — UPIX Portfolio Showcase — Claude' in QVBQuhlOTMRUUUbdCjlBqg.

## v0.22 (16 Dec): NLINE case study
- #/work/nline, 17th Home card (3:2, nth-child(17)), 2 Work slots, TILE 7800x2300.
- New case blocks: `marquee` (strip image per row, opposite directions), `stories` (strip per column, slow vertical drift), `pano` (full-bleed panorama, sideways scroll under 820px), `fade` (crossfade). Loops run only while crossing the middle 40% of the viewport, each has a Pause control, reduced motion starts paused.
- Posts and story frames are baked into strips to stay under the artifact's 512-file limit.

## v0.23 (16 Dec): Priority Worldwide
- Case `#/work/priority`, 18th Home card (3:2) + 2 Work slots (TILE 8300x2300, 36 slots). Chain NLINE -> Priority -> Minglo.
- New reusable blocks: `vector` (inline SVG composition; `.v-enter` element makes a one-time entrance), `flap` (split-flap board, Web Animations API), `iris` (circular reveal from a per-image origin `o:[x%,y%]`, traced by a yellow ring), `grid` (static posts).
- Flap and iris run only in the middle viewport band, one at a time, with a Pause control; reduced motion starts paused.
- Brand composition built from original logo vectors in `src/pw-brand.js` (Figma PWS Copy 3608:16 / 3608:57).

## v0.24 (16 Dec): Rentimo
- Case `#/work/rentimo`. Existing Home card (2nd, 4:5) and both Work slots (`p`, 3:4) now show the original 3D key visual / office crop and link to the case; slot sizes unchanged. Chain Priority -> Rentimo -> Minglo.
- New reusable blocks: `comp` (layered composition on a fixed canvas, stacked with overlaps on phones; per-layer `par` scroll depth or `stagger` entrance) and `drift` (full-bleed render that slides along its perspective while crossing the viewport). Flags: `vector.ring` (house ring revolves into place once, scroll-linked), `image.settle` (one-time settle along the tilt).
- Brand composition from the original logo vectors in `src/rt-brand.js` (Figma UPIX Portfolio 69:857-869, B1 2716:3735).
- Presentation copies retouched (originals untouched): lorem under Competitors and in the pricing screen removed, Chinese placeholder labels on the radar removed, Demond/Precentile/AGRESIVE/BEADS corrected.
- All scroll effects are off with reduced motion.

## v0.20.1 – v0.28.2 (16–17 Dec 2026)
Not recorded in this file at the time. Reconstructed from the cloud handover (`docs/briefs/08_Cloud_Project_Handover.md`,
sections 5, 7 and 12) and checked against the code on 21 Dec 2026. For approval status see
`docs/briefs/07_Design_Decisions.md`; this changelog records content only.
- v0.20.1 (16 Dec): Turkombi stationery replaced by the full stationery mockup supplied by Stefan (site only; Figma T05 not synced).
- v0.25 (17 Dec): CAAPA case `#/work/caapa` (cover B Monogram). New blocks `construct` (sticky logo construction in
  4 steps), `screen` (homepage scrolling inside a laptop by stops, route strands draw), `phones` (three screens in
  sequence). Original vectors in `src/cp-brand.js`.
- v0.26 (17 Dec): AERO rebuilt (iteration 3 "The network is a lattice", cover A); new blocks `lattice`, `band`, `cols`;
  `src/ae-brand.js`. Work page curated to one cover per project: `workTile` 3840×2100, 18 slots, colour-balanced,
  virtualised pool with time-based physics, focus recentring only on `:focus-visible`. Home Selected Work limited to five.
- v0.27 (17 Dec): Hero stack refreshed (front to back EVOL, NLINE, OWN, ACS). Selected Work set to NLINE, Equation,
  EVOL, Minglo, NAP. Evol. shows the whole winged bull everywhere (new cover, card and hero masters; `src/ev-brand.js`).
- v0.28 (17 Dec): Showreel "Six Sides" (`src/reel.js`): one continuous 32 s loop drawn from original vectors and
  approved exports, Pause, reduced-motion stills with prev/next. Next Project is a curated `nextMap` with reason
  labels, a 3:4 thumb and an arrow; the whole block is a link.
- v0.28.1 (17 Dec): Minglo cover hexagon fix using the old path (superseded by v0.28.2).
- v0.28.2 (17 Dec): Minglo cover and `card-port` rebuilt with a computed regular pointy-top hexagon, the original event
  photo and the wordmark. The Figma master 9179:27417 still holds the old distorted hexagon.
- Removed files of v0.24–v0.28.2 are backed up locally in `archive/upix-homepage/unused-assets-v0.24` … `v0.28.2`.

## Local changes (21 Dec 2026)
- Novi Sad local-time label removed from the hero (Boris, `c357ad4`).
- Large UPIX logo removed from the hero; a screen-reader-only "UPIX" h1 remains (Stefan, `07432bd`).
- Build moved to Node (`vite.config.js`, `scripts/`); assets live in `public/assets`; `copy-assets.bat` removed.
- Homepage refinement (Stefan's direction): the hero is now the full-screen Showreel (`src/reel.js` rewritten: stage
  1080 units high and as wide as the screen, scenes recomposed per aspect ratio with portrait layouts, tone timeline
  for copy contrast, Play/Pause, in-view and visible-tab playback, reduced-motion still). Hero card stack removed.
  The old Showreel section became a typographic band; the Showreel nav, menu and footer links are removed. The header
  hides before the footer and returns on scroll up. "upix" is lowercase in all visible copy. All copy, including
  `data.js`, was rewritten for readability (`scripts/readability.mjs`, overall Flesch 61.9 -> 79.9).
- Animation controls (24 Dec 2026): the per-block Pause/Play buttons described above are gone. One focus-only "Pause animations" button
  after the skip link stops all continuous motion (`motion` in `src/main.js`, event `upix:motion`).
