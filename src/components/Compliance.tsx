import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { labelSx, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

/**
 * The strongest card in the deck, so it argues rather than reassures.
 *
 * It is also short on purpose. An owner reads the headline and one line, then
 * skims the three facts — so that is all there is: headline, one sentence of
 * context, three one-line facts, and the question to put to any other vendor.
 * The last block is the only competitive claim on the page and it is phrased as
 * a question, because what a rival product does during an outage is not ours to
 * assert.
 *
 * The three markers reuse the page's colour code in order — green happens on
 * the box, amber is held on the box, blue has reached the Tax Authority — so
 * the section reads as the same state machine as the outage story.
 */
const MARKERS = ['var(--local)', tokens.queue, tokens.signal] as const;

export function Compliance() {
  const d = useDict();
  const { t } = useTranslation();

  // A real enforcement date or fine is the sharpest line this section could
  // carry, so there is a slot for each. Neither is invented, and while both are
  // empty nothing renders here at all — the sentences that used to stand in for
  // them only said the lede again, which is exactly the padding this section
  // was cut to remove.
  const stake: string[] = [];
  if (d.compliance.deadline) {
    stake.push(t('compliance.deadlineLine', { deadline: d.compliance.deadline }));
  }
  if (d.compliance.penalty) {
    stake.push(t('compliance.penaltyLine', { penalty: d.compliance.penalty }));
  }

  return (
    <Section
      id="compliance"
      tone="ink"
      eyebrow={d.compliance.eyebrow}
      title={d.compliance.title}
      lede={d.compliance.lede}
      wide
    >
      <Stack spacing={{ xs: 4, md: 5.5 }}>
        {/* Only ever rendered once a real figure exists. No accent colour:
            exposure is not one of the three states, and borrowing amber for it
            would break the code. */}
        {stake.length > 0 && (
          <Box
            sx={{
              borderLeft: '2px solid var(--fg-faint)',
              pl: { xs: 2.5, md: 3.5 },
              maxWidth: '42rem',
            }}
          >
            {stake.map((line, i) => (
              <Typography
                key={line}
                sx={{ mt: i === 0 ? 0 : 1.5, color: 'var(--fg)', fontSize: '1.125rem', lineHeight: 1.55 }}
              >
                {line}
              </Typography>
            ))}
          </Box>
        )}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0,1fr))' },
            gap: 0,
            borderTop: '1px solid var(--rule)',
          }}
        >
          {d.compliance.facts.map((fact, i) => (
            <Box
              key={fact.title}
              sx={{
                p: { xs: 2.5, md: 3 },
                borderBottom: '1px solid var(--rule)',
                borderRight: { md: '1px solid var(--rule)' },
                '&:last-of-type': { borderRight: 'none' },
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -1,
                  left: 0,
                  width: 34,
                  height: 2,
                  backgroundColor: MARKERS[i] ?? 'var(--fg-faint)',
                },
              }}
            >
              <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
                {fact.title}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
                {fact.body}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* The qualification, stated before a competitor states it for us. Quieter than the wedge
            below — a note, not a claim — but above it, because a buyer should meet it here rather
            than after signing. */}
        <Box sx={{ maxWidth: '46rem', borderLeft: '2px solid var(--rule)', pl: { xs: 2, md: 3 } }}>
          <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
            {d.compliance.timingLabel}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)', lineHeight: 1.7 }}>
            {d.compliance.timing}
          </Typography>
        </Box>

        {/* The wedge. A question to ask any vendor, not a claim about one. */}
        <Box
          sx={{
            border: '1px solid var(--rule)',
            borderRadius: '4px',
            p: { xs: 2.5, md: 3.5 },
            backgroundColor: 'var(--surface)',
            maxWidth: '46rem',
          }}
        >
          <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
            {d.compliance.askLabel}
          </Typography>
          <Typography sx={{ mt: 1.5, color: 'var(--fg)', fontSize: '1.0625rem', lineHeight: 1.6 }}>
            {d.compliance.ask}
          </Typography>
        </Box>
      </Stack>
    </Section>
  );
}
