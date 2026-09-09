import { useEffect, useState } from 'react';
import { Box, Container, Drawer, IconButton, Stack, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { CloseIcon, MenuIcon, ThemeIcon } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Wordmark';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { labelSx, tokens } from '../theme';

const links = ['how', 'reports', 'compliance', 'plans'] as const;

/**
 * What the marker measures against. Contact has no link in the desktop bar — the Get Started
 * button is the action there — but it has to be measured anyway: without it, scrolling past the
 * plans into the closing section left the marker sitting under Pricing, pointing at a section the
 * reader had already left. Measuring it means the marker simply clears.
 */
const measured = [...links, 'contact'] as const;

/**
 * Which section the reader is currently in, for the marker under the nav.
 *
 * <p>The rule is the one the eye uses: the current section is the last one whose top has passed
 * under the sticky header. Nothing else is a tie to break — at any scroll position exactly one
 * section satisfies it, so the marker cannot sit on the section being left behind.
 *
 * <p>An IntersectionObserver was the first attempt and got this wrong. Two sections are in view
 * for most of a scroll, and picking between them by document order marked the one above: land on
 * Receipts and the header still said How it works, because eight pixels of the previous section
 * were left under the bar.
 *
 * <p>Reads are batched into an animation frame, so a scroll costs one `getBoundingClientRect` per
 * link per frame at most, and nothing at all while the page is still.
 */
/**
 * What sticks, and therefore what a section has to clear.
 *
 * Only the section rail stays on screen; the masthead above it scrolls away like a newspaper's.
 * So this is the rail's height rather than the whole header's, which is what makes the sticky
 * footprint 48px instead of the 120px the two tiers come to together.
 */
const RAIL_HEIGHT = 48;

/** The masthead above it, which is what the header is offset by so the rail lands at the top. */
const MASTHEAD_HEIGHT = 72;

function useCurrentSection(ids: readonly string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      let found: string | null = null;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= RAIL_HEIGHT + 24) found = id;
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

export function Header({ onToggleMode }: { onToggleMode: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const [open, setOpen] = useState(false);
  const current = useCurrentSection(measured);

  const navSx = {
    ...labelSx({ track: '0.12em', size: '0.72rem' }),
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
        // The whole header sticks, pulled up by exactly the masthead's height, so what remains on
        // screen is the section rail. Sticking the rail on its own does not work: a sticky child
        // is only sticky within its parent's box, and this parent is 120px tall — so the rail left
        // the screen with it, which is what the first attempt did.
        //
        // On a phone there is no rail (the drawer carries the sections), so the header pins as
        // itself and the wordmark and the menu button stay reachable.
        position: 'sticky',
        top: { xs: 0, md: `-${MASTHEAD_HEIGHT}px` },
        zIndex: 20,
      }}
    >
      {/* Tier one: the masthead. Wordmark and the things that are about the visitor rather than
          about the page — which language they read, which theme they are in, and the one action.
          It scrolls away, because a name repeated down the length of a page is the least useful
          thing on screen once the reader has started reading. */}
      <Container maxWidth="lg">
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
            height: { xs: 60, md: MASTHEAD_HEIGHT },
            gap: 2,
          }}
        >
          <Box
            component="a"
            href="#top"
            sx={{ textDecoration: 'none', '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 } }}
          >
            <Logo />
          </Box>

          <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1.25}>
            <LanguageSwitch />
            <Tooltip title={dark ? t('chrome.toLight') : t('chrome.toDark')}>
              <IconButton
                onClick={onToggleMode}
                aria-label={dark ? t('chrome.toLight') : t('chrome.toDark')}
                size="small"
                sx={{ color: 'var(--fg-dim)', border: '1px solid var(--rule)', borderRadius: '3px' }}
              >
                <ThemeIcon size={18} />
              </IconButton>
            </Tooltip>
            <StartButton
              label={t('nav.getStarted')}
              small
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, py: 0.85 }}
            />
            <IconButton
              onClick={() => setOpen(true)}
              aria-label={t('nav.menuLabel')}
              size="small"
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                color: 'var(--fg-dim)',
                border: '1px solid var(--rule)',
                borderRadius: '3px',
              }}
            >
              <MenuIcon size={18} />
            </IconButton>
          </Stack>
        </Stack>
      </Container>

      {/* Tier two: the section rail, and the only part that sticks.
          One row, one job — where you are in the document and where else you can go — set in the
          same mono capitals as the eyebrow that opens each section, so the rail and the section it
          points at speak in one voice. A rule above and below, and the current section carries a
          solid marker in the brand green rather than the hairline underline it had while it was
          sharing a row with a logo and three controls. */}
      <Box
        sx={{
          ...toneVars('base', dark),
          display: { xs: 'none', md: 'block' },
          // Opaque, not the frosted panel the old single-row header used. Pinned over a page of
          // body copy, a translucent rail has the line behind it ghosting through the section
          // labels — legible enough, and cheap-looking on a rail that is meant to read as the
          // page's own edge. The ground is the one toneVars already paints.
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <Container maxWidth="lg">
          <Stack direction="row" component="nav" aria-label={t('nav.menuLabel')} sx={{ height: RAIL_HEIGHT }}>
            {links.map((key) => (
              <Box
                key={key}
                component="a"
                href={`#${key}`}
                aria-current={current === key ? 'true' : undefined}
                sx={{
                  ...navSx,
                  display: 'flex',
                  alignItems: 'center',
                  pr: 4,
                  ...(current === key && { color: 'var(--fg)' }),
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    right: 32,
                    bottom: -1,
                    height: 3,
                    backgroundColor: current === key ? tokens.brand : 'transparent',
                  },
                  position: 'relative',
                }}
              >
                {t(`nav.${key}`)}
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: { ...toneVars('base', dark), width: 260, borderLeft: '1px solid var(--rule)' },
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
          <Stack spacing={1.75}>
            {[...links, 'contact' as const].map((key) => (
              <Box
                key={key}
                component="a"
                href={`#${key}`}
                onClick={() => setOpen(false)}
                sx={{ ...navSx, ...labelSx({ track: '0.02em', size: '1.0625rem', caps: false }), color: 'var(--fg-dim)' }}
              >
                {t(`nav.${key}`)}
              </Box>
            ))}
          </Stack>
          {/* On xs the header's own button is hidden, so this is the only place
              the primary action appears on a phone. */}
          <StartButton label={t('nav.getStarted')} sx={{ mt: 0.5 }} />
        </Stack>
      </Drawer>
    </Box>
  );
}
