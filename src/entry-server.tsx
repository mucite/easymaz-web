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
import i18n, { type Lang } from './i18n';
import en from './i18n/en';
import am from './i18n/am';
import { HOME, pathFor, type Route } from './routes';
import { guideBySlug, publishedGuides } from './content/guides';

const DICTS = { en, am } as const;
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
   * <p>Null on the home page, which carries its own graph in index.html — SoftwareApplication,
   * Organization, WebSite and the FAQ, all written by hand because they describe the product
   * rather than the document. Every other page gets one built here.
   */
  schema: string | null;
  /**
   * When this document's content last changed, for the sitemap. Null where there is no honest
   * answer: the home page changes whenever any of its copy does, and a date invented for it is
   * a date a crawler learns to ignore.
   */
  lastmod: string | null;
};

export async function render(lang: Lang, route: Route = HOME): Promise<Rendered> {
  await i18n.changeLanguage(lang);

  const cache = createCache({ key: 'css' });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);

  const html = renderToString(
    <CacheProvider value={cache}>
      <App route={route} />
    </CacheProvider>,
  );

  const dict = DICTS[lang];
  const guide = route.kind === 'guide' ? guideBySlug(route.slug) : undefined;
  const text = guide?.text[lang];

  const title =
    text?.title ?? (route.kind === 'guides' ? dict.guides.indexTitle : dict.meta.title);
  const description =
    text?.description ?? (route.kind === 'guides' ? dict.guides.indexLede : dict.meta.description);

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
function orgNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE}/#org`,
    name: 'Easymaz',
    alternateName: 'ኢዚማዝ',
    url: `${SITE}/`,
    logo: `${SITE}/favicon.svg`,
    email: 'info@easymaz.com',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ET',
      addressLocality: 'Addis Ababa',
    },
  };
}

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
  if (route.kind === 'home') return null;

  const graph: unknown[] = [orgNode(), siteNode(lang)];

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
            name: g.text[lang].title,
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

  const guide = guideBySlug(route.slug);
  const text = guide?.text[lang];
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
      about: 'Electronic Invoicing System Administration Directive No. 1142/2026 (Ethiopia)',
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
  if (route.kind === 'guides') {
    const dates = publishedGuides().map((g) => g.updated).sort();
    return dates.at(-1) ?? null;
  }
  return null;
}

export const LANGS: Lang[] = ['en', 'am'];

/** Every document the build writes. One per language per route. */
export const ROUTES: Route[] = [
  HOME,
  { kind: 'guides' },
  ...publishedGuides().map((g) => ({ kind: 'guide' as const, slug: g.slug })),
];
