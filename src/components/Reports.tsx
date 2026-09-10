import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { ChartIcon, PaymentIcon, PeopleIcon, SheetIcon } from './Icons';
import { useDict } from '../i18n/useDict';

/**
 * One mark per claim, in the order the claims are written.
 *
 * <p>Positional rather than keyed off the text, because the strings are translated and a lookup by
 * English title would leave the Amharic page unmarked. The dictionary decides the order; this
 * follows it.
 */
const ICONS = [PeopleIcon, ChartIcon, PaymentIcon, SheetIcon] as const;

/**
 * The other half of the headline: every birr counted.
 *
 * It stands where the outage section used to. That one argued the system keeps working without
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
      {/* Two columns, and no longer a table.
          The rules that boxed these four in — a line above, one under each, one down the middle —
          were doing a job the claims can do themselves. Ruled into cells, four short paragraphs
          read as a specification: something to be checked rather than something to be believed.
          What separates them now is space and a mark, which is the lighter of the two ways to say
          "these are four things" and the one that does not make a marketing page look like a form.

          The icons are the marks. They are drawn in Icons.tsx at the same 20px and hairline weight
          as everything else here, rather than installed: four glyphs do not justify a library, and
          a library arrives with its own corner radii and optical weight sitting next to a
          hand-drawn register. They are set in grey rather than the accent — an icon that competes with
          its own heading is decoration, and this section has an explicit rule against decorating
          numbers — but --fg-faint made them ghosts at this size, so they sit at the body text's own
          weight instead: present enough to mark a claim, quiet enough not to announce one. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
          columnGap: { md: 8 },
          rowGap: { xs: 4.5, md: 6 },
        }}
      >
        {d.reports.items.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <Box key={item.title} sx={{ maxWidth: '30rem' }}>
              <Box sx={{ color: 'var(--fg-dim)', display: 'flex', mb: 2 }}>
                <Icon size={28} />
              </Box>
              <Typography variant="h4" sx={{ color: 'var(--fg)' }}>
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)' }}>
                {item.body}
              </Typography>
            </Box>
          );
        })}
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
