import { Box, Typography } from '@mui/material';
import { MEASURE, SPACE } from './layout';
import { Section } from './Section';
import { LinkRow } from './Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { guideBySlug } from '../content/guides';
import { guideText } from '../content/text';

/**
 * The guides that answer what the home page is searched for, linked from the home page.
 *
 * <p>The home page is the one page every crawl starts from. A guide reached only through the
 * footer's index is two hops from it, and Google reads depth as a statement about importance.
 */
const HOME_GUIDES = ['cash-register-price-ethiopia', 'check-cash-register-mrc', 'accredited-sales-register-supplier'];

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
  const lang = useLang();
  const guides = HOME_GUIDES.map(guideBySlug).filter((g) => g !== undefined);
  return (
    <Section id="faq" tone="tint" eyebrow={d.faq.eyebrow} title={d.faq.title}>
      <QaList items={d.faq.items} />
      <LinkRow
        sx={{ mt: SPACE.content, flexDirection: 'column' }}
        links={guides.map((g) => ({ href: pathFor({ kind: 'guide', slug: g.slug }, lang), label: guideText(g, lang).title }))}
      />
    </Section>
  );
}
