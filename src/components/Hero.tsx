import { Box, Button, Typography } from '@mui/material';
import { Shell } from './Section';
import { PrimaryAction } from './Actions';
import { SPACE } from './layout';
import { toneVars } from './tone';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

/**
 * The home hero: the headline set large across the page, one sentence a line, the first quiet and
 * the second in full white, so the pair reads as a statement and its answer. Under it, the four
 * points in two columns and the two ways on beneath them. Behind it all, a café counter at the
 * till, darkened so the type stays the thing you read.
 */

/** The hero holds the footage behind its content. */
const ground = {
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  // The green ring is lost on the dark footage; here it is white.
  '& a:focus-visible': { outlineColor: 'var(--c-on-deep)' },
} as const;

/**
 * The first sentence of the headline, "Every birr counted.", in the violet of the 200 birr note
 * (2020 series), sampled from the note's lilac. Over 4:1 on the darkened footage.
 */
const QUIET = '#A17EB1';

/**
 * A café counter, muted and looping, under an ink veil. Rendered as plain HTML so it plays with
 * no script; with reduced motion asked for, the video is hidden and its first frame stays.
 * Footage: Pexels 13737091, free licence.
 */
function Backdrop() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        backgroundColor: 'var(--c-deep)',
        backgroundImage: 'url(/hero/cafe.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        '& video': { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
        '@media (prefers-reduced-motion: reduce)': { '& video': { display: 'none' } },
        '&::after': { content: '""', position: 'absolute', inset: 0, backgroundColor: 'rgba(24, 24, 27, 0.68)' },
      }}
    >
      <video src="/hero/cafe.mp4" poster="/hero/cafe.jpg" autoPlay muted loop playsInline preload="auto" />
    </Box>
  );
}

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
    <Box data-tone="deep" sx={{ ...toneVars('deep'), ...ground }}>
      <Backdrop />
      <Shell sx={{ position: 'relative', pt: SPACE.head, pb: { xs: '96px', md: '160px' } }}>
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
                  '& svg': { width: 20, height: 20, mt: '3px', color: 'var(--accent)' },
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
            <PrimaryAction
              href={pathFor({ kind: 'pricing' }, lang)}
              sx={{ backgroundColor: 'var(--c-on-deep)', color: 'var(--c-deep)', '&:hover': { backgroundColor: '#FFFFFF' } }}
            >
              {d.hero.secondary}
            </PrimaryAction>
            <Button
              href="#how"
              variant="outlined"
              sx={{ color: 'var(--c-on-deep)', borderColor: 'var(--c-on-deep-dim)', '&:hover': { borderColor: 'var(--c-on-deep)', backgroundColor: 'rgba(255, 255, 255, 0.08)' } }}
            >
              {d.hero.tour}
            </Button>
          </Box>
        </Box>
      </Shell>

    </Box>
  );
}
