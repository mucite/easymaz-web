import { Box, Stack, Typography } from '@mui/material';
import { Section } from './Section';
import { StartButton } from './StartButton';
import { CallbackForm } from './CallbackForm';
import { SupportLine } from './SupportLine';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';

/**
 * The closing section: two ways to start, side by side.
 *
 * <p>The columns are deliberately unequal in weight — setting the restaurant up is the action, and
 * being phoned is for an owner who would rather talk to somebody first — but they used to be
 * unequal in *height* too, which is a different thing and just looked broken: one line of text and
 * a button beside a heading, two fields and a submit. The email fallback moved across to join the
 * things a person does themselves, which balances the two and puts all three human routes —
 * sign up, be called, write — in the order of how much of your evening each one costs.
 */
export function Contact() {
  const d = useDict();
  const href = `mailto:${d.contact.email}?subject=${encodeURIComponent(d.contact.subject)}`;

  // Close rhythm: the form belongs to the price above it rather than standing on its own.
  return (
    <Section id="contact" tone="tint" eyebrow={d.contact.eyebrow} title={d.contact.title} wide rhythm="close">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0,0.9fr) minmax(0,1fr)' },
          gap: { xs: 5, md: 8 },
          alignItems: 'start',
        }}
      >
        <Stack spacing={3.5} sx={{ alignItems: 'flex-start' }}>
          <Typography sx={{ color: 'var(--fg-dim)', fontSize: '1.0625rem' }}>{d.contact.body}</Typography>
          <StartButton label={d.contact.primary} />

          {/* The support line, beside the ways to start rather than buried in a footer. This page
              offered to ring a prospect back and published no way to reach support at all, which is
              the first thing an assessor checking Article 14(1)(e) would look for — and the first
              thing a customer looks for when something is wrong. */}
          <SupportLine />

          <Stack spacing={1.25} sx={{ alignItems: 'flex-start', pt: 1 }}>
            <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
              {d.contact.emailLabel}
            </Typography>
            <Box
              component="a"
              href={href}
              sx={{
                fontFamily: mono,
                fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)',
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

        {/* The form gets its own heading, because this half answers a different question from the
            section title above it, and a panel so the two columns read as two offers rather than
            as one column that ran on. */}
        <Stack
          spacing={2}
          sx={{
            alignItems: 'flex-start',
            border: '1px solid var(--rule)',
            borderRadius: '4px',
            backgroundColor: 'var(--surface)',
            p: { xs: 2.5, md: 3.5 },
          }}
        >
          <Typography component="h3" sx={{ fontSize: '1.25rem', color: 'var(--fg)' }}>
            {d.callback.title}
          </Typography>
          <CallbackForm />
        </Stack>
      </Box>
    </Section>
  );
}
