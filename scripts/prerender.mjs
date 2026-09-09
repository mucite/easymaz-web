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
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const OUT = { en: 'index.html', am: 'am/index.html' };

const { render, LANGS } = await import(
  pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href
);

const template = await readFile(join(DIST, 'index.html'), 'utf8');

/** Replace an attribute's value on the one tag that carries the given matcher. */
function setTag(html, matcher, attr, value) {
  const re = new RegExp(`(<[^>]*${matcher}[^>]*\\b${attr}=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${escapeAttr(value)}$2`) : html;
}
const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const lang of LANGS) {
  const page = await render(lang);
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
  // The hero capture is language-specific and it is the LCP element, so the preload has to name the
  // one this document will actually render.
  html = setTag(html, 'rel="preload" as="image"', 'href', `/shots/register-${page.lang === 'am' ? 'am' : 'en'}.webp`);

  // The structured data is written once, in English. SoftwareApplication and Organization describe
  // the same product and company whichever language asks, so they stand on both documents. The FAQ
  // does not: its prose is English, and leaving it on the Amharic page invites English rich results
  // for an Amharic query. Until it is translated, that page simply does not claim one.
  if (lang !== 'en') {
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

  html = html.replace('</head>', `${page.styles}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);

  const out = join(DIST, OUT[lang]);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);

  const words = page.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  console.log(`  ${OUT[lang].padEnd(15)} lang=${page.lang}  ${words} words  ${page.title.slice(0, 46)}`);
}
