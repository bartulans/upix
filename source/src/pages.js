// Builds the 20 pages and 404.html as complete HTML files, from the shell (index.template.html) and render.js.
// Runs at build time and in the dev server (vite.config.js), never in the browser.
// Each file holds the real content of its own route. The other views travel in inert <template> elements (nothing in
// them is shown, loaded or indexed), so main.js can still move between routes without reloading the page.
import { projects, caseStudies, workList } from './data.js';
import { SITE, seo, pathOf } from './seo.js';
import { esc, homeGrid, workListHtml, processHtml, capabilitiesHtml, featuredHtml, caseHtml } from './render.js';

const cases = Object.keys(caseStudies);
export const routes = ['home', 'work', 'studio', ...cases];
const url = (key) => SITE + pathOf(key);
const image = (key) => `${SITE}/assets/brand/${key === 'work' || key === 'studio' || !seo[key] ? 'og-upix' : key === 'home' ? 'og-upix' : `og/${key}`}.jpg`;

const ORG = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'upix', url: `${SITE}/`, logo: `${SITE}/assets/brand/upix-logo.svg`, image: `${SITE}/assets/brand/og-upix.jpg`, email: 'hello@upix.rs', description: seo.home.desc, address: { '@type': 'PostalAddress', addressLocality: 'Novi Sad', addressCountry: 'RS' } };
const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'upix', url: `${SITE}/`, inLanguage: 'en', publisher: { '@id': ORG['@id'] } };
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, key], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(key) })) });
const graph = (key) => {
  const page = { '@id': `${url(key)}#webpage`, url: url(key), name: seo[key].title, description: seo[key].desc, inLanguage: 'en', isPartOf: { '@id': WEBSITE['@id'] } };
  if (key === 'home') return [ORG, WEBSITE, { '@type': 'WebPage', ...page, about: { '@id': ORG['@id'] } }];
  if (key === 'studio') return [ORG, WEBSITE, { '@type': 'AboutPage', ...page, about: { '@id': ORG['@id'] } }, crumbs([['upix', 'home'], ['Studio', 'studio']])];
  if (key === 'work') return [ORG, WEBSITE, { '@type': 'CollectionPage', ...page, mainEntity: { '@type': 'ItemList', itemListElement: workList.map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: caseStudies[id].name, url: url(id) })) } }, crumbs([['upix', 'home'], ['Work', 'work']])];
  const c = caseStudies[key], p = projects.find((x) => x.id === key);
  return [ORG, WEBSITE, { '@type': 'WebPage', ...page, mainEntity: { '@id': `${url(key)}#project` } },
    { '@type': 'CreativeWork', '@id': `${url(key)}#project`, name: c.name, description: c.intro, url: url(key), image: image(key), creator: { '@id': ORG['@id'] }, genre: p.sector, keywords: c.services.join(', '), inLanguage: 'en' },
    crumbs([['upix', 'home'], ['Work', 'work'], [c.name, key]])];
};

// live: only the production build is indexable. Previews (dev, build) and 404.html are always noindex.
const head = (key, live) => {
  if (!seo[key]) return '<title>Page not found — upix</title>\n<meta name="robots" content="noindex">';
  const { title, desc } = seo[key], cs = caseStudies[key];
  const alt = cs ? `The opening of the ${cs.name} case study by upix` : 'The upix logo above the line: Every pixel has a job to do. We design brands, websites and apps.';
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<meta name="robots" content="${live ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}">`,
    `<link rel="canonical" href="${url(key)}">`,
    `<meta property="og:type" content="${cs ? 'article' : 'website'}">`,
    '<meta property="og:site_name" content="upix">',
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${url(key)}">`,
    `<meta property="og:image" content="${image(key)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(alt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph(key) }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
};

// Old #/work/... links open the page that replaced them. Runs in <head>, before anything is drawn.
const legacy = `<script>(function(){var m=location.hash.match(/^#\\/(work|studio)?(?:\\/([\\w-]+))?/),c=${JSON.stringify(cases)};if(m)location.replace(m[1]?'/'+m[1]+'/'+(m[1]==='work'&&c.indexOf(m[2])>-1?m[2]+'/':''):'/')})()</script>`;
// Content that main.js animates in starts hidden, so it is not drawn, removed and drawn again. If the script cannot load,
// the class goes and the page stays readable. Home keeps its own opening.
const early = `<script>document.documentElement.classList.add('js','pre');addEventListener('error',function(e){if(e.target&&e.target.tagName==='SCRIPT')document.documentElement.classList.remove('js','pre')},true)</script>`;

const fill = (html, marker, content) => {
  if (html.split(marker).length !== 2) throw new Error(`pages.js: "${marker}" must occur once in index.template.html`);
  return html.replace(marker, () => marker.replace(/(<\/\w+>)$/, () => '') + content + marker.match(/<\/\w+>$/)[0]);
};
const swap = (html, a, b) => { if (!html.includes(a)) throw new Error(`pages.js: "${a}" is missing from index.template.html`); return html.replace(a, () => b); };

// shell: the HTML after Vite has put in the script and style tags. key: a route, or 'missing' for 404.html
export const renderPage = (shell, key, { live = false } = {}) => {
  const view = caseStudies[key] ? 'case' : key;
  let html = shell.replace(/<!--view:(\w+)-->\n?([\s\S]*?)<!--\/view-->/g, (_, name, markup) => {
    if (name !== view) return `<template data-view="${name}">${markup}</template>`;
    let m = markup.replace(/( data-view="\w+") hidden>/, '$1>');
    if (name === 'home') m = fill(m, '<ol class="work-grid" role="list"></ol>', homeGrid());
    if (name === 'work') m = fill(m, '<ul class="wk-list" role="list"></ul>', workListHtml());
    if (name === 'studio') {
      m = fill(m, '<ol class="st-cols" role="list" aria-labelledby="st-process-title"></ol>', processHtml());
      m = fill(m, '<div class="st-acc"></div>', capabilitiesHtml());
      m = fill(m, '<ul class="st-feat-track" id="st-feat-track" role="list"></ul>', featuredHtml());
    }
    if (name === 'case') m = swap(m, '<article class="cs" aria-labelledby="cs-title"></article>', `<article class="cs" aria-labelledby="cs-title" data-ssr="${key}">\n${caseHtml(key)}\n</article>`);
    return m;
  });
  html = swap(html, '<!--head-->', head(key, live));
  html = swap(html, '<!--boot-->', (seo[key] ? legacy : '') + (view === 'home' ? '' : early));
  html = swap(html, '<body>', `<body class="${['work', 'case', 'studio'].includes(view) ? `route-${view}` : ''}" data-route="${view}">\n<!--email_off-->`);
  // email_off: Cloudflare would otherwise replace our public address with "[email protected]" in the HTML
  html = swap(html, '</body>', '<!--/email_off-->\n</body>');
  const current = { work: 'page', studio: 'page', case: 'true' }[view];
  if (current) html = html.replaceAll(`data-route="${view === 'studio' ? 'studio' : 'work'}">`, (s) => `${s.slice(0, -1)} aria-current="${current}">`);
  // the preview has no mail endpoint: say so there, and only there
  return html.replace(/<!--(preview|live)-->([\s\S]*?)<!--\/\1-->/g, (_, k, s) => ((k === 'live') === live ? s : ''));
};

export const fileOf = (key) => (key === 'missing' ? '404.html' : `${pathOf(key).slice(1)}index.html`);
export const keyOf = (path) => routes.find((k) => pathOf(k) === path) || 'missing';
export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((k) => `  <url><loc>${url(k)}</loc></url>`).join('\n')}\n</urlset>\n`;
