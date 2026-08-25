/**
 * Writes the content of the page into the HTML the server sends.
 *
 * Before this, the built document's entire body was `<div id="root"></div>` — 21 characters. Every
 * headline, price and feature existed only after half a megabyte of JavaScript ran. Google renders
 * JS, eventually, on a second pass it schedules at its own convenience; Bing and Yandex do far
 * less; social scrapers and most AI crawlers do none. For a new domain with no authority that is
 * the difference between being indexed and not.
 *
 * It renders in a real browser rather than through react-dom/server because the app reads
 * `window`, `localStorage` and `matchMedia` while it boots, and because Emotion's styles are
 * injected at runtime — a string render would produce unstyled markup and a flash of it. A browser
 * gives back exactly what a reader sees, styles included.
 *
 * **This is a crawler artifact, not a hydration target.** main.tsx uses `createRoot`, which clears
 * the container and renders fresh, so React never diffs against this markup and cannot mismatch on
 * it. That matters because the prerender is necessarily one particular reader — light theme, no
 * stored preferences — and every other reader would mismatch. What they get instead is content
 * painted before the bundle arrives, then replaced by the identical thing.
 *
 * One document per language, because that is what makes the Amharic page indexable as Amharic.
 *
 * Run: node scripts/prerender.mjs   (wired into `npm run build`)
 * Needs: npx playwright install chromium
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';

const DIST = 'dist';
const PAGES = [
  { path: '/', out: 'index.html', lang: 'en' },
  { path: '/am/', out: 'am/index.html', lang: 'am' },
];

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain',
};

// Serves dist, falling back to index.html so /am/ boots the app before its own file exists.
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  // Resolve the directory index first, so the content type is taken from the file that is
  // actually sent. Serving "/" as application/octet-stream makes Chromium download it instead of
  // rendering it, and the navigation fails with "Download is starting".
  let file = join(DIST, decodeURIComponent(url.pathname));
  if (file.endsWith('/') || extname(file) === '') file = join(file, 'index.html');
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end(await readFile(join(DIST, 'index.html')));
  }
});
await new Promise((r) => server.listen(0, r));
const origin = `http://localhost:${server.address().port}`;

/**
 * The structured data is written once, in index.html, and is therefore English.
 *
 * SoftwareApplication and Organization describe the same product and the same company whichever
 * language is asking, so they stand on both documents. The FAQ does not: its questions and answers
 * are English prose, and leaving them on the Amharic page invites English rich results for an
 * Amharic query. Until the FAQ is translated, the Amharic document simply does not claim one.
 */
function localiseGraph(html, lang) {
  if (lang === 'en') return html;
  return html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (whole, open, body, close) => {
      try {
        const data = JSON.parse(body);
        if (!Array.isArray(data['@graph'])) return whole;
        data['@graph'] = data['@graph'].filter((node) => node['@type'] !== 'FAQPage');
        return open + '\n' + JSON.stringify(data, null, 2) + '\n' + close;
      } catch {
        return whole;
      }
    },
  );
}

const browser = await chromium.launch();
for (const page of PAGES) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const tab = await ctx.newPage();
  // Third-party widgets have no business in a crawler artifact.
  await tab.route('**://client.crisp.chat/**', (route) => route.abort());
  // Not networkidle: the chat widget is aborted above and the request log never goes quiet.
  // The heading existing is the actual condition — it means React has rendered the page.
  await tab.goto(origin + page.path, { waitUntil: 'domcontentloaded' });
  await tab.waitForSelector('main h1', { timeout: 15_000 });
  await tab.waitForSelector('#contact');
  await tab.evaluate(() => document.fonts.ready);

  const html = await tab.evaluate(() => {
    // The runtime appends a theme-color meta on every paint; keep the document's own pair.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m, i) => i > 1 && m.remove());
    return '<!doctype html>\n' + document.documentElement.outerHTML;
  });

  const out = join(DIST, page.out);
  await mkdir(join(out, '..'), { recursive: true });
  await writeFile(out, localiseGraph(html, page.lang));

  const lang = await tab.evaluate(() => document.documentElement.lang);
  const title = await tab.title();
  const words = (await tab.evaluate(() => document.body.innerText)).split(/\s+/).filter(Boolean).length;
  console.log(`${page.out.padEnd(15)} lang=${lang}  ${words} words  ${title.slice(0, 52)}`);
  await ctx.close();
}
await browser.close();
server.close();
