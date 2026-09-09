/**
 * Takes the ten screenshots this site shows, from a local Easymaz box.
 *
 * It drives the real products rather than composing anything: it orders two
 * shiro and a coffee from the customer app on table 7, places four more orders
 * on other tables, works them across the kitchen board, settles them in cash at
 * the register with a note a customer would actually hand over, then captures
 * the menu, the order, the kitchen board, the register and the receipt — each in
 * English and in Amharic.
 *
 * It writes PNGs to --out (default scripts/shots/out). run.sh converts them.
 *
 * Everything it touches is the demonstration restaurant seeded by seed.js. It
 * changes order and payment state, so it is for a local box and nothing else.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { argv } from 'node:process';

function arg(name, fallback) {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
}

const BASE = arg('base', 'http://localhost');
const OUT = arg('out', 'scripts/shots/out');
const RID = arg('restaurant', '6a8af0ce28dd57328075160d');
const OWNER = arg('phone', '911000001');
const PASSWORD = arg('password', 'Demo!2345');

mkdirSync(OUT, { recursive: true });

/** Everything the driver has to say or read, per language. */
const L = {
  en: {
    list: 'የዝርዝር እይታ',
    listLabel: 'List view',
    food: /^Food$/,
    coffee: /^Coffee$/,
    shiro: /^Shiro Wet$/,
    buna: /^Buna$/,
    add: /^Add ·/,
    view: /View Order/i,
    place: /^Place Order/i,
    inc: 'Increase quantity',
    table7: /Table 7/,
  },
  am: {
    listLabel: 'የዝርዝር እይታ',
    food: /^ምግብ$/,
    coffee: /^ቡና$/,
    shiro: /^ሽሮ ወጥ$/,
    buna: /^ቡና$/,
    add: /ይጨምሩ ·/,
    view: /ትዕዛዜን ይዩ/,
    place: /ትዕዛዝ ይስጡ ·/,
    inc: 'ብዛት ይጨምሩ',
    table7: /ጠረጴዛ 7/,
  },
};

const wait = (p, ms) => p.waitForTimeout(ms);

/** A phone, in one language, with the app's own language choice pre-set. */
async function phone(browser, lang) {
  const ctx = await browser.newContext({
    viewport: { width: 414, height: 860 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  });
  await ctx.addInitScript((l) => {
    try {
      localStorage.setItem('preferredLanguage', l);
      localStorage.setItem('language-store', JSON.stringify({ state: { language: l }, version: 0 }));
    } catch {}
  }, lang);
  return ctx;
}

/** The admin, signed in as the owner, in one language. */
async function admin(browser, lang) {
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 940 }, deviceScaleFactor: 2 });
  await ctx.addInitScript((l) => {
    try { localStorage.setItem('language', l); } catch {}
    // window.print() would block on the browser's print dialog.
    window.print = () => {};
  }, lang);
  const p = await ctx.newPage();
  await p.goto(`${BASE}/admin/`, { waitUntil: 'networkidle' });
  await p.fill('input[formcontrolname="phoneNumber"]', OWNER);
  await p.fill('input[formcontrolname="password"]', PASSWORD);
  await p.click('button[type="submit"], button.w-100');
  await wait(p, 4000);
  return { ctx, p };
}

/**
 * Adds a dish and sends the order. `nth: -1` picks the last match, because in
 * Amharic the Coffee category and the Buna dish are the same word (ቡና) and the
 * category chip would otherwise swallow the click.
 */
async function addDish(p, t, name, qty) {
  const rows = p.getByText(name, { exact: true });
  await rows.nth((await rows.count()) - 1).click();
  await wait(p, 1000);
  for (let i = 1; i < qty; i++) {
    await p.click(`button[aria-label="${t.inc}"]`).catch(() => {});
    await wait(p, 250);
  }
  await p.locator('button').filter({ hasText: t.add }).first().click();
  await wait(p, 1000);
}

/** Places one order from a phone, and returns the order code the API replies with. */
async function placeOrder(browser, { table, dishes, lang = 'en' }) {
  const t = L[lang];
  const ctx = await phone(browser, lang);
  const p = await ctx.newPage();
  let code = null;
  p.on('response', async (r) => {
    if (r.url().includes('/p/pay') && r.request().method() === 'POST') {
      code = await r.text().catch(() => null);
    }
  });
  await p.goto(`${BASE}/app/menu?rId=${RID}&tId=${table}`, { waitUntil: 'networkidle' });
  await wait(p, 1500);
  for (const [category, dish, qty] of dishes) {
    await p.getByText(category, { exact: true }).first().click();
    await wait(p, 900);
    await addDish(p, t, dish, qty);
  }
  await p.locator('button,a').filter({ hasText: t.view }).first().click();
  await wait(p, 1400);
  await p.locator('button').filter({ hasText: t.place }).first().click();
  await wait(p, 4000);
  await ctx.close();
  return code;
}

const b = await chromium.launch();

// 1 — the order the receipt and the phone captures all show, plus four more so
// the kitchen board and the register have a service on them rather than one row.
console.log('table 7 :', await placeOrder(b, { table: 7, dishes: [['Food', 'Shiro Wet', 2], ['Coffee', 'Buna', 1]] }));
console.log('table 3 :', await placeOrder(b, { table: 3, dishes: [['Food', 'Doro Wet', 1], ['Drinks', 'Ambo Water', 2]] }));
console.log('table 5 :', await placeOrder(b, { table: 5, dishes: [['Food', 'Tibs', 2], ['Coffee', 'Macchiato', 2]] }));
console.log('table 9 :', await placeOrder(b, { table: 9, dishes: [['Food', 'Beyaynetu', 1], ['Coffee', 'Buna', 2]] }));
console.log('table 11:', await placeOrder(b, { table: 11, dishes: [['Food', 'Kitfo', 1], ['Drinks', 'Tej', 1]] }));

// 2 — work the board, so all four of its columns hold something. One order is
// left waiting for approval, one accepted, one on the stove, two ready.
{
  const { ctx, p } = await admin(b, 'en');
  await p.goto(`${BASE}/admin/incoming-orders`, { waitUntil: 'networkidle' });
  await wait(p, 3000);
  const press = async (label, times) => {
    for (let i = 0; i < times; i++) {
      const btn = p.getByRole('button', { name: label }).first();
      if (!(await btn.count())) return i;
      await btn.click().catch(() => {});
      await wait(p, 1600);
      const close = p.locator('button:has-text("Close")').first();
      if (await close.count()) await close.click().catch(() => {});
      await wait(p, 400);
    }
    return times;
  };
  console.log('accepted:', await press(/Accept/i, 4));
  console.log('preparing:', await press(/Prepare/i, 3));
  console.log('ready:', await press(/^Ready/i, 2));
  await ctx.close();
}

// 3 — settle in cash at the register. The tendered figures are notes somebody
// would really hand over, so the change on the screen is arithmetic a reader can
// check rather than a round number that never happens.
{
  const { ctx, p } = await admin(b, 'en');
  await p.goto(`${BASE}/admin/order`, { waitUntil: 'networkidle' });
  await wait(p, 3000);
  for (const cash of [800, 500, 1100, 700, 1200]) {
    const btn = p.locator('button:has-text("Mark Paid")').first();
    if (!(await btn.count())) break;
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await wait(p, 1400);
    const dialog = p.locator('mat-dialog-container');
    if (!(await dialog.count())) break;
    await dialog.locator('input[type="number"]').fill(String(cash));
    await dialog.locator('button:has-text("OK")').click();
    await wait(p, 2500);
    console.log('tendered', cash, '->', (await p.locator('mat-snack-bar-container').innerText().catch(() => '')).replace(/\n+/g, ' '));
    const close = p.locator('button:has-text("Close")').first();
    if (await close.count()) await close.click().catch(() => {});
    await wait(p, 700);
  }
  await ctx.close();
}

// 4 — the captures themselves, in both languages. Table 12 is used for the phone
// shots so that browsing for a screenshot never becomes a sixth live order.
for (const lang of ['en', 'am']) {
  const t = L[lang];

  const ctx = await phone(b, lang);
  const p = await ctx.newPage();
  await p.goto(`${BASE}/app/menu?rId=${RID}&tId=12`, { waitUntil: 'networkidle' });
  await wait(p, 2500);
  await p.click(`button[aria-label="${t.listLabel}"]`).catch(() => {});
  await wait(p, 700);
  await p.getByText(t.food).first().click();
  await wait(p, 1600);
  await p.screenshot({ path: `${OUT}/shot-menu-${lang}.png` });

  await addDish(p, t, t.shiro, 2);
  await p.getByText(t.coffee).first().click();
  await wait(p, 1200);
  await addDish(p, t, t.buna, 1);
  await p.locator('button,a').filter({ hasText: t.view }).first().click();
  await wait(p, 2200);
  await p.screenshot({ path: `${OUT}/shot-order-${lang}.png` });
  await ctx.close();

  const { ctx: actx, p: ap } = await admin(b, lang);
  await ap.goto(`${BASE}/admin/incoming-orders`, { waitUntil: 'networkidle' });
  await wait(ap, 3500);
  await ap.screenshot({ path: `${OUT}/shot-kitchen-${lang}.png` });

  await ap.goto(`${BASE}/admin/order`, { waitUntil: 'networkidle' });
  await wait(ap, 3500);
  await ap.screenshot({ path: `${OUT}/shot-register-${lang}.png` });

  const card = ap.locator('div.order-card').filter({ hasText: t.table7 }).first();
  await card.scrollIntoViewIfNeeded();
  await card.click({ position: { x: 60, y: 20 } });
  await wait(ap, 3000);
  const dlg = ap.locator('mat-dialog-container');
  if (await dlg.count()) {
    const card2 = dlg.locator('.receipt-card').first();
    const target = (await card2.count()) ? card2 : dlg;
    await target.screenshot({ path: `${OUT}/shot-receipt-${lang}.png` });
  } else {
    console.warn(`no receipt dialog for ${lang} — is restaurant.userId set? seed.js sets it`);
  }
  await actx.close();
  console.log(lang, 'captured');
}

await b.close();
