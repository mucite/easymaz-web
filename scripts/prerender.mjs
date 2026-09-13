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

const DIST = 'dist';

/** Where a route's document is written, relative to dist. Mirrors pathFor() in src/routes.ts. */
function fileFor(route, lang) {
  const prefix = lang === 'am' ? 'am/' : '';
  if (route.kind === 'home') return `${prefix}index.html`;
  if (route.kind === 'pricing') return `${prefix}pricing/index.html`;
  if (route.kind === 'qr-menu') return `${prefix}qr-menu/index.html`;
  if (route.kind === 'register') return `${prefix}cash-register/index.html`;
  if (route.kind === 'guides') return `${prefix}guides/index.html`;
  if (route.kind === 'guide') return `${prefix}guides/${route.slug}/index.html`;
  // A route with no file here is a route that silently wrote itself to guides/undefined/ and went
  // into the sitemap as a URL the host answers with a 404. Fail the build instead.
  throw new Error(`No output path for route kind "${route.kind}"`);
}

const { render, LANGS, ROUTES } = await import(
  pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href
);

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

  // The structured data is written once, in English. SoftwareApplication and Organization describe
  // the same product and company whichever language asks, so they stand on both documents. The FAQ
  // does not: its prose is English, and leaving it on the Amharic page invites English rich results
  // for an Amharic query. Until it is translated, that page simply does not claim one.
  if (route.kind !== 'home') {
    // SoftwareApplication, Organization and the FAQ describe the product and belong on the document
    // that sells it. A guide claiming them would be three pages asserting the same offers, which
    // Google reads as the same page.
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
    if (page.schema) {
      html = html.replace(
        '</head>',
        `  <script type="application/ld+json">\n${page.schema}\n    </script>\n  </head>`,
      );
    }
  } else if (lang !== 'en') {
    html = html.replace(
      /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
      (whole, open, body, close) => {
        try {
          const data = JSON.parse(body);
          if (!Array.isArray(data['@graph'])) return whole;
          data['@graph'] = data['@graph'].filter((n) => n['@type'] !== 'FAQPage');
          return `${open}\n${JSON.stringify(data, null, 2)}\n${close}`;
        } catch {
          return whole;
        }
      },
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

await writeFile(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset\n  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:xhtml="http://www.w3.org/1999/xhtml"\n>\n${urls}\n</urlset>\n`,
);
console.log(`  sitemap.xml                        ${written.length} urls`);
