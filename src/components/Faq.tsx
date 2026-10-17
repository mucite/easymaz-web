import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { useDict } from '../i18n/useDict';

/** Questions and answers, always visible: an answer behind a click is one a reader skips. */
export function QaList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Box component="dl" sx={{ m: 0, maxWidth: '44rem' }}>
      {items.map((entry, i) => (
        <Box key={entry.q} sx={{ py: 3, borderTop: i === 0 ? 0 : '1px solid var(--rule)', pt: i === 0 ? 0 : 3 }}>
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
    <Section id="faq" tone="tint" eyebrow={d.faq.eyebrow} title={d.faq.title} rhythm="close">
      <QaList items={d.faq.items} />
    </Section>
  );
}
