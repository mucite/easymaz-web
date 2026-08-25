import { useEffect, useState } from 'react';
import { Box, Container, Drawer, IconButton, Stack, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { CloseIcon, MenuIcon, ThemeIcon } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Wordmark';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { labelSx } from '../theme';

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
const HEADER_HEIGHT = 64;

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

export function Header({ onToggleMode }: { onToggleMode: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const [open, setOpen] = useState(false);
  const current = useCurrentSection(measured);

  const navSx = {
    ...labelSx({ track: '0.02em', size: '0.95rem', caps: false }),
    color: 'var(--fg-dim)',
    textDecoration: 'none',
    py: 0.5,
    borderBottom: '1px solid transparent',
    transition: 'color 120ms, border-color 120ms',
    '&:hover': { color: 'var(--fg)', borderBottomColor: 'var(--fg-faint)' },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 },
  } as const;

  return (
    <Box
      component="header"
      sx={{
        ...toneVars('paper', dark),
        position: 'sticky',
        top: 0,
        zIndex: 20,
        backgroundColor: dark ? 'rgba(14,21,19,0.86)' : 'rgba(245,246,243,0.86)',
        backdropFilter: 'saturate(140%) blur(10px)',
        borderBottom: '1px solid var(--rule)',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction="row"

          sx={{ alignItems: 'center', justifyContent: 'space-between', height: 64, gap: 2 }}
        >
          <Box component="a" href="#top" sx={{ textDecoration: 'none', '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4 } }}>
            <Logo compact />
          </Box>

          <Stack direction="row" spacing={3.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {links.map((key) => (
              <Box
                key={key}
                component="a"
                href={`#${key}`}
                aria-current={current === key ? 'true' : undefined}
                sx={{
                  ...navSx,
                  ...(current === key && {
                    color: 'var(--fg)',
                    borderBottomColor: 'var(--fg)',
                  }),
                }}
              >
                {t(`nav.${key}`)}
              </Box>
            ))}
          </Stack>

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

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: { ...toneVars('paper', dark), width: 260, borderLeft: '1px solid var(--rule)' },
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
                sx={{ ...navSx, fontSize: '1.0625rem' }}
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
