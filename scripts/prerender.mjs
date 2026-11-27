// After `vite build` + `vite build --ssr entry-server.tsx`, render every route
// in the sitemap to static HTML so crawlers that don't run JavaScript see
// real titles, descriptions and copy. The browser app still takes over on load.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
// Every concrete route in App.tsx (including aliases like /about/us), since the
// site has no catch-all rewrite: anything not prerendered gets the real 404 page.
const appSrc = await readFile('App.tsx', 'utf8');
const routes = [...new Set([...appSrc.matchAll(/path="(\/[^"*]*)"/g)].map((m) => m[1]))];

// Remove the static title/description from the template; Helmet supplies per-page ones.
const base = template
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace(/<meta name="description"[^>]*>/, '');

let ok = 0;
for (const route of routes) {
  try {
    const { html, head } = await render(route);
    const page = base
      .replace('</head>', `${head}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    // Write both /route.html (served by Vercel cleanUrls) and /route/index.html
    // so every static host maps the URL to this page, not the homepage.
    const outs = route === '/'
      ? [path.join(dist, 'index.html')]
      : [path.join(dist, `${route}.html`), path.join(dist, route, 'index.html')];
    for (const out of outs) {
      await mkdir(path.dirname(out), { recursive: true });
      await writeFile(out, page);
    }
    ok++;
  } catch (e) {
    console.warn(`prerender failed for ${route}: ${e.message}`);
  }
}
// Real 404 page (Vercel serves dist/404.html with status 404).
{
  const { html, head } = await render('/__not-found__');
  await writeFile(path.join(dist, '404.html'), base
    .replace('</head>', `${head}
</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`));
}
await rm('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${ok}/${routes.length} routes`);
