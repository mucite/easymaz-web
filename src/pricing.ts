import prices from './content/prices.json';
import type { Lang } from './i18n/lang';

/**
 * The one place a price is read, added up or written out.
 *
 * <p>Every figure on the site comes from src/content/prices.json, which scripts/fetch-prices.mjs
 * refreshes from the office's price list (GET /p/price-list) before each build. Copy never types
 * a figure: it carries a placeholder such as `{$licence}` and `fill()` writes the figure in, so a
 * price published from the office reaches the page, the schema and the printable list in one build.
 *
 * <p>Money is held in whole cents so that sums of VAT-inclusive lines stay exact.
 */

export type PriceItem = 'LICENCE' | 'MINI_PC' | 'SUPPORT_PROFESSIONAL' | 'SUPPORT_ENTERPRISE';
export type Plan = 'professional' | 'enterprise';
export const TERMS = [3, 6, 12] as const;
export type Term = (typeof TERMS)[number];

/**
 * The plan follows the number of premises, as the API's plans do (SubscriptionPlanSeeder):
 * Professional is for one premises (maxLocations 1), Enterprise is billed from two
 * (minBilledLocations 2). Rules, not prices.
 */
export const PROFESSIONAL_MAX_PREMISES = 1;
export const ENTERPRISE_MIN_PREMISES = 2;
export const MAX_PREMISES = 20;

/** net, VAT and total, in cents */
export type Amount = { net: number; vat: number; gross: number };

const cents = (n: number) => Math.round(n * 100);

function read(item: PriceItem): Amount {
  const found = prices.items.find((i) => i.item === item);
  if (!found) throw new Error(`prices.json has no ${item}`);
  return { net: cents(found.net), vat: cents(found.vat), gross: cents(found.gross) };
}

export const PRICE: Record<PriceItem, Amount> = {
  LICENCE: read('LICENCE'),
  MINI_PC: read('MINI_PC'),
  SUPPORT_PROFESSIONAL: read('SUPPORT_PROFESSIONAL'),
  SUPPORT_ENTERPRISE: read('SUPPORT_ENTERPRISE'),
};

export const VAT_RATE: number = prices.vatRate;

/**
 * Whether VAT belongs on the page at all.
 *
 * <p>Easymaz charges VAT only while it is registered for it. Below the turnover threshold
 * registration is voluntary, and a business that is not registered may not add VAT or show a VAT
 * part on a price: the figure the restaurant pays is the whole price. The office publishes a rate
 * of zero in that case, and every VAT line on the site disappears rather than printing "0".
 */
export const VAT_APPLIES: boolean = prices.vatRate > 0;
export const MINI_PC_VALID_UNTIL: string | null =
  prices.items.find((i) => i.item === 'MINI_PC')?.validUntil ?? null;
export const PRICES_UPDATED: string | null = prices.updatedAt ?? null;

export const ZERO: Amount = { net: 0, vat: 0, gross: 0 };

export function add(...amounts: Amount[]): Amount {
  return amounts.reduce(
    (sum, a) => ({ net: sum.net + a.net, vat: sum.vat + a.vat, gross: sum.gross + a.gross }),
    ZERO,
  );
}

export function times(a: Amount, n: number): Amount {
  return { net: a.net * n, vat: a.vat * n, gross: a.gross * n };
}

export function supportRate(plan: Plan): Amount {
  return plan === 'enterprise' ? PRICE.SUPPORT_ENTERPRISE : PRICE.SUPPORT_PROFESSIONAL;
}

/** The plan for a number of premises: Professional for one, Enterprise from two. */
export function planFor(premises: number): Plan {
  return premises > PROFESSIONAL_MAX_PREMISES ? 'enterprise' : 'professional';
}

export type QuoteInput = { premises: number; term: Term; miniPc: boolean };

export type Quote = {
  plan: Plan;
  licences: Amount;
  miniPcs: Amount;
  firstTerm: Amount;
  /** Licences, mini PCs and the first support term: what is paid before the register opens. */
  dayOne: Amount;
  /** Support for all premises, one month. Terms are paid up front; this is what it works out at. */
  monthly: Amount;
  /** Licences, mini PCs and twelve months of support. The same whichever term is chosen. */
  firstYear: Amount;
};

export function quote({ premises, term, miniPc }: QuoteInput): Quote {
  const n = Math.min(MAX_PREMISES, Math.max(1, Math.round(premises)));
  const used = planFor(n);
  const monthly = times(supportRate(used), n);
  const licences = times(PRICE.LICENCE, n);
  const miniPcs = miniPc ? times(PRICE.MINI_PC, n) : ZERO;
  const firstTerm = times(monthly, term);
  return {
    plan: used,
    licences,
    miniPcs,
    firstTerm,
    dayOne: add(licences, miniPcs, firstTerm),
    monthly,
    firstYear: add(licences, miniPcs, times(monthly, 12)),
  };
}

export const DEFAULT_QUOTE: QuoteInput = { premises: 1, term: 3, miniPc: true };

/** What each package costs on day one, in the order of the dictionary's `pricing.packages`: Core, Turnkey. */
export const PACKAGE_PRICES: Amount[] = [add(PRICE.LICENCE, PRICE.MINI_PC), PRICE.LICENCE];
/** Support per premises per month, in the order of `plans.support.items`: Professional, Enterprise. */
export const SUPPORT_PRICES: Amount[] = [PRICE.SUPPORT_PROFESSIONAL, PRICE.SUPPORT_ENTERPRISE];

/* ---------- writing it out ---------- */

const CURRENCY: Record<Lang, string> = { en: 'ETB', am: 'ብር' };

/** "124,200" or "86,956.52": cents only when there are any. */
export function figure(c: number): string {
  const whole = c % 100 === 0;
  return (c / 100).toLocaleString('en-US', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

/** "124,200 ETB" / "124,200 ብር" */
export function money(c: number, lang: Lang): string {
  return `${figure(c)} ${CURRENCY[lang]}`;
}

/** "108,000 + 16,200 VAT" / "108,000 + 16,200 ተ.እ.ታ." under a total. */
export function breakdown(a: Amount, lang: Lang): string {
  // Not registered for VAT: the total is the only figure, so there is nothing to break down.
  if (!VAT_APPLIES) return '';
  return lang === 'am'
    ? `${figure(a.net)} + ${figure(a.vat)} ተ.እ.ታ. (${VAT_RATE}%)`
    : `${figure(a.net)} net + ${figure(a.vat)} VAT (${VAT_RATE}%)`;
}

/** The figure schema.org wants: a plain decimal string, the total the page shows. */
export function schemaPrice(c: number): string {
  return (c / 100).toFixed(c % 100 === 0 ? 0 : 2);
}

const MONTHS: Record<Lang, string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  am: ['ጃንዋሪ', 'ፌብሩዋሪ', 'ማርች', 'ኤፕሪል', 'ሜይ', 'ጁን', 'ጁላይ', 'ኦገስት', 'ሴፕቴምበር', 'ኦክቶበር', 'ኖቬምበር', 'ዲሴምበር'],
};

export function longDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return lang === 'am' ? `${MONTHS.am[m - 1]} ${d} ቀን ${y}` : `${d} ${MONTHS.en[m - 1]} ${y}`;
}

/* ---------- placeholders in copy ---------- */

const core = add(PRICE.LICENCE, PRICE.MINI_PC);
const professional36 = times(PRICE.SUPPORT_PROFESSIONAL, 36);

/** Every placeholder copy may use, and what it becomes. */
function tokens(lang: Lang): Record<string, string> {
  const m = (a: Amount) => money(a.gross, lang);
  return {
    licence: m(PRICE.LICENCE),
    miniPc: m(PRICE.MINI_PC),
    professional: m(PRICE.SUPPORT_PROFESSIONAL),
    enterprise: m(PRICE.SUPPORT_ENTERPRISE),
    /** licence + mini PC, the Core package */
    core: m(core),
    /** the shortest Professional term, three months up front */
    professionalTerm: m(times(PRICE.SUPPORT_PROFESSIONAL, TERMS[0])),
    /** Professional support for thirty-six months */
    professional36: m(professional36),
    /** Core with thirty-six months of Professional support */
    core36: m(add(core, professional36)),
    /** bare figures for worked sums */
    coreFigure: figure(core.gross),
    professionalFigure: figure(PRICE.SUPPORT_PROFESSIONAL.gross),
    vatRate: `${VAT_RATE}%`,
    enterpriseMin: String(ENTERPRISE_MIN_PREMISES),
    miniPcValidUntil: MINI_PC_VALID_UNTIL ? longDate(MINI_PC_VALID_UNTIL, lang) : '',
  };
}

const TOKEN = /\{\$([a-zA-Z0-9]+)\}/g;

/** Writes the figures into one string. An unknown placeholder fails the build rather than ship. */
export function fill(text: string, lang: Lang): string {
  if (!text.includes('{$')) return text;
  const values = tokens(lang);
  return text.replace(TOKEN, (_, name: string) => {
    const value = values[name];
    if (value === undefined) throw new Error(`Unknown price placeholder {$${name}} in: ${text}`);
    return value;
  });
}

/** The same, through a whole dictionary or guide. */
export function fillDeep<T>(value: T, lang: Lang): T {
  if (typeof value === 'string') return fill(value, lang) as T;
  if (Array.isArray(value)) return value.map((v) => fillDeep(v, lang)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, fillDeep(v, lang)]),
    ) as T;
  }
  return value;
}
