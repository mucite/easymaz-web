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

/**
 * @param sections whether this document has the sections the rail points at. A guide does not, and
 *   a rail of dead anchors on it would be four links that scroll nowhere.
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

  // A menu, not a row of labels. Set as mono capitals at 0.72rem in --fg-dim it was quieter than
  // the body copy underneath it — technically a navigation, visually a caption. These are the four
  // places a reader can go, so they are set at reading size, in the page's own foreground, and the
  // eyebrow voice is left to the eyebrows.
  const navSx = {
    ...labelSx({ track: '0.01em', size: '0.95rem', caps: false, weight: 500 }),
    color: 'var(--fg)',
    textDecoration: 'none',
    transition: 'color 120ms',
    '&:hover': { color: 'var(--accent)' },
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
            href={home}
            sx={{ textDecoration: 'none', '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 } }}
          >
            <Logo />
          </Box>

          <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1.25}>
            {/* Language and theme are in the drawer on a phone, not here. Four controls in a 390px
                bar — two of them bordered boxes — made the masthead the busiest thing on the
                document, and both of these are settings a reader touches once. What is left on xs
                is the name and the way in. */}
            <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1.25 }}>
              <LanguageSwitch />
              <Tooltip title={dark ? t('chrome.toLight') : t('chrome.toDark')}>
                <IconButton
                  onClick={onToggleMode}
                  aria-label={dark ? t('chrome.toLight') : t('chrome.toDark')}
                  size="small"
                  sx={{ color: 'var(--fg-dim)', border: '1px solid var(--rule)', borderRadius: '4px' }}
                >
                  <ThemeIcon size={18} />
                </IconButton>
              </Tooltip>
            </Box>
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
                borderRadius: '4px',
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
          display: { xs: 'none', md: sections ? 'block' : 'none' },
          // Opaque, not the frosted panel the old single-row header used. Pinned over a page of
          // body copy, a translucent rail has the line behind it ghosting through the section
          // labels — legible enough, and cheap-looking on a rail that is meant to read as the
          // page's own edge. The ground is the one toneVars already paints.
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <Container maxWidth="lg">
          {/* Centred on the row. Ranged left it sat under a wordmark that is also ranged left, so
              the whole masthead leaned into one corner and the rail read as a continuation of the
              logo rather than as the page's own index. */}
          <Stack
            direction="row"
            component="nav"
            aria-label={t('nav.menuLabel')}
            sx={{ height: RAIL_HEIGHT, justifyContent: 'center', gap: { md: 4.5, lg: 6 } }}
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
                  ...(current === key && { color: 'var(--accent)' }),
                  // The marker spans the label itself now that the items are spaced by a gap
                  // rather than by padding on one side.
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: -1,
                    height: 3,
                    backgroundColor: current === key ? tokens.brand : 'transparent',
                  },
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

          {/* And the two settings the masthead no longer carries on a phone. Below the action, on
              the other side of a rule: this is the bottom of the menu, where a reader looks for
              settings, and not something to step over on the way to the sections. */}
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
