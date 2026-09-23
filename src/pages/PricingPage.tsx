import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { Plans } from '../components/Plans';
import { Contact } from '../components/Contact';
import { toneVars } from '../components/tone';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import { guideBySlug } from '../content/guides';
import type { Lang } from '../i18n';

/**
 * The price, at its own address.
 *
 * <p>Why it exists: the home page's pricing section cannot rank. An anchor is not a document —
 * `/#plans` is the home page, whose headline is about counting birr, competing for a query about
 * money it never says out loud. Meanwhile the one thing every restaurant searches before it
 * searches anything else is what the machine costs, and half a dozen vendors in Addis answer that
 * question on a page of their own while this site answered it in a section two thirds of the way
 * down a brochure.
 *
 * <p>What keeps it from being the same page twice: the cards and the three notes are the section
 * verbatim, because a price that is phrased differently in two places is a price a reader stops
 * believing — but the table and the four questions exist only here. The table is the whole
 * commercial offer as five rows, which is the form a person scanning for a number wants and the
 * form a model quoting the page can lift without paraphrasing it. The questions are the four a
 * caller asks, answered in the same words the schema on this page answers them in.
 */
export function PricingPage() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const accreditation = guideBySlug('accredited-sales-register-supplier');
  // The market-level question this page, being one vendor's list, cannot answer on its own.
  const comparing = guideBySlug('cash-register-price-ethiopia');

  return (
    <>
      <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 8 }, pb: { xs: 2, md: 3 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: '46rem' }}>
            <Eyebrow>{d.pricing.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
              {d.pricing.title}
            </Typography>
            {/* The figures, in the first paragraph. A page about money that makes a reader scroll
                for the number is a page they leave to find one that does not. */}
            <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              {d.pricing.lede}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* The two packages, before the support cards: which one a restaurant is decides the rest. */}
      <Box sx={{ ...toneVars('base'), pb: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography component="h2" variant="h3">
            {d.pricing.packagesLabel}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3, md: 4 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
              gap: { xs: 2.5, md: 3 },
            }}
          >
            {d.pricing.packages.map((pkg, i) => (
              <Stack
                key={pkg.name}
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  border: '1px solid var(--rule)',
                  borderTop: i === 0 ? '2px solid var(--accent)' : '1px solid var(--rule)',
                  borderRadius: '4px',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                  <Typography component="h3" sx={{ ...labelSx({ track: '0.16em', size: '0.78rem' }), color: 'var(--fg)' }}>
                    {pkg.name}
                  </Typography>
                  {i === 0 && (
                    <Typography component="span" sx={{ ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--accent)' }}>
                      {d.pricing.packagesRecommended}
                    </Typography>
                  )}
                </Stack>
                <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
                  {pkg.forWho}
                </Typography>
                <Typography
                  component="p"
                  sx={{ mt: 2.5, fontFamily: (th) => th.typography.h1.fontFamily, fontWeight: 700, fontSize: '2rem', lineHeight: 1, color: 'var(--fg)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {pkg.price}
                </Typography>
                <Typography component="p" sx={{ mt: 0.75, ...labelSx({ track: '0.08em', size: '0.66rem' }), color: 'var(--fg-faint)' }}>
                  {pkg.priceNote}
                </Typography>
                {[
                  { label: d.pricing.packagesWeLabel, lines: pkg.we },
                  { label: d.pricing.packagesYouLabel, lines: pkg.you },
                  { label: d.pricing.packagesPayLabel, lines: pkg.pay },
                ].map((group) => (
                  <Box key={group.label} sx={{ mt: 2.5, pt: 2, borderTop: '1px solid var(--rule)' }}>
                    <Typography component="p" sx={{ ...labelSx({ track: '0.12em', size: '0.66rem' }), color: 'var(--fg-faint)' }}>
                      {group.label}
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1, p: 0, display: 'grid', rowGap: 0.75 }}>
                      {group.lines.map((line) => (
                        <Typography key={line} component="li" variant="body2" sx={{ color: 'var(--fg-dim)', lineHeight: 1.5 }}>
                          {line}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                ))}
              </Stack>
            ))}
          </Box>
          <Typography variant="body2" sx={{ mt: 2.5, color: 'var(--fg-faint)' }}>
            {d.pricing.packagesSpec}
          </Typography>
        </Container>
      </Box>

      <Plans onPricingPage />

      <Box sx={{ ...toneVars('base'), py: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg">
          <Typography component="h2" variant="h3" sx={{ maxWidth: '34rem' }}>
            {d.pricing.tableLabel}
          </Typography>

          {/* A real table, not a grid of divs dressed as one.
              Rows and cells are what a screen reader announces as a table and what anything reading
              the page parses as one; the same five facts in styled boxes are five paragraphs to
              everything that is not a pair of eyes. It scrolls sideways on a phone rather than
              wrapping, because a price broken across two lines is a price misread. */}
          <Box sx={{ mt: { xs: 3, md: 4 }, overflowX: 'auto' }}>
            <Box
              component="table"
              sx={{
                width: '100%',
                minWidth: 640,
                borderCollapse: 'collapse',
                textAlign: 'start',
              }}
            >
              <Box component="thead">
                <Box component="tr">
                  {[d.pricing.tableHead.item, d.pricing.tableHead.price, d.pricing.tableHead.note].map(
                    (head) => (
                      <Box
                        component="th"
                        key={head}
                        scope="col"
                        sx={{
                          ...labelSx({ track: '0.14em' }),
                          color: 'var(--fg-faint)',
                          textAlign: 'start',
                          verticalAlign: 'bottom',
                          pb: 1.5,
                          borderBottom: '2px solid var(--rule)',
                        }}
                      >
                        {head}
                      </Box>
                    ),
                  )}
                </Box>
              </Box>
              <Box component="tbody">
                {d.pricing.rows.map((row) => (
                  <Box component="tr" key={row.item}>
                    <Box
                      component="th"
                      scope="row"
                      sx={{
                        textAlign: 'start',
                        verticalAlign: 'top',
                        fontWeight: 500,
                        color: 'var(--fg)',
                        py: 2.25,
                        pr: 3,
                        width: '30%',
                        borderBottom: '1px solid var(--rule)',
                      }}
                    >
                      {row.item}
                    </Box>
                    {/* Tabular figures and the mono face: this is a column of money, and money in
                        a column has to line up on the comma. */}
                    <Box
                      component="td"
                      sx={{
                        verticalAlign: 'top',
                        fontFamily: mono,
                        fontVariantNumeric: 'tabular-nums',
                        whiteSpace: 'nowrap',
                        color: 'var(--fg)',
                        py: 2.25,
                        pr: 3,
                        borderBottom: '1px solid var(--rule)',
                      }}
                    >
                      {row.price}
                    </Box>
                    <Box
                      component="td"
                      sx={{
                        verticalAlign: 'top',
                        color: 'var(--fg-dim)',
                        lineHeight: 1.6,
                        py: 2.25,
                        borderBottom: '1px solid var(--rule)',
                      }}
                    >
                      {row.note}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          <Typography variant="body2" sx={{ mt: 2.5, color: 'var(--fg-faint)', maxWidth: '34rem' }}>
            {d.plans.vatNote}
          </Typography>

          {/* The four questions. Headings rather than a disclosure widget: an answer hidden behind
              a click is an answer a crawler reads and a reader does not. */}
          <Box sx={{ mt: { xs: 7, md: 10 }, maxWidth: '40rem' }}>
            <Typography component="h2" variant="h3">
              {d.pricing.faqLabel}
            </Typography>
            <Box sx={{ mt: { xs: 3, md: 4 } }}>
              {d.pricing.faq.map((entry) => (
                <Box key={entry.q} sx={{ mt: 4, '&:first-of-type': { mt: 0 } }}>
                  <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
                    {entry.q}
                  </Typography>
                  <Typography sx={{ mt: 1.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
                    {entry.a}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
          {/* What a reader who has read the price asks next: what the money buys, and whether the
              supplier is one the Authority will accept. Both are documents, and until now the only
              way to reach them from here was the footer — which is where a link goes to be
              ignored, by a reader and by a crawler rationing its attention on a new domain. */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 1.25, sm: 4 }}
            sx={{ mt: { xs: 6, md: 8 }, flexWrap: 'wrap', rowGap: 1.25 }}
          >
            {[
              { href: pathFor({ kind: 'register' }, lang), label: d.register.fromHome },
              { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.fromHome },
              ...(comparing
                ? [
                    {
                      href: pathFor({ kind: 'guide', slug: comparing.slug }, lang),
                      label: comparing.text[lang].title,
                    },
                  ]
                : []),
              ...(accreditation
                ? [
                    {
                      href: pathFor({ kind: 'guide', slug: accreditation.slug }, lang),
                      label: accreditation.text[lang].title,
                    },
                  ]
                : []),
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

      {/* The callback form, because this is the page somebody is on when they decide. Sending them
          back to the home page to find it would be asking a buyer to go and look for the till. */}
      <Contact />
    </>
  );
}
