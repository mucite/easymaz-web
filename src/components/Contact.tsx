import { Box, Stack, Typography } from '@mui/material';
import { Section } from './Section';
import { StartButton } from './StartButton';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';

/**
 * The closing section. Signing up is the action; the email is the fallback for
 * an owner who would rather have a person on the other end, so it sits below
 * the button and in a quieter register than it used to.
 */
export function Contact() {
  const d = useDict();
  const href = `mailto:${d.contact.email}?subject=${encodeURIComponent(d.contact.subject)}`;

  return (
    <Section id="contact" tone="ink" eyebrow={d.contact.eyebrow} title={d.contact.title} wide>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1fr) minmax(0,1fr)' },
          gap: { xs: 4, md: 8 },
          alignItems: 'start',
        }}
      >
        <Typography sx={{ color: 'var(--fg-dim)', fontSize: '1.0625rem' }}>{d.contact.body}</Typography>

        <Stack sx={{ alignItems: 'flex-start' }} spacing={4}>
          <StartButton label={d.contact.primary} />

          <Stack spacing={1.25} sx={{ alignItems: 'flex-start' }}>
            <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
              {d.contact.emailLabel}
            </Typography>
            <Box
              component="a"
              href={href}
              sx={{
                fontFamily: mono,
                fontSize: 'clamp(1rem, 2.2vw, 1.3rem)',
                color: 'var(--fg)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--fg-faint)',
                pb: 0.35,
                transition: 'border-color 140ms',
                '&:hover': { borderBottomColor: 'var(--fg)' },
              }}
            >
              {d.contact.email}
            </Box>
          </Stack>
        </Stack>
      </Box>
    </Section>
  );
}
