import { Box, Stack, Typography } from '@mui/material';
import { useDict } from '../i18n/useDict';

/**
 * The support number and its hours. Built with the fallback in the dictionary; src/main.tsx
 * swaps in the live figures from the API through the data-support attributes.
 */
export function SupportLine() {
  const d = useDict();
  const phone = d.support.fallbackPhone;
  return (
    <Stack spacing={0.75} sx={{ alignItems: 'flex-start' }}>
      <Typography sx={{ fontWeight: 600, color: 'var(--fg)' }}>{d.support.label}</Typography>
      <Box
        component="a"
        href={`tel:${phone.replace(/\s+/g, '')}`}
        data-support="phone"
        sx={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--fg)', textDecoration: 'none', borderBottom: '2px solid var(--accent)' }}
      >
        {phone}
      </Box>
      <Typography variant="body2" data-support="hours" sx={{ color: 'var(--fg-dim)' }}>
        {d.support.fallbackHours}
      </Typography>
      <Typography variant="body2" data-support="hours-critical" sx={{ color: 'var(--fg-dim)' }}>
        {d.support.fallbackHoursCritical}
      </Typography>
      <Typography variant="body2" sx={{ color: 'var(--fg)' }}>
        {d.support.answerWithin}
      </Typography>
    </Stack>
  );
}
