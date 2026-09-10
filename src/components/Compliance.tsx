import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { ClockIcon, InspectIcon, PercentIcon, ReceiptIcon } from './Icons';
import { useDict } from '../i18n/useDict';
import { labelSx } from '../theme';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

/**
 * The strongest card in the deck, so it argues rather than reassures.
 *
 * It is also short on purpose. An owner reads the headline and one line, then skims the three
 * facts — so that is all there is.
 *
 * <p>The three green marker bars are gone. They were the last surviving piece of a colour code
 * that meant something specific — green happens on the box, amber is held on the box, blue has
 * reached the Tax Authority — and the section that argued it came off the page. What was left was
 * an accent used as decoration on a claim, which is the one thing this page's colour is not for.
 */

/**
 * One mark per fact, in the order the dictionary writes them: the receipt itself, the record an
 * inspector reads, and the clock the 72 hours runs on.
 *
 * <p>Positional rather than keyed off the English title — the strings are translated, and a lookup
 * by title would leave the Amharic page unmarked.
 */
const ICONS = [ReceiptIcon, InspectIcon, PercentIcon, ClockIcon] as const;

export function Compliance() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const { t } = useTranslation();

  // A real enforcement date or fine is the sharpest line this section could
  // carry, so there is a slot for each. Neither is invented, and while both are
  // empty nothing renders here at all — the sentences that used to stand in for
  // them only said the lede again, which is exactly the padding this section
  // was cut to remove.
  const stake: string[] = [];
  if (d.compliance.deadline) {
    stake.push(t('compliance.deadlineLine', { deadline: d.compliance.deadline }));
  }
  if (d.compliance.penalty) {
    stake.push(t('compliance.penaltyLine', { penalty: d.compliance.penalty }));
  }

  return (
    <Section
      id="compliance"
      tone="tint"
      eyebrow={d.compliance.eyebrow}
      title={d.compliance.title}
      lede={d.compliance.lede}
      wide
    >
      <Stack spacing={{ xs: 4, md: 5.5 }}>
        {/* Only ever rendered once a real figure exists. No accent colour:
            exposure is not one of the three states, and borrowing amber for it
            would break the code. */}
        {stake.length > 0 && (
          <Box
            sx={{
              borderLeft: '2px solid var(--fg-faint)',
              pl: { xs: 2.5, md: 3.5 },
              maxWidth: '42rem',
            }}
          >
            {stake.map((line, i) => (
              <Typography
                key={line}
                sx={{ mt: i === 0 ? 0 : 1.5, color: 'var(--fg)', fontSize: '1.125rem', lineHeight: 1.55 }}
              >
                {line}
              </Typography>
            ))}
          </Box>
        )}

        {/* Three claims, marked rather than ruled — the same treatment the report claims got, so
            the two sections that make the page's argument look like one page.
            What came off: the rule above the row, the rule under each cell, the two dividers
            between the columns, and the green marker bar at the top-left of each. The bars were
            the last survivor of a colour code that described a state machine this page no longer
            argues — green on the box, amber waiting, blue at the Authority — so they were three
            green ticks decorating a claim rather than saying anything. The glyphs say what the
            colour used to pretend to. */}
        <Box
          sx={{
            display: 'grid',
            // Two columns, not three. A fourth fact arrived and three columns would have left it
            // alone on a second row, which reads as an afterthought rather than as the fourth of
            // four. Two by two also gives each claim the measure the report claims get.
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
            columnGap: { md: 8 },
            rowGap: { xs: 4.5, md: 5.5 },
          }}
        >
          {d.compliance.facts.map((fact, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Box key={fact.title} sx={{ maxWidth: '30rem' }}>
                <Box sx={{ color: 'var(--fg-dim)', display: 'flex', mb: 2 }}>
                  <Icon size={28} />
                </Box>
                <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
                  {fact.title}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
                  {fact.body}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* Into the guide, from the section that raises the subject. This is the internal link
            that matters most: it is topically exact, and it is the path a reader takes when the
            section has made them want more than a section can hold. */}
        <Box
          component="a"
          href={pathFor({ kind: 'guide', slug: 'directive-1142-2026' }, lang)}
          sx={{
            ...labelSx({ track: '0.01em', size: '0.95rem', caps: false, weight: 500 }),
            fontFamily: 'inherit',
            color: 'var(--accent)',
            alignSelf: 'flex-start',
            // A hairline that clears the descenders, rather than a border under the box or the
            // browser's default line through them.
            textDecoration: 'underline',
            textDecorationThickness: '1px',
            textUnderlineOffset: '4px',
            textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
            transition: 'text-decoration-color 120ms',
            '&:hover': { textDecorationColor: 'currentColor' },
          }}
        >
          {d.compliance.guideLink}
        </Box>
      </Stack>
    </Section>
  );
}
