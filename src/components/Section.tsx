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
};

export function Section({ id, tone = 'paper', eyebrow, title, lede, children, wide }: Props) {
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';

  return (
    <Box
      component="section"
      id={id}
      sx={{
        ...toneVars(tone, dark),
        py: { xs: 7, md: 11 },
        borderTop: '1px solid var(--rule)',
        scrollMarginTop: '72px',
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
