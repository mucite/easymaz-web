import { Box, Chip, Typography } from '@mui/material';
import { Section } from './Section';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

/** The kitchen display is on the higher plan; say so where it is claimed. */
const PRO_STEP = 2;

/**
 * The page's one demonstration: four steps, and the same order shown on each.
 *
 * The steps used to carry a sentence apiece — what the customer does, what the
 * kitchen sees, what the receipt prints — and the section was four claims of a
 * kind every POS website in the market makes. The panels replaced the
 * sentences rather than joining them: a step is now a label over the order's
 * own figures, so the page shows the thing once instead of asserting it and
 * then illustrating it.
 *
 * The panels are drawn from `how.demo` rather than photographed, and
 * `how.demo.note` says so. They are built out of type and rules on purpose:
 * a mock dressed up as a screenshot is the one thing here that would be a lie.
 * Swap the block for real captures when the app has them, and drop the note.
 *
 * The figures are the dictionary's business, not this component's — see the
 * note on `how.demo` for the arithmetic they have to hold to. `state` is a
 * stamp for a panel that has one; the empty string renders nothing, the same
 * convention `compliance.deadline` uses.
 */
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
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', md: 'repeat(4, minmax(0,1fr))' },
          columnGap: 3,
          rowGap: { xs: 3, md: 4 },
          alignItems: 'stretch',
        }}
      >
        {d.how.steps.map((step, i) => {
          const panel = d.how.demo.panels[i];
          return (
            <Box key={step.label} sx={{ position: 'relative', pt: 3, display: 'flex', flexDirection: 'column' }}>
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
                <Typography component="span" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg)' }}>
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

              <Box
                sx={{
                  mt: 2,
                  flexGrow: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid var(--rule)',
                  borderRadius: '4px',
                  backgroundColor: 'var(--surface)',
                  p: { xs: 1.75, md: 2 },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 1 }}>
                  <Typography component="p" sx={{ ...labelSx({ track: '0.1em', size: '0.62rem' }), color: 'var(--fg-faint)' }}>
                    {panel.caption}
                  </Typography>
                  {panel.state && (
                    <Typography component="p" sx={{ ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--accent)' }}>
                      {panel.state}
                    </Typography>
                  )}
                </Box>

                {/* Order lines in the mono the rest of the page uses for data, figure
                    right-aligned so the numbers stack the way they do on a receipt. */}
                <Box component="dl" sx={{ m: 0, mt: 1.75, display: 'grid', gap: 0.75 }}>
                  {panel.rows.map((row) => (
                    <Box
                      key={row.left}
                      sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 1.5 }}
                    >
                      <Box component="dt" sx={{ fontFamily: mono, fontSize: '0.75rem', color: 'var(--fg-dim)', minWidth: 0 }}>
                        {row.left}
                      </Box>
                      <Box
                        component="dd"
                        sx={{
                          m: 0,
                          fontFamily: mono,
                          fontSize: '0.75rem',
                          color: 'var(--fg)',
                          textAlign: 'end',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {row.right}
                      </Box>
                    </Box>
                  ))}
                </Box>

                {/* Pushed down so the four foot lines sit on one line across the row,
                    whatever number of order lines a panel carries. */}
                <Box sx={{ flexGrow: 1, minHeight: 14 }} />
                <Typography
                  component="p"
                  sx={{
                    mt: 1.5,
                    pt: 1.25,
                    borderTop: '1px solid var(--rule)',
                    ...labelSx({ track: '0.01em', size: '0.75rem', caps: false, weight: 500 }),
                    color: 'var(--fg)',
                  }}
                >
                  {panel.foot}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>

      <Typography component="p" sx={{ mt: 2, ...labelSx({ track: '0.01em', size: '0.75rem', caps: false }), color: 'var(--fg-faint)' }}>
        {d.how.demo.note}
      </Typography>
    </Section>
  );
}
