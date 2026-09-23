import { Box, Container, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { toneVars, type Tone } from './tone';
import { amTrack } from '../theme';

type Props = {
  id: string;
  tone?: Tone;
  /**
   * The label above the heading. Optional only because a section that is part of a larger document
   * — the pricing section on the price page — has already been introduced by the page it is in,
   * and a second label there reads as the start of something new.
   */
  eyebrow?: string;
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

  return (
    <Box
      component="section"
      id={id}
      sx={{
        ...toneVars(tone),
        py: PADDING[rhythm],
        borderTop: '1px solid var(--rule)',
        // Clears the sticky header — one row of 68px — plus air, so a heading does not land against
        // the rule. Kept below the marker's own threshold in Header.tsx on purpose: an anchor jump
        // parks a section at exactly this offset, and if the two numbers were equal the section a
        // reader had just jumped to would fail the "has it passed under the header" test by a
        // fraction of a pixel and the marker would stay on the section above it.
        scrollMarginTop: '84px',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: wide ? 'none' : '44rem' }}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && (
            <Typography variant="h2" sx={{ mt: 1.5, color: 'var(--fg)' }}>
              {title}
            </Typography>
          )}
          {lede && (
            <Typography sx={{ mt: 2.5, color: 'var(--fg-dim)', maxWidth: '36rem', lineHeight: 1.65 }}>
              {lede}
            </Typography>
          )}
        </Box>
        {/* No heading, no gap for one: a headless section continues the block above it. */}
        <Box sx={{ mt: eyebrow || title || lede ? { xs: 4.5, md: 6.5 } : 0 }}>{children}</Box>
      </Container>
    </Box>
  );
}

/**
 * The small line that names a section.
 *
 * It used to carry a 22px rule in front of it, which put a dash at the start of every section and
 * in the hero — decoration standing where the reader's eye first lands, and the first thing on the
 * page that had to be explained rather than read. The label does the naming on its own.
 *
 * What is left is set to be read rather than merely noticed: a step up in weight and colour from
 * the --fg-faint it was, and wider tracking, which is what makes mono capitals at this size look
 * deliberate instead of small.
 */
export function Eyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <Typography
      variant="eyebrow"
      component="p"
      sx={{
        color: color ?? 'var(--fg-dim)',
        fontWeight: 500,
        // Tighter on a phone. At 0.2em the hero's own eyebrow — "Sales register for cafés and
        // restaurants · Ethiopia" — took two lines of a 390px screen before the headline had
        // started, and a label that wraps stops reading as a label.
        fontSize: { xs: '0.66rem', md: '0.7rem' },
        letterSpacing: { xs: '0.12em', md: '0.2em' },
        '&:lang(am)': { letterSpacing: { xs: amTrack('0.12em'), md: amTrack('0.2em') } },
      }}
    >
      {children}
    </Typography>
  );
}
