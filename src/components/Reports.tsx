import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { useDict } from '../i18n/useDict';

/**
 * The other half of the headline: every birr counted.
 *
 * It stands where the outage section used to. That one argued the till keeps working without
 * internet, which is true and which sells nothing — a notebook works without internet too. This
 * one names what an owner cannot get from a notebook, and every figure in the rail below is one
 * the report genuinely returns rather than one that sounded good in a meeting.
 *
 * No coloured markers here. The page's three accents mean three specific states — on the machine,
 * waiting to register, reached the Tax Authority — and borrowing one of them to decorate a report
 * would say something untrue about where the numbers live.
 */
export function Reports() {
  const d = useDict();

  return (
    <Section id="reports" eyebrow={d.reports.eyebrow} title={d.reports.title} lede={d.reports.body}>
      {/* Two columns, not four.
          Across a 1200px container four cells are 280px each, which put "Every order carries its
          payment" onto two lines and left every claim as a narrow slab of small type with 24px of
          padding around it — four of them in a row reading as one dense band. At two columns each
          claim gets a measure it can be read at, the headings set on one line, and the padding can
          be generous enough for the rules to feel like a table rather than a cage. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
          borderTop: '1px solid var(--rule)',
        }}
      >
        {d.reports.items.map((item, i) => (
          <Box
            key={item.title}
            sx={{
              // No side padding on a phone. In two columns the padding is what separates the
              // claims from each other and from the rule between them; stacked in one column it
              // only pushes every line 24px in from the heading above it, so the section reads
              // as though it has been indented for no reason.
              py: { xs: 3, md: 4 },
              px: { xs: 0, md: 4 },
              pl: { md: i % 2 === 1 ? 4 : 0 },
              borderBottom: '1px solid var(--rule)',
              borderRight: { md: i % 2 === 0 ? '1px solid var(--rule)' : 'none' },
            }}
          >
            <Typography variant="h4" sx={{ color: 'var(--fg)' }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)', maxWidth: '30rem' }}>
              {item.body}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* What was here, and why it is not.
          Two more blocks stood under the claims above: the six figures the report prints, and the
          drawer variance with a worked example. Both were true and both were specific, and together
          with the four claims they made a section of nothing but small type in four stacked
          registers — the reader met "Know who took what" and then had to work through a list, a
          paragraph and a three-figure strip to leave.
          The claims say what the report answers. That is the section's job here; the detail belongs
          in a demonstration, not in the fourth block of a marketing page. */}
    </Section>
  );
}
