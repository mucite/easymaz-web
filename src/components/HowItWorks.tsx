import { Box, Typography } from '@mui/material';
import { SPACE } from './layout';
import { Section } from './Section';
import { TextLink } from './Actions';
import { Receipt } from './Receipt';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

function Step({ step, i }: { step: { label: string; body: string }; i: number }) {
  return (
    <Box component="li" sx={{ display: 'grid', gridTemplateColumns: '36px minmax(0,1fr)', columnGap: 2, alignItems: 'start' }}>
      <Box
        aria-hidden
        sx={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 700,
          fontSize: '0.9375rem',
          color: 'var(--c-base)',
          backgroundColor: 'var(--fg)',
        }}
      >
        {i + 1}
      </Box>
      <Box>
        <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)', lineHeight: '36px' }}>
          {step.label}
        </Typography>
        <Typography variant="body2" sx={{ mt: 0.5, color: 'var(--fg-dim)' }}>
          {step.body}
        </Typography>
      </Box>
    </Box>
  );
}

/** Four steps beside the one receipt they produce. */
export function HowItWorks() {
  const d = useDict();
  const lang = useLang();

  return (
    <Section id="how" tone="tint" eyebrow={d.how.eyebrow} title={d.how.title}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { md: 'minmax(0, 1.2fr) minmax(0, 1fr)' },
          columnGap: { md: 6 },
          rowGap: SPACE.content,
          alignItems: 'center',
        }}
      >
        <Box>
          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', rowGap: SPACE.item }}>
            {d.how.steps.map((step, i) => (
              <Step key={step.label} step={step} i={i} />
            ))}
          </Box>
          <Box sx={{ mt: SPACE.content }}>
            <TextLink href={pathFor({ kind: 'qr-menu' }, lang)}>{d.qrMenu.fromHome}</TextLink>
          </Box>
        </Box>

        <Box component="figure" sx={{ m: 0, justifySelf: 'center' }}>
          <Receipt height={{ xs: 400, md: 500 }} />
          <Typography component="figcaption" sx={{ mt: 1.5, fontSize: '0.875rem', color: 'var(--fg-faint)', textAlign: 'center', maxWidth: '20rem', mx: 'auto' }}>
            {d.how.shots.note}
          </Typography>
        </Box>
      </Box>
    </Section>
  );
}
