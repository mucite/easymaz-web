import { Box, Container, Typography } from '@mui/material';
import { Eyebrow } from '../components/Section';
import { Plans } from '../components/Plans';
import { Contact } from '../components/Contact';
import { toneVars } from '../components/tone';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';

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
        </Container>
      </Box>

      {/* The callback form, because this is the page somebody is on when they decide. Sending them
          back to the home page to find it would be asking a buyer to go and look for the till. */}
      <Contact />
    </>
  );
}
