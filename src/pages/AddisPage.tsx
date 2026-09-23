import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { Contact } from '../components/Contact';
import { toneVars } from '../components/tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedVenues } from '../content/venues';
import type { Lang } from '../i18n';

/** An ordered run of statements under a heading. Two of these carry the page. */
function Steps({ label, items, note, ordered }: { label: string; items: readonly string[]; note?: string; ordered?: boolean }) {
  return (
    <Box>
      <Typography component="h2" variant="h3">
        {label}
      </Typography>
      <Box
        component={ordered ? 'ol' : 'ul'}
        sx={{
          m: 0,
          mt: 2.5,
          p: 0,
          listStyle: 'none',
          display: 'grid',
          rowGap: 2,
          counterReset: ordered ? 'step' : undefined,
        }}
      >
        {items.map((item) => (
          <Typography
            component="li"
            key={item}
            sx={{
              color: 'var(--fg-dim)',
              lineHeight: 1.7,
              pl: ordered ? 4 : 2.5,
              position: 'relative',
              counterIncrement: ordered ? 'step' : undefined,
              '&::before': ordered
                ? {
                    content: 'counter(step)',
                    position: 'absolute',
                    left: 0,
                    top: '0.1em',
                    ...labelSx({ track: '0.06em', size: '0.78rem' }),
                    color: 'var(--fg-faint)',
                  }
                : {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: '0.75em',
                    width: 10,
                    height: '1px',
                    backgroundColor: 'var(--fg-faint)',
                  },
            }}
          >
            {item}
          </Typography>
        ))}
      </Box>
      {note && (
        <Typography variant="body2" sx={{ mt: 3, color: 'var(--fg-faint)', lineHeight: 1.7 }}>
          {note}
        </Typography>
      )}
    </Box>
  );
}

/**
 * Addis Ababa, as a page.
 *
 * <p>Everything else on this site is written for Ethiopia, which is the right scope for a product
 * and the wrong one for the two searches with the most intent behind them: somebody typing "ካሽ
 * ሬጅስተር አዲስ አበባ" is not asking what a register is. They are asking whether anybody will come.
 *
 * <p>So the page is the visit, in order, and then the things that are true because we are in the
 * city rather than selling into it from somewhere else — and then, plainly, what changes when a
 * restaurant is not in Addis, because a page that implies national coverage it does not have is
 * a page that wastes a survey and a customer's afternoon.
 *
 * <p>There is one of these. A second city page exists when there is a second city where the visit
 * above happens without a footnote; until then it would be a doorway with a place name on it, and
 * Google applies that penalty to the site rather than to the page.
 */
export function AddisPage() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';

  return (
    <>
      <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '46rem' }}>
            <Eyebrow>{d.addis.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
              {d.addis.title}
            </Typography>
            <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              {d.addis.lede}
            </Typography>
          </Box>

          <Box
            sx={{
              mt: { xs: 6, md: 8 },
              display: 'grid',
              gridTemplateColumns: { md: 'repeat(2, minmax(0,1fr))' },
              columnGap: { md: 7 },
              rowGap: { xs: 6, md: 7 },
              alignItems: 'start',
            }}
          >
            <Steps label={d.addis.visitLabel} items={d.addis.visit} note={d.addis.visitNote} ordered />
            <Steps label={d.addis.localLabel} items={d.addis.local} />
          </Box>
        </Container>
      </Box>

      {/* Outside the city, said once and said plainly. It is the paragraph that stops this page
          being a claim of national coverage, and it is above the FAQ because a restaurant in Bahir
          Dar reading the visit above needs it before they read anything else. */}
      <Box sx={{ ...toneVars('tint'), py: { xs: 6, md: 9 }, borderTop: '1px solid var(--rule)' }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '40rem' }}>
            <Typography component="h2" variant="h3">
              {d.addis.outsideLabel}
            </Typography>
            <Typography sx={{ mt: 2.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
              {d.addis.outside}
            </Typography>
          </Box>
        </Container>
      </Box>

      <Box sx={{ ...toneVars('base'), py: { xs: 7, md: 10 }, borderTop: '1px solid var(--rule)' }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '40rem' }}>
            <Typography component="h2" variant="h3">
              {d.addis.faqLabel}
            </Typography>
            {d.addis.faq.map((entry) => (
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

          {/* Where a reader goes from here. The venue pages first: somebody who has just read that
              we will come to them is deciding what we are bringing, and a bar and a juice house are
              deciding two different things. */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            useFlexGap
            spacing={{ xs: 1.25, sm: 4 }}
            sx={{ mt: { xs: 6, md: 8 }, flexWrap: 'wrap', rowGap: 1.25 }}
          >
            {[
              ...publishedVenues().map((venue) => ({
                href: pathFor({ kind: 'venue', slug: venue.slug }, lang),
                label: venue.text[lang].title,
              })),
              { href: pathFor({ kind: 'pricing' }, lang), label: d.addis.priceLink },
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
        </Container>
      </Box>

      <Contact />
    </>
  );
}
