// Replaces ../site with the contents of source/dist-live (the live build: indexable, with robots.txt and sitemap.xml).
// Run through `npm run build:site`, which builds first. Never edit site/ by hand.
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(root, 'dist-live');
const SITE = resolve(root, '../site');

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('source/dist-live/index.html not found: run `npm run build:live` first.');
  process.exit(1);
}
for (const name of readdirSync(SITE)) rmSync(join(SITE, name), { recursive: true, force: true });
cpSync(DIST, SITE, { recursive: true });
console.log('site/ replaced with source/dist-live. Review `git status` and `git diff --stat site` before committing.');
