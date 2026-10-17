import { Box, Stack, Typography } from '@mui/material';
import { cardRowSx, cardSx } from './layout';
import { Section } from './Section';
import { TextLink } from './Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

/**
 * What each package includes, side by side and equal: neither is picked for the reader, because
 * which one fits depends only on what is already on their counter (no figures: every price is in
 * the price list on the same page).
 */
export function Packages() {
  const d = useDict();
  const p = d.pricing;
  return (
    <Box sx={cardRowSx}>
      {p.packages.map((pkg) => (
        <Stack key={pkg.name} sx={cardSx}>
          <Typography component="h3" variant="h3" sx={{ color: 'var(--fg)' }}>
            {pkg.name}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)' }}>
            {pkg.forWho}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg)', fontWeight: 600 }}>
            {pkg.priceNote}
          </Typography>
          {[
            { label: p.packagesWeLabel, lines: pkg.we, ours: true },
            { label: p.packagesYouLabel, lines: pkg.you, ours: false },
          ].map((group) => (
            <Box key={group.label} sx={{ mt: 3, pt: 2, borderTop: '1px solid var(--rule)' }}>
              <Typography component="h4" sx={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--fg)' }}>
                {group.label}
              </Typography>
              {/* A green tick for what we bring, a quiet dash for what the restaurant brings. */}
              <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1.5, p: 0, display: 'grid', rowGap: 1 }}>
                {group.lines.map((line) => (
                  <Typography
                    key={line}
                    component="li"
                    variant="body2"
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '18px minmax(0, 1fr)',
                      columnGap: 1.25,
                      alignItems: 'start',
                      color: group.ours ? 'var(--fg)' : 'var(--fg-dim)',
                      '& svg': { width: 18, height: 18, mt: '2px', color: group.ours ? 'var(--c-primary)' : 'var(--fg-faint)' },
                    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d={group.ours ? 'M5 12.5l4.5 4.5L19 7.5' : 'M7 12h10'} />
                    </svg>
                    <span>{line}</span>
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Stack>
      ))}
    </Box>
  );
}

/** The home page's price section: what is bought, in a line, and the way to every price. */
export function Plans() {
  const d = useDict();
  const lang = useLang();
  return (
    <Section id="plans" eyebrow={d.plans.eyebrow} title={d.plans.title} lede={d.plans.body}>
      <TextLink href={pathFor({ kind: 'pricing' }, lang)}>{d.plans.link}</TextLink>
    </Section>
  );
}
