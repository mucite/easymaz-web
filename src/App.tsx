import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { buildTheme } from './theme';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Reports } from './components/Reports';
import { Compliance } from './components/Compliance';
import { Plans } from './components/Plans';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GuidePage } from './pages/GuidePage';
import { PricingPage } from './pages/PricingPage';
import { PriceListPage } from './pages/PriceListPage';
import { QrMenuPage } from './pages/QrMenuPage';
import { RegisterPage } from './pages/RegisterPage';
import { VenuePage } from './pages/VenuePage';
import { AddisPage } from './pages/AddisPage';
import { StatusPage } from './pages/StatusPage';
import { GuideIndex } from './pages/GuideIndex';
import { guideBySlug } from './content/guides';
import { venueBySlug } from './content/venues';
import { DICTS, type Lang } from './i18n';
import { LangContext } from './i18n/useDict';
import { hasContact, type Route } from './routes';


const theme = buildTheme();

/**
 * One document, rendered at build time (src/entry-server.tsx). This tree never runs in the
 * browser: colours come from CSS custom properties that follow the theme on their own, and the
 * interactive parts are islands (see components/Island.tsx and src/main.tsx).
 */
export default function App({ route, lang }: { route: Route; lang: Lang }) {
  const d = DICTS[lang];
  const guide = route.kind === 'guide' ? guideBySlug(route.slug) : undefined;
  const venue = route.kind === 'venue' ? venueBySlug(route.slug) : undefined;

  return (
    <LangContext.Provider value={lang}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          component="a"
          href="#main"
          className="no-print"
          sx={{
            position: 'absolute',
            left: 12,
            top: -60,
            zIndex: 50,
            px: 2,
            py: 1,
            borderRadius: '8px',
            backgroundColor: 'var(--c-primary)',
            color: 'var(--c-on-primary)',
            textDecoration: 'none',
            fontSize: '1rem',
            '&:focus': { top: 12 },
          }}
        >
          {d.nav.skip}
        </Box>
        <Header route={route} contactHere={hasContact(route)} />
        <Box component="main" id="main">
          {route.kind === 'home' && (
            <>
              <Hero />
              <HowItWorks />
              <Reports />
              <Compliance />
              <Plans />
              <Faq />
              <Contact />
            </>
          )}
          {route.kind === 'pricing' && <PricingPage />}
          {route.kind === 'price-list' && <PriceListPage />}
          {route.kind === 'qr-menu' && <QrMenuPage />}
          {route.kind === 'register' && <RegisterPage />}
          {venue && <VenuePage venue={venue} />}
          {route.kind === 'addis' && <AddisPage />}
          {route.kind === 'status' && <StatusPage />}
          {route.kind === 'guides' && <GuideIndex />}
          {guide && <GuidePage guide={guide} />}
        </Box>
        <Footer />
      </ThemeProvider>
    </LangContext.Provider>
  );
}
