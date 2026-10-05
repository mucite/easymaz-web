import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { Contact } from '../components/Contact';
import { SetupDiagram } from '../components/SetupDiagram';
import { toneVars } from '../components/tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { publishedVenues } from '../content/venues';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

/** Heading, then a run of plain statements. Four of these carry the page. */
function List({ label, items, note }: { label: string; items: readonly string[]; note?: string }) {
  return (
    <Box>
      <Typography component="h2" variant="h3">
        {label}
      </Typography>
      <Box component="ul" sx={{ m: 0, mt: 2.5, p: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}>
        {items.map((item) => (
          <Typography
            component="li"
            key={item}
            sx={{
              color: 'var(--fg-dim)',
              lineHeight: 1.65,
              pl: 2.5,
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                top: '0.7em',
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
        <Typography variant="body2" sx={{ mt: 2.5, color: 'var(--fg-faint)' }}>
          {note}
        </Typography>
      )}
    </Box>
  );
}

/**
 * The register, as a page.
 *
 * <p>The home page argues why a restaurant should want one of these; nobody typing "ካሽ ሬጅስተር"
 * into a phone has got as far as wanting anything yet. This page answers the question underneath
 * the argument — what the thing is, what physically arrives, what each person in the shop sees,
 * what it prints, and what happens on the evening the power goes — in the order somebody deciding
 * asks for it.
 *
 * <p>It is a page of lists on purpose. A reader doing this job is checking, not reading, and a
 * list of facts is also the form anything summarising the page can quote without rewriting it.
 * Every fact on it is claimed elsewhere on this site already: nothing new is asserted here, and
 * nothing may be, because this is the page most likely to be read as a specification.
 */
export function RegisterPage() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';

  return (
    <>
      <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '46rem' }}>
            <Eyebrow>{d.register.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
              {d.register.title}
            </Typography>
            <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              {d.register.lede}
            </Typography>
          </Box>

          {/* What arrives, drawn: the same counter the price page shows, so the two pages cannot
              describe different equipment. */}
          <Box sx={{ mt: { xs: 6, md: 8 } }}>
            <SetupDiagram />
            <Typography variant="body2" sx={{ mt: 3, color: 'var(--fg-faint)', textAlign: { md: 'center' } }}>
              {d.register.arrivesNote}
            </Typography>
          </Box>

          <Box
            sx={{
              mt: { xs: 6, md: 8 },
            }}
          >
            {/* The four roles, as a name and a line each rather than as another bullet list: the
                distinction the page is making here is between people, not between facts. */}
            <Box>
              <Typography component="h2" variant="h3">
                {d.register.rolesLabel}
              </Typography>
              <Box sx={{ mt: 2.5, display: 'grid', rowGap: 2, columnGap: 4, gridTemplateColumns: { sm: 'repeat(2, minmax(0,1fr))', md: 'repeat(4, minmax(0,1fr))' } }}>
                {d.register.roles.map((role) => (
                  <Box key={role.name}>
                    <Typography
                      component="p"
                      sx={{ ...labelSx({ track: '0.12em', size: '0.72rem' }), color: 'var(--fg)' }}
                    >
                      {role.name}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, color: 'var(--fg-dim)' }}>
                      {role.body}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Typography variant="body2" sx={{ mt: 2.5, color: 'var(--fg-faint)' }}>
                {d.register.rolesNote}
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box sx={{ ...toneVars('tint'), py: { xs: 7, md: 10 }, borderTop: '1px solid var(--rule)' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { md: 'minmax(0,1fr) auto minmax(0,1fr)' },
              columnGap: { md: 6 },
              rowGap: { xs: 6, md: 0 },
              alignItems: 'center',
            }}
          >
            <List label={d.register.printsLabel} items={d.register.prints} />

            {/* The receipt, between what it prints and what it does when the line drops, because it
                is the object both sections are about. Sized by height like the one on the home
                page: it is a paper slip, and a slip is about 265px across in the hand. */}
            <Box
              sx={{
                order: { xs: 3, md: 0 },
                mx: 'auto',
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
                sx={{ display: 'block', height: { xs: 360, md: 480 }, width: 'auto', maxWidth: '100%' }}
              />
            </Box>

            <List label={d.register.outageLabel} items={d.register.outage} />
          </Box>
        </Container>
      </Box>

      <Box sx={{ ...toneVars('base'), py: { xs: 7, md: 10 }, borderTop: '1px solid var(--rule)' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { md: 'repeat(2, minmax(0,1fr))' },
              columnGap: { md: 7 },
              rowGap: { xs: 6, md: 0 },
              alignItems: 'start',
            }}
          >
            <List label={d.register.closingLabel} items={d.register.closing} />

            <Box>
              <Typography component="h2" variant="h3">
                {d.register.faqLabel}
              </Typography>
              {d.register.faq.map((entry) => (
                <Box key={entry.q} sx={{ mt: 3.5 }}>
                  <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
                    {entry.q}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)', lineHeight: 1.7 }}>
                    {entry.a}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* The same register, in the three rooms it is bought for.
              A reader who has got this far knows what arrives and is now deciding whether it fits
              a bar, a hotel or a counter — which are three different questions, and the register
              page cannot answer any of them without becoming three pages. */}
          <Box sx={{ mt: { xs: 7, md: 9 }, maxWidth: '40rem' }}>
            <Typography component="h2" variant="h3">
              {d.venues.fromRegister}
            </Typography>
            <Typography sx={{ mt: 2, color: 'var(--fg-dim)', lineHeight: 1.7 }}>
              {d.venues.fromRegisterNote}
            </Typography>
            <Box component="ul" sx={{ m: 0, mt: 3, p: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}>
              {publishedVenues().map((venue) => (
                <Box component="li" key={venue.slug}>
                  <Box
                    component="a"
                    href={pathFor({ kind: 'venue', slug: venue.slug }, lang)}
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
                    {venue.text[lang].title}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          {/* The questions this page raises and does not answer: what it costs, how that compares,
              and what the menu on it does. Each has a document of its own. */}
          <Stack direction={{ xs: 'column', sm: 'row' }} useFlexGap
            spacing={{ xs: 1.25, sm: 4 }} sx={{ mt: { xs: 6, md: 8 } }}>
            {[
              { href: pathFor({ kind: 'pricing' }, lang), label: d.register.priceLink },
              {
                href: pathFor({ kind: 'guide', slug: 'cash-register-price-ethiopia' }, lang),
                label: d.register.guideLink,
              },
              { href: pathFor({ kind: 'qr-menu' }, lang), label: d.register.menuLink },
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
