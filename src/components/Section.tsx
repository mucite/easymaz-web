import { Box, Container, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { toneVars, type Tone } from './tone';
import { CONTAINER, MEASURE, SPACE } from './layout';

/** The one container: every band, the header and the footer share its width and its left edge. */
export function Shell({ children, sx }: { children: ReactNode; sx?: object }) {
  return (
    <Container maxWidth={CONTAINER.maxWidth} sx={{ px: CONTAINER.gutter, ...sx }}>
      {children}
    </Container>
  );
}

type Props = {
  id?: string;
  tone?: Tone;
  /** A short label above the heading, in sentence case. Optional: most sections do not need one. */
  eyebrow?: string;
  title?: string;
  lede?: string;
  children: ReactNode;
  /** let the heading run past the intro measure (the closing contact band) */
  wide?: boolean;
  /** heading level for the title; h2 by default */
  as?: 'h1' | 'h2';
};

/**
 * One band of a page: a ground, a heading, and what it says. Every band has the same padding;
 * a band that follows one of the same ground drops its top padding, so two bands never stack
 * their air into one big gap.
 */
export function Section({ id, tone = 'base', eyebrow, title, lede, children, wide, as = 'h2' }: Props) {
  const hasIntro = Boolean(eyebrow || title || lede);
  return (
    <Box
      component="section"
      id={id}
      data-tone={tone}
      sx={{
        ...toneVars(tone),
        py: SPACE.section,
        '[data-tone="base"] + &[data-tone="base"], [data-tone="tint"] + &[data-tone="tint"]': { pt: 0 },
        // Clears the sticky header when a link jumps here.
        scrollMarginTop: '72px',
      }}
    >
      <Shell>
        {hasIntro && <Intro eyebrow={eyebrow} title={title} lede={lede} as={as} wide={wide} />}
        <Box sx={{ mt: hasIntro ? SPACE.content : 0 }}>{children}</Box>
      </Shell>
    </Box>
  );
}

/** A heading with its eyebrow and lede, held to the intro measure. */
function Intro({ eyebrow, title, lede, as, wide }: { eyebrow?: string; title?: string; lede?: string; as: 'h1' | 'h2'; wide?: boolean }) {
  return (
    <Box sx={{ maxWidth: wide ? 'none' : MEASURE.intro }}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {title && (
        <Typography variant={as === 'h1' ? 'h1' : 'h2'} component={as} sx={{ mt: eyebrow ? 1 : 0, color: 'var(--fg)' }}>
          {title}
        </Typography>
      )}
      {lede && <Typography sx={{ mt: SPACE.lede, color: 'var(--fg-dim)', maxWidth: MEASURE.intro }}>{lede}</Typography>}
    </Box>
  );
}

/** The small line that names a section: sentence case, green, the body face. */
export function Eyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <Typography
      component="p"
      sx={{ color: color ?? 'var(--fg-dim)', fontWeight: 600, fontSize: '0.9375rem', lineHeight: 1.4, m: 0 }}
    >
      {children}
    </Typography>
  );
}

/**
 * The head of a page that is not the home page. It is the intro of the band that follows (always
 * on the same ground), so its bottom is the intro-to-content gap, not a band's padding.
 */
export function PageHead({ eyebrow, title, lede, children }: { eyebrow?: string; title: string; lede?: string; children?: ReactNode }) {
  return (
    <Box data-tone="base" sx={{ ...toneVars('base'), pt: SPACE.head, pb: SPACE.content }}>
      <Shell>
        <Box sx={{ maxWidth: MEASURE.intro }}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Typography variant="h1" sx={{ mt: eyebrow ? 1 : 0, fontSize: 'clamp(2.125rem, 4.6vw, 3.25rem)' }}>
            {title}
          </Typography>
          {lede && (
            <Typography sx={{ mt: SPACE.lede, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>{lede}</Typography>
          )}
          {children}
        </Box>
      </Shell>
    </Box>
  );
}
