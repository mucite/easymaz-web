import { Box, Stack } from '@mui/material';
import { CloseIcon, MenuIcon, PhoneIcon, ThemeIcon } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Wordmark';
import { PrimaryAction, TextLink } from './Actions';
import { toneVars } from './tone';
import { Shell } from './Section';
import { HOME, pathFor, type Route } from '../routes';
import { useDict, useLang } from '../i18n/useDict';
import { APP_URL } from '../links';


/** From here the five page links fit in the header; below it they are in the menu. */
const WIDE = '@media (min-width: 1000px)';

/**
 * One row: the mark, the pages, and at the right the number and the one action.
 *
 * Static HTML. The menu dialog, the theme toggle and the live support number are wired up by a
 * few lines in src/main.tsx through the data- attributes here; no framework runs for the header.
 */
export function Header({ route, contactHere }: { route: Route; contactHere: boolean }) {
  const d = useDict();
  const lang = useLang();
  const home = pathFor(HOME, lang);
  const phone = d.support.fallbackPhone;
  const tel = `tel:${phone.replace(/\s+/g, '')}`;
  const contactHref = contactHere ? '#contact' : `${home}#contact`;

  const pages = [
    { href: pathFor({ kind: 'register' }, lang), label: d.register.navLabel },
    { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.eyebrow },
    { href: pathFor({ kind: 'pricing' }, lang), label: d.pricing.eyebrow },
    { href: pathFor({ kind: 'addis' }, lang), label: d.addis.navLabel },
    { href: pathFor({ kind: 'guides' }, lang), label: d.guides.navLabel },
  ];
  // The same five places on every page, home included: a menu that changes from page to page is
  // one a visitor has to learn twice, and it is the site's main internal linking for search.
  const navItems = pages;
  const here = pathFor(route, lang);

  const navSx = {
    fontSize: '0.9375rem',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    color: 'var(--fg-dim)',
    textDecoration: 'none',
    '&:hover': { color: 'var(--fg)' },
    '&[aria-current="page"]': { color: 'var(--fg)', fontWeight: 600 },
  } as const;

  const iconButtonSx = {
    appearance: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    p: 0,
    border: '1px solid var(--rule)',
    borderRadius: '10px',
    background: 'transparent',
    color: 'var(--fg)',
    cursor: 'pointer',
    '&:hover': { borderColor: 'var(--rule-strong)' },
  } as const;

  /** The support number: a green chip with the handset, and the number beside it where it fits. */
  const phoneLink = (showNumber: object) => (
    <Box
      component="a"
      href={tel}
      data-support="phone"
      aria-label={`${d.nav.contact}: ${phone}`}
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'var(--fg)', fontWeight: 600, fontSize: '0.9375rem' }}
    >
      <Box
        component="span"
        aria-hidden
        sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: '10px', backgroundColor: 'var(--c-chip)', color: 'var(--c-on-chip)' }}
      >
        <PhoneIcon size={18} />
      </Box>
      <Box component="span" data-support-text sx={showNumber}>
        {phone}
      </Box>
    </Box>
  );

  const themeToggle = (
    <Box
      component="button"
      type="button"
      data-theme-toggle
      data-to-dark={d.chrome.toDark}
      data-to-light={d.chrome.toLight}
      aria-label={d.chrome.toDark}
      sx={{ ...iconButtonSx, border: 0, color: 'var(--fg-dim)' }}
    >
      <ThemeIcon size={18} />
    </Box>
  );

  return (
    <Box
      component="header"
      sx={{ ...toneVars('base'), position: 'sticky', top: 0, zIndex: 20, borderBottom: '1px solid var(--rule)' }}
    >
      <Shell>
        <Stack direction="row" sx={{ alignItems: 'center', height: { xs: 60, md: 68 }, gap: 2 }}>
          <Box component="a" href={home} aria-label="Easymaz" sx={{ display: 'flex', textDecoration: 'none', flexShrink: 0 }}>
            <Logo />
          </Box>

          <Stack
            component="nav"
            aria-label={d.nav.navLabel}
            direction="row"
            // The five links need about 1000px beside the language switch, the phone and the action;
            // below that they live in the menu, so the header never pushes the page sideways.
            sx={{ display: 'none', [WIDE]: { display: 'flex' }, alignItems: 'center', gap: { md: 2.5, lg: 3.5 }, ml: { md: 2, lg: 4 } }}
          >
            {navItems.map((item) => (
              <Box key={item.href} component="a" href={item.href} aria-current={item.href === here ? 'page' : undefined} sx={navSx}>
                {item.label}
              </Box>
            ))}
          </Stack>

          <Stack direction="row" sx={{ alignItems: 'center', ml: 'auto', gap: 1.25 }}>
            <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              <LanguageSwitch route={route} />
              {themeToggle}
            </Box>
            {phoneLink({ display: { xs: 'none', lg: 'inline' } })}
            <PrimaryAction href={contactHref} small sx={{ display: { xs: 'none', sm: 'inline-flex' }, whiteSpace: 'nowrap' }}>
              {d.nav.cta}
            </PrimaryAction>
            <Box
              component="button"
              type="button"
              data-menu-open
              aria-controls="site-menu"
              aria-expanded="false"
              aria-label={d.nav.menuLabel}
              sx={{ ...iconButtonSx, display: 'inline-flex', [WIDE]: { display: 'none' } }}
            >
              <MenuIcon size={20} />
            </Box>
          </Stack>
        </Stack>
      </Shell>

      {/* The phone and tablet menu: a native dialog, so focus, Escape and the backdrop come free. */}
      <Box
        component="dialog"
        id="site-menu"
        aria-label={d.nav.menuLabel}
        sx={{
          ...toneVars('base'),
          m: 0,
          ml: 'auto',
          p: 0,
          border: 0,
          borderLeft: '1px solid var(--rule)',
          width: 'min(320px, 88vw)',
          maxWidth: 'none',
          height: '100dvh',
          maxHeight: 'none',
          '&::backdrop': { background: 'rgba(20, 18, 14, 0.45)' },
          '&[open]': { display: 'flex', flexDirection: 'column' },
        }}
      >
        <Stack sx={{ p: 2.5, gap: 3, height: '100%' }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Logo compact />
            <Box component="button" type="button" data-menu-close aria-label={d.nav.closeLabel} sx={iconButtonSx}>
              <CloseIcon size={18} />
            </Box>
          </Stack>
          <Stack component="nav" aria-label={d.nav.navLabel} spacing={2.25}>
            {navItems.map((item) => (
              <Box key={item.href} component="a" href={item.href} sx={{ ...navSx, fontSize: '1.125rem', color: 'var(--fg)' }}>
                {item.label}
              </Box>
            ))}
          </Stack>
          {phoneLink({ display: 'inline' })}
          <PrimaryAction href={contactHref}>{d.nav.cta}</PrimaryAction>
          <Stack direction="row" sx={{ mt: 'auto', pt: 2.5, borderTop: '1px solid var(--rule)', alignItems: 'center', justifyContent: 'space-between' }}>
            <LanguageSwitch route={route} />
            {themeToggle}
          </Stack>
          <TextLink href={APP_URL} sx={{ fontSize: '0.9375rem' }}>
            {d.nav.signIn}
          </TextLink>
        </Stack>
      </Box>
    </Box>
  );
}
