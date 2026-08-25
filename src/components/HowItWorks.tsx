import { Box, Chip, Typography } from '@mui/material';
import { Section } from './Section';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

/** The kitchen display is on the higher plan; say so where it is claimed. */
const PRO_STEP = 2;

export function HowItWorks() {
  const d = useDict();

  return (
    <Section id="how" tone="tint" eyebrow={d.how.eyebrow} title={d.how.title} lede={d.how.body}>
      {/* Numbered because an order genuinely is a sequence: the number is the
          position in the order's life, not a decoration. The rail is the tape
          the order travels along. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(4, minmax(0,1fr))' },
          columnGap: 3,
          rowGap: 4,
        }}
      >
        {d.how.steps.map((step, i) => (
          <Box key={step.label} sx={{ position: 'relative', pt: 3.5 }}>
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: { xs: 0, md: -24 },
                height: '1px',
                backgroundColor: 'var(--rule)',
              }}
            />
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                top: -3,
                left: 0,
                width: 7,
                height: 7,
                backgroundColor: i === 0 ? tokens.accent : 'var(--fg-faint)',
              }}
            />
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.25, flexWrap: 'wrap' }}>
              <Typography component="span" sx={{ fontFamily: mono, fontSize: '0.72rem', color: 'var(--fg-faint)' }}>
                {String(i + 1).padStart(2, '0')}
              </Typography>
              <Typography
                component="span"
                sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg)' }}
              >
                {step.label}
              </Typography>
              {i === PRO_STEP && (
                <Chip
                  label={d.plans.proOnly}
                  size="small"
                  sx={{
                    height: 19,
                    borderRadius: '2px',
                    ...labelSx({ track: '0.06em', size: '0.6rem', caps: false }),
                    backgroundColor: 'transparent',
                    border: '1px solid var(--rule)',
                    color: 'var(--fg-faint)',
                  }}
                />
              )}
            </Box>
            <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)' }}>
              {step.body}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
