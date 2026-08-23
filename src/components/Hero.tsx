import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from './Section';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

export function Hero() {
  const { t } = useTranslation();
  const d = useDict();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';

  return (
    <Box
      component="div"
      id="top"
      sx={{ ...toneVars('paper', dark), pt: { xs: 6, md: 11 }, pb: { xs: 8, md: 13 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1.08fr) minmax(0,0.92fr)' },
            gap: { xs: 6, md: 8 },
            alignItems: 'start',
          }}
        >
          <Box>
            <Eyebrow>{d.hero.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 3, maxWidth: '17em' }}>
              {d.hero.title}
            </Typography>
            <Typography sx={{ mt: 3.5, color: 'var(--fg-dim)', maxWidth: '34rem', fontSize: '1.125rem' }}>
              {d.hero.body}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4.5 }}>
              <StartButton label={d.hero.primary} />
              <Button
                href="#plans"
                variant="outlined"
                sx={{ borderColor: 'var(--fg-faint)', color: 'var(--fg)', '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' } }}
              >
                {d.hero.secondary}
              </Button>
            </Stack>
          </Box>

          <Box sx={{ mt: { md: 1 } }}>
            <Box
              component="img"
              src="/pos.webp"
              alt={d.hero.posAlt}
              width={1024}
              height={1024}
              sx={{ display: 'block', width: '100%', height: 'auto', maxWidth: 520, mx: 'auto' }}
            />
            <Typography
              component="p"
              sx={{ mt: 1.5, ...labelSx({ track: '0.06em', size: '0.68rem' }), color: 'var(--fg-faint)' }}
            >
              {t('chrome.productOf')}
            </Typography>
          </Box>
        </Box>

        {/* Three facts on a rail that closes the hero. Two tiers per cell: the
            fact, then a quieter qualifier under it. The rail is scanned rather
            than read, so the eye should land on three short things and only
            drop into the detail if it wants to — a single long phrase per cell
            wrapped to two lines and read as three more sentences of body copy. */}
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            mt: { xs: 6, md: 9 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0,1fr))' },
            borderTop: '1px solid var(--rule)',
            borderBottom: '1px solid var(--rule)',
          }}
        >
          {d.hero.facts.map((fact, i) => (
            <Box
              component="li"
              key={fact.label}
              sx={{
                py: { xs: 2, sm: 2.5 },
                pl: { sm: i === 0 ? 0 : 3 },
                borderTop: { xs: i === 0 ? 'none' : '1px solid var(--rule)', sm: 'none' },
                borderLeft: { sm: i === 0 ? 'none' : '1px solid var(--rule)' },
              }}
            >
              <Box
                sx={{
                  ...labelSx({ track: '0.01em', size: '0.9rem', caps: false, weight: 500 }),
                  color: 'var(--fg)',
                }}
              >
                {fact.label}
              </Box>
              <Box
                sx={{
                  mt: 0.4,
                  ...labelSx({ track: '0.06em', size: '0.68rem', caps: true }),
                  color: 'var(--fg-faint)',
                }}
              >
                {fact.detail}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
