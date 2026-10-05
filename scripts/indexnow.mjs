/**
 * Tells the search engines that support IndexNow which URLs to look at.
 *
 * Google is not one of them, and there is no honest way to make it one: it retired the sitemap ping
 * endpoint in 2023, and its Indexing API is limited to job postings and broadcast events, so using
 * it for a marketing page is a misuse of the API rather than a shortcut. Google is submitted by
 * hand, in Search Console. This covers Bing, Yandex, Seznam and Naver, which between them are worth
 * having and cost one request.
 *
 * The key is a file this site serves at its root, which is how the protocol proves the submitter
 * controls the domain. Both halves have to be deployed before a submission is accepted.
 *
 * Only the pages that changed are sent. The protocol is for telling an engine what is new, and a
 * submitter that sends its whole sitemap on every deploy is one whose submissions stop meaning
 * anything. What counts as a change is what a crawler reads — the title, the description, the
 * structured data and the text — so a deploy that only moves CSS or renames a bundle sends nothing.
 *
 * What was last sent is kept in .indexnow-state.json, beside package.json and out of git: it records
 * what this machine has told the engines, and a fresh checkout without it sends every page once.
 * The state is written only after a submission is accepted, so a refused one is retried next run.
 *
 * Run: node scripts/indexnow.mjs        (after a deploy, not as part of the build)
 *      node scripts/indexnow.mjs --all  (every page, whatever changed)
 */
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const HOST = 'www.easymaz.app';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const key = (await readdir('public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!key) {
  console.error('No IndexNow key file in public/. Expected <32 hex chars>.txt');
  process.exit(1);
}

const STATE = '.indexnow-state.json';
const all = process.argv.includes('--all');

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const published = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (published.length === 0) {
  console.error('No URLs in dist/sitemap.xml. Run the build first.');
  process.exit(1);
}

/**
 * What a crawler reads off a built page, hashed. Markup, class names and asset paths are left out.
 *
 * A PDF is hashed whole. It is only rewritten by `npm run pricesheet`, which only needs running when
 * the prices have changed, so a new file is a changed document.
 */
async function fingerprint(url) {
  const { pathname } = new URL(url);
  if (pathname.endsWith('.pdf')) {
    return createHash('sha256').update(await readFile(join('dist', pathname))).digest('hex');
  }
  const html = await readFile(join('dist', new URL(url).pathname, 'index.html'), 'utf8');
  const pick = (re) => html.match(re)?.[1] ?? '';
  const body = pick(/<div id="root">([\s\S]*)<\/div>\s*(?:<script|<\/body>)/)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const read = [
    pick(/<title>([\s\S]*?)<\/title>/),
    pick(/<meta name="description" content="([^"]*)"/),
    pick(/<link rel="canonical" href="([^"]*)"/),
    ...[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    body,
  ].join('\n');
  return createHash('sha256').update(read).digest('hex');
}

const previous = JSON.parse(await readFile(STATE, 'utf8').catch(() => '{}'));
const current = {};
for (const url of published) current[url] = await fingerprint(url);

const urlList = published.filter((url) => all || previous[url] !== current[url]);
if (urlList.length === 0) {
  console.log(`IndexNow: nothing changed since the last submission (${published.length} pages checked).`);
  process.exit(0);
}

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList,
  }),
});

// 200 is accepted, 202 is accepted with the key still being verified. Anything else is a refusal
// and says why in the status, so it is printed rather than swallowed.
console.log(`IndexNow ${response.status} ${response.statusText} — ${urlList.length} of ${published.length} urls`);
for (const u of urlList) console.log(`  ${u}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}

// Every page's current fingerprint, not only the ones sent: a page dropped from the sitemap falls
// out of the state, and one that comes back is sent again as new.
await writeFile(STATE, `${JSON.stringify(current, null, 2)}\n`);
