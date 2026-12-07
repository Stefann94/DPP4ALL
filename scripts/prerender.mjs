// Static generation for the public pages. Runs after `vite build` (client, with manifest) and
// `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
// For each page: renders the React tree to HTML, inlines the CSS it needs (no render-blocking requests),
// preloads its JS chunks, and marks the root so main.tsx hydrates instead of re-rendering.
// Every other route keeps the empty SPA shell, saved as dist/app.html (serve it as the fallback).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const PAGES = [
  {
    url: '/', file: 'index.html', entries: ['src/site/Home.tsx'],
    // hero background photo (HeroWall): fetched in parallel with the HTML (React already preloads the battery image)
    head: '<link rel="preload" as="image" href="/hero/fundal-o.webp" fetchpriority="high">',
  },
];

const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, 'app.html'), template);

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

/** CSS + JS files a manifest entry needs (its static imports included). */
function collect(key, out = { css: new Set(), js: new Set(), seen: new Set() }) {
  if (out.seen.has(key)) return out;
  out.seen.add(key);
  const chunk = manifest[key];
  if (!chunk) throw new Error(`Not in manifest: ${key}`);
  out.js.add(chunk.file);
  for (const f of chunk.css ?? []) out.css.add(f);
  for (const k of chunk.imports ?? []) collect(k, out);
  return out;
}

const readAsset = f => fs.readFileSync(path.join(dist, f), 'utf8');

for (const page of PAGES) {
  const t0 = Date.now();
  const html = await render(page.url);
  const need = { css: new Set(), js: new Set(), seen: new Set() };
  for (const e of page.entries) collect(e, need);

  let out = template;
  // 1. inline the entry stylesheet(s) already linked by Vite, then the page's own CSS
  out = out.replace(/<link rel="stylesheet" crossorigin href="\/([^"]+\.css)">/g, (_, f) => `<style data-href="/${f}">${readAsset(f)}</style>`);
  const pageCss = [...need.css].filter(f => !out.includes(`data-href="/${f}"`));
  const styles = pageCss.map(f => `<style data-href="/${f}">${readAsset(f)}</style>`).join('');
  // 2. preload the page's JS so hydration doesn't wait for a second round trip
  const preloads = [...need.js].map(f => `<link rel="modulepreload" crossorigin href="/${f}">`).join('');
  out = out.replace('</head>', `${page.head ?? ''}${styles}${preloads}</head>`);
  // 3. the prerendered markup
  out = out.replace('<div id="root"></div>', `<div id="root" data-prerendered="${page.url}">${html}</div>`);
  if (!out.includes(`data-prerendered="${page.url}"`)) throw new Error('root placeholder not found');

  fs.writeFileSync(path.join(dist, page.file), out);
  console.log(`prerendered ${page.url} → dist/${page.file} (${(out.length / 1024).toFixed(0)} KB, ${pageCss.length} CSS inlined, ${need.js.size} JS preloaded, ${Date.now() - t0} ms)`);
}
