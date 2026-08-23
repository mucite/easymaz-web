import { useState } from 'react';
import { Box, Container, Drawer, IconButton, Stack, Tooltip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { CloseIcon, MenuIcon, ThemeIcon } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Wordmark';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { labelSx } from '../theme';

const links = ['offline', 'how', 'compliance', 'plans'] as const;

export function Header({ onToggleMode }: { onToggleMode: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const [open, setOpen] = useState(false);

  const navSx = {
    ...labelSx({ track: '0.04em', size: '0.78rem', caps: false }),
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

          <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {links.map((key) => (
              <Box key={key} component="a" href={`#${key}`} sx={navSx}>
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
                sx={{ ...navSx, fontSize: '0.95rem' }}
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
