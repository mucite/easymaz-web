/**
 * The build's renderer. Produces the markup and the styles that go into the shipped HTML.
 *
 * <p>This exists because the built document used to contain nothing but `<div id="root"></div>`,
 * so every word on the page was invisible to anything that does not execute JavaScript — which is
 * social scrapers, most AI crawlers, and Google until whenever it schedules its second pass.
 *
 * <p>An earlier version drove a real browser at build time, which produced a perfect snapshot and
 * could not be deployed: Vercel's build image has no Chromium and no root to install its shared
 * libraries with. Rendering to a string needs nothing but Node, so it runs anywhere.
 *
 * <p>Emotion's styles have to be extracted by hand — MUI injects them at runtime, and without the
 * extraction the prerendered markup would paint unstyled for as long as the bundle takes to
 * arrive, which is worse than painting nothing. The client does not reuse this cache and does not
 * hydrate against this markup: main.tsx calls `createRoot`, which clears the container and renders
 * fresh, so nothing here can mismatch a reader whose theme or language differs.
 */
import { renderToString } from 'react-dom/server';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import createEmotionServer from '@emotion/server/create-instance';
import App from './App';
import { DICTS, type Lang } from './i18n';
import { HOME, pathFor, type Route } from './routes';
import { guideBySlug, publishedGuides } from './content/guides';
import { venueBySlug, publishedVenues } from './content/venues';
import { guideText, venueText as venueTextOf } from './content/text';
import { MINI_PC_VALID_UNTIL, PRICE, PRICES_UPDATED, add, schemaPrice, times, TERMS } from './pricing';
const SITE = 'https://www.easymaz.app';

export type Rendered = {
  lang: Lang;
  html: string;
  styles: string;
  title: string;
  description: string;
  canonical: string;
  /** Where this document's other language lives, for hreflang and the sitemap. */
  alternates: { lang: Lang; href: string }[];
  /**
   * The structured data for this document, as a JSON-LD graph.
   *
   * <p>Every document gets one, the home page included. It used to be the exception: its graph was
   * hand-written English inside index.html, so the Amharic home page was served a product
   * description in the wrong language and had its FAQ deleted at build time rather than translated.
   * Null only where a route has nothing honest to claim.
   */
  schema: string | null;
  /**
   * When this document's content last changed, for the sitemap. Null where there is no honest
   * answer: the home page changes whenever any of its copy does, and a date invented for it is
   * a date a crawler learns to ignore.
   */
  lastmod: string | null;
  /**
   * Set for a document that repeats another's content (the printable price list repeats the price
   * page): kept out of the index and the sitemap so the two never compete.
   */
  noindex: boolean;
};

/**
 * Appends the brand unless the title already carries it.
 *
 * <p>In the script the reader is being served. An Amharic result for "ትእዛዝ የሚቀበል የQR ሜኑ" was
 * closing on the Latin "Easymaz", which is a word in the wrong alphabet at the one moment somebody
 * is deciding whether the result is for them — and it spends the brand's recognition in a script
 * this market does not search in.
 */
function withBrand(title: string, lang: Lang): string {
  if (/easymaz|ኢዚማዝ/i.test(title)) return title;
  return `${title} | ${lang === 'am' ? 'ኢዚማዝ' : 'Easymaz'}`;
}

export async function render(lang: Lang, route: Route = HOME): Promise<Rendered> {
  const cache = createCache({ key: 'css' });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);

  const html = renderToString(
    <CacheProvider value={cache}>
      <App route={route} lang={lang} />
    </CacheProvider>,
  );

  const dict = DICTS[lang];
  const guide = route.kind === 'guide' ? guideBySlug(route.slug) : undefined;
  const venue = route.kind === 'venue' ? venueBySlug(route.slug) : undefined;
  // A guide and a venue page each carry their own title and description, because each is about a
  // subject rather than about the product. Everything else takes the dictionary's.
  const text = (guide && guideText(guide, lang)) ?? (venue && venueTextOf(venue, lang));

  // Kept in step with titleFor()/descriptionFor() in App.tsx, which write the same values into the
  // document after hydration. A prerendered title the client then replaces with a different one is
  // a page that disagrees with itself between the crawl and the render.
  const title =
    text?.title ??
    (route.kind === 'pricing'
      ? withBrand(dict.pricing.title, lang)
      : route.kind === 'price-list'
        ? withBrand(dict.pricing.sheet.title, lang)
      : route.kind === 'qr-menu'
        ? withBrand(dict.qrMenu.title, lang)
        : route.kind === 'register'
          ? withBrand(dict.register.title, lang)
          : route.kind === 'addis'
            ? withBrand(dict.addis.title, lang)
            : route.kind === 'status'
            ? withBrand(dict.status.title, lang)
            : route.kind === 'guides'
        ? dict.guides.indexTitle
        : dict.meta.title);
  const description =
    text?.description ??
    (route.kind === 'pricing'
      ? dict.pricing.description
      : route.kind === 'price-list'
        ? dict.pricing.sheet.description
      : route.kind === 'qr-menu'
        ? dict.qrMenu.description
        : route.kind === 'register'
          ? dict.register.description
          : route.kind === 'addis'
            ? dict.addis.description
            : route.kind === 'status'
            ? dict.status.description
            : route.kind === 'guides'
        ? dict.guides.indexLede
        : dict.meta.description);

  return {
    lang,
    html,
    styles: constructStyleTagsFromChunks(extractCriticalToChunks(html)),
    title,
    description,
    canonical: SITE + pathFor(route, lang),
    alternates: LANGS.map((l) => ({ lang: l, href: SITE + pathFor(route, l) })),
    schema: schemaFor(lang, route, dict),
    lastmod: lastmodFor(route),
    noindex: route.kind === 'price-list',
  };
}

/**
 * The publisher, repeated on every document that is not the home page.
 *
 * <p>It has to be repeated rather than referred to. The Article names its author and its publisher
 * by `@id`, and an `@id` that resolves to nothing in the same graph is a dangling reference: the
 * page asserts an author and then does not say who that is. This is the same organisation the home
 * page's graph declares, under the same `@id`, and the two have to agree — change one, change both.
 */
/**
 * The four things a restaurant is charged for, priced.
 *
 * <p>The same four the home page's graph carries, because they are the same offers — this is not a
 * second price list, it is the price list on the page that is about the price. Every figure here
 * is printed on that page in words a reader can see, which is the condition Google puts on
 * structured prices and the only one worth caring about: schema that says something the page does
 * not is a page that gets its rich result taken away.
 */
function offers() {
  const offer = (name: string, c: number, category: string, description: string, extra: object = {}) => ({
    '@type': 'Offer',
    name,
    price: schemaPrice(c),
    priceCurrency: 'ETB',
    valueAddedTaxIncluded: false,
    category,
    description,
    ...extra,
  });
  const core = add(PRICE.LICENCE, PRICE.MINI_PC);
  const etb = (c: number) => `${schemaPrice(c)} ETB`;
  return [
    offer('Licence, per premises', PRICE.LICENCE.gross, 'one-time',
      `Perpetual licence for one premises, paid in full at signing. With the mini PC, Core is ${etb(core.gross)}.`),
    offer('Mini PC, Core', PRICE.MINI_PC.gross, 'one-time',
      `Intel N100 or N150, 16GB, 512GB NVMe SSD, 2.5GbE, with Easymaz installed. Paid before it is ordered.`,
      MINI_PC_VALID_UNTIL ? { priceValidUntil: MINI_PC_VALID_UNTIL } : {}),
    offer('Support, Professional', PRICE.SUPPORT_PROFESSIONAL.gross, 'per premises per month',
      `One premises. Terms of ${TERMS.join(', ')} months paid up front, so the shortest is ${etb(times(PRICE.SUPPORT_PROFESSIONAL, TERMS[0]).gross)}.`),
    offer('Support, Enterprise', PRICE.SUPPORT_ENTERPRISE.gross, 'per premises per month',
      `For chains of two or more premises on one account, for each premises.`),
  ];
}

/**
 * What the product does, listed in the language of the document listing it.
 *
 * <p>`featureList` is one of the few fields a model summarising this page will read verbatim, and
 * the Amharic home page was being handed the English one — a page that answers an Amharic query
 * with an English feature list is a page that gets summarised in English. Each line is a thing a
 * restaurant can check on the page it is claimed on; nothing here is a capability the site does
 * not also describe in prose.
 */
const FEATURES: Record<Lang, string[]> = {
  en: [
    'QR code menu ordering',
    'Table and seat management',
    'Kitchen display system',
    'Multi-station kitchen and bar ticket printing',
    'Records cash payments against the order that was served',
    'Table bills, combined or split, marked as not a fiscal document',
    'Per-waiter and per-cashier sales reports',
    'Keeps taking orders with the power and the network down',
    'Amharic and English interface',
  ],
  am: [
    'በQR ኮድ ሜኑ ኦርደር መቀበል',
    'የጠረጴዛና የወንበር አያያዝ',
    'የኩሽና ስክሪን',
    'በኩሽናና በባር የተለያየ ትኬት ማተም',
    'የተከፈለውን ጥሬ ገንዘብ ከቀረበው ትዕዛዝ ጋር አያይዞ ይመዘግባል',
    'የጠረጴዛ ሂሳብ፣ ተጣምሮ ወይም ተከፋፍሎ፣ “የታክስ ደረሰኝ አይደለም” ተብሎ ምልክት የተደረገበት',
    'በአስተናጋጅና በካሸር የተለየ የሽያጭ ሪፖርት',
    'መብራትና ኔትወርክ ሲቋረጡም ሽያጭ ይመዘግባል',
    'በአማርኛና በእንግሊዝኛ',
  ],
};

/**
 * The product, named without being re-described.
 *
 * <p>Three page kinds refer to `#software` and have to say what it is, because an `@id` pointing at
 * nothing in the same graph is a page asserting a subject and then declining to name it. No offers
 * and no feature list: those belong on the documents that print them, and a price in schema that a
 * reader cannot see on the page is the one kind of structured data Google withdraws a result over.
 */
function softwareNode() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE}/#software`,
    name: 'Easymaz',
    alternateName: 'ኢዚማዝ',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Point of Sale',
    url: `${SITE}/`,
  };
}

function orgNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE}/#org`,
    name: 'Easymaz',
    alternateName: 'ኢዚማዝ',
    url: `${SITE}/`,
    logo: `${SITE}/favicon.svg`,
    email: 'info@easymaz.app',
    // The number the site already publishes, in the form the rest of the world dials it. A local
    // 07 number is unreadable to anything outside Ethiopia, and an entity Google cannot place is
    // an entity it will not show a knowledge panel for.
    telephone: PHONE,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ET',
      addressLocality: 'Addis Ababa',
    },
    areaServed: { '@type': 'Country', name: 'Ethiopia' },
    // Article 14(1)(e) requires a support centre reachable by website and telephone. This is the
    // machine-readable half of the same claim SupportLine makes on the page.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: PHONE,
      email: 'info@easymaz.app',
      areaServed: 'ET',
      availableLanguage: ['am', 'en'],
    },
  };
}

/**
 * The support line, in E.164.
 *
 * <p>The page shows what a caller in Addis dials and this shows what the number is. It is the
 * fallback in the dictionary rather than the live figure from the API, because a build has no
 * network and a schema built from a fetch would be a schema that differs between deploys. Keep it
 * in step with `support.fallbackPhone`.
 */
const PHONE = '+251987510240';

function siteNode(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: `${SITE}/`,
    name: 'Easymaz',
    alternateName: 'ኢዚማዝ',
    inLanguage: lang,
    publisher: { '@id': `${SITE}/#org` },
  };
}

/**
 * The trail from the home page to this document.
 *
 * <p>Two jobs. It is what Google draws in a result instead of the raw URL, and it is how anything
 * reading the page — a crawler or a model summarising it — learns that a guide is part of a set
 * rather than a page standing on its own. The names are the ones the reader sees, in the language
 * being served.
 */
function breadcrumbNode(lang: Lang, trail: { name: string; route: Route }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: step.name,
      item: SITE + pathFor(step.route, lang),
    })),
  };
}

function schemaFor(lang: Lang, route: Route, dict: (typeof DICTS)[Lang]) {
  const graph: unknown[] = [orgNode(), siteNode(lang)];

  if (route.kind === 'home') {
    graph.push(
      {
        // The product, described in the language of the document describing it. This used to be
        // hand-written English in index.html, which meant the Amharic home page told a crawler
        // about a product in a language its reader had not asked for — and the FAQ attached to it
        // was dropped at build time rather than translated. Both come from the dictionary now.
        '@type': 'SoftwareApplication',
        '@id': `${SITE}/#software`,
        name: 'Easymaz',
        alternateName: 'ኢዚማዝ',
        url: `${SITE}/`,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Point of Sale',
        operatingSystem: 'Web, Android, on-premise appliance',
        inLanguage: ['am', 'en'],
        description: dict.meta.description,
        areaServed: { '@type': 'Country', name: 'Ethiopia' },
        featureList: FEATURES[lang],
        // No offers here: the prices are shown on /pricing/, and that page's graph carries them.
        publisher: { '@id': `${SITE}/#org` },
      },
      {
        // Six answers that are now printed on the page — see components/Faq.tsx. A FAQPage whose
        // answers a reader cannot find is the one kind of structured data Google withdraws a
        // result over, and for four months this page had exactly that.
        '@type': 'FAQPage',
        '@id': `${SITE}/#faq`,
        inLanguage: lang,
        mainEntity: dict.faq.items.map((entry) => ({
          '@type': 'Question',
          name: entry.q,
          acceptedAnswer: { '@type': 'Answer', text: entry.a },
        })),
      },
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind === 'guides') {
    graph.push(
      {
        '@type': 'CollectionPage',
        '@id': `${SITE}${pathFor(route, lang)}#page`,
        url: SITE + pathFor(route, lang),
        name: dict.guides.indexTitle,
        description: dict.guides.indexLede,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        // The list is the point of the page: three explainers, in the order they are shown. A
        // model asked what this site says about the directive can take the set from here without
        // crawling each one.
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: publishedGuides().map((g, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: SITE + pathFor({ kind: 'guide', slug: g.slug }, lang),
            name: guideText(g, lang).title,
          })),
        },
      },
      breadcrumbNode(lang, [
        { name: 'Easymaz', route: HOME },
        { name: dict.guides.indexTitle, route },
      ]),
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind === 'pricing') {
    const path = pathFor(route, lang);
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${SITE}${path}#page`,
        url: SITE + path,
        name: dict.pricing.title,
        description: dict.pricing.lede,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        // The product this page prices, by the id the home page's graph gives it. One product,
        // described twice, rather than two products that happen to cost the same.
        mainEntity: { '@id': `${SITE}/#software` },
      },
      {
        // The offers, on the page where the prices are visible: a price in schema that a reader
        // cannot find on the page is the one kind of structured data Google treats as a lie.
        '@type': 'SoftwareApplication',
        '@id': `${SITE}/#software`,
        name: 'Easymaz',
        applicationCategory: 'BusinessApplication',
        offers: offers(),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE}${path}#faq`,
        inLanguage: lang,
        mainEntity: dict.pricing.faq.map((entry) => ({
          '@type': 'Question',
          name: entry.q,
          acceptedAnswer: { '@type': 'Answer', text: entry.a },
        })),
      },
      breadcrumbNode(lang, [
        { name: 'Easymaz', route: HOME },
        { name: dict.pricing.title, route },
      ]),
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind === 'price-list') {
    const path = pathFor(route, lang);
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${SITE}${path}#page`,
        url: SITE + path,
        name: dict.pricing.sheet.title,
        description: dict.pricing.sheet.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: { '@id': `${SITE}/#software` },
      },
      { '@type': 'SoftwareApplication', '@id': `${SITE}/#software`, name: 'Easymaz', applicationCategory: 'BusinessApplication', offers: offers() },
      breadcrumbNode(lang, [
        { name: 'Easymaz', route: HOME },
        { name: dict.pricing.title, route: { kind: 'pricing' } },
        { name: dict.pricing.sheet.title, route },
      ]),
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind === 'qr-menu' || route.kind === 'register') {
    const page = route.kind === 'qr-menu' ? dict.qrMenu : dict.register;
    const path = pathFor(route, lang);
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${SITE}${path}#page`,
        url: SITE + path,
        name: page.title,
        description: page.lede,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        // The menu is a feature of the product, not a product of its own, and the graph says so
        // rather than describing a second thing that happens to share a name with the first.
        mainEntity: { '@id': `${SITE}/#software` },
      },
      softwareNode(),
      {
        '@type': 'FAQPage',
        '@id': `${SITE}${path}#faq`,
        inLanguage: lang,
        mainEntity: page.faq.map((entry) => ({
          '@type': 'Question',
          name: entry.q,
          acceptedAnswer: { '@type': 'Answer', text: entry.a },
        })),
      },
      breadcrumbNode(lang, [
        { name: 'Easymaz', route: HOME },
        { name: page.title, route },
      ]),
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind === 'venue') {
    const venue = venueBySlug(route.slug);
    const venueText = venue && venueTextOf(venue, lang);
    if (!venue || !venueText) return null;
    const path = pathFor(route, lang);
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${SITE}${path}#page`,
        url: SITE + path,
        name: venueText.title,
        description: venueText.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        // The product, by the id the home page's graph gives it. One register described for a
        // different room, not a second product that happens to cost the same.
        mainEntity: { '@id': `${SITE}/#software` },
        // Who the page is for. It is the only thing that distinguishes these pages from each other
        // in the graph, and it is the distinction the page is about.
        audience: { '@type': 'BusinessAudience', name: venueText.title },
      },
      softwareNode(),
      {
        '@type': 'FAQPage',
        '@id': `${SITE}${path}#faq`,
        inLanguage: lang,
        mainEntity: venueText.faq.map((entry) => ({
          '@type': 'Question',
          name: entry.q,
          acceptedAnswer: { '@type': 'Answer', text: entry.a },
        })),
      },
      breadcrumbNode(lang, [
        { name: 'Easymaz', route: HOME },
        { name: dict.register.navLabel, route: { kind: 'register' } },
        { name: venue.navLabel[lang], route },
      ]),
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind === 'addis') {
    const path = pathFor(route, lang);
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${SITE}${path}#page`,
        url: SITE + path,
        name: dict.addis.title,
        description: dict.addis.lede,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: { '@id': `${SITE}${path}#service` },
      },
      {
        // A Service rather than a LocalBusiness. LocalBusiness wants a street address and opening
        // hours for a place the public walks into, and this is a company that drives to you — a
        // node claiming a storefront it has not got is a node that fails its own validation the
        // first time somebody checks it.
        '@type': 'Service',
        '@id': `${SITE}${path}#service`,
        name: dict.addis.title,
        description: dict.addis.lede,
        serviceType: 'Point of sale installation and support',
        provider: { '@id': `${SITE}/#org` },
        areaServed: { '@type': 'City', name: 'Addis Ababa', containedInPlace: { '@type': 'Country', name: 'Ethiopia' } },
        availableLanguage: ['am', 'en'],
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE}${path}#faq`,
        inLanguage: lang,
        mainEntity: dict.addis.faq.map((entry) => ({
          '@type': 'Question',
          name: entry.q,
          acceptedAnswer: { '@type': 'Answer', text: entry.a },
        })),
      },
      breadcrumbNode(lang, [
        { name: 'Easymaz', route: HOME },
        { name: dict.addis.navLabel, route },
      ]),
    );
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  }

  if (route.kind !== 'guide') return null;
  const guide = guideBySlug(route.slug);
  const text = guide && guideText(guide, lang);
  if (!guide || !text) return null;

  graph.push(
    {
      '@type': 'Article',
      '@id': `${SITE}${pathFor(route, lang)}#article`,
      headline: text.title,
      description: text.description,
      inLanguage: lang,
      datePublished: guide.updated,
      dateModified: guide.updated,
      author: { '@id': `${SITE}/#org` },
      publisher: { '@id': `${SITE}/#org` },
      isPartOf: { '@id': `${SITE}/#website` },
      image: `${SITE}/og.png`,
      mainEntityOfPage: SITE + pathFor(route, lang),
      about: guide.about,
    },
    breadcrumbNode(lang, [
      { name: 'Easymaz', route: HOME },
      { name: dict.guides.indexTitle, route: { kind: 'guides' } },
      { name: text.title, route },
    ]),
  );
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

/**
 * The newest date the document can honestly claim.
 *
 * <p>A guide's is its own. The index's is the newest guide on it, because that is the day the list
 * last said something new. The home page has none — see the note on `lastmod` above.
 */
function lastmodFor(route: Route): string | null {
  if (route.kind === 'guide') return guideBySlug(route.slug)?.updated ?? null;
  if (route.kind === 'venue') return venueBySlug(route.slug)?.updated ?? null;
  if (route.kind === 'guides') {
    const dates = publishedGuides().map((g) => g.updated).sort();
    return dates.at(-1) ?? null;
  }
  if (route.kind === 'pricing' || route.kind === 'price-list') {
    // The price page changes when a price does.
    return [PAGE_UPDATED.pricing, PRICES_UPDATED?.slice(0, 10)].filter(Boolean).sort().at(-1) ?? null;
  }
  return PAGE_UPDATED[route.kind] ?? null;
}

/**
 * The day each standing page last said something new, kept by hand.
 *
 * <p>A guide carries its own date and the index takes the newest guide's. These three had nothing,
 * so they went into the sitemap without a `lastmod` at all — and a `lastmod` is the one thing in a
 * sitemap Google still reads when it is deciding which of a new domain's URLs to spend a crawl on.
 * Typed here rather than taken from the deploy for the reason the sitemap gives: a date that moves
 * whenever the build runs is a date that means nothing, and a crawler that learns that about one
 * URL stops believing the rest. Move it when the copy on the page moves.
 */
const PAGE_UPDATED: Partial<Record<Route['kind'], string>> = {
  pricing: '2026-10-22',
  'qr-menu': '2026-09-13',
  register: '2026-10-22',
  addis: '2026-09-22',
};

export const LANGS: Lang[] = ['en', 'am'];

/** Every document the build writes. One per language per route. */
export const ROUTES: Route[] = [
  HOME,
  { kind: 'pricing' },
  { kind: 'price-list' },
  { kind: 'qr-menu' },
  { kind: 'register' },
  ...publishedVenues().map((v) => ({ kind: 'venue' as const, slug: v.slug })),
  { kind: 'addis' },
  { kind: 'status' },
  { kind: 'guides' },
  ...publishedGuides().map((g) => ({ kind: 'guide' as const, slug: g.slug })),
];

/**
 * The copy the 404 document is built from, in both languages.
 *
 * <p>A 404 is the one page here that has no language of its own: the host serves the same file
 * whatever address was asked for, so it says both rather than guessing. See the tail of
 * scripts/prerender.mjs, which assembles it from this and from the list of pages it has just
 * written.
 */
export const NOT_FOUND = { en: DICTS.en.notFound, am: DICTS.am.notFound };
