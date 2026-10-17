import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { Feature } from './Feature';
import { MEASURE, SPACE, threeUpSx } from './layout';
import { TextLink } from './Actions';
import { ClockIcon, InspectIcon, PercentIcon, ReceiptIcon } from './Icons';
import { useDict, useLang } from '../i18n/useDict';
import { interpolate } from '../i18n';
import { pathFor } from '../routes';

const ICONS = [ReceiptIcon, InspectIcon, PercentIcon, ClockIcon] as const;

export function Compliance() {
  const d = useDict();
  const lang = useLang();
  // Only ever rendered once a real date or fine is in the dictionary.
  const stake = [
    d.compliance.deadline && interpolate(d.compliance.deadlineLine, { deadline: d.compliance.deadline }),
    d.compliance.penalty && interpolate(d.compliance.penaltyLine, { penalty: d.compliance.penalty }),
  ].filter(Boolean) as string[];

  return (
    <Section id="compliance" tone="tint" eyebrow={d.compliance.eyebrow} title={d.compliance.title} lede={d.compliance.lede}>
      {stake.length > 0 && (
        <Box sx={{ borderLeft: '3px solid var(--rule-strong)', pl: 3, mb: SPACE.content, maxWidth: MEASURE.intro }}>
          {stake.map((line) => (
            <Typography key={line} sx={{ color: 'var(--fg)', fontSize: '1.125rem' }}>
              {line}
            </Typography>
          ))}
        </Box>
      )}
      <Box sx={threeUpSx}>
        {d.compliance.facts.map((fact, i) => (
          <Feature key={fact.title} Icon={ICONS[i % ICONS.length]} title={fact.title} body={fact.body} />
        ))}
      </Box>
      <Box sx={{ mt: SPACE.content }}>
        <TextLink href={pathFor({ kind: 'guide', slug: 'directive-1142-2026' }, lang)}>{d.compliance.guideLink}</TextLink>
      </Box>
    </Section>
  );
}
