import { Box, Stack, Typography } from '@mui/material';
import { MEASURE, SPACE } from './layout';
import { Section } from './Section';
import { SupportLine } from './SupportLine';
import { Island } from './Island';
import { TextLink } from './Actions';
import { toneVars } from './tone';
import CallbackForm from '../islands/CallbackForm';
import { useDict, useLang } from '../i18n/useDict';

/** The close of every commercial page: where we work, the support line, and the callback form. */
export function Contact() {
  const d = useDict();
  const lang = useLang();
  const mail = `mailto:${d.contact.email}?subject=${encodeURIComponent(d.contact.subject)}`;

  return (
    <Section id="contact" tone="tint" title={d.contact.title} wide>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1fr)' },
          columnGap: { md: 6 },
          rowGap: SPACE.content,
          alignItems: 'start',
        }}
      >
        <Stack spacing={4} sx={{ alignItems: 'flex-start' }}>
          <Typography sx={{ color: 'var(--fg-dim)', fontSize: '1.0625rem', maxWidth: MEASURE.intro }}>{d.contact.body}</Typography>
          <SupportLine />
          <Stack spacing={0.5}>
            <Typography sx={{ fontWeight: 600, color: 'var(--fg)' }}>{d.contact.emailLabel}</Typography>
            <TextLink href={mail} sx={{ color: 'var(--fg)', textDecorationColor: 'var(--accent)' }}>
              {d.contact.email}
            </TextLink>
          </Stack>
        </Stack>

        <Box id="callback" sx={{ ...toneVars('base'), backgroundColor: '#FFFFFF', border: '1px solid var(--rule)', borderRadius: '16px', p: SPACE.card, scrollMarginTop: '76px' }}>
          <Typography component="h3" variant="h3" sx={{ color: 'var(--fg)', mb: 2 }}>
            {d.callback.title}
          </Typography>
          <Island name="callback" component={CallbackForm} props={{ lang, copy: d.callback, email: d.contact.email }} />
        </Box>
      </Box>
    </Section>
  );
}
