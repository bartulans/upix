// Compares a fresh build (source/dist-live) with the committed site (../site).
// Usage: npm run build:live && npm run check:site
// Text files are compared with line endings normalised (Windows checkouts use CRLF).
// Exit code 1 when anything differs, so it can gate `npm run build:site`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const A = resolve(root, 'dist-live');
const B = resolve(root, '../site');
const TEXT = new Set(['.html', '.js', '.css', '.svg', '.json', '.txt', '.md']);

const list = (base) => {
  const out = [];
  const rec = (d) => readdirSync(d).forEach((n) => {
    const p = join(d, n);
    statSync(p).isDirectory() ? rec(p) : out.push(relative(base, p).replaceAll('\\', '/'));
  });
  rec(base);
  return new Set(out);
};
const read = (base, f) => {
  const buf = readFileSync(join(base, f));
  return TEXT.has(extname(f)) ? buf.toString('utf8').replace(/\r\n/g, '\n') : buf;
};

const a = list(A), b = list(B);
const onlyBuild = [...a].filter((f) => !b.has(f));
const onlySite = [...b].filter((f) => !a.has(f));
const changed = [...a].filter((f) => b.has(f)).filter((f) => {
  const x = read(A, f), y = read(B, f);
  return typeof x === 'string' ? x !== y : !x.equals(y);
});

console.log(`build files: ${a.size}, site files: ${b.size}`);
console.log(`only in build: ${onlyBuild.length}`); onlyBuild.forEach((f) => console.log('  + ' + f));
console.log(`only in site:  ${onlySite.length}`); onlySite.forEach((f) => console.log('  - ' + f));
console.log(`different:     ${changed.length}`); changed.forEach((f) => console.log('  ~ ' + f));
const same = !onlyBuild.length && !onlySite.length && !changed.length;
console.log(same ? 'IDENTICAL: dist-live matches site/' : 'DIFFERENT: review before running build:site');
process.exit(same ? 0 : 1);
