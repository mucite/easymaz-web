import { Box, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { toneVars } from './tone';
import { Logo } from './Wordmark';
import { mono } from '../theme';
import { useDict } from '../i18n/useDict';

export function Footer() {
  const d = useDict();
  const dark = useTheme().palette.mode === 'dark';

  return (
    <Box component="footer" sx={{ ...toneVars('tint', dark), borderTop: '1px solid var(--rule)', py: 4 }}>
      <Container maxWidth="lg">
        <Stack sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
          direction={{ xs: 'column', sm: 'row' }}

          spacing={2}
        >
          <Logo compact />
          <Stack spacing={0.5} sx={{ textAlign: { sm: 'right' } }}>
            <Typography component="p" sx={{ fontFamily: mono, fontSize: '0.7rem', color: 'var(--fg-dim)' }}>
              {d.footer.rights}
            </Typography>
            <Typography component="p" sx={{ fontFamily: mono, fontSize: '0.7rem', color: 'var(--fg-faint)' }}>
              {d.footer.compliance}
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
