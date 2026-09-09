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
  /** A guide describes itself to search with Article schema; the home page has its own graph. */
  articleSchema: string | null;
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
    articleSchema:
      guide && text
        ? JSON.stringify(
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              '@id': `${SITE}${pathFor(route, lang)}#article`,
              headline: text.title,
              description: text.description,
              inLanguage: lang,
              datePublished: guide.updated,
              dateModified: guide.updated,
              author: { '@id': `${SITE}/#org` },
              publisher: { '@id': `${SITE}/#org` },
              mainEntityOfPage: SITE + pathFor(route, lang),
              about: 'Electronic Invoicing System Administration Directive No. 1142/2026 (Ethiopia)',
            },
            null,
            2,
          )
        : null,
  };
}

export const LANGS: Lang[] = ['en', 'am'];

/** Every document the build writes. One per language per route. */
export const ROUTES: Route[] = [
  HOME,
  { kind: 'guides' },
  ...publishedGuides().map((g) => ({ kind: 'guide' as const, slug: g.slug })),
];
