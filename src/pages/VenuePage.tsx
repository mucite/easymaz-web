import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { Prose } from '../components/Prose';
import { Contact } from '../components/Contact';
import { toneVars } from '../components/tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedVenues, type Venue } from '../content/venues';
import type { Lang } from '../i18n';

/**
 * One venue, argued the way a guide is and closed the way a product page is.
 *
 * <p>A reader arriving here searched for their own room — "bar POS", "ሆቴል ካሽ ሬጅስተር" — so the page
 * opens on the room and not on the product, runs as prose because the argument is an argument
 * rather than a specification, and ends where the register page and the price are. The sibling
 * venues sit above that, which is what stops each of these being a page with one way out.
 *
 * <p>The FAQ is rendered here and carried into the graph by entry-server.tsx from the same list.
 * Neither exists without the other: a question in the markup that a reader cannot find on the page
 * is the one kind of structured data Google withdraws a result over.
 */
export function VenuePage({ venue }: { venue: Venue }) {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const text = venue.text[lang];
  const others = publishedVenues().filter((v) => v.slug !== venue.slug);

  return (
    <>
      <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 8 }, pb: { xs: 8, md: 11 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '46rem' }}>
            <Eyebrow>{d.venues.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
              {text.title}
            </Typography>
            <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              {text.standfirst}
            </Typography>
          </Box>

          <Prose blocks={text.blocks} />

          <Box sx={{ mt: { xs: 7, md: 9 }, maxWidth: '40rem' }}>
            <Typography component="h2" variant="h3">
              {d.venues.faqLabel}
            </Typography>
            {text.faq.map((entry) => (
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

          {/* The other rooms, then the two documents this page raises and does not answer. A venue
              page that ranks and then offers one way out — back to the home page — has sent a
              reader who was ready to buy to the top of the argument they had already finished. */}
          {others.length > 0 && (
            <Box sx={{ mt: { xs: 6, md: 8 }, maxWidth: '34rem' }}>
              <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
                {d.venues.otherLabel}
              </Typography>
              <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}>
                {others.map((other) => (
                  <Box component="li" key={other.slug}>
                    <Box
                      component="a"
                      href={pathFor({ kind: 'venue', slug: other.slug }, lang)}
                      sx={{
                        color: 'var(--fg)',
                        fontWeight: 500,
                        textDecoration: 'underline',
                        textDecorationThickness: '1px',
                        textUnderlineOffset: '4px',
                        textDecorationColor: 'var(--rule)',
                        transition: 'text-decoration-color 120ms',
                        '&:hover': { textDecorationColor: 'currentColor' },
                      }}
                    >
                      {other.text[lang].title}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            useFlexGap
            spacing={{ xs: 1.25, sm: 4 }}
            sx={{ mt: { xs: 5, md: 7 }, flexWrap: 'wrap', rowGap: 1.25 }}
          >
            {[
              { href: pathFor({ kind: 'register' }, lang), label: d.venues.registerLink },
              { href: pathFor({ kind: 'pricing' }, lang), label: d.venues.priceLink },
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
