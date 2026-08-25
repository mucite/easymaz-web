import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { labelSx } from '../theme';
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
    </Section>
  );
}
