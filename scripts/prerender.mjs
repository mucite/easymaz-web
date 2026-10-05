/**
 * Writes each language's rendered page into the HTML the server sends.
 *
 * Before this, the built body was `<div id="root"></div>` — 21 characters — and every headline,
 * price and feature existed only after half a megabyte of JavaScript ran. Google renders JS on a
 * second pass it schedules when it likes; Bing and Yandex do much less; social scrapers and most
 * AI crawlers do none. For a domain with no authority that is the difference between being indexed
 * and not.
 *
 * One document per language, because that is what makes the Amharic page indexable as Amharic
 * rather than a query string on an English one.
 *
 * The head is rewritten per language too — title, description, canonical, og:*, html lang. Those
 * are set at runtime by App.tsx's effect, which never runs during a string render, so the values
 * come from the dictionary instead.
 *
 * Run: node scripts/prerender.mjs   (wired into `npm run build`, after the SSR bundle is built)
 */
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { hashSheet, readStamp } from './price-sheet-hash.mjs';

const DIST = 'dist';

/** Where a route's document is written, relative to dist. Mirrors pathFor() in src/routes.ts. */
function fileFor(route, lang) {
  const prefix = lang === 'am' ? 'am/' : '';
  if (route.kind === 'home') return `${prefix}index.html`;
  if (route.kind === 'pricing') return `${prefix}pricing/index.html`;
  if (route.kind === 'qr-menu') return `${prefix}qr-menu/index.html`;
  if (route.kind === 'register') return `${prefix}cash-register/index.html`;
  if (route.kind === 'venue') return `${prefix}cash-register/${route.slug}/index.html`;
  if (route.kind === 'addis') return `${prefix}addis-ababa/index.html`;
  if (route.kind === 'guides') return `${prefix}guides/index.html`;
  if (route.kind === 'guide') return `${prefix}guides/${route.slug}/index.html`;
  // A route with no file here is a route that silently wrote itself to guides/undefined/ and went
  // into the sitemap as a URL the host answers with a 404. Fail the build instead.
  throw new Error(`No output path for route kind "${route.kind}"`);
}

const { render, LANGS, ROUTES, NOT_FOUND, PRICE_SHEET } = await import(
  pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href
);

/*
 * The price sheet PDFs are rendered locally and committed, because this build has no browser to
 * render them with. So the build checks they were rendered from the prices it is about to publish,
 * and stops if not: a page and a PDF that quote different prices is worse than either alone.
 */
const stamp = await readStamp(readFile);
{
  const expected = stamp.hash;
  const missing = [];
  for (const lang of LANGS) {
    await readFile(join(DIST, PRICE_SHEET[lang].path)).catch(() => missing.push(PRICE_SHEET[lang].path));
  }
  if (missing.length || expected !== hashSheet(PRICE_SHEET)) {
    throw new Error(
      `The price sheet PDFs are ${missing.length ? `missing (${missing.join(', ')})` : 'out of date with the prices'}. ` +
        'Run `npm run pricesheet` and commit what it writes.',
    );
  }
}

const template = await readFile(join(DIST, 'index.html'), 'utf8');

/**
 * The two faces the first screen is set in, preloaded by name.
 *
 * Every font on the page is declared in one stylesheet, which the browser does not read until it
 * has fetched it — so the headline's face was being discovered a second into the load and arriving
 * two seconds in, behind the hero photograph and the bundle. The page is set in a fallback until
 * then and reflows when the real face lands, which is the shuffle that made the load look unfinished
 * long after it had painted.
 *
 * Preloaded here rather than written into index.html because the filenames are content-hashed:
 * they change whenever fontsource ships a new build of the face, and a preload pointing at a file
 * that no longer exists is a wasted round trip that also warns in the console.
 *
 * Only the faces the first screen actually uses, and only for the language of the document being
 * written. Preloading is a claim that the file is needed immediately; make it for seven files and
 * the browser has no idea which of them to fetch first, which is the situation this is fixing.
 */
const FIRST_SCREEN_FACES = {
  en: [/^manrope-latin-700-normal-.*\.woff2$/, /^manrope-latin-400-normal-.*\.woff2$/],
  am: [/^noto-sans-ethiopic-ethiopic-700-normal-.*\.woff2$/],
};

const assets = await readdir(join(DIST, 'assets'));

function fontPreloads(lang) {
  return (FIRST_SCREEN_FACES[lang] ?? [])
    .map((pattern) => assets.find((name) => pattern.test(name)))
    .filter(Boolean)
    .map(
      (name) =>
        `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${name}" />`,
    )
    .join('\n');
}

/** Replace an attribute's value on the one tag that carries the given matcher. */
function setTag(html, matcher, attr, value) {
  const re = new RegExp(`(<[^>]*${matcher}[^>]*\\b${attr}=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${escapeAttr(value)}$2`) : html;
}
const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const written = [];

for (const route of ROUTES) {
  for (const lang of LANGS) {
    const page = await render(lang, route);
    let html = template;

  html = html.replace(/<html lang="[^"]*"/, `<html lang="${page.lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(page.title)}</title>`);
  html = setTag(html, 'name="description"', 'content', page.description);
  html = setTag(html, 'property="og:title"', 'content', page.title);
  html = setTag(html, 'property="og:description"', 'content', page.description);
  html = setTag(html, 'name="twitter:title"', 'content', page.title);
  html = setTag(html, 'name="twitter:description"', 'content', page.description);
  html = setTag(html, 'property="og:url"', 'content', page.canonical);
  html = setTag(html, 'rel="canonical"', 'href', page.canonical);
  html = setTag(html, 'property="og:locale"', 'content', page.lang === 'am' ? 'am_ET' : 'en_ET');
  html = setTag(html, 'property="og:locale:alternate"', 'content', page.lang === 'am' ? 'en_ET' : 'am_ET');
  // hreflang points at this route in each language, not at the home page. A guide whose alternates
  // named "/" and "/am/" would be telling Google that the English guide and the Amharic home page
  // are the same document, which is how a translated page ends up unindexed.
  for (const alt of page.alternates) {
    html = setTag(html, `rel="alternate" hreflang="${alt.lang}"`, 'href', alt.href);
  }
  html = setTag(html, 'rel="alternate" hreflang="x-default"', 'href', page.alternates[0].href);

  // The graph comes from entry-server.tsx, per route and per language. index.html carries none:
  // see the note where the hand-written one used to be.
  if (page.schema) {
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">\n${page.schema}\n    </script>\n  </head>`,
    );
  }

  html = html.replace('</head>', `${fontPreloads(page.lang)}\n${page.styles}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);

  const file = fileFor(route, lang);
  const out = join(DIST, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  written.push({
    loc: page.canonical,
    alternates: page.alternates,
    home: route.kind === 'home',
    lastmod: page.lastmod,
    lang: page.lang,
    title: page.title,
  });

  const words = page.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  console.log(`  ${file.padEnd(34)} lang=${page.lang}  ${words} words  ${page.title.slice(0, 42)}`);
  }
}

/**
 * The sitemap, generated rather than kept by hand.
 *
 * A hand-maintained sitemap is a list somebody forgets to add a page to, and the page that is
 * missing from it is the new one nobody has linked to yet — exactly the page that needed it. This
 * one is written from the same route list the documents are.
 */
const urls = written
  .map(({ loc, alternates, home, lastmod }) => {
    const links = alternates
      .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`)
      .join('\n');
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      links,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${alternates[0].href}" />`,
      // Only where the date is real. A lastmod that moves every deploy teaches a crawler that this
      // site's dates mean nothing, and it stops reading them — including on the page that has
      // genuinely changed.
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '    <changefreq>monthly</changefreq>',
      `    <priority>${home ? '1.0' : '0.7'}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

/*
 * The price sheets, which are documents a search engine indexes like any other — and the answer to
 * the "… pdf" queries — but which no page lists except by a link under a table. Each names the
 * other as its alternate, the same way the pages do, and carries the day it was rendered, which is
 * the one date that changes when what it says does.
 */
const SITE_ORIGIN = new URL(written[0].loc).origin;
const sheetLinks = LANGS.map((lang) => ({ lang, href: SITE_ORIGIN + PRICE_SHEET[lang].path }));
const sheets = sheetLinks
  .map(({ href }) =>
    [
      '  <url>',
      `    <loc>${href}</loc>`,
      ...sheetLinks.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${sheetLinks[0].href}" />`,
      ...(stamp.issued ? [`    <lastmod>${stamp.issued}</lastmod>`] : []),
      '    <changefreq>monthly</changefreq>',
      '    <priority>0.5</priority>',
      '  </url>',
    ].join('\n'),
  )
  .join('\n');

await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset\n  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:xhtml="http://www.w3.org/1999/xhtml"\n>\n${urls}\n${sheets}\n</urlset>\n`,
);
console.log(`  sitemap.xml                        ${written.length} pages, ${sheetLinks.length} pdfs`);


/**
 * The page a wrong address gets.
 *
 * Vercel already answered an unmatched path with a 404, which was correct and useless: a reader
 * who followed a stale link left the site, and a crawler that found one learned nothing about what
 * else is published here. This is the same status code with every document on it.
 *
 * Assembled rather than rendered through App, because a 404 has no language — the host serves this
 * one file whatever was asked for — so it says both, each list in its own script and marked with
 * its own `lang` so a screen reader and a crawler both know which is which.
 *
 * It inherits the built template's head, so the fonts, the theme and the favicon are the shipped
 * ones. What changes: `noindex`, because a page that answers at every address that does not exist
 * is the one page on this site that must never be indexed, and no canonical, which on a 404 would
 * be pointing a crawler at a page that is not this one.
 */
function notFoundSection(lang) {
  const copy = NOT_FOUND[lang];
  const items = written
    .filter((w) => w.lang === lang)
    // The brand off the end of each label. A title closes on the name because a search result
    // needs it there; a list of links on this site's own 404 does not, and nine of them repeating
    // it is nine links whose first words are the only part that distinguishes them.
    .map(
      (w) =>
        `          <li><a href="${new URL(w.loc).pathname}">${escapeText(w.title.replace(/\s*\|\s*(Easymaz|ኢዚማዝ)$/, ''))}</a></li>`,
    )
    .join('\n');
  return [
    `      <section lang="${lang}">`,
    `        <p class="code">${copy.code}</p>`,
    `        <h1>${escapeText(copy.title)}</h1>`,
    `        <p>${escapeText(copy.body)}</p>`,
    '        <ul>',
    items,
    '        </ul>',
    '      </section>',
  ].join('\n');
}

let notFound = template;
notFound = notFound.replace(/<title>[\s\S]*?<\/title>/, '<title>404 — Easymaz</title>');
notFound = setTag(notFound, 'name="robots"', 'content', 'noindex, follow');
notFound = notFound.replace(/\s*<link rel="canonical"[^>]*>/, '');
notFound = notFound.replace(/\s*<link rel="alternate"[^>]*>/g, '');
// No bundle: this document is a list of links and nothing on it needs React. Loading it would
// mount the home page over the list, because there is no route for the address that was asked for.
notFound = notFound.replace(/\s*<script type="module"[^>]*><\/script>/, '');
notFound = notFound.replace(
  '</head>',
  `    <style>
      body { margin: 0; font-family: Manrope, system-ui, sans-serif; color: #0E1513; }
      body:lang(am), [lang='am'] { font-family: 'Noto Sans Ethiopic', system-ui, sans-serif; }
      main { max-width: 42rem; margin: 0 auto; padding: 4rem 1.5rem 5rem; }
      section + section { margin-top: 4rem; padding-top: 3rem; border-top: 1px solid #0002; }
      .code { font-family: 'Noto Sans Mono', ui-monospace, monospace; font-size: 0.8rem; letter-spacing: 0.14em; opacity: 0.6; margin: 0; }
      h1 { font-size: 1.6rem; margin: 0.5rem 0 1rem; }
      ul { padding-left: 1.1rem; line-height: 2; }
      a { color: inherit; }
      @media (prefers-color-scheme: dark) {
        body { color: #F5F6F3; }
        section + section { border-color: #FFF3; }
      }
    </style>
  </head>`,
);
notFound = notFound.replace(
  '<div id="root"></div>',
  `<main>\n${LANGS.map(notFoundSection).join('\n')}\n    </main>`,
);
await writeFile(join(DIST, '404.html'), notFound);
console.log(`  404.html                           ${written.length} links, ${LANGS.length} languages`);
