import { Box, Button, Typography } from '@mui/material';
import { Shell } from './Section';
import { PrimaryAction } from './Actions';
import { SPACE } from './layout';
import { toneVars } from './tone';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

/**
 * The home hero: type and nothing else. The headline set large across the page, one sentence a
 * line, the first quiet and the second in full ink, so the pair reads as a statement and its
 * answer. Under it, the four points in two columns and the two ways on beneath them. No
 * picture: the words are the product's promise, and the product itself is shown further down.
 */

/**
 * The ground behind the hero: ruled like a ledger, the product's own subject, and fading out
 * towards the edges so it never reaches the type at full strength. CSS only: nothing to
 * download, nothing in the way of the first paint.
 */
const ledger = {
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    pointerEvents: 'none',
    backgroundImage:
      'linear-gradient(to right, rgba(16, 24, 40, 0.07) 1px, transparent 1px),' +
      'linear-gradient(to bottom, rgba(16, 24, 40, 0.07) 1px, transparent 1px)',
    backgroundSize: '56px 56px',
    backgroundPosition: 'center top',
    maskImage: 'radial-gradient(ellipse 70% 75% at 60% 30%, #000 20%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(ellipse 70% 75% at 60% 30%, #000 20%, transparent 75%)',
  },
} as const;

/** The first sentence of the headline: quiet, but still 3:1 against the page at this size. */
const QUIET = '#8A8A93';

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Hero() {
  const d = useDict();
  const lang = useLang();
  const [quiet, ...loud] = d.hero.title.split(/(?<=[.።])\s+/);

  return (
    <Box data-tone="base" sx={{ ...toneVars('base'), ...ledger }}>
      <Shell sx={{ position: 'relative', pt: SPACE.head, pb: SPACE.section }}>
        <Typography component="p" sx={{ m: 0, fontSize: '0.9375rem', fontWeight: 600, color: 'var(--fg-dim)' }}>
          {d.hero.eyebrow}
        </Typography>
        {/* One sentence a line: the first quiet, the second in full ink. */}
        <Typography
          variant="h1"
          sx={{
            mt: { xs: 2, md: 3 },
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: 'clamp(3.5rem, 6.2vw, 5.5rem)' },
            lineHeight: 1.02,
            letterSpacing: '-0.04em',
            '& > span': { display: 'block' },
            '& .quiet': { color: QUIET },
            ':lang(am) &': { letterSpacing: 0, lineHeight: 1.25 },
          }}
        >
          <span className="quiet">{quiet}</span>
          <span>{loud.join(' ')}</span>
        </Typography>

        <Box
          sx={{
            mt: SPACE.content,
            display: 'grid',
            rowGap: SPACE.item,
          }}
        >
          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,
              display: 'grid',
              gridTemplateColumns: { sm: 'repeat(2, minmax(0, 1fr))' },
              columnGap: 4,
              rowGap: 1.25,
              maxWidth: { md: '52rem' },
            }}
          >
            {d.hero.points.map((point) => (
              <Box
                component="li"
                key={point}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '20px minmax(0, 1fr)',
                  columnGap: 1.5,
                  alignItems: 'start',
                  fontSize: { xs: '1.0625rem', md: '1.125rem' },
                  lineHeight: 1.45,
                  color: 'var(--fg)',
                  '& svg': { width: 20, height: 20, mt: '3px', color: 'var(--c-primary)' },
                }}
              >
                <Check />
                <span>{point}</span>
              </Box>
            ))}
          </Box>
          {/* Read in order: the points, then the two ways on, side by side under them and the same
              height. The header carries "Ask for a call"; the hero leads to the prices. */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
            <PrimaryAction href={pathFor({ kind: 'pricing' }, lang)}>{d.hero.secondary}</PrimaryAction>
            <Button href="#how" variant="outlined">
              {d.hero.tour}
            </Button>
          </Box>
        </Box>
      </Shell>

    </Box>
  );
}
