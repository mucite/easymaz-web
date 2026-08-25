import { useEffect, useMemo, useState } from 'react';
import { Box, CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { buildTheme, tokens } from './theme';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Reports } from './components/Reports';
import { Compliance } from './components/Compliance';
import { Roles } from './components/Roles';
import { Plans } from './components/Plans';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useDict } from './i18n/useDict';
import { PATHS } from './i18n';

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

export default function App() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true });
  const [chosen, setChosen] = useState<Mode | null>(storedMode);
  const mode: Mode = chosen ?? (prefersDark ? 'dark' : 'light');
  const theme = useMemo(() => buildTheme(mode), [mode]);

  const { i18n } = useTranslation();
  const d = useDict();

  useEffect(() => {
    paintChrome(mode);
  }, [mode]);

  // The document has to agree with the switcher: `lang` drives the Ethiopic
  // line-height rules in the theme, it is what screen readers read, and it is
  // what a crawler indexing the Amharic URL should see. The social and canonical
  // tags move with it so a shared link previews in the language it opens in.
  useEffect(() => {
    const lang = i18n.language.startsWith('am') ? 'am' : 'en';
    const href = `https://www.easymaz.app${PATHS[lang]}`;

    document.documentElement.lang = lang;
    document.title = d.meta.title;

    setMeta('name', 'description', d.meta.description);
    setMeta('property', 'og:title', d.meta.title);
    setMeta('property', 'og:description', d.meta.description);
    setMeta('property', 'og:url', href);
    setMeta('property', 'og:locale', lang === 'am' ? 'am_ET' : 'en_ET');
    setMeta('property', 'og:locale:alternate', lang === 'am' ? 'en_ET' : 'am_ET');
    setMeta('name', 'twitter:title', d.meta.title);
    setMeta('name', 'twitter:description', d.meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', href);
  }, [i18n.language, d]);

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
          borderRadius: '3px',
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          textDecoration: 'none',
          fontSize: '0.875rem',
          '&:focus': { top: 12 },
        }}
      >
        {d.nav.skip}
      </Box>
      <Header onToggleMode={toggleMode} />
      <Box component="main" id="main">
        <Hero />
        <HowItWorks />
        <Reports />
        <Compliance />
        <Roles />
        <Plans />
        <Contact />
      </Box>
      <Footer />
    </ThemeProvider>
  );
}
