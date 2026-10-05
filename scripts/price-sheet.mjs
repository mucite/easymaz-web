/**
 * Renders the price list as a PDF, one per language, into public/.
 *
 * Generated rather than designed in a separate tool for the same reason og.png is: the figures come
 * from the dictionary the price page is written from, so the two cannot disagree. Every row, note
 * and package on the sheet is a value from PRICE_SHEET in src/entry-server.tsx; the only words
 * this file adds are the brand and the date.
 *
 * Run locally, not in the build — Vercel's build image has no Chromium. The PDFs are committed, and
 * the build fails if the prices have changed since they were last rendered (see the check in
 * scripts/prerender.mjs), so a price change cannot ship with last month's sheet beside it.
 *
 * Run: npm run pricesheet
 */
import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { STAMP, hashSheet } from './price-sheet-hash.mjs';

const { PRICE_SHEET, LANGS } = await import(
  pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href
);

/** A face from node_modules, inlined: the page is set with setContent and has no origin to fetch from. */
async function face(family, file, weight) {
  const data = (await readFile(join('node_modules/@fontsource', file))).toString('base64');
  return `@font-face { font-family: '${family}'; font-weight: ${weight}; src: url(data:font/woff2;base64,${data}) format('woff2'); }`;
}
const FONTS = (
  await Promise.all([
    face('Manrope', 'manrope/files/manrope-latin-400-normal.woff2', 400),
    face('Manrope', 'manrope/files/manrope-latin-700-normal.woff2', 700),
    face('Noto Sans Ethiopic', 'noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-400-normal.woff2', 400),
    face('Noto Sans Ethiopic', 'noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-700-normal.woff2', 700),
  ])
).join('\n');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

function sheetHtml(s, issued) {
  const p = s.pricing;
  const packages = p.packages
    .map(
      (pkg, i) => `
      <section class="pkg">
        <div class="pkg-head">
          <h2>${esc(pkg.name)}</h2>
          ${i === 0 ? `<span class="tag">${esc(p.packagesRecommended)}</span>` : ''}
        </div>
        <p class="price">${esc(pkg.price)}</p>
        <p class="dim">${esc(pkg.priceNote)}</p>
        <p class="for">${esc(pkg.forWho)}</p>
        <h3>${esc(p.packagesWeLabel)}</h3>${list(pkg.we)}
        <h3>${esc(p.packagesYouLabel)}</h3>${list(pkg.you)}
        <h3>${esc(p.packagesPayLabel)}</h3>${list(pkg.pay)}
      </section>`,
    )
    .join('');
  const rows = p.rows
    .map((r) => `<tr><td>${esc(r.item)}</td><td class="num">${esc(r.price)}</td><td class="dim">${esc(r.note)}</td></tr>`)
    .join('');
  const host = new URL(s.site).host;

  return `<!doctype html>
<html lang="${s.lang}">
<head>
<meta charset="utf-8">
<title>${esc(p.sheet.title)}</title>
<style>
  ${FONTS}
  @page { size: A4; margin: 14mm 15mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Manrope, 'Noto Sans Ethiopic', sans-serif; color: #0E1513; font-size: 9pt; line-height: 1.4; }
  html[lang='am'] body { font-family: 'Noto Sans Ethiopic', Manrope, sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 4mm; border-bottom: 2px solid #0E1513; }
  .mark { display: flex; align-items: center; gap: 2.5mm; font-family: Manrope, sans-serif; font-weight: 700; font-size: 14pt; }
  .disc { width: 7mm; height: 7mm; border-radius: 50%; background: #6AB187; color: #F5F6F3; display: grid; place-items: center; font-size: 10pt; }
  .meta { text-align: right; color: rgba(14,21,19,0.6); font-size: 8pt; }
  h1 { font-size: 17pt; line-height: 1.2; margin-top: 5mm; }
  .lede { margin-top: 2mm; font-size: 10pt; color: rgba(14,21,19,0.75); }
  .pkgs { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; margin-top: 4.5mm; }
  .pkg { border: 1px solid rgba(14,21,19,0.18); border-radius: 2mm; padding: 4mm 4.5mm; }
  .pkg-head { display: flex; justify-content: space-between; align-items: baseline; }
  h2 { font-size: 12pt; }
  .tag { font-size: 7pt; letter-spacing: 0.08em; text-transform: uppercase; color: #386B4D; font-weight: 700; }
  .price { font-size: 15pt; font-weight: 700; margin-top: 1.5mm; color: #386B4D; }
  .for { margin-top: 2mm; }
  h3 { font-size: 7.5pt; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(14,21,19,0.55); margin-top: 3mm; }
  ul { margin-top: 1mm; padding-left: 4mm; }
  li { margin-top: 0.6mm; }
  .dim { color: rgba(14,21,19,0.62); }
  .spec { margin-top: 3mm; font-size: 8pt; }
  .table-label { margin-top: 4.5mm; font-size: 12pt; }
  table { width: 100%; border-collapse: collapse; margin-top: 2mm; }
  th { text-align: left; font-size: 7.5pt; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(14,21,19,0.55); padding: 1.5mm 2mm 1.5mm 0; border-bottom: 1px solid #0E1513; }
  td { vertical-align: top; padding: 1.4mm 3mm 1.4mm 0; border-bottom: 1px solid rgba(14,21,19,0.14); }
  td.num { white-space: nowrap; font-weight: 700; }
  .vat { margin-top: 3mm; }
  footer { margin-top: 4.5mm; padding-top: 3mm; border-top: 2px solid #0E1513; display: flex; justify-content: space-between; font-size: 9pt; }
  footer strong { display: block; font-size: 7.5pt; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(14,21,19,0.55); }
  .latin { font-family: Manrope, sans-serif; }
</style>
</head>
<body>
  <header>
    <div class="mark"><div class="disc">e</div>Easymaz</div>
    <div class="meta">${esc(p.sheet.issued)} <span class="latin">${issued}</span><br><span class="latin">${host}</span></div>
  </header>
  <h1>${esc(p.sheet.title)}</h1>
  <p class="lede">${esc(p.lede)}</p>
  <div class="pkgs">${packages}</div>
  <p class="spec dim">${esc(p.packagesSpec)}</p>
  <h2 class="table-label">${esc(p.tableLabel)}</h2>
  <table>
    <thead><tr><th>${esc(p.tableHead.item)}</th><th>${esc(p.tableHead.price)}</th><th>${esc(p.tableHead.note)}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="vat dim">${esc(s.vatNote)}</p>
  <footer>
    <div><strong>${esc(p.sheet.contact)}</strong><span class="latin">${esc(s.phone)} · ${esc(s.email)}</span></div>
    <div style="text-align:right"><strong>&nbsp;</strong><span class="latin">${esc(s.pricingUrl)}</span></div>
  </footer>
</body>
</html>`;
}

const issued = new Date().toISOString().slice(0, 10);
// Playwright's own Chromium if it has been downloaded, the installed Chrome if not: printing a PDF
// does not need a pinned browser, and making somebody fetch one to regenerate a price list is a
// step they will skip.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const page = await browser.newPage();
for (const lang of LANGS) {
  const sheet = PRICE_SHEET[lang];
  await page.setContent(sheetHtml(sheet, issued), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const out = join('public', sheet.path);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }));
  const pdf = await readFile(out, 'latin1');
  const pages = (pdf.match(/\/Type\s*\/Page\b/g) ?? []).length;
  console.log(`wrote ${out}  (${pages} page${pages === 1 ? '' : 's'})`);
}
await browser.close();

await writeFile(STAMP, `${JSON.stringify({ hash: hashSheet(PRICE_SHEET), issued }, null, 2)}\n`);
console.log(`wrote ${STAMP}`);
