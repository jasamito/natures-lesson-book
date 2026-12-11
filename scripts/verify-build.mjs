// Checks the production build in site/ before it can be merged.
// Fails (exit 1) if: a draft or demo page is present, a "drafts" path exists,
// an internal link is broken, or an <img> has no alt attribute.
// Run after `npm run build`:  npm run verify   (or `npm test` for both)

import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const DIST = new URL('../site/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const problems = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

async function exists(p) {
  try { await stat(p); return true; } catch { return false; }
}

async function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (clean === '' ) return true;
  const base = join(DIST, clean);
  return (await exists(base)) && !(await stat(base)).isDirectory()
    ? true
    : (await exists(join(base, 'index.html'))) || (await exists(`${base}.html`));
}

if (!(await exists(DIST))) {
  console.error('site/ not found. Run `npm run build` first.');
  process.exit(1);
}

const files = await walk(DIST);
const html = files.filter((f) => f.endsWith('.html'));

for (const f of files) {
  const rel = relative(DIST, f).split(sep).join('/');
  if (/(^|\/)drafts?(\/|$)/i.test(rel)) problems.push(`Draft path in build output: ${rel}`);
}

for (const f of html) {
  const rel = relative(DIST, f).split(sep).join('/');
  const src = await readFile(f, 'utf8');

  if (/<meta name="robots" content="noindex">/.test(src) && rel.startsWith('articles/')) problems.push(`Article marked noindex (draft or demo?) in production: ${rel}`);
  if (/data-unpublished(-page)?[=\s>]/.test(src)) problems.push(`Draft or demo content in production page: ${rel}`);

  for (const m of src.matchAll(/<img\b[^>]*>/gi)) {
    // `alt` with no value is an empty alt (decorative image), which is valid.
    if (!/\salt(?=[\s=>/])/.test(m[0])) problems.push(`Image without alt attribute in ${rel}: ${m[0].slice(0, 120)}`);
  }

  for (const m of src.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    if (url.startsWith('/pagefind/')) continue; // created by Pagefind after the Eleventy build
    if (!(await resolves(url))) problems.push(`Broken internal link in ${rel}: ${url}`);
  }
}

// Every generated image must be used by some page. An unreferenced image usually
// means a draft's files were processed into the build (a leak).
const allPages = (await Promise.all(html.map((f) => readFile(f, 'utf8')))).join('\n');
for (const f of files.filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))) {
  const rel = relative(DIST, f).split(sep).join('/');
  if (rel === 'og-default.jpg' || rel.startsWith('assets/')) continue;
  const name = rel.split('/').pop();
  if (!allPages.includes(name)) problems.push(`Unreferenced image in build (possible draft leak): ${rel}`);
}

const rss = files.find((f) => f.endsWith('rss.xml'));
if (!rss) problems.push('rss.xml missing');
if (!files.some((f) => f.endsWith('sitemap.xml'))) problems.push('sitemap.xml missing');
if (!files.some((f) => f.endsWith('_headers'))) problems.push('_headers (security headers) missing');
if (!(await exists(join(DIST, 'pagefind', 'pagefind-ui.js')))) problems.push('Search index missing (pagefind/). Did `pagefind --site site` run?');

if (problems.length) {
  console.error(`verify-build: ${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`verify-build: OK (${html.length} pages checked: no drafts, no broken internal links, all images have alt).`);
