import { Box, Chip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

/** The kitchen display is on the higher plan; say so where it is claimed. */
const PRO_STEP = 2;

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
/**
 * One capture, on the last step.
 *
 * There were four, one under each step, and three of them were showing the reader nothing. A menu
 * list, a cart and a kitchen board look the same in every product in this category — a competitor
 * could screenshot the same three — so they argued only that we have the screens everybody has,
 * while taking a quarter of the row each and forcing every one into a crop to stay legible.
 *
 * The receipt is the exception and the reason the section exists. It carries the TIN, the VAT
 * number, the FS number and the MRC, dated in the Ethiopian calendar, with 15% computed on top of
 * the subtotal rather than inside it. Nothing else on this page is evidence in that sense, and no
 * menu app can produce it at all. So it stands alone, whole, at the size it prints.
 *
 * The other three steps keep their place in the sequence and say what happens in a line.
 */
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
          return (
            <Box
              key={step.label}
              sx={{
                position: 'relative',
                pt: 3,
                minWidth: 0,
                gridColumn: { md: 'span 3' },
              }}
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

              <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)', maxWidth: '22rem' }}>
                {step.body}
              </Typography>

            </Box>
          );
        })}

        {/* The one capture, under the four steps rather than inside the last of them.
            Inside step four it sat in a twelve-column row with its caption ranged left and 800px of
            nothing beside it — the same hole this section had when the receipt was pinned to half a
            row. Under the whole sequence it reads as what the four steps produce.
            The frame is the page's own surface and rule, not a drawn phone bezel or browser chrome:
            those are decoration pretending to be a photograph, around something that already is
            one. */}
        <Box
          sx={{
            gridColumn: { md: 'span 12' },
            mt: { xs: 3, md: 4 },
            mx: 'auto',
            // Sized by its height, not its width. The capture is 600 x 1184 — a paper slip, twice
            // as tall as it is wide — and it was capped at 430px across, which made it 850px tall
            // and turned one supporting illustration into the largest object on the page. A reader
            // scrolled through a receipt to get past the section that explains an order.
            // Bounded by height it comes out about 265px wide: the size a receipt actually is in
            // the hand, and small enough that the four steps above it stay the point.
            width: 'fit-content',
            border: '1px solid var(--rule)',
            borderRadius: '4px',
            backgroundColor: 'var(--mat)',
            padding: 'var(--mat-pad)',
            overflow: 'hidden',
          }}
        >
          <Box
            component="img"
            src={`/shots/receipt-${lang}.webp`}
            alt={d.how.shots.receiptAlt}
            width={600}
            height={1184}
            loading="lazy"
            decoding="async"
            sx={{
              display: 'block',
              height: { xs: 400, md: 520 },
              width: 'auto',
              maxWidth: '100%',
            }}
          />
        </Box>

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
              // Centred at every width, now that the capture above it is a narrow slip centred in
              // the column. Ranged left under a centred object, the caption read as belonging to
              // something else.
              textAlign: 'center',
            }}
          >
            {d.how.shots.note}
          </Typography>
        </Box>
      </Box>
    </Section>
  );
}
