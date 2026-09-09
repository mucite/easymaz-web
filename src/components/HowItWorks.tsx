import { Box, Chip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

/** The kitchen display is on the higher plan; say so where it is claimed. */
const PRO_STEP = 2;

/** The one capture of a desktop window, and so the only one that scrolls on a phone. */
const KITCHEN_STEP = 2;

/**
 * Four steps across one row, each in a tile of the same size.
 *
 * The spans used to be 6, 6, 12, 12 — two phones side by side, then the kitchen board full width,
 * then the receipt centred under it. Every one of those was defensible on its own and together they
 * read as a layout that ran out of room: a sequence of four presented as 2, then 1, then 1, which
 * is not the shape of the thing being described.
 *
 * The reason it was not simply four columns is legibility. A screenshot is evidence only while it
 * can be read, and the kitchen board was captured from a 1500px window: at a quarter of the row it
 * draws at 19% and its labels land at three pixels.
 *
 * A uniform tile fixes that by cropping rather than shrinking. Each capture fills a 3:4 tile with
 * object-fit: cover, so it draws at the scale the tile's *height* asks for and loses width off the
 * sides — the kitchen at 38% rather than 19%, the phones near 36%, the receipt at 50%. `focus` is
 * where each one is cropped from, chosen so the crop keeps the part of the screen the step is
 * about: the order lines on a phone, the ticket column on the kitchen board, the totals on the
 * receipt.
 *
 * Below md the tiles are dropped entirely and each capture draws at its natural height, because a
 * 300px-wide crop of anything is a thumbnail and a phone has the room to show the whole screen.
 */
const LAYOUT = [
  { span: 4, focus: '50% 22%', tile: '3 / 4' },
  { span: 4, focus: '50% 62%', tile: '3 / 4' },
  // Right of centre: the left of that board is the app's own sidebar and the "to approve" column,
  // which on this capture is empty. The tickets are what the step is about.
  { span: 4, focus: '72% 38%', tile: '3 / 4' },
  // The receipt takes the row it closes. Four across was tidy and it was tight: four tiles, four
  // captions and four rules inside 1200px, with the slip that the whole sequence is leading to
  // given the same quarter as the menu it started from. On its own row it is the payoff it is, and
  // the three steps above it get a third of the row each instead of a quarter.
  //
  // The order stays 1, 2, 3, 4. Putting the kitchen last — which is the other way to give it room —
  // would number the row 1, 2, 4, 3, and a sequence that does not run in order is not a sequence.
  { span: 12, focus: '50% 50%', tile: null },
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
          columnGap: { md: 5 },
          rowGap: { xs: 4, md: 8 },
          alignItems: 'start',
        }}
      >
        {d.how.steps.map((step, i) => {
          const shot = d.how.shots.items[i];
          const { span, focus, tile } = LAYOUT[i];
          return (
            <Box
              key={step.label}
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
                  // The receipt is a portrait slip: on its own row it is centred at its own size
                  // rather than stretched across twelve columns.
                  maxWidth: { xs: 330, md: tile ? 'none' : 430 },
                  border: '1px solid var(--rule)',
                  borderRadius: '4px',
                  backgroundColor: 'var(--mat)',
                  padding: 'var(--mat-pad)',
                  overflow: 'hidden',
                  // The tile, on md and up only. Below that each capture keeps its own height and a
                  // wide one scrolls inside its frame, which is this page's rule for a capture too
                  // wide to shrink.
                  ...(i === KITCHEN_STEP && {
                    overflowX: { xs: 'auto', md: 'hidden' },
                    WebkitOverflowScrolling: 'touch',
                  }),
                }}
              >
                <Box
                  sx={{
                    overflow: { md: tile ? 'hidden' : 'visible' },
                    borderRadius: '2px',
                    ...(tile && { aspectRatio: { md: tile } }),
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
                      height: { xs: 'auto', md: tile ? '100%' : 'auto' },
                      ...(tile && { objectFit: { md: 'cover' }, objectPosition: { md: focus } }),
                      ...(i === KITCHEN_STEP && { minWidth: { xs: WIDE_MIN, md: 0 } }),
                    }}
                  />
                </Box>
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
