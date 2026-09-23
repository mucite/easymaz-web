import { Box, Button, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { askForCallback } from './callbackChannel';
import { Section } from './Section';
import { SetupDiagram } from './SetupDiagram';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

/**
 * The price, for somebody who has never bought a register.
 *
 * <p>Three things, in the order a first-time buyer needs them: what goes on the counter, the two
 * ways to buy it, and what support costs after that. It used to be two support tiers with feature
 * lists, three notes and an earn-back sum, which put the same figures in front of the reader four
 * times and read as four products to choose between. The same section serves the home page and the
 * price page. The home page gets the short form: the two packages in a line each, support, and one
 * way through to the full price. The drawing and the lists live on the price page only.
 */
export function Plans({ onPricingPage = false }: { onPricingPage?: boolean } = {}) {
  const { t, i18n } = useTranslation();
  const d = useDict();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const p = d.pricing;
  const support = d.plans.support;

  return (
    <Section
      id="plans"
      /* On the price page the header above already says Pricing and gives the lede. */
      eyebrow={onPricingPage ? undefined : d.plans.eyebrow}
      title={onPricingPage ? undefined : d.plans.title}
      lede={onPricingPage ? undefined : d.plans.body}
      rhythm={onPricingPage ? 'close' : 'major'}
    >
      {onPricingPage && <SetupDiagram />}

      {onPricingPage && (
        <Typography component="h2" variant="h3" sx={{ mt: { xs: 7, md: 9 } }}>
          {p.packagesLabel}
        </Typography>
      )}
      <Box
        sx={{
          mt: onPricingPage ? { xs: 3, md: 4 } : 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
          gap: { xs: 2.5, md: 3 },
          alignItems: 'stretch',
        }}
      >
        {p.packages.map((pkg, i) => (
          <Stack
            key={pkg.name}
            sx={{
              p: { xs: 2.5, md: 3.5 },
              border: '1px solid var(--rule)',
              borderTop: i === 0 ? '2px solid var(--accent)' : '1px solid var(--rule)',
              borderRadius: '4px',
              backgroundColor: 'var(--surface)',
            }}
          >
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
              <Typography component="h3" sx={{ ...labelSx({ track: '0.16em', size: '0.78rem' }), color: 'var(--fg)' }}>
                {pkg.name}
              </Typography>
              {i === 0 && (
                <Typography component="span" sx={{ ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--accent)' }}>
                  {p.packagesRecommended}
                </Typography>
              )}
            </Stack>
            <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
              {pkg.forWho}
            </Typography>
            <Typography
              component="p"
              sx={{ mt: 2.5, fontFamily: (th) => th.typography.h1.fontFamily, fontWeight: 700, fontSize: '2rem', lineHeight: 1, color: 'var(--fg)', fontVariantNumeric: 'tabular-nums' }}
            >
              {pkg.price}
            </Typography>
            <Typography component="p" sx={{ mt: 0.75, ...labelSx({ track: '0.08em', size: '0.66rem' }), color: 'var(--fg-faint)' }}>
              {pkg.priceNote}
            </Typography>
            {!onPricingPage && (
              <Typography variant="body2" sx={{ mt: 2.5, pt: 2, borderTop: '1px solid var(--rule)', color: 'var(--fg-dim)' }}>
                {pkg.summary}
              </Typography>
            )}
            {onPricingPage && [
              { label: p.packagesWeLabel, lines: pkg.we },
              { label: p.packagesYouLabel, lines: pkg.you },
              { label: p.packagesPayLabel, lines: pkg.pay },
            ].map((group) => (
              <Box key={group.label} sx={{ mt: 2.5, pt: 2, borderTop: '1px solid var(--rule)' }}>
                <Typography component="p" sx={{ ...labelSx({ track: '0.12em', size: '0.66rem' }), color: 'var(--fg-faint)' }}>
                  {group.label}
                </Typography>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1, p: 0, display: 'grid', rowGap: 0.75 }}>
                  {group.lines.map((line) => (
                    <Typography key={line} component="li" variant="body2" sx={{ color: 'var(--fg-dim)', lineHeight: 1.5 }}>
                      {line}
                    </Typography>
                  ))}
                </Box>
              </Box>
            ))}
            {/* On the price page each card hands its package to the callback form below. */}
            {onPricingPage && (
              <>
                <Box sx={{ flexGrow: 1, minHeight: 24 }} />
                <Button
                  onClick={() => {
                    askForCallback(pkg.name);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  variant="outlined"
                  fullWidth
                  sx={{
                    borderColor: i === 0 ? 'var(--fg)' : 'var(--fg-faint)',
                    color: 'var(--fg)',
                    '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' },
                  }}
                >
                  {t('plans.choose', { plan: pkg.name })}
                </Button>
              </>
            )}
          </Stack>
        ))}
      </Box>
      {onPricingPage && (
        <Typography variant="body2" sx={{ mt: 2.5, color: 'var(--fg-faint)' }}>
          {p.packagesSpec}
        </Typography>
      )}

      {/* Support, after the purchase and visibly separate from it: one line, two rates. */}
      <Box
        sx={{
          mt: { xs: 5, md: 6 },
          p: { xs: 2.5, md: 3.5 },
          border: '1px solid var(--rule)',
          borderRadius: '4px',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr 1fr' },
          gap: { xs: 2.5, md: 4 },
          alignItems: 'center',
        }}
      >
        <Box>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 1.5 }}>
            <Typography component="h3" variant="h4">
              {support.label}
            </Typography>
            <Typography component="span" sx={{ ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--accent)' }}>
              {support.tag}
            </Typography>
          </Stack>
          <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)' }}>
            {support.note}
          </Typography>
        </Box>
        {support.items.map((item) => (
          <Box key={item.who}>
            <Typography
              component="p"
              sx={{ fontFamily: (th) => th.typography.h1.fontFamily, fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.1, color: 'var(--fg)', fontVariantNumeric: 'tabular-nums' }}
            >
              {item.price}
            </Typography>
            <Typography component="p" sx={{ mt: 0.5, ...labelSx({ track: '0.08em', size: '0.66rem' }), color: 'var(--fg-faint)' }}>
              {item.unit} · {item.who}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* The home page's one way through to the full price, once rather than once per card. */}
      {!onPricingPage && (
        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ mt: 3, gap: 2, alignItems: { sm: 'center' }, justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ color: 'var(--fg-faint)' }}>
            {d.plans.vatNote}
          </Typography>
          <Button
            href={pathFor({ kind: 'pricing' }, lang)}
            variant="outlined"
            sx={{ borderColor: 'var(--fg)', color: 'var(--fg)', '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' } }}
          >
            {p.fromHome}
          </Button>
        </Stack>
      )}
    </Section>
  );
}
