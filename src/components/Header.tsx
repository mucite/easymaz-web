import { useEffect, useState } from 'react';
import { Box, Container, Drawer, IconButton, Popover, Stack, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { CloseIcon, MenuIcon, PhoneIcon, ThemeIcon } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Wordmark';
import { StartButton } from './StartButton';
import { useSupportPhone } from './supportContact';
import { toneVars } from './tone';
import { HOME, pathFor } from '../routes';
import { useDict } from '../i18n/useDict';
import type { Lang } from '../i18n';
import { mono, tokens } from '../theme';

const links = ['how', 'reports', 'compliance', 'plans'] as const;

/**
 * What the marker measures against. Contact is not one of the section tabs — it sits at the right,
 * beside Get Started — but it has to be measured anyway: without it, scrolling past the plans into
 * the closing section left the marker sitting under Pricing, pointing at a section the reader had
 * already left. Measuring it means the marker simply clears.
 */
const measured = [...links, 'contact'] as const;

/**
 * One row, and it is the whole header.
 *
 * <p>It was two tiers: a masthead that scrolled away and a 48px rail of mono capitals that stuck
 * to the top, centred under the wordmark. That is a newspaper's arrangement and it read as one —
 * deliberately, at the time. What it costs is 120px of chrome above the fold, a wordmark that
 * disappears the moment a reader starts reading, and a navigation set in the same voice as the
 * receipts.
 *
 * <p>This is the arrangement every current software site converges on, and it converges for
 * reasons: the name stays visible, the sections sit immediately beside it where the eye lands
 * after the logo, and the one action a visitor might take is at the far right where a hand
 * reaches. Everything is on one line, so the header costs 68px instead of 120.
 */
const HEADER_HEIGHT = 68;

function useCurrentSection(ids: readonly string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      let found: string | null = null;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= HEADER_HEIGHT + 24) found = id;
      }
      setCurrent(found);
    };

    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return current;
}

/**
 * @param sections whether this document has the sections the anchors point at. A guide does not,
 *   and four dead anchors on it would be four links that scroll nowhere — so that document's bar
 *   names the other pages instead of the sections it hasn't got.
 */
export function Header({
  onToggleMode,
  sections = true,
}: {
  onToggleMode: () => void;
  sections?: boolean;
}) {
  const { t } = useTranslation();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const [open, setOpen] = useState(false);
  const [contactAnchor, setContactAnchor] = useState<HTMLElement | null>(null);
  const current = useCurrentSection(measured);
  // The wordmark goes home, in the language being read: on /am/ it must not send a reader to the
  // English document.
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const home = pathFor(HOME, lang);
  const d = useDict();
  const phone = useSupportPhone();

  /**
   * The other documents, named in the bar rather than only in the footer.
   *
   * <p>The bar carried section anchors and nothing else, which on a page that has no sections —
   * a guide, the price, the register — meant an empty bar on a desktop and, in the phone drawer,
   * five links that scrolled nowhere. It also meant the pages this site most wants read were
   * linked from the footer alone. A footer link is the weakest link a page can be given: it is
   * last in the document, it is repeated on every page, and a crawler that is rationing its
   * attention on a new domain reads it as boilerplate. The same link in the masthead is not.
   */
  // The home page keeps its anchors — they are how that document is read — and gains the one
  // destination the anchors cannot stand in for. Named rather than taken from the end of the list
  // below: `pages[pages.length - 1]` meant that adding a page to the bar silently changed which
  // link the home page got, which is exactly what happened when Addis Ababa was added.
  const guides = { href: pathFor({ kind: 'guides' }, lang), label: d.guides.navLabel };

  const pages = [
    { href: pathFor({ kind: 'register' }, lang), label: d.register.navLabel },
    { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.eyebrow },
    { href: pathFor({ kind: 'pricing' }, lang), label: d.pricing.eyebrow },
    // The city, in the masthead rather than in the footer alone. It went in the footer when it was
    // written, which contradicts the note above this list: a footer link is the weakest link a
    // page can be given, and "will you come to me" is the question with the most intent behind it.
    { href: pathFor({ kind: 'addis' }, lang), label: d.addis.navLabel },
    guides,
  ];

  /**
   * Navigation is set in the page's own sans, not in the mono.
   *
   * <p>The mono is this page's voice for data: receipts, figures, eyebrows, the labels on a table.
   * A navigation bar is none of those — it is the shortest prose on the page — and setting it in
   * the receipt face made the top of the document read as a terminal. Manrope at 15px, medium,
   * puts it in the same voice as the headline it sits above.
   */
  const navSx = {
    fontSize: '0.9375rem',
    fontWeight: 500,
    letterSpacing: '0.005em',
    // One line each. Between 900 and 1000px the bar is tight, and a label that breaks in two —
    // "How it / works" — reads as two links.
    whiteSpace: 'nowrap',
    color: 'var(--fg-dim)',
    textDecoration: 'none',
    transition: 'color 120ms',
    '&:hover': { color: 'var(--fg)' },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 },
  } as const;

  /**
   * The handset is the one control in the bar that leads to a person, so it is drawn to be found:
   * filled in amber, the one colour on the page that is not the mark's green, with a ring that pulses
   * out from it — the convention for "someone is there now". The pulse stops for anyone who has
   * asked the system for less motion; the fill stays.
   */
  const callSx = {
    position: 'relative',
    color: tokens.ink,
    backgroundColor: tokens.call,
    borderRadius: '4px',
    '&:hover': { backgroundColor: tokens.call, filter: 'brightness(1.06)' },
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      boxShadow: `0 0 0 0 ${tokens.call}`,
      animation: 'call-pulse 2.2s ease-out infinite',
      '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
    },
    '@keyframes call-pulse': {
      '0%': { boxShadow: `0 0 0 0 ${tokens.call}b3` },
      '70%, 100%': { boxShadow: `0 0 0 9px ${tokens.call}00` },
    },
  } as const;

  return (
    <Box
      component="header"
      sx={{
        ...toneVars('base'),
        position: 'sticky',
        top: 0,
        zIndex: 20,
        borderBottom: '1px solid var(--rule)',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction="row"
          sx={{ alignItems: 'center', height: { xs: 60, md: HEADER_HEIGHT }, gap: 2 }}
        >
          <Box
            component="a"
            href={home}
            sx={{
              display: 'flex',
              textDecoration: 'none',
              '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 },
            }}
          >
            <Logo />
          </Box>

          {/* Beside the wordmark rather than centred under it. Centred, the links belonged to the
              logo; here they belong to the document, which is what they are for. */}
          <Stack
            direction="row"
            component="nav"
            aria-label={t('nav.menuLabel')}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              alignSelf: 'stretch',
              gap: { md: 2.25, lg: 4 },
              ml: { md: 2.5, lg: 5 },
            }}
          >
            {(sections ? links : []).map((key) => (
              <Box
                key={key}
                component="a"
                href={`#${key}`}
                aria-current={current === key ? 'true' : undefined}
                sx={{
                  ...navSx,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  // Full height, so the marker below lands on the header's own bottom rule rather
                  // than floating under the word like an underline.
                  alignSelf: 'stretch',
                  ...(current === key && { color: 'var(--fg)' }),
                  // The marker sits on the header's own bottom edge, so the current section reads
                  // as a tab of the document rather than as an underlined word.
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: -1,
                    height: 2,
                    backgroundColor: current === key ? tokens.brand : 'transparent',
                  },
                }}
              >
                {t(`nav.${key}`)}
              </Box>
            ))}

            {(sections ? [guides] : pages).map((page) => (
              <Box
                key={page.href}
                component="a"
                href={page.href}
                sx={{ ...navSx, display: 'flex', alignItems: 'center', alignSelf: 'stretch' }}
              >
                {page.label}
              </Box>
            ))}
          </Stack>

          {/* Everything a visitor might do, at the end of the line where a hand reaches. */}
          <Stack direction="row" sx={{ alignItems: 'center', ml: 'auto' }} spacing={{ xs: 1, md: 1 }}>
            {/* Language and theme are settings, touched once. On a phone they are in the drawer:
                four controls in a 390px bar made the masthead the busiest thing on the document. */}
            <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 0.75 }}>
              <LanguageSwitch />
              <Tooltip title={dark ? t('chrome.toLight') : t('chrome.toDark')}>
                <IconButton
                  onClick={onToggleMode}
                  aria-label={dark ? t('chrome.toLight') : t('chrome.toDark')}
                  size="small"
                  // No border. Two bordered boxes beside a filled button made three competing
                  // rectangles in the corner of the page; a settings control is not a call to
                  // action and should not be framed like one.
                  sx={{
                    color: 'var(--fg-dim)',
                    borderRadius: '4px',
                    '&:hover': { color: 'var(--fg)', backgroundColor: 'var(--surface)' },
                  }}
                >
                  <ThemeIcon size={18} />
                </IconButton>
              </Tooltip>
            </Box>

            {/* The support number itself, at the right beside the action rather than among the
                section tabs. It was only at the foot of the page, so a visitor who came to ask a
                question had to scroll the whole document to find out they could — and a "Contact"
                label in its place was still one step away from the thing they came for. */}
            <Box
              component="a"
              href={`tel:${phone.replace(/\s+/g, '')}`}
              sx={{
                ...navSx,
                display: { xs: 'none', lg: 'flex' },
                alignItems: 'center',
                gap: 1,
                px: 0.5,
                fontFamily: mono,
                fontSize: '0.9375rem',
                color: 'var(--fg)',
              }}
            >
              {/* The same amber handset as on a tablet, so the number is found the same way at
                  every width. A chip rather than a stroke: amber line on paper is 1.9:1. */}
              <Box
                component="span"
                sx={{ ...callSx, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28 }}
              >
                <PhoneIcon size={16} />
              </Box>
              {phone}
            </Box>

            {/* Below 1200px the number does not fit beside five links and the settings, so it opens
                in a panel from a handset. On a phone the handset dials straight away: the panel
                would only be one more tap between the reader and the call. */}
            <IconButton
              onClick={(event) => setContactAnchor(event.currentTarget)}
              aria-label={t('nav.contact')}
              aria-haspopup="dialog"
              aria-expanded={contactAnchor ? 'true' : undefined}
              size="small"
              sx={{
                ...callSx,
                display: { xs: 'none', sm: 'inline-flex', lg: 'none' },
              }}
            >
              <PhoneIcon size={18} />
            </IconButton>
            <IconButton
              component="a"
              href={`tel:${phone.replace(/\s+/g, '')}`}
              aria-label={`${t('nav.contact')}: ${phone}`}
              size="small"
              sx={{
                ...callSx,
                display: { xs: 'inline-flex', sm: 'none' },
              }}
            >
              <PhoneIcon size={18} />
            </IconButton>

            <Popover
              open={contactAnchor !== null}
              anchorEl={contactAnchor}
              onClose={() => setContactAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{
                paper: {
                  sx: {
                    ...toneVars('base'),
                    mt: 1.5,
                    px: 2.5,
                    py: 2,
                    border: '1px solid var(--rule)',
                    borderRadius: '4px',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                  },
                },
              }}
            >
              <Box
                component="a"
                href={`tel:${phone.replace(/\s+/g, '')}`}
                onClick={() => setContactAnchor(null)}
                sx={{
                  fontFamily: mono,
                  fontSize: '1.125rem',
                  color: 'var(--fg)',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  borderBottom: '1px solid var(--rule)',
                  '&:hover': { borderColor: 'var(--fg)' },
                }}
              >
                {phone}
              </Box>
            </Popover>

            <StartButton
              label={t('nav.getStarted')}
              small
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, px: 2, py: 0.9, whiteSpace: 'nowrap', flexShrink: 0 }}
            />

            <IconButton
              onClick={() => setOpen(true)}
              aria-label={t('nav.menuLabel')}
              size="small"
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                color: 'var(--fg)',
                border: '1px solid var(--rule)',
                borderRadius: '4px',
              }}
            >
              <MenuIcon size={18} />
            </IconButton>
          </Stack>
        </Stack>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: { ...toneVars('base'), width: 280, borderLeft: '1px solid var(--rule)' },
          },
        }}
      >
        <Stack sx={{ p: 2.5, gap: 2.5 }}>
          <Stack sx={{ alignItems: 'center', justifyContent: 'space-between' }} direction="row">
            <Logo compact />
            <IconButton
              onClick={() => setOpen(false)}
              aria-label={t('nav.closeLabel')}
              size="small"
              sx={{ color: 'var(--fg-dim)' }}
            >
              <CloseIcon size={18} />
            </IconButton>
          </Stack>
          <Stack spacing={2}>
            {(sections ? links : []).map((key) => (
              <Box
                key={key}
                component="a"
                href={`#${key}`}
                onClick={() => setOpen(false)}
                sx={{ ...navSx, fontSize: '1.0625rem', color: 'var(--fg)' }}
              >
                {t(`nav.${key}`)}
              </Box>
            ))}
            {(sections ? [guides] : pages).map((page) => (
              <Box
                key={page.href}
                component="a"
                href={page.href}
                onClick={() => setOpen(false)}
                sx={{ ...navSx, fontSize: '1.0625rem', color: 'var(--fg)' }}
              >
                {page.label}
              </Box>
            ))}
            <Box
              component="a"
              href={`tel:${phone.replace(/\s+/g, '')}`}
              onClick={() => setOpen(false)}
              sx={{ ...navSx, display: 'flex', alignItems: 'center', gap: 1, fontFamily: mono, fontSize: '1.0625rem', color: 'var(--fg)' }}
            >
              <PhoneIcon size={18} />
              {phone}
            </Box>
          </Stack>
          {/* On xs the header's own button is hidden, so this is the only place the primary action
              appears on a phone. */}
          <StartButton label={t('nav.getStarted')} sx={{ mt: 0.5 }} />

          {/* And the two settings the bar no longer carries on a phone, below the action and behind
              a rule: the bottom of a menu is where a reader looks for settings. */}
          <Stack
            direction="row"
            sx={{
              display: { xs: 'flex', sm: 'none' },
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 0.5,
              pt: 2.5,
              borderTop: '1px solid var(--rule)',
            }}
          >
            <LanguageSwitch />
            <IconButton
              onClick={onToggleMode}
              aria-label={dark ? t('chrome.toLight') : t('chrome.toDark')}
              size="small"
              sx={{ color: 'var(--fg-dim)', border: '1px solid var(--rule)', borderRadius: '4px' }}
            >
              <ThemeIcon size={18} />
            </IconButton>
          </Stack>
        </Stack>
      </Drawer>
    </Box>
  );
}
