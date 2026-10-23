/**
 * Renders public/og.png — the card a shared link shows.
 *
 * It has to be a raster. Facebook, LinkedIn, WhatsApp, Telegram and X all ignore an SVG og:image,
 * and this tag pointed at favicon.svg, so every share of this site was a bare blue text link.
 *
 * It is generated rather than drawn so it cannot drift from the page: the wordmark, the palette and
 * the proposition below are the same values the site uses, and regenerating after a copy change is
 * one command.
 *
 * Run: node scripts/og-image.mjs
 */
import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';

const MANROPE = (await readFile('src/assets/fonts/manrope.woff2')).toString('base64');

const CARD = `
<!doctype html><meta charset="utf-8">
<style>
  @font-face { font-family: 'Manrope'; font-weight: 400 800; src: url(data:font/woff2;base64,${MANROPE}) format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; display: flex; flex-direction: column;
    justify-content: space-between; padding: 76px 84px;
    background: #F5F7F5; color: #10201A;
    font-family: Manrope, sans-serif; font-feature-settings: 'tnum';
  }
  .mark { display: flex; align-items: center; gap: 18px; }
  .disc { width: 48px; height: 48px; border-radius: 50%; background: #6AB187;
          display: grid; place-items: center; color: #FFFFFF; font-size: 28px; font-weight: 700; }
  .name { font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
  h1 { font-size: 84px; line-height: 1.04; letter-spacing: -0.035em; max-width: 14em; font-weight: 600; }
  .foot { display: flex; align-items: center; gap: 18px; font-size: 26px; color: #6B6B6B; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: #6AB187; }
  .accent { color: #10201A; font-weight: 600; }
  .note { color: #583C6A; }
</style>
<div class="mark"><div class="disc">e</div><div class="name">Easymaz</div></div>
<h1><span class="note">Every birr counted.</span><br>Every receipt on record.</h1>
<div class="foot"><span class="dot"></span><span class="accent">Sales register for cafés and restaurants</span><span>in Ethiopia</span></div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(CARD, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await writeFile('public/og.png', await page.screenshot({ type: 'png' }));
await browser.close();
console.log('wrote public/og.png');
