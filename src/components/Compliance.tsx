import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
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
 * The three markers reuse the page's colour code in order — green happens on the box, amber is
 * held on the box, blue has reached the Tax Authority — so the section reads as the same state
 * machine as the outage story.
 */
const MARKER = 'var(--accent)';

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

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0,1fr))' },
            gap: 0,
            borderTop: '1px solid var(--rule)',
          }}
        >
          {d.compliance.facts.map((fact) => (
            <Box
              key={fact.title}
              sx={{
                // Side padding belongs to the three-column arrangement; stacked on a phone it only
                // indents the text away from the heading. The green marker sits at left: 0 either
                // way, so on xs it now lines up with the words it marks.
                py: { xs: 2.5, md: 3 },
                px: { xs: 0, md: 3 },
                borderBottom: '1px solid var(--rule)',
                borderRight: { md: '1px solid var(--rule)' },
                '&:last-of-type': { borderRight: 'none' },
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -1,
                  left: 0,
                  width: 34,
                  height: 2,
                  backgroundColor: MARKER,
                },
              }}
            >
              <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
                {fact.title}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
                {fact.body}
              </Typography>
            </Box>
          ))}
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
