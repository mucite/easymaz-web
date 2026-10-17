import { Box, Typography } from '@mui/material';
import { MEASURE } from './layout';
import { Section } from './Section';
import { useDict } from '../i18n/useDict';

/** Questions and answers, always visible: an answer behind a click is one a reader skips. */
export function QaList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Box component="dl" sx={{ m: 0, maxWidth: MEASURE.prose, display: 'grid', rowGap: 3, '& > div + div': { pt: 3, borderTop: '1px solid var(--rule)' } }}>
      {items.map((entry) => (
        <Box key={entry.q}>
          <Typography component="dt" variant="h4" sx={{ color: 'var(--fg)' }}>
            {entry.q}
          </Typography>
          <Typography component="dd" sx={{ m: 0, mt: 1, color: 'var(--fg-dim)', lineHeight: 1.7 }}>
            {entry.a}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export function Faq() {
  const d = useDict();
  return (
    <Section id="faq" tone="tint" eyebrow={d.faq.eyebrow} title={d.faq.title}>
      <QaList items={d.faq.items} />
    </Section>
  );
}
