import { Box, Chip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

/** The kitchen display is on the higher plan; say so where it is claimed. */
const PRO_STEP = 2;

/**
 * How much of the row each screen gets, and how wide its image may draw.
 *
 * These are not arbitrary: a screenshot is evidence only while it is legible,
 * and legibility is a fixed number of pixels rather than a fraction of the
 * page. The kitchen board was captured from a 1500px window, so at a quarter
 * of the row its 14px labels land at six and the whole point of showing it is
 * lost. It takes the full width. The two phone captures are the opposite case:
 * a phone is 414px wide, so drawing one at 600 is an enlargement of something
 * nobody has ever seen that big, and they are capped near their own size.
 */
const LAYOUT = [
  { span: 6, maxWidth: 330, wide: false },
  { span: 6, maxWidth: 330, wide: false },
  { span: 12, maxWidth: 'none', wide: true },
  // The receipt closes the sequence, so it takes the full row and stands in the middle of it.
  // At span 6 it was a portrait slip pinned to the left of a half-empty row, with 800px of nothing
  // beside it and a three-line caption dropped into the bottom corner to excuse the hole. Centred,
  // the same slip reads as the thing the four steps were leading to.
  { span: 12, maxWidth: 430, wide: false },
] as const;

/**
 * A capture of a 1500px window is a thumbnail on a phone, and a thumbnail of a
 * kitchen screen proves nothing. So on a small screen the wide shots keep a
 * legible width and scroll inside their own frame; the phone captures were
 * taken at phone size and need none of this.
 */
const WIDE_MIN = 900;

/**
 * Four steps, and under each one a screenshot of Easymaz doing it.
 *
 * The steps used to carry a sentence apiece, then a set of panels drawn out of
 * type and rules in the dictionary — an illustration, honestly labelled, but an
 * illustration. These are captures of one real order: shiro and a coffee on
 * table 7, through the kitchen board, settled in cash, receipted. A restaurant
 * owner weighing a six-figure installation wants to see the thing running, and
 * a claim shown beats the same claim written twice.
 *
 * Each screen exists in both languages and the active one is chosen here,
 * because a page that promises Amharic throughout and then illustrates itself
 * in English has argued against itself.
 *
 * `scripts/shots/` regenerates the images from a local box — see the README.
 */
export function HowItWorks() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith('am') ? 'am' : 'en';

  // Major rhythm: the product actually running is what a visitor came to see.
  return (
    <Section id="how" tone="tint" eyebrow={d.how.eyebrow} title={d.how.title} rhythm="major">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(12, minmax(0,1fr))' },
          columnGap: { md: 4 },
          rowGap: { xs: 4, md: 6 },
          alignItems: 'start',
        }}
      >
        {d.how.steps.map((step, i) => {
          const shot = d.how.shots.items[i];
          const { span, maxWidth, wide } = LAYOUT[i];
          return (
            <Box
              key={step.label}
              // The frame inside already centres itself with `mx: 'auto'` and its own maxWidth, so
              // a full-row step needs nothing here: the rule and the step label run the width of the
              // row while the capture sits in the middle of it.
              sx={{ position: 'relative', pt: 3, minWidth: 0, gridColumn: { md: `span ${span}` } }}
            >
              {/* The rail the order travels along, and the number is its position in
                  the order's life rather than a decoration. */}
              <Box
                aria-hidden
                sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', backgroundColor: 'var(--rule)' }}
              />
              <Box
                aria-hidden
                sx={{
                  position: 'absolute',
                  top: -3,
                  left: 0,
                  width: 7,
                  height: 7,
                  backgroundColor: i === 0 ? tokens.accent : 'var(--fg-faint)',
                }}
              />
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.25, flexWrap: 'wrap' }}>
                <Typography component="span" sx={{ fontFamily: mono, fontSize: '0.72rem', color: 'var(--fg-faint)' }}>
                  {String(i + 1).padStart(2, '0')}
                </Typography>
                <Typography component="span" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg)' }}>
                  {step.label}
                </Typography>
                {i === PRO_STEP && (
                  <Chip
                    label={d.plans.proOnly}
                    size="small"
                    sx={{
                      height: 19,
                      borderRadius: '2px',
                      ...labelSx({ track: '0.06em', size: '0.6rem', caps: false }),
                      backgroundColor: 'transparent',
                      border: '1px solid var(--rule)',
                      color: 'var(--fg-faint)',
                    }}
                  />
                )}
              </Box>

              {/* The frame is the page's own surface and rule, not a drawn phone bezel
                  or browser chrome: those are decoration pretending to be a
                  photograph, around something that already is one. */}
              <Box
                sx={{
                  mt: 2,
                  mx: 'auto',
                  minWidth: 0,
                  maxWidth,
                  border: '1px solid var(--rule)',
                  borderRadius: '4px',
                  backgroundColor: 'var(--mat)',
                  padding: 'var(--mat-pad)',
                  overflow: 'hidden',
                  ...(wide && { overflowX: { xs: 'auto', md: 'hidden' }, WebkitOverflowScrolling: 'touch' }),
                }}
              >
                <Box
                  component="img"
                  src={`/shots/${shot.name}-${lang}.webp`}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    ...(wide && { minWidth: { xs: WIDE_MIN, md: 0 } }),
                  }}
                />
              </Box>
            </Box>
          );
        })}

        {/* Under the sequence, centred, where a reader who has just looked at four screens asks
            what they have been looking at. It used to sit in the empty half of the receipt's row —
            a caption placed to fill a hole rather than where it reads. */}
        <Box sx={{ gridColumn: { md: 'span 12' }, mt: { xs: 1, md: 2 } }}>
          <Typography
            component="p"
            sx={{
              ...labelSx({ track: '0.01em', size: '0.8125rem', caps: false }),
              color: 'var(--fg-dim)',
              maxWidth: '30rem',
              mx: 'auto',
              textAlign: { md: 'center' },
            }}
          >
            {d.how.shots.note}
          </Typography>
        </Box>
      </Box>
    </Section>
  );
}
