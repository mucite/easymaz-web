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
 * Run: node scripts/indexnow.mjs        (after a deploy, not as part of the build)
 */
import { readFile, readdir } from 'node:fs/promises';

const HOST = 'www.easymaz.app';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const key = (await readdir('public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!key) {
  console.error('No IndexNow key file in public/. Expected <32 hex chars>.txt');
  process.exit(1);
}

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) {
  console.error('No URLs in dist/sitemap.xml. Run the build first.');
  process.exit(1);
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
console.log(`IndexNow ${response.status} ${response.statusText} — ${urlList.length} urls`);
for (const u of urlList) console.log(`  ${u}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
