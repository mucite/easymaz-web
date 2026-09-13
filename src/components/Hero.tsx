import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Eyebrow } from './Section';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { useDict } from '../i18n/useDict';

/**
 * The photograph behind the hero: an owner at the counter, counting the day's cash beside the
 * register, the receipts and the card terminal.
 *
 * Three widths, and no 2x. The source is 1584 x 672, which is as wide as the layout ever needs,
 * and a photograph sitting under a scrim does not repay a retina file — but a laptop was being
 * sent the full-width one and throwing a third of it away, so there is a 1280 between the phone
 * file and it. All three together cost less than one of the product captures.
 */
const HERO_IMAGE = {
  /** 880 for a phone, 1280 for a laptop, 1584 for anything wider — the source's own width. */
  widths: [880, 1280, 1584],
  src: (w: number) => `/hero/sales-easymaz-${w}.webp`,
  width: 1584,
  height: 672,
} as const;

const HERO_SRCSET = HERO_IMAGE.widths.map((w) => `${HERO_IMAGE.src(w)} ${w}w`).join(', ');

/**
 * The same photograph at 32 x 13 pixels, inline, as the image's own background.
 *
 * A webp paints as it arrives, so on a slow line the hero spent the better part of a second half
 * drawn: a band of photograph at the top, the flat ground below it, and a hard horizontal edge
 * crawling down the screen. Behind it there is now a blurred copy of the same frame, which is
 * there at the first paint — it is 260 bytes of the document, so it costs nothing and waits for
 * nothing — and the real photograph resolves over it instead of wiping in over an empty band.
 *
 * It sits on the <img> itself rather than on a layer of its own, so the filter that dims the
 * photograph in dark mode dims the placeholder with it and the two never disagree.
 */
const HERO_LQIP =
  'data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAACwAgCdASogAA0AAwBSJZwDA3CJsumDfXblUIYNtAAA/u2zXzA2p9jMMJuV97n8PxU781/8aw6l+7sqM+BgHf9QXPbh2sBTFn5dCTsZbjdyj7SEhXjzC03yB2YjX1yP51d9j8gOF0dAG9qvNHk+8q3+ieu5P1sY7yq5wkshXw8sJ+TYvYb+RW/IlLZ1eZF6RLkE5ft4d3y6NJToAAA=';

export function Hero() {
  const d = useDict();

  /**
   * The ground the section paints, as a colour the scrim can fade out of.
   *
   * `toneVars('base')` sets the same value as an opaque `backgroundColor`; the gradient has to
   * reach the identical colour at full opacity or the left edge of the photograph shows as a seam
   * against the band above it. Taken from the same custom property rather than from the theme, so
   * that the hero paints correctly in the prerendered HTML before React has decided anything — see
   * `palette.css`.
   */
  const scrim = (a: number | string) => `rgba(var(--c-base-rgb), ${a})`;

  // No id="top" on the hero. The wordmark linked to one, and jumping to an anchor that begins below
  // a 72px masthead and a 48px rail scrolled the page to 122px — so /#top loaded looking like the
  // top of the page had been cut off. The wordmark goes to / instead.
  return (
    <Box
      component="div"
      sx={{
        ...toneVars('base'),
        position: 'relative',
        pt: { xs: 5, md: 9 },
        pb: { xs: 7, md: 10 },
        overflow: 'hidden',
      }}
    >
      {/* The photograph, full bleed, behind everything the section says.
          It is decorative — `alt=""`. Every fact it carries is already in the copy a few
          centimetres to its left, and a screen reader that stopped to describe a stock desk before
          reading the proposition would be worse off than one that skipped it. */}
      <Box
        component="img"
        src={HERO_IMAGE.src(1584)}
        srcSet={HERO_SRCSET}
        sizes="100vw"
        width={HERO_IMAGE.width}
        height={HERO_IMAGE.height}
        alt=""
        aria-hidden
        /* Eager and high priority: it is the first paint above the fold, so the lazy default would
           hold it back behind the fonts and land it after the copy had already settled. */
        loading="eager"
        fetchPriority="high"
        decoding="async"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          backgroundImage: `url(${HERO_LQIP})`,
          backgroundSize: 'cover',
          /* The frame is 2.36:1 and the hero is nearer square on a phone, so cover crops hard.
             Held to the right, the crop keeps the person and the register in frame and throws away
             the empty end of the counter, which is the half that carries nothing. */
          objectPosition: { xs: '72% 50%', md: '78% 50%' },
          /* Kept in step with `objectPosition` above: the placeholder has to be cropped the way
             the photograph is, or the picture jumps sideways as it resolves. */
          backgroundPosition: { xs: '72% 50%', md: '78% 50%' },
          /* Dark mode darkens the photograph itself rather than piling more scrim on top of it.
             The room is a bright one — white counter, window, daylight — and a near-black wash over
             white does not give back a dark picture, it gives back an even grey haze with the
             contrast washed out of it. Taking the image down at the source keeps the blacks black,
             so what sits behind the copy still reads as a photograph and the scrim above only has
             to do the last part of the work. */
          filter: 'var(--c-photo-dim)',
          zIndex: 0,
        }}
      />

      {/* The scrim, in two passes.
          Horizontal is the one that matters: the copy sits in the left column and the left of the
          photograph is a white counter, which is the worst ground a page of near-black text can be
          given. Under the column the ground is opaque — the type sits on exactly the colour it was
          contrast-checked against — and it clears only once it is past the text, so the right half
          of the picture stays a picture.
          On a phone the copy runs the full width, so there is no clear side to fade towards and the
          pass is close to flat: the photograph reads as a tint behind the words rather than as a
          photograph, which is the trade a phone makes.
          Vertical is a much lighter pass that settles the top and bottom edges, so the band above
          the hero and the one below it do not butt straight into open sky. */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          backgroundImage: {
            xs: `linear-gradient(180deg, ${scrim('var(--c-photo-scrim-edge)')} 0%, ${scrim('var(--c-photo-scrim-mid)')} 55%, ${scrim('var(--c-photo-scrim-edge)')} 100%)`,
            md: `linear-gradient(180deg, ${scrim(0.55)} 0%, ${scrim(0)} 22%, ${scrim(0)} 68%, ${scrim(0.45)} 88%, ${scrim(0.96)} 100%),
                 linear-gradient(90deg, ${scrim(1)} 0%, ${scrim(1)} 42%, ${scrim(0.82)} 58%, ${scrim(0.3)} 78%, ${scrim(0.06)} 92%, ${scrim(0)} 100%)`,
          },
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* One column of copy, not two.
            The right cell held a line drawing of a counter — the photograph is that drawing's
            subject, so keeping both would have stacked an illustration of a register on top of a
            photograph of one. The copy keeps its half of the grid and the picture gets the other
            half by being underneath it rather than beside it. */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: 'minmax(0,1fr) minmax(0,1fr)' },
            columnGap: { md: 7 },
            alignItems: 'center',
            minHeight: { md: 440 },
          }}
        >
          <Box>
            <Eyebrow>{d.hero.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2, maxWidth: '13em' }}>
              {d.hero.title}
            </Typography>
            <Typography sx={{ mt: 3, color: 'var(--fg-dim)', maxWidth: '32rem', fontSize: '1.0625rem' }}>
              {d.hero.body}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
              <StartButton label={d.hero.primary} />
              <Button
                href="#plans"
                variant="outlined"
                sx={{
                  borderColor: 'var(--fg-faint)',
                  color: 'var(--fg)',
                  /* Opaque on hover, not `var(--surface)`: in dark mode that is a 4% white wash,
                     which over a photograph tints the picture instead of filling the button. */
                  '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--c-solid)' },
                }}
              >
                {d.hero.secondary}
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
