import { LANGS, type Lang } from './i18n/lang';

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
  /**
   * The price, at an address of its own.
   *
   * <p>It was a section of the home page and nothing else, which meant the one question a
   * restaurant types into Google before any other — what does a register cost — had no page on
   * this site to answer it. An anchor cannot rank: `/#plans` is the home page as far as search is
   * concerned, competing with its own headline for a query it does not mention. The section stays
   * where it is, because a brochure that will not say the price is a brochure nobody trusts; this
   * is the same offer written out in full.
   */
  | { kind: 'pricing' }
  /** The printable price list: the same figures as the price page, laid out for paper or a PDF. */
  | { kind: 'price-list' }
  /**
   * The QR menu, as a page rather than as step one of four.
   *
   * <p>It is the most searched thing this product does and the only part of it a dozen Ethiopian
   * companies also sell — Zmenu, Menu.et, Menu Addis, QR Anbessa — mostly free, and all of them
   * with a page of their own for the query. Easymaz answered it in a step label on the home page.
   *
   * <p>The page does not compete on the menu. It says what the menu is attached to: an order that
   * reaches the kitchen and a sale that reaches the register. That is the argument the free
   * products cannot make, and it is the reason this page links to the guide that draws the
   * distinction rather than pretending the distinction is a feature list.
   */
  | { kind: 'qr-menu' }
  /**
   * The register itself.
   *
   * <p>"ካሽ ሬጅስተር" is the second query this market types, and the home page was answering it by
   * being the home page — a document that argues why a restaurant should want one, for a reader
   * who has not got as far as wanting anything. This page answers what the thing is and what
   * arrives with it, and leaves the argument where it was.
   */
  | { kind: 'register' }
  /**
   * The register, qualified by the room it stands in.
   *
   * <p>A bar, a hotel restaurant and a juice house are not three names for one customer. What a
   * bar loses is drink poured and never rung up; what a hotel needs is three outlets reporting
   * separately into one account; what a counter needs is a queue that moves. The home page argues
   * one of those and implies the other two, which is how a page ranks for a query and then answers
   * somebody else's question.
   *
   * <p>They live under `/cash-register/` rather than at the root, because that is the page they
   * qualify and a crawler reads a directory as a statement about what is in it. The set is small
   * and stays small: a venue page exists where there is something true to say that the register
   * page cannot say, and nowhere else. Three near-identical pages with a noun swapped are the
   * definition of a doorway, and Google's penalty for those lands on the whole site.
   */
  | { kind: 'venue'; slug: string }
  /**
   * Addis Ababa, where the survey, the installation and the support actually happen.
   *
   * <p>"ካሽ ሬጅስተር አዲስ አበባ" and "POS system Addis Ababa" are the two highest-intent searches this
   * business can answer, and the honest answer is specific: somebody drives to the restaurant,
   * measures the room, installs the machine and comes back when it breaks. That is a claim about a
   * place, and no page on this site was making it.
   *
   * <p>There is one of these and there will be one more only when there is a second city where
   * that sentence is true without a footnote. A city page that says "we serve Bahir Dar too" and
   * nothing else is a doorway with a place name on it.
   */
  | { kind: 'addis' }
  /**
   * Service status: what is working, what is planned, what is known to be broken.
   *
   * <p>A page on the public site rather than a panel inside the administration application,
   * because the Article 14(1)(e) field visit looks for it on the supplier's own website (Website
   * Support §2.5) - and because a restaurant whose till is down reads it on a phone, signed in to
   * nothing.
   */
  | { kind: 'status' }
  | { kind: 'guides' }
  | { kind: 'guide'; slug: string };

export const HOME: Route = { kind: 'home' };

/** The path a route lives at, in a given language. */
export function pathFor(route: Route, lang: Lang): string {
  const prefix = lang === 'am' ? '/am' : '';
  switch (route.kind) {
    case 'home':
      return `${prefix}/`;
    case 'pricing':
      return `${prefix}/pricing/`;
    case 'price-list':
      return `${prefix}/pricing/price-list/`;
    case 'qr-menu':
      return `${prefix}/qr-menu/`;
    case 'register':
      return `${prefix}/cash-register/`;
    case 'venue':
      return `${prefix}/cash-register/${route.slug}/`;
    case 'addis':
      return `${prefix}/addis-ababa/`;
    case 'status':
      return `${prefix}/status/`;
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

  if (segments[0] === 'pricing') {
    return segments[1] === 'price-list'
      ? { route: { kind: 'price-list' }, lang }
      : { route: { kind: 'pricing' }, lang };
  }
  if (segments[0] === 'qr-menu') return { route: { kind: 'qr-menu' }, lang };
  // The slug is the search term, the route kind is the thing: nobody inside this codebase calls it
  // a cash register, and nobody outside it calls it anything else.
  if (segments[0] === 'cash-register') {
    return segments[1]
      ? { route: { kind: 'venue', slug: segments[1] }, lang }
      : { route: { kind: 'register' }, lang };
  }
  if (segments[0] === 'addis-ababa') return { route: { kind: 'addis' }, lang };
  if (segments[0] === 'status') return { route: { kind: 'status' }, lang };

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

/** The documents that end in the callback form, so the header's action can jump to it in place. */
export function hasContact(route: Route): boolean {
  return route.kind !== 'guides' && route.kind !== 'guide' && route.kind !== 'price-list';
}
