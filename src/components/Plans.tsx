import { Box, Stack, Typography } from '@mui/material';
import { Section } from './Section';
import { TextLink } from './Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

/** What each package includes (no figures: every price is in the table on the same page). */
export function Packages() {
  const d = useDict();
  const p = d.pricing;
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))' }, gap: { xs: 2, md: 3 } }}>
      {p.packages.map((pkg, i) => (
        <Stack
          key={pkg.name}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            border: '1px solid var(--rule)',
            borderRadius: '16px',
            backgroundColor: 'var(--surface)',
            ...(i === 0 ? { borderColor: 'var(--c-primary)', boxShadow: 'inset 0 0 0 1px var(--c-primary)' } : {}),
          }}
        >
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
            <Typography component="h3" variant="h3" sx={{ color: 'var(--fg)' }}>
              {pkg.name}
            </Typography>
            {i === 0 && (
              <Box component="span" sx={{ fontSize: '0.8125rem', fontWeight: 600, px: 1.25, py: 0.5, borderRadius: '999px', backgroundColor: 'var(--c-yellow)', color: 'var(--c-on-yellow)' }}>
                {p.packagesRecommended}
              </Box>
            )}
          </Stack>
          <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)' }}>
            {pkg.forWho}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg)', fontWeight: 600 }}>
            {pkg.priceNote}
          </Typography>
          {[
            { label: p.packagesWeLabel, lines: pkg.we },
            { label: p.packagesYouLabel, lines: pkg.you },
          ].map((group) => (
            <Box key={group.label} sx={{ mt: 2.5, pt: 2, borderTop: '1px solid var(--rule)' }}>
              <Typography component="h4" sx={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--fg)' }}>
                {group.label}
              </Typography>
              <Box component="ul" sx={{ m: 0, mt: 1, pl: 2.5, display: 'grid', rowGap: 0.5 }}>
                {group.lines.map((line) => (
                  <Typography key={line} component="li" variant="body2" sx={{ color: 'var(--fg-dim)' }}>
                    {line}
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
    <Section id="plans" eyebrow={d.plans.eyebrow} title={d.plans.title} lede={d.plans.body} rhythm="close">
      <TextLink href={pathFor({ kind: 'pricing' }, lang)}>{d.plans.link}</TextLink>
    </Section>
  );
}
