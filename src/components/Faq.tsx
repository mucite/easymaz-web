import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { useDict } from '../i18n/useDict';

/**
 * The six questions an owner asks before they ask for a price.
 *
 * <p>This section exists because the markup already claimed it. The home page has shipped a
 * FAQPage graph since it was written, and not one of those answers appeared anywhere on the page —
 * which is the single condition Google puts on structured data, and the one it withdraws results
 * over. The answers are on the page now, and `entry-server.tsx` builds the graph from the same
 * dictionary entries, so the two cannot drift apart.
 *
 * <p>Headings and paragraphs rather than a disclosure widget, for the reason the price page gives:
 * an answer behind a click is an answer a crawler reads and a reader does not.
 *
 * <p>It sits after the plans and before the contact form, on the base ground rather than the tint:
 * the contact section below it is tinted, and two tinted bands against each other read as one
 * section with a rule through the middle of it.
 *
 * <p>It sits there By that point a reader has the price and
 * is looking for the reason not to buy — the outage, the directive, the language — and every one
 * of those is a search somebody else in this market is already ranking for.
 */
export function Faq() {
  const d = useDict();

  return (
    <Section id="faq" eyebrow={d.faq.eyebrow} title={d.faq.title} rhythm="close">
      <Box sx={{ maxWidth: '42rem' }}>
        {d.faq.items.map((entry) => (
          <Box key={entry.q} sx={{ mt: 4.5, '&:first-of-type': { mt: 0 } }}>
            <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
              {entry.q}
            </Typography>
            <Typography sx={{ mt: 1.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
              {entry.a}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
