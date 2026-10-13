import { useEffect, useMemo, useState } from 'react';
import { Box, CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import { buildTheme, tokens } from './theme';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Reports } from './components/Reports';
import { Compliance } from './components/Compliance';
import { CallToAction } from './components/CallToAction';
import { Roles } from './components/Roles';
import { Plans } from './components/Plans';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GuidePage } from './pages/GuidePage';
import { PricingPage } from './pages/PricingPage';
import { QrMenuPage } from './pages/QrMenuPage';
import { RegisterPage } from './pages/RegisterPage';
import { VenuePage } from './pages/VenuePage';
import { AddisPage } from './pages/AddisPage';
import { GuideIndex } from './pages/GuideIndex';
import { guideBySlug } from './content/guides';
import { venueBySlug } from './content/venues';
import { useDict } from './i18n/useDict';
import { HOME, pathFor, resolve, type Route } from './routes';
import type { Lang } from './i18n';

const MODE_KEY = 'easymaz.mode';
type Mode = 'light' | 'dark';

/**
 * The page follows the device by default: `chosen` starts as null and the theme
 * is read from `prefers-color-scheme`, live, so a phone flipping to dark at
 * sunset flips the page with it. The header toggle sets `chosen`, which is an
 * override and is remembered; index.html replays it before the first paint.
 */
function storedMode(): Mode | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const saved = localStorage.getItem(MODE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

/** Update a head tag in place, or add it if the document did not ship with one. */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * The title and description a document that is not a guide carries.
 *
 * <p>Every page needs its own pair. Two URLs sharing a title is one of the few on-page mistakes
 * that reliably costs rankings rather than merely wasting an opportunity, and the price page is
 * the one most likely to be found by a search that never mentions the brand — so its title leads
 * on the thing and the country rather than on the name in the masthead.
 */
/**
 * The brand, appended once or not at all, in the script being read.
 *
 * <p>A commercial page's title leads on the query and closes on the name, which is what puts the
 * words somebody typed at the front of the result. But a heading that already names Easymaz — the
 * price page does, because a page called "what a sales register costs" would be promising a market
 * survey — would then say it twice, and "… | Easymaz" after "An Easymaz …" reads as a mistake in
 * the one place a reader is deciding whether to click.
 *
 * <p>And the name is written in the alphabet the title is. An Amharic result closing on a Latin
 * "Easymaz" spends the brand's recognition in a script this market does not search in. Kept in
 * step with the copy of this function in entry-server.tsx, which writes the prerendered title.
 */
function withBrand(title: string, lang: Lang): string {
  if (/easymaz|ኢዚማዝ/i.test(title)) return title;
  return `${title} | ${lang === 'am' ? 'ኢዚማዝ' : 'Easymaz'}`;
}

function titleFor(route: Route, d: ReturnType<typeof useDict>, lang: Lang): string {
  if (route.kind === 'pricing') return withBrand(d.pricing.title, lang);
  if (route.kind === 'qr-menu') return withBrand(d.qrMenu.title, lang);
  if (route.kind === 'register') return withBrand(d.register.title, lang);
  if (route.kind === 'addis') return withBrand(d.addis.title, lang);
  if (route.kind === 'guides') return d.guides.indexTitle;
  return d.meta.title;
}

function descriptionFor(route: Route, d: ReturnType<typeof useDict>): string {
  if (route.kind === 'pricing') return d.pricing.description;
  if (route.kind === 'qr-menu') return d.qrMenu.description;
  if (route.kind === 'register') return d.register.description;
  if (route.kind === 'addis') return d.addis.description;
  if (route.kind === 'guides') return d.guides.indexLede;
  return d.meta.description;
}

/** Keep the browser chrome — scrollbars, form controls, address bar — in step. */
function paintChrome(mode: Mode) {
  const root = document.documentElement;
  root.dataset.mode = mode;
  root.style.colorScheme = mode;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.remove());
  const meta = document.createElement('meta');
  meta.name = 'theme-color';
  meta.content = mode === 'dark' ? tokens.ink : tokens.paper;
  document.head.appendChild(meta);
}

/**
 * Which document this is.
 *
 * <p>The prerender passes the route it is building; in the browser it comes from the address, so a
 * reader who landed on a guide keeps the guide when React takes over instead of being dropped onto
 * the home page. There is no router: every page is its own file and a link between them is an
 * ordinary navigation — see routes.ts.
 */
export default function App({ route: given }: { route?: Route } = {}) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true });
  const [chosen, setChosen] = useState<Mode | null>(storedMode);
  const mode: Mode = chosen ?? (prefersDark ? 'dark' : 'light');
  const theme = useMemo(() => buildTheme(mode), [mode]);

  const { i18n } = useTranslation();
  const d = useDict();
  const route: Route =
    given ?? (typeof window === 'undefined' ? HOME : resolve(window.location.pathname).route);
  const guide = route.kind === 'guide' ? guideBySlug(route.slug) : undefined;
  const venue = route.kind === 'venue' ? venueBySlug(route.slug) : undefined;

  useEffect(() => {
    paintChrome(mode);
  }, [mode]);

  // The document has to agree with the switcher: `lang` drives the Ethiopic
  // line-height rules in the theme, it is what screen readers read, and it is
  // what a crawler indexing the Amharic URL should see. The social and canonical
  // tags move with it so a shared link previews in the language it opens in.
  useEffect(() => {
    const lang = i18n.language.startsWith('am') ? 'am' : 'en';
    const href = `https://www.easymaz.app${pathFor(route, lang)}`;
    // A guide describes itself. Leaving the home page's title on it would put the same title and
    // description on every URL, which is one of the few on-page mistakes that reliably costs
    // rankings rather than merely wasting an opportunity.
    const text = guide?.text[lang] ?? venue?.text[lang];
    const title = text?.title ?? titleFor(route, d, lang);
    const description = text?.description ?? descriptionFor(route, d);

    document.documentElement.lang = lang;
    document.title = title;

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', href);
    setMeta('property', 'og:locale', lang === 'am' ? 'am_ET' : 'en_ET');
    setMeta('property', 'og:locale:alternate', lang === 'am' ? 'en_ET' : 'am_ET');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', href);
  }, [i18n.language, d, route, guide, venue]);

  function toggleMode() {
    const next: Mode = mode === 'dark' ? 'light' : 'dark';
    setChosen(next);
    try {
      localStorage.setItem(MODE_KEY, next);
    } catch {
      /* the choice just won't survive a reload */
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SpeedInsights />
      <Analytics />
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'absolute',
          left: 12,
          top: -60,
          zIndex: 50,
          px: 2,
          py: 1,
          borderRadius: '4px',
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          textDecoration: 'none',
          fontSize: '0.875rem',
          '&:focus': { top: 12 },
        }}
      >
        {d.nav.skip}
      </Box>
      <Header
        onToggleMode={toggleMode}
        sections={route.kind === 'home'}
        contactHere={route.kind !== 'guides' && !guide}
      />
      <Box component="main" id="main">
        {route.kind === 'home' && (
          <>
            <Hero />
            <HowItWorks />
            <Reports />
            <Compliance />
            <CallToAction />
            <Roles />
            <Plans />
            <Faq />
            <Contact />
          </>
        )}
        {route.kind === 'pricing' && <PricingPage />}
        {route.kind === 'qr-menu' && <QrMenuPage />}
        {route.kind === 'register' && <RegisterPage />}
        {venue && <VenuePage venue={venue} />}
        {route.kind === 'addis' && <AddisPage />}
        {route.kind === 'guides' && <GuideIndex />}
        {guide && <GuidePage guide={guide} />}
      </Box>
      <Footer />
    </ThemeProvider>
  );
}
