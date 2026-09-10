import { useEffect, useState } from 'react';
import { Box, Container, Drawer, IconButton, Stack, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { CloseIcon, MenuIcon, ThemeIcon } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Wordmark';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { HOME, pathFor } from '../routes';
import type { Lang } from '../i18n';
import { tokens } from '../theme';

const links = ['how', 'reports', 'compliance', 'plans'] as const;

/**
 * What the marker measures against. Contact has no link in the bar — the Get Started button is the
 * action there — but it has to be measured anyway: without it, scrolling past the plans into the
 * closing section left the marker sitting under Pricing, pointing at a section the reader had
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
 * @param sections whether this document has the sections the links point at. A guide does not, and
 *   four dead anchors on it would be four links that scroll nowhere.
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
  const current = useCurrentSection(measured);
  // The wordmark goes home, in the language being read: on /am/ it must not send a reader to the
  // English document.
  const { i18n } = useTranslation();
  const home = pathFor(HOME, (i18n.language.startsWith('am') ? 'am' : 'en') as Lang);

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
    color: 'var(--fg-dim)',
    textDecoration: 'none',
    transition: 'color 120ms',
    '&:hover': { color: 'var(--fg)' },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 },
  } as const;

  return (
    <Box
      component="header"
      sx={{
        ...toneVars('base', dark),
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
              display: { xs: 'none', md: sections ? 'flex' : 'none' },
              alignItems: 'center',
              alignSelf: 'stretch',
              gap: { md: 3, lg: 4 },
              ml: { md: 3.5, lg: 5 },
            }}
          >
            {links.map((key) => (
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
          </Stack>

          {/* Everything a visitor might do, at the end of the line where a hand reaches. */}
          <Stack direction="row" sx={{ alignItems: 'center', ml: 'auto' }} spacing={{ xs: 1, md: 1.25 }}>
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

            <StartButton
              label={t('nav.getStarted')}
              small
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, px: 2, py: 0.9 }}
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
            sx: { ...toneVars('base', dark), width: 280, borderLeft: '1px solid var(--rule)' },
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
            {[...links, 'contact' as const].map((key) => (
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
