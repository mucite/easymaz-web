import { Box, Chip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';

/** The kitchen display is on the higher plan; say so where it is claimed. */
const PRO_STEP = 2;

/** One step of the four: the rail, its number, its label and its line. */
function Step({
  step,
  i,
  proLabel,
}: {
  step: { label: string; body: string };
  i: number;
  proLabel: string;
}) {
  return (
    <Box sx={{ position: 'relative', pt: 3, minWidth: 0 }}>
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
            label={proLabel}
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
}

/**
 * Four steps and the thing they produce, in three columns.
 *
 * <p>The steps used to run across one twelve-column row, four abreast, with the receipt on its own
 * beneath them. Three earlier arrangements are gone with it: a capture under every step (a menu, a
 * cart and a kitchen board that any competitor in this category could screenshot, so they argued
 * only that we have the screens everybody has); uniform 3:4 tiles cropping each capture with
 * object-fit so the kitchen board stayed legible at a quarter of a row; and the receipt pinned
 * inside step four.
 *
 * <p>What is left is the one capture that is evidence rather than illustration. The receipt carries
 * the TIN, the VAT number, the FS number and the MRC, dated in the Ethiopian calendar, with 15%
 * computed on top of the subtotal rather than inside it. No menu app can print it.
 *
 * <p>It sits in the middle column because a slip 265px wide, centred under a 1150px row, leaves two
 * columns of nothing either side of it — the hole was never the receipt's size but that a tall
 * narrow object was holding a wide row alone. Flanked by 1, 2 on the left and 3, 4 on the right it
 * has something to be beside, the steps read at a better measure than a quarter-row, and the
 * section is about 400px shorter.
 *
 * <p>Both languages exist for every capture and the active one is chosen here: a page that promises
 * Amharic throughout and then illustrates itself in English has argued against itself.
 *
 * <p>`scripts/shots/` regenerates the images from a local box — see the README.
 */
export function HowItWorks() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const steps = d.how.steps;

  // Major rhythm: the product actually running is what a visitor came to see.
  return (
    <Section id="how" tone="tint" eyebrow={d.how.eyebrow} title={d.how.title} rhythm="major">
      {/* Steps 1 and 2, the receipt, steps 3 and 4 — three columns, and the receipt is the middle
          one rather than a full-width block under the row.
          Four steps across a twelve-column row put the receipt beneath them on its own, and a slip
          265px wide centred in a 1150px row leaves two columns of nothing either side of it. The
          hole was not the receipt's size; it was that a tall narrow object was being asked to hold
          a wide row on its own. Flanked, it has something to be next to, the steps get a measure
          they read better at than a quarter-row, and the section loses about 400px of height.
          On a phone this is a flex column and the receipt is ordered last, after step four, because
          the receipt is what step four produces and a sequence that shows its result halfway
          through is not a sequence. */}
      <Box
        sx={{
          display: { xs: 'flex', md: 'grid' },
          flexDirection: 'column',
          gridTemplateColumns: { md: 'minmax(0,1fr) auto minmax(0,1fr)' },
          columnGap: { md: 6, lg: 8 },
          rowGap: { xs: 4, md: 0 },
          alignItems: { md: 'center' },
        }}
      >
        <Box
          sx={{
            // Nothing here names a grid column or a row, and that is the point.
            //
            // The children sit in this file in the order they sit on screen — left, receipt,
            // right — so auto-placement drops them into columns 1, 2 and 3 by itself. The first
            // version named columns instead and left the rows to the browser, which put the
            // receipt 350px below the steps: auto-placement only ever moves forward, so an item
            // asking for column 2 after the cursor has passed column 2 gets the next row. Naming
            // the row as well fixed that instance and left the trap set for the next person.
            //
            // The phone order is the one thing DOM order cannot give, because there the receipt
            // goes last (it is what step four produces, and a sequence that shows its result
            // halfway through is not a sequence). So `order` does that job on xs and is reset to
            // 0 at md — `order` reorders grid auto-placement too, and a stray value here would
            // shuffle the columns.
            order: { xs: 1, md: 0 },
            display: 'grid',
            rowGap: { xs: 4, md: 6 },
            alignContent: 'center',
          }}
        >
          {steps.slice(0, 2).map((step, i) => (
            <Step key={step.label} step={step} i={i} proLabel={d.plans.proOnly} />
          ))}
        </Box>

        {/* The one capture in the section, and the reason the section exists: it carries the TIN,
            the VAT number, the FS number and the MRC, dated in the Ethiopian calendar, with 15%
            computed on top of the subtotal rather than inside it. No menu app can print it.
            The frame is the page's own surface and rule, not a drawn phone bezel or browser chrome:
            those are decoration pretending to be a photograph, around something that already is
            one. */}
        <Box
          sx={{
            order: { xs: 3, md: 0 },
            mt: { xs: 1, md: 0 },
            mx: 'auto',
            // Sized by its height, not its width. The capture is 600 x 1184 — a paper slip, twice
            // as tall as it is wide — and it was capped at 430px across, which made it 850px tall
            // and turned one supporting illustration into the largest object on the page.
            // Bounded by height it comes out about 265px wide: the size a receipt is in the hand.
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
            /* Low, explicitly. It is lazy and a screen below the fold, and the browser still
               started it ahead of the hero photograph and took a third of the first second's
               bandwidth for a picture nobody had scrolled to yet. */
            fetchPriority="low"
            decoding="async"
            sx={{
              display: 'block',
              height: { xs: 400, md: 520 },
              width: 'auto',
              maxWidth: '100%',
            }}
          />
        </Box>

        <Box
          sx={{
            order: { xs: 2, md: 0 },
            display: 'grid',
            rowGap: { xs: 4, md: 6 },
            alignContent: 'center',
          }}
        >
          {steps.slice(2).map((step, i) => (
            <Step key={step.label} step={step} i={i + 2} proLabel={d.plans.proOnly} />
          ))}
        </Box>
      </Box>

      {/* Under the whole arrangement, centred, where a reader who has just looked at a screen asks
          what they have been looking at. */}
      <Box sx={{ mt: { xs: 3, md: 5 } }}>
        <Typography
          component="p"
          sx={{
            ...labelSx({ track: '0.01em', size: '0.8125rem', caps: false }),
            color: 'var(--fg-dim)',
            maxWidth: '30rem',
            mx: 'auto',
            textAlign: 'center',
          }}
        >
          {d.how.shots.note}
        </Typography>

        {/* Onward to the QR menu page, from the section that shows the menu working.
            Step one is the most searched thing on this page and it has a document of its own now;
            this is the path a reader takes when the four steps have made them want the first one
            in detail, and it is how a crawler finds that document from the home page. */}
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Box
            component="a"
            href={pathFor({ kind: 'qr-menu' }, lang)}
            sx={{
              ...labelSx({ track: '0.01em', size: '0.95rem', caps: false, weight: 500 }),
              fontFamily: 'inherit',
              color: 'var(--accent)',
              textDecoration: 'underline',
              textDecorationThickness: '1px',
              textUnderlineOffset: '4px',
              textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
              transition: 'text-decoration-color 120ms',
              '&:hover': { textDecorationColor: 'currentColor' },
            }}
          >
            {d.qrMenu.fromHome}
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
