import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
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
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith('am') ? 'am' : 'en';

  return (
    <Section id="reports" eyebrow={d.reports.eyebrow} title={d.reports.title} lede={d.reports.body}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', lg: 'repeat(4, minmax(0,1fr))' },
          borderTop: '1px solid var(--rule)',
        }}
      >
        {d.reports.items.map((item) => (
          <Box
            key={item.title}
            sx={{
              p: { xs: 2.5, md: 3 },
              borderBottom: '1px solid var(--rule)',
              borderRight: { lg: '1px solid var(--rule)' },
              '&:last-of-type': { borderRight: 'none' },
            }}
          >
            <Typography variant="h4" sx={{ color: 'var(--fg)' }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
              {item.body}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* The report's own line items, set in the mono the rest of the page uses for data. Naming
          them is the specificity the section is made of: "detailed reports" is what every POS on
          the market claims, and "collection rate" is not. */}
      <Box sx={{ mt: { xs: 4, md: 5 } }}>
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
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', lg: 'repeat(4, minmax(0,1fr))' },
            gap: { xs: 1, md: 1.25 },
          }}
        >
          {d.reports.metrics.map((metric) => (
            <Box
              component="li"
              key={metric}
              sx={{
                ...labelSx({ track: '0.01em', size: '0.8125rem', caps: false }),
                color: 'var(--fg-dim)',
                borderLeft: '2px solid var(--rule)',
                pl: 1.5,
                py: 0.25,
              }}
            >
              {metric}
            </Box>
          ))}
        </Box>
      </Box>

      {/* The register with a day on it, because this section's claims are all things a screen
          either shows or does not: a payment state per order, what was tendered, what change was
          given, what the takings come to. Captured from the product, in the reader's language —
          see the note on `how.shots`. */}
      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          minWidth: 0,
          border: '1px solid var(--rule)',
          borderRadius: '4px',
          backgroundColor: 'var(--mat)',
          padding: 'var(--mat-pad)',
          overflow: 'hidden',
          // A 1500px window shrunk into 390 is a thumbnail, and the figures on it are
          // the whole reason it is here. On a phone it keeps a readable width and
          // scrolls inside its frame instead.
          overflowX: { xs: 'auto', md: 'hidden' },
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <Box
          component="img"
          src={`/shots/register-${lang}.webp`}
          alt={d.reports.shotAlt}
          loading="lazy"
          decoding="async"
          sx={{ display: 'block', width: '100%', height: 'auto', minWidth: { xs: 900, md: 0 } }}
        />
      </Box>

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
          mt: { xs: 5, md: 7 },
          pt: { xs: 3.5, md: 4.5 },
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
