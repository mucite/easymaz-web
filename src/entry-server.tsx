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
import i18n, { PATHS, type Lang } from './i18n';
import en from './i18n/en';
import am from './i18n/am';

const DICTS = { en, am } as const;
const SITE = 'https://www.easymaz.app';

export type Rendered = {
  lang: Lang;
  html: string;
  styles: string;
  title: string;
  description: string;
  canonical: string;
};

export async function render(lang: Lang): Promise<Rendered> {
  await i18n.changeLanguage(lang);

  const cache = createCache({ key: 'css' });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);

  const html = renderToString(
    <CacheProvider value={cache}>
      <App />
    </CacheProvider>,
  );

  const meta = DICTS[lang].meta;
  return {
    lang,
    html,
    styles: constructStyleTagsFromChunks(extractCriticalToChunks(html)),
    title: meta.title,
    description: meta.description,
    canonical: SITE + PATHS[lang],
  };
}

export const LANGS: Lang[] = ['en', 'am'];
