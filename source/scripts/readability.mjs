// Flesch Reading Ease for the website copy:
//   206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words)
// Syllables are counted with a rule-based English counter (vowel groups, silent e, -le, -ed/-es endings, plus a
// small exception list), as most readability tools do. Scores from other tools can differ by a few points.
// Measures meaningful passages only: case study intros, text paragraphs and statements, Studio and Home copy,
// capabilities. It excludes navigation, headings, labels, captions, alt text, credits (role lists) and form fields.
// Usage (from source/):  node scripts/readability.mjs [--all] [--json out.json]
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { caseStudies, capabilities } = await import(new URL('../src/data.js', import.meta.url));
const { credits } = await import(new URL('../src/credits.js', import.meta.url));

const EXC = { the: 1, every: 3, everything: 4, business: 2, businesses: 3, area: 3, idea: 3, ideas: 3, real: 1, create: 2, created: 3,
  creates: 2, people: 2, simple: 2, single: 2, table: 2, little: 2, middle: 2, title: 2, people_s: 2, being: 2, doing: 2, going: 2,
  quiet: 2, science: 2, video: 3, radio: 3, studio: 3, studios: 3, media: 3, social: 2, special: 2, official: 3, unique: 2,
  identity: 4, identities: 4, variety: 4, society: 4, ai: 2, ui: 2, ux: 2, iOS: 3, ios: 3, api: 3, b2b: 3, eu: 2, uk: 2, usa: 3,
  logistics: 3, cargo: 2, forwarders: 3, forwarder: 3, poem: 2, poet: 2, created_: 3, client: 2, clients: 2, diagonal: 4,
  bear: 1, hour: 1, hours: 1, fire: 1, our: 1, ours: 1, wire: 1, prove: 1, move: 1, moves: 1, moved: 1, gave: 1, made: 1,
  site: 1, sites: 1, website: 2, websites: 2, line: 1, lines: 1, time: 1, times: 1, type: 1, types: 1, page: 1, pages: 2,
  shape: 1, shapes: 1, scale: 1, place: 1, places: 2, space: 1, spaces: 2, case: 1, cases: 2, use: 1, uses: 2, used: 1 };

export function syllables(word) {
  let w = word.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]/g, '');
  if (!w) return 0;
  if (/^\d+$/.test(w)) return Math.max(1, Math.ceil(w.length / 2));
  if (EXC[w]) return EXC[w];
  if (w.length <= 3) return 1;
  let n = 0;
  const base = w.replace(/e$/, '').replace(/(?<=[^aeiouy])es$/, '').replace(/(?<=[^aeiouydt])ed$/, '');
  n = (base.match(/[aeiouy]+/g) || []).length;
  if (/[^aeiouy]le$/.test(w)) n += 1;                 // table, simple
  if (/(ia|io|eo|ua|uo)/.test(base) && !/(tion|sion|cious|tious|gion)/.test(base)) n += (base.match(/(ia|io|eo|ua|uo)/g) || []).length; // radio, area
  if (/^y[aeiou]/.test(w)) n -= 1;                     // you, year
  return Math.max(1, n);
}

const clean = (s) => s
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|’/g, "'")
  .replace(/\bEvol\./g, 'Evol').replace(/\b(e\.g|i\.e|etc|vs|Mr|Ms|Dr|St)\./g, '$1')
  .replace(/\b([a-z0-9-]+)\.(com|app|rs|network|solutions|io)\b/gi, '$1 dot $2')
  .replace(/\s+/g, ' ').trim();

export function flesch(text) {
  const t = clean(text);
  const sentences = Math.max(1, (t.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [t]).filter((s) => /[a-z0-9]/i.test(s)).length);
  const words = t.split(/\s+/).filter((x) => /[a-z0-9]/i.test(x));
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  const W = words.length;
  const score = W ? 206.835 - 1.015 * (W / sentences) - 84.6 * (syl / W) : 0;
  return { words: W, sentences, syllables: syl, score: Math.round(score * 10) / 10 };
}

// ---------- collect passages ----------
const passages = [];
const add = (page, id, text, kind = 'copy') => { if (text && text.trim().split(/\s+/).length >= 6) passages.push({ page, id, kind, text: clean(text) }); };

const tpl = readFileSync(resolve(root, 'index.template.html'), 'utf8');
const section = (re) => (tpl.match(re) || [''])[0];
const home = section(/<div class="view view-home"[\s\S]*?<!-- WORK PAGE -->/);
const workPg = section(/<div class="view view-work"[\s\S]*?<div class="view view-case"/);
const studioPg = section(/<div class="view view-studio"[\s\S]*?<\/main>/);
const footer = section(/<footer class="site-footer"[\s\S]*?<\/footer>/);
const skip = /class="[^"]*(label|form-note|wk-hint|sentence-line|err\b|foot-place|reel|st-feat|sr-only)[^"]*"/;
const grab = (page, html) => {
  for (const m of html.matchAll(/<(p|h1|h2)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    if (skip.test(m[2]) || /<(input|select)/.test(m[3])) continue;
    const cls = (m[2].match(/class="([^"]*)"/) || [, m[1]])[1].split(' ')[0];
    add(page, `${page}/${cls}`, m[3]);
  }
};
grab('Home', home); grab('Work', workPg); grab('Studio', studioPg); grab('Footer', footer);
capabilities.forEach((c, i) => add('Studio', `Studio/capability-${String.fromCharCode(65 + i)} ${c.title}`, c.text));
for (const [id, cs] of Object.entries(caseStudies)) {
  add(`case:${id}`, `${id}/intro`, cs.intro);
  cs.blocks.forEach((b, i) => {
    if (b.type === 'text') add(`case:${id}`, `${id}/text-${b.n ?? i} ${b.h ?? ''}`, b.p);
    if (b.type === 'statement') add(`case:${id}`, `${id}/statement`, b.text);
  });
  if (process.argv.includes('--all')) add(`case:${id}`, `${id}/credits`, credits[id], 'list');
}

// ---------- report ----------
const rows = passages.map((p) => ({ ...p, ...flesch(p.text) }));
const pages = {};
for (const r of rows) if (r.kind === 'copy') (pages[r.page] ||= []).push(r.text);
const pageRows = Object.entries(pages).map(([page, t]) => ({ page, ...flesch(t.join(' ')) }));
const pad = (s, n) => String(s).padEnd(n).slice(0, n);
console.log('PAGES (all meaningful passages joined)');
for (const r of pageRows) console.log(`${pad(r.page, 22)} ${String(r.score).padStart(6)}  words ${r.words}`);
const all = flesch(rows.filter((r) => r.kind === 'copy').map((r) => r.text).join(' '));
console.log(`${pad('ALL', 22)} ${String(all.score).padStart(6)}  words ${all.words}  passages ${rows.length}`);
if (process.argv.includes('--passages')) {
  console.log('\nPASSAGES');
  for (const r of rows) console.log(`${String(r.score).padStart(6)}  ${pad(r.id, 60)} w${r.words}/s${r.sentences}`);
}
const j = process.argv.indexOf('--json');
if (j > 0) writeFileSync(process.argv[j + 1], JSON.stringify({ pages: pageRows, all, passages: rows }, null, 1));
