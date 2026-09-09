import { LANGS, type Lang } from './i18n';

/**
 * Every document this site publishes, and where each one lives.
 *
 * <p>There is no router here and there deliberately is not one. Every page is prerendered to its
 * own file and served as HTML, so a link between them is an ordinary anchor and a full navigation.
 * A router would add a bundle, a second source of truth about what exists, and a class of page
 * that renders only after JavaScript — which is the thing entry-server.tsx exists to prevent.
 *
 * <p>The English document is at the root and Amharic at `/am/`, so a guide is `/guides/<slug>/` and
 * `/am/guides/<slug>/`. Trailing slashes throughout, because vercel.json sets `trailingSlash: true`
 * and a canonical that disagrees with the served URL is a canonical pointing at a redirect.
 */
export type Route =
  | { kind: 'home' }
  | { kind: 'guides' }
  | { kind: 'guide'; slug: string };

export const HOME: Route = { kind: 'home' };

/** The path a route lives at, in a given language. */
export function pathFor(route: Route, lang: Lang): string {
  const prefix = lang === 'am' ? '/am' : '';
  switch (route.kind) {
    case 'home':
      return `${prefix}/`;
    case 'guides':
      return `${prefix}/guides/`;
    case 'guide':
      return `${prefix}/guides/${route.slug}/`;
  }
}

/**
 * Which document a pathname is, and in which language.
 *
 * <p>Used by the client to render the page it was served, so a reader who lands on a guide gets the
 * guide when React takes over rather than the home page. Unknown paths fall back to home, which is
 * what the host serves for a 404 anyway.
 */
export function resolve(pathname: string): { route: Route; lang: Lang } {
  const trimmed = pathname.replace(/\/+$/, '');
  const segments = trimmed.split('/').filter(Boolean);

  let lang: Lang = 'en';
  if (segments[0] === 'am') {
    lang = 'am';
    segments.shift();
  }

  if (segments[0] === 'guides') {
    return segments[1]
      ? { route: { kind: 'guide', slug: segments[1] }, lang }
      : { route: { kind: 'guides' }, lang };
  }

  return { route: HOME, lang };
}

/** The same route in every language, for hreflang and for the switcher. */
export function alternates(route: Route): { lang: Lang; path: string }[] {
  return LANGS.map((lang) => ({ lang, path: pathFor(route, lang) }));
}
