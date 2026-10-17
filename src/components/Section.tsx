import { Box, Container, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { toneVars, type Tone } from './tone';

type Props = {
  id?: string;
  tone?: Tone;
  /** A short label above the heading, in sentence case. Optional: most sections do not need one. */
  eyebrow?: string;
  title?: string;
  lede?: string;
  children: ReactNode;
  /** the heading and lede sit in a narrow measure by default */
  wide?: boolean;
  /** how much air the band gets */
  rhythm?: 'major' | 'normal' | 'close';
  /** heading level for the title; h2 by default */
  as?: 'h1' | 'h2';
};

const PADDING = {
  major: { xs: 8, md: 12 },
  normal: { xs: 7, md: 10 },
  close: { xs: 6, md: 8 },
} as const;

/** One band of a page: a ground, a heading, and what it says. */
export function Section({ id, tone = 'base', eyebrow, title, lede, children, wide, rhythm = 'normal', as = 'h2' }: Props) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        ...toneVars(tone),
        py: PADDING[rhythm],
        // Clears the sticky header when a link jumps here.
        scrollMarginTop: '72px',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        {(eyebrow || title || lede) && (
          <Box sx={{ maxWidth: wide ? 'none' : '44rem' }}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && (
              <Typography variant={as === 'h1' ? 'h1' : 'h2'} component={as} sx={{ mt: eyebrow ? 1.25 : 0, color: 'var(--fg)' }}>
                {title}
              </Typography>
            )}
            {lede && (
              <Typography sx={{ mt: 2, color: 'var(--fg-dim)', maxWidth: '38rem' }}>{lede}</Typography>
            )}
          </Box>
        )}
        <Box sx={{ mt: eyebrow || title || lede ? { xs: 4, md: 5.5 } : 0 }}>{children}</Box>
      </Container>
    </Box>
  );
}

/** The small line that names a section: sentence case, green, the body face. */
export function Eyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <Typography
      component="p"
      sx={{ color: color ?? 'var(--accent)', fontWeight: 600, fontSize: '0.9375rem', lineHeight: 1.4, m: 0 }}
    >
      {children}
    </Typography>
  );
}

/** A heading and its lede for the top of a page that is not the home page. */
export function PageHead({ eyebrow, title, lede, children }: { eyebrow?: string; title: string; lede?: string; children?: ReactNode }) {
  return (
    <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 9 }, pb: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box sx={{ maxWidth: '46rem' }}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Typography variant="h1" sx={{ mt: eyebrow ? 1.5 : 0, fontSize: 'clamp(2.1rem, 4.6vw, 3.25rem)' }}>
            {title}
          </Typography>
          {lede && (
            <Typography sx={{ mt: 2.5, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>{lede}</Typography>
          )}
          {children}
        </Box>
      </Container>
    </Box>
  );
}
