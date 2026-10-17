/**
 * Fetches the price list the office publishes and writes it to src/content/prices.json.
 *
 * Run before every build (see `npm run build`). The API fires the site's deploy hook whenever a
 * price is published, so a rebuild is how a new price reaches the page, the schema and the printable
 * price list together.
 *
 * If the API cannot be reached, or answers with something that is not a complete price list, the
 * committed file is kept and the build goes on with it: a deploy should never fail because the API
 * was briefly down, and the committed file is the last list that was published.
 *
 * Override the source with PRICE_LIST_URL.
 */
import { readFile, writeFile } from 'node:fs/promises';

const URL_ = process.env.PRICE_LIST_URL ?? 'https://api.easymaz.app/p/price-list';
const FILE = 'src/content/prices.json';
const ITEMS = ['LICENCE', 'MINI_PC', 'SUPPORT_PROFESSIONAL', 'SUPPORT_ENTERPRISE'];

function valid(list) {
  if (!list || typeof list !== 'object' || !Array.isArray(list.items)) return false;
  if (!Number.isFinite(Number(list.vatRate))) return false;
  return ITEMS.every((name) => {
    const item = list.items.find((i) => i.item === name);
    return (
      item &&
      ['net', 'vat', 'gross'].every((k) => Number.isFinite(Number(item[k])) && Number(item[k]) >= 0) &&
      Math.abs(Number(item.net) + Number(item.vat) - Number(item.gross)) < 0.011
    );
  });
}

/** Only the fields the site reads, numbers as numbers, in a stable order, so the diff is the change. */
function normalise(list) {
  return {
    vatRate: Number(list.vatRate),
    updatedAt: list.updatedAt ?? null,
    items: ITEMS.map((name) => {
      const i = list.items.find((x) => x.item === name);
      return {
        item: i.item,
        unit: i.unit,
        net: Number(i.net),
        vat: Number(i.vat),
        gross: Number(i.gross),
        vatRate: Number(i.vatRate ?? list.vatRate),
        validUntil: i.validUntil ?? null,
        effectiveFrom: i.effectiveFrom ?? null,
      };
    }),
  };
}

try {
  const response = await fetch(URL_, { signal: AbortSignal.timeout(10_000), headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const body = await response.json();
  // The API wraps some answers in { success, data }; accept either shape.
  const list = body && Array.isArray(body.items) ? body : body?.data;
  if (!valid(list)) throw new Error('the answer is not a complete price list');
  const next = `${JSON.stringify(normalise(list), null, 2)}\n`;
  const current = await readFile(FILE, 'utf8').catch(() => '');
  if (next === current) {
    console.log(`prices: unchanged (${URL_})`);
  } else {
    await writeFile(FILE, next);
    console.log(`prices: updated from ${URL_}`);
  }
} catch (error) {
  console.warn(`prices: WARNING could not fetch ${URL_} (${error.message}); building with the committed ${FILE}`);
}
