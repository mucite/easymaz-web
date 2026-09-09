import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';

/**
 * The other half of the headline: every birr counted.
 *
 * It stands where the outage section used to. That one argued the till keeps working without
 * internet, which is true and which sells nothing — a notebook works without internet too. This
 * one names what an owner cannot get from a notebook, and every figure in the rail below is one
 * the report genuinely returns rather than one that sounded good in a meeting.
 *
 * No coloured markers here. The page's three accents mean three specific states — on the machine,
 * waiting to register, reached the Tax Authority — and borrowing one of them to decorate a report
 * would say something untrue about where the numbers live.
 */
export function Reports() {
  const d = useDict();

  return (
    <Section id="reports" eyebrow={d.reports.eyebrow} title={d.reports.title} lede={d.reports.body}>
      {/* Two columns, not four.
          Across a 1200px container four cells are 280px each, which put "Every order carries its
          payment" onto two lines and left every claim as a narrow slab of small type with 24px of
          padding around it — four of them in a row reading as one dense band. At two columns each
          claim gets a measure it can be read at, the headings set on one line, and the padding can
          be generous enough for the rules to feel like a table rather than a cage. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
          borderTop: '1px solid var(--rule)',
        }}
      >
        {d.reports.items.map((item, i) => (
          <Box
            key={item.title}
            sx={{
              p: { xs: 3, md: 4 },
              pl: { md: i % 2 === 1 ? 4 : 0 },
              borderBottom: '1px solid var(--rule)',
              borderRight: { md: i % 2 === 0 ? '1px solid var(--rule)' : 'none' },
            }}
          >
            <Typography variant="h4" sx={{ color: 'var(--fg)' }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)', maxWidth: '30rem' }}>
              {item.body}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* The report's own line items, set in the mono the rest of the page uses for data. Naming
          them is the specificity the section is made of: "detailed reports" is what every POS on
          the market claims, and "collection rate" is not. */}
      <Box sx={{ mt: { xs: 6, md: 9 } }}>
        <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
          {d.reports.metricsLabel}
        </Typography>
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            mt: 2,
            p: 0,
            display: 'grid',
            // Six of them, so three columns come out as two even rows. At four they wrapped to a
            // row of four and a row of two, which reads as a list that ran out rather than as a
            // set — and the two orphans sat under the longest cells.
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', md: 'repeat(3, minmax(0,1fr))' },
            columnGap: { xs: 2, md: 4 },
            rowGap: { xs: 1.25, md: 1.75 },
          }}
        >
          {d.reports.metrics.map((metric) => (
            <Box
              component="li"
              key={metric}
              sx={{
                ...labelSx({ track: '0.01em', size: '0.8125rem', caps: false }),
                color: 'var(--fg-dim)',
                // The 2px rule each of these carried was six more vertical lines in a section that
                // already has a ruled grid above it and a ruled strip below. The list is short
                // phrases in mono; it does not need marking as well as spacing.
                py: 0.25,
              }}
            >
              {metric}
            </Box>
          ))}
        </Box>
      </Box>

      {/* No capture here, deliberately.
          This section used to show the Orders and Payments screen — the same screen the hero shows,
          on the same page, a few sections apart. Two views of one screen is not two pieces of
          evidence; it reads as a page that ran out of things to show. There are five captures and
          the product has five screens, so the honest fix is for each to appear once: this one lives
          in the hero, where it is above the fold and doing the most work.
          What is left here carries the section on its own — four claims, the list of what the
          report prints, and the drawer variance below, which is the one figure on the page that is
          a comparison rather than a total. */}

      {/* The close.
          The metrics rail above lists figures a report can print; this is the one an owner cannot
          get any other way, because it is the only number on the page that is a comparison rather
          than a total — what the sales say should be in the drawer against what is in it. It is
          set apart rather than added to the rail for that reason.
          Neutral, like the rest of the section: no accent on the variance. The strip is figures,
          and a red number would be the page telling an owner that 180 birr short is an emergency
          when only they know whether it is. */}
      <Box
        sx={{
          mt: { xs: 6, md: 9 },
          pt: { xs: 4, md: 5.5 },
          borderTop: '2px solid var(--rule)',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1fr) minmax(0,1fr)' },
          gap: { xs: 3, md: 6 },
          alignItems: 'start',
        }}
      >
        <Box>
          <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
            {d.reports.closeLabel}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)', lineHeight: 1.65, maxWidth: '32rem' }}>
            {d.reports.close}
          </Typography>
        </Box>

        {/* Three figures, and the third is the difference between the first two — which is why the
            example values in the dictionary have to keep subtracting correctly. */}
        <Box>
          <Typography component="p" sx={{ ...labelSx({ track: '0.1em', size: '0.62rem' }), color: 'var(--fg-faint)' }}>
            {d.reports.closeExample}
          </Typography>
          <Box
            component="dl"
            sx={{
              m: 0,
              mt: 1.5,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0,1fr))' },
              borderTop: '1px solid var(--rule)',
              borderBottom: '1px solid var(--rule)',
            }}
          >
            {d.reports.closeRows.map((row, i) => (
              <Box
                key={row.label}
                sx={{
                  py: { xs: 1.75, sm: 2.25 },
                  pl: { sm: i === 0 ? 0 : 2.5 },
                  borderTop: { xs: i === 0 ? 'none' : '1px solid var(--rule)', sm: 'none' },
                  borderLeft: { sm: i === 0 ? 'none' : '1px solid var(--rule)' },
                }}
              >
                <Box component="dd" sx={{ m: 0, fontFamily: mono, fontSize: '1.0625rem', color: 'var(--fg)' }}>
                  {row.value}
                </Box>
                <Box component="dt" sx={{ mt: 0.4, ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--fg-faint)' }}>
                  {row.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
