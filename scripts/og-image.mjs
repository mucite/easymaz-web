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
import { writeFile } from 'node:fs/promises';

const CARD = `
<!doctype html><meta charset="utf-8">
<style>
  @font-face { font-family: 'S'; src: local('Georgia'), local('Times New Roman'); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; display: flex; flex-direction: column;
    justify-content: space-between; padding: 76px 84px;
    background: #F5F6F3; color: #0E1513;
    font-family: Georgia, 'Times New Roman', serif;
  }
  .mark { display: flex; align-items: center; gap: 18px; }
  .disc { width: 46px; height: 46px; border-radius: 50%; background: #6AB187;
          display: grid; place-items: center; color: #F5F6F3; font-size: 27px; }
  .name { font-size: 40px; font-weight: 700; letter-spacing: -0.01em; }
  h1 { font-size: 82px; line-height: 1.04; letter-spacing: -0.02em; max-width: 15em; font-weight: 700; }
  .foot { display: flex; align-items: baseline; gap: 22px;
          font-family: ui-monospace, 'SF Mono', Menlo, monospace; font-size: 21px;
          letter-spacing: 0.08em; text-transform: uppercase; color: rgba(14,21,19,0.52); }
  .rule { flex: 1; height: 1px; background: rgba(14,21,19,0.16); }
  .accent { color: #386B4D; }
</style>
<div class="mark"><div class="disc">e</div><div class="name">Easymaz</div></div>
<h1>Every birr counted.<br>Every receipt on record.</h1>
<div class="foot">
  <span class="accent">Sales register for cafés and restaurants</span>
  <span class="rule"></span>
  <span>Ethiopia</span>
</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(CARD, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await writeFile('public/og.png', await page.screenshot({ type: 'png' }));
await browser.close();
console.log('wrote public/og.png');
