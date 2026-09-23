import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { Contact } from '../components/Contact';
import { toneVars } from '../components/tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

/**
 * The QR menu, as its own document.
 *
 * <p>Why it exists: this is the most searched thing the product does, and the part of it a dozen
 * Ethiopian companies give away. They all have a page for the query and Easymaz had a step label.
 *
 * <p>Why it does not read like theirs: it does not argue that this menu is better. It shows what
 * the menu is attached to — an order that prints in the kitchen and a sale that lands on the
 * register with the identifiers on the receipt — and then links the guide that draws the
 * distinction rather than restating it. A free menu product cannot follow the reader past the
 * second section of this page, which is the whole point of the page.
 *
 * <p>The captures earn their place here. `menu-*` and `order-*` were shot for the home page, cut
 * from it when it dropped to one capture, and have been sitting in `public/shots/` unused since:
 * they are the two screens this page is about, in both languages, of a real order.
 */
export function QrMenuPage() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';

  /** The phone captures are 828 x 1720 — a screen, not a page, so they are sized by height. */
  const phoneShot = {
    width: 828,
    height: 1720,
    sx: {
      display: 'block',
      height: { xs: 380, md: 520 },
      width: 'auto',
      maxWidth: '100%',
      borderRadius: '4px',
      border: '1px solid var(--rule)',
      backgroundColor: 'var(--mat)',
      padding: 'var(--mat-pad)',
    },
  } as const;

  return (
    <>
      <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '46rem' }}>
            <Eyebrow>{d.qrMenu.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
              {d.qrMenu.title}
            </Typography>
            <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              {d.qrMenu.lede}
            </Typography>
          </Box>

          {/* The three phone screens, side by side: what a diner reads, what they send, and the
              receipt they get back. Three fill the row that two left half empty. */}
          <Box sx={{ mt: { xs: 5, md: 7 } }}>
            <Typography component="h2" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
              {d.qrMenu.shotsLabel}
            </Typography>
            <Stack
              direction="row"
              spacing={{ xs: 2, md: 4 }}
              sx={{ mt: 2.5, overflowX: 'auto', pb: 1, alignItems: 'flex-start' }}
            >
              {[
                { src: `/shots/menu-${lang}.webp`, alt: d.qrMenu.menuAlt, width: phoneShot.width, height: phoneShot.height },
                { src: `/shots/order-${lang}.webp`, alt: d.qrMenu.orderAlt, width: phoneShot.width, height: phoneShot.height },
                { src: `/shots/receipt-${lang}.webp`, alt: d.qrMenu.receiptAlt, width: 600, height: 1184 },
              ].map((shot) => (
                <Box
                  key={shot.src}
                  component="img"
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  sx={phoneShot.sx}
                />
              ))}
            </Stack>
            <Typography
              component="p"
              sx={{ mt: 2, ...labelSx({ track: '0.06em', size: '0.68rem', caps: false }), color: 'var(--fg-faint)' }}
            >
              {d.qrMenu.shotsNote}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* The two halves of the journey, as two lists rather than as prose: a reader on this page is
          working out whether the thing fits their dining room, which is a checking job. */}
      <Box sx={{ ...toneVars('tint'), py: { xs: 7, md: 10 }, borderTop: '1px solid var(--rule)' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { md: 'repeat(2, minmax(0,1fr))' },
              columnGap: { md: 7 },
              rowGap: { xs: 5, md: 0 },
            }}
          >
            {[
              { label: d.qrMenu.dinerLabel, items: d.qrMenu.diner },
              { label: d.qrMenu.kitchenLabel, items: d.qrMenu.kitchen },
            ].map((column) => (
              <Box key={column.label}>
                <Typography component="h2" variant="h3">
                  {column.label}
                </Typography>
                <Box
                  component="ol"
                  sx={{ m: 0, mt: 2.5, p: 0, listStyle: 'none', display: 'grid', rowGap: 1.75 }}
                >
                  {column.items.map((item, i) => (
                    <Box
                      component="li"
                      key={item}
                      sx={{ display: 'grid', gridTemplateColumns: '2rem minmax(0,1fr)', gap: 1 }}
                    >
                      <Typography
                        component="span"
                        sx={{ ...labelSx({ track: '0.1em', size: '0.7rem' }), color: 'var(--accent)', mt: '4px' }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </Typography>
                      <Typography sx={{ color: 'var(--fg-dim)', lineHeight: 1.65 }}>{item}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>

          {/* The kitchen board, under the column that describes it. Landscape, so it sits full
              width of the reading measure rather than beside the phones above. */}
          <Box
            component="img"
            src={`/shots/kitchen-${lang}.webp`}
            alt={d.qrMenu.kitchenAlt}
            width={1600}
            height={1003}
            loading="lazy"
            decoding="async"
            sx={{
              display: 'block',
              mt: { xs: 5, md: 7 },
              width: '100%',
              maxWidth: 860,
              height: 'auto',
              borderRadius: '4px',
              border: '1px solid var(--rule)',
              backgroundColor: 'var(--mat)',
              padding: 'var(--mat-pad)',
            }}
          />
        </Container>
      </Box>

      <Box sx={{ ...toneVars('base'), py: { xs: 7, md: 10 }, borderTop: '1px solid var(--rule)' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { md: 'repeat(2, minmax(0,1fr))' },
              columnGap: { md: 7 },
              rowGap: { xs: 5, md: 0 },
            }}
          >
            <Box>
              <Typography component="h2" variant="h3">
                {d.qrMenu.photoLabel}
              </Typography>
              <Typography sx={{ mt: 2.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
                {d.qrMenu.photoBody}
              </Typography>
            </Box>

            {/* The distinction, and the link out to the argument for it. This is the section a free
                menu product cannot write, so it is the one that has to be on the page. */}
            <Box>
              <Typography component="h2" variant="h3">
                {d.qrMenu.notLabel}
              </Typography>
              <Typography sx={{ mt: 2.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
                {d.qrMenu.notBody}
              </Typography>
              <Stack sx={{ mt: 2.5, alignItems: 'flex-start' }} spacing={1.25}>
                {[
                  {
                    href: pathFor({ kind: 'guide', slug: 'qr-menu-is-not-a-sales-register' }, lang),
                    label: d.qrMenu.notLink,
                  },
                  { href: pathFor({ kind: 'pricing' }, lang), label: d.qrMenu.priceLink },
                ].map((link) => (
                  <Box
                    key={link.href}
                    component="a"
                    href={link.href}
                    sx={{
                      fontWeight: 500,
                      color: 'var(--accent)',
                      textDecoration: 'underline',
                      textDecorationThickness: '1px',
                      textUnderlineOffset: '4px',
                      textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
                      transition: 'text-decoration-color 120ms',
                      '&:hover': { textDecorationColor: 'currentColor' },
                    }}
                  >
                    {link.label}
                  </Box>
                ))}
              </Stack>
            </Box>
          </Box>

          <Box sx={{ mt: { xs: 7, md: 10 }, maxWidth: '40rem' }}>
            <Typography component="h2" variant="h3">
              {d.qrMenu.faqLabel}
            </Typography>
            {d.qrMenu.faq.map((entry) => (
              <Box key={entry.q} sx={{ mt: 4 }}>
                <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
                  {entry.q}
                </Typography>
                <Typography sx={{ mt: 1.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
                  {entry.a}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Contact />
    </>
  );
}
