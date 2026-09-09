import { Box, Container, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';
import { toneVars, type Tone } from './tone';

type Props = {
  id: string;
  tone?: Tone;
  eyebrow: string;
  title?: string;
  lede?: string;
  children: ReactNode;
  /** the section heading and lede sit in a narrow measure by default */
  wide?: boolean;
  /**
   * How much air the section gets.
   *
   * Every section had the same padding, so a page of seven of them read as one
   * pace throughout — nothing announced itself as a chapter and nothing sat
   * quietly in support of the one above it. `major` is for the sections a
   * visitor is here for; `close` is for the ones that follow up on the section
   * before them and should feel attached to it rather than announced.
   */
  rhythm?: 'major' | 'normal' | 'close';
};

const PADDING = {
  major: { xs: 8, md: 14 },
  normal: { xs: 7, md: 11 },
  close: { xs: 6, md: 8.5 },
} as const;

export function Section({ id, tone = 'base', eyebrow, title, lede, children, wide, rhythm = 'normal' }: Props) {
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';

  return (
    <Box
      component="section"
      id={id}
      sx={{
        ...toneVars(tone, dark),
        py: PADDING[rhythm],
        borderTop: '1px solid var(--rule)',
        // Clears the sticky section rail — the masthead above it scrolls away, so it is the rail's
        // 48px plus a little air rather than the whole header's height.
        scrollMarginTop: '64px',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: wide ? 'none' : '44rem' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          {title && (
            <Typography variant="h2" sx={{ mt: 2, color: 'var(--fg)' }}>
              {title}
            </Typography>
          )}
          {lede && (
            <Typography sx={{ mt: 2, color: 'var(--fg-dim)', maxWidth: '36rem' }}>
              {lede}
            </Typography>
          )}
        </Box>
        <Box sx={{ mt: { xs: 4.5, md: 6.5 } }}>{children}</Box>
      </Container>
    </Box>
  );
}

/** A mono label with a short rule in front of it. The rule is the page's spine. */
export function Eyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <Typography
      variant="eyebrow"
      component="p"
      sx={{
        color: color ?? 'var(--fg-faint)',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        '&::before': {
          content: '""',
          width: 22,
          height: '1px',
          flex: '0 0 auto',
          backgroundColor: color ?? 'var(--fg-faint)',
        },
      }}
    >
      {children}
    </Typography>
  );
}
