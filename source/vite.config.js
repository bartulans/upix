// Vite config for the UPIX website.
// index.template.html is the shell. The __LOGO_SHAPES__ placeholder is replaced with the <path>/<rect>/<circle> shapes of
// public/assets/brand/upix-logo.svg and the result is written to index.html (git-ignored: edit the template instead),
// which Vite builds. src/pages.js then turns the built shell into one complete HTML file per route, plus 404.html.
//   npm run build       preview, dist/: every page is noindex
//   npm run build:live  production, dist-live/: indexable, with robots.txt, sitemap.xml, .htaccess and the form endpoint
import { defineConfig } from 'vite';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { SITE } from './src/seo.js';
import { routes, renderPage, fileOf, sitemap } from './src/pages.js';

const root = dirname(fileURLToPath(import.meta.url));
const TEMPLATE = resolve(root, 'index.template.html');
const LOGO = resolve(root, 'public/assets/brand/upix-logo.svg');
const OUT = resolve(root, 'index.html');
const text = (f) => readFileSync(resolve(root, f), 'utf8').replace(/\r\n/g, '\n');

// LF only: Windows checkouts are CRLF, macOS checkouts LF; the build must be identical on both.
export function renderIndex() {
  if (!existsSync(LOGO)) {
    throw new Error(`Missing ${LOGO}. The images, fonts and logo live in source/public/assets.`);
  }
  const shapes = [...text(LOGO).matchAll(/<(path|rect|circle)\b([^>]*)\/>/g)]
    .map(([, tag, attrs]) => `<${tag}${attrs}/>`)
    .join('');
  const html = text(TEMPLATE).replaceAll('__LOGO_SHAPES__', shapes);
  if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== html) writeFileSync(OUT, html);
  return html;
}

function upixPages() {
  let live = false;
  return {
    name: 'upix-pages',
    enforce: 'post',
    config(_, { mode }) { live = mode === 'live'; renderIndex(); return live ? { build: { outDir: 'dist-live' } } : undefined; },
    configureServer(server) {
      // Editing the template or the logo reloads the page.
      server.watcher.add([TEMPLATE, LOGO]);
      server.watcher.on('change', (file) => {
        if ([TEMPLATE, LOGO].includes(resolve(file))) { renderIndex(); server.ws.send({ type: 'full-reload' }); }
      });
      // The same pages as in the build, rendered on request; unknown addresses get the 404 page.
      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split('?')[0];
        if (req.method !== 'GET' || !(req.headers.accept || '').includes('text/html') || /^\/(@|src\/|node_modules\/)|\.\w+$/.test(path)) return next();
        try {
          const pages = await server.ssrLoadModule('/src/pages.js');
          const key = pages.keyOf(path);
          if (key === 'missing' && pages.keyOf(`${path}/`) !== 'missing') { res.writeHead(301, { Location: `${path}/` }); return res.end(); }
          const shell = await server.transformIndexHtml('/index.html', renderIndex());
          res.writeHead(key === 'missing' ? 404 : 200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(pages.renderPage(shell, key));
        } catch (e) { next(e); }
      });
    },
    generateBundle(_, bundle) {
      const shell = String(bundle['index.html'].source);
      delete bundle['index.html'];
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
      for (const key of [...routes, 'missing']) emit(fileOf(key), renderPage(shell, key, { live }));
      if (!live) return;
      emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
      emit('sitemap.xml', sitemap());
      emit('.htaccess', text('server/.htaccess'));
      emit('api/contact.php', text('server/contact.php'));
      for (const f of ['PHPMailer.php', 'SMTP.php', 'Exception.php', 'LICENSE']) emit(`api/phpmailer/${f}`, text(`server/phpmailer/${f}`));
    },
  };
}

export default defineConfig({
  base: '/',
  appType: 'mpa',
  plugins: [upixPages()],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
});
