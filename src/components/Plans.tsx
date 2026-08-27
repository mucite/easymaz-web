import { Box, Button, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { askForCallback } from './callbackChannel';
import { Section } from './Section';
import { CheckIcon } from './Icons';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';

export function Plans() {
  const { t } = useTranslation();
  const d = useDict();
  // The plan most restaurants take, which is the first one. It used to be index 1 because there were
  // three tiers and the middle one was the recommendation; with two, index 1 is Enterprise, and
  // badging a chain plan "most restaurants" is both wrong and the opposite of the advice.
  const featured = 0;

  return (
    <Section id="plans" eyebrow={d.plans.eyebrow} title={d.plans.title} lede={d.plans.body}>
      {/* Columns from however many plans there are, not a hardcoded three. With a tier withdrawn the
          fixed grid left an empty third column and the two cards stretched to fill two thirds of the
          row, which reads as a page with something missing from it. Capped and centred so two cards
          are the width two cards should be. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: `repeat(${d.plans.items.length}, minmax(0,1fr))`,
          },
          maxWidth: { md: d.plans.items.length < 3 ? 760 : 'none' },
          mx: { md: 'auto' },
          gap: { xs: 2.5, md: 0 },
          border: { md: '1px solid var(--rule)' },
          borderRadius: { md: '5px' },
          overflow: 'hidden',
        }}
      >
        {d.plans.items.map((plan, i) => {
          const isFeatured = i === featured;
          return (
            <Stack
              key={plan.name}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                border: { xs: '1px solid var(--rule)', md: 'none' },
                borderRadius: { xs: '4px', md: 0 },
                borderLeft: { md: i === 0 ? 'none' : '1px solid var(--rule)' },
                backgroundColor: isFeatured ? 'var(--surface)' : 'transparent',
                position: 'relative',
                ...(isFeatured && {
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    backgroundColor: tokens.accent,
                  },
                }),
              }}
            >
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', minHeight: 22, gap: 1 }}>
                <Typography component="h3" sx={{ ...labelSx({ track: '0.16em', size: '0.78rem' }), color: 'var(--fg)' }}>
                  {plan.name}
                </Typography>
                {isFeatured && (
                  <Typography component="span" sx={{ ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--accent)' }}>
                    {d.plans.popular}
                  </Typography>
                )}
              </Stack>

              <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)', minHeight: { md: 44 } }}>
                {plan.forWho}
              </Typography>

              <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', mt: 3 }}>
                <Typography
                  component="span"
                  sx={{ fontFamily: (th) => th.typography.h1.fontFamily, fontWeight: 700, fontSize: '2.5rem', letterSpacing: '-0.02em', lineHeight: 1, color: 'var(--fg)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {plan.price}
                </Typography>
                <Typography component="span" sx={{ fontFamily: mono, fontSize: '0.8rem', color: 'var(--fg-dim)' }}>
                  {d.plans.currency}
                </Typography>
              </Stack>
              {/* Enterprise is charged for each branch, so the rate has to say so beside itself.
                  A per-location rate read as a whole bill is out by the number of branches, which
                  is the one number a chain is here to work out. */}
              <Typography component="p" sx={{ mt: 0.75, ...labelSx({ track: '0.1em', size: '0.7rem' }), color: 'var(--fg-faint)' }}>
                {plan.perLocation ? d.plans.perMonthPerLocation : d.plans.perMonth}
              </Typography>

              {/* Limits are the number a restaurant actually checks first. */}
              <Stack direction="row" sx={{ mt: 3, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
                {[
                  { value: plan.users, label: d.plans.limitUsers },
                  { value: plan.tables, label: d.plans.limitTables },
                ].map((limit, k) => (
                  <Box
                    key={limit.label}
                    sx={{ flex: 1, py: 1.5, borderLeft: k === 1 ? '1px solid var(--rule)' : 'none', pl: k === 1 ? 2 : 0 }}
                  >
                    <Typography component="p" sx={{ fontFamily: mono, fontSize: '0.95rem', color: 'var(--fg)' }}>
                      {limit.value}
                    </Typography>
                    <Typography component="p" sx={{ ...labelSx({ track: '0.1em', size: '0.64rem' }), color: 'var(--fg-faint)' }}>
                      {limit.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              {i > 0 && (
                <Typography component="p" sx={{ mt: 2.5, ...labelSx({ track: '0.06em', size: '0.7rem', caps: false }), color: 'var(--fg-faint)' }}>
                  {t('plans.includesLabel', { plan: d.plans.items[i - 1].name })}
                </Typography>
              )}

              <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: i > 0 ? 1.5 : 2.5, p: 0, display: 'grid', gap: 1.1 }}>
                {plan.features.map((feature) => (
                  <Box component="li" key={feature} sx={{ display: 'grid', gridTemplateColumns: '18px minmax(0,1fr)', gap: 1.25, alignItems: 'start' }}>
                    <Box aria-hidden sx={{ color: 'var(--accent)', mt: '1px' }}>
                      <CheckIcon size={16} />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'var(--fg-dim)' }}>
                      {feature}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ flexGrow: 1, minHeight: 24 }} />
              {/* A press here used to open a mail client with the plan name in the subject, which
                  asked somebody who wants to buy something to compose an email first. Now it hands
                  the plan to the callback form at the foot of the page and puts the cursor in it:
                  the visitor types a name and a number, and we ring them. Still outlined rather than
                  filled — Get Started keeps the one blue button on the page. */}
              <Button
                onClick={() => {
                  askForCallback(plan.name);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outlined"
                fullWidth
                sx={{
                  borderColor: isFeatured ? 'var(--fg)' : 'var(--fg-faint)',
                  color: 'var(--fg)',
                  '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' },
                }}
              >
                {t('plans.choose', { plan: plan.name })}
              </Button>
            </Stack>
          );
        })}
      </Box>

      {/* What the cards cannot say. A rate per month invites the reader to assume a month is what
          they pay, and neither of these numbers is small enough to meet for the first time on a
          phone call: the shortest term is three months as one sum, and commissioning is charged
          before any of it. */}
      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
          gap: { xs: 3, md: 5 },
        }}
      >
        {[
          { label: d.plans.termsLabel, body: d.plans.terms },
          { label: d.plans.setupLabel, body: d.plans.setup },
        ].map((note) => (
          <Box key={note.label} sx={{ borderTop: '2px solid var(--rule)', pt: 2 }}>
            <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
              {note.label}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)', lineHeight: 1.65 }}>
              {note.body}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
