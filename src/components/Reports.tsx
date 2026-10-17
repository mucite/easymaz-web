import { Box } from '@mui/material';
import { Section } from './Section';
import { Feature } from './Feature';
import { twoUpSx } from './layout';
import { ChartIcon, PaymentIcon, PeopleIcon, SheetIcon } from './Icons';
import { useDict } from '../i18n/useDict';

const ICONS = [PeopleIcon, ChartIcon, PaymentIcon, SheetIcon] as const;

export function Reports() {
  const d = useDict();
  return (
    <Section id="reports" eyebrow={d.reports.eyebrow} title={d.reports.title} lede={d.reports.body}>
      <Box sx={twoUpSx}>
        {d.reports.items.map((item, i) => (
          <Feature key={item.title} Icon={ICONS[i % ICONS.length]} title={item.title} body={item.body} />
        ))}
      </Box>
    </Section>
  );
}
