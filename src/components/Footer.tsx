import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { toneVars } from './tone';
import { Logo } from './Wordmark';
import { mono } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

export function Footer() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';

  return (
    <Box component="footer" sx={{ ...toneVars('tint'), borderTop: '1px solid var(--rule)', py: 4 }}>
      <Container maxWidth="lg">
        <Stack sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
          direction={{ xs: 'column', sm: 'row' }}

          spacing={2}
        >
          <Logo compact />
          {/* The one link every document on the site carries to the guides. A page reachable only
              from a sitemap is one a crawler treats as an afterthought, and readers never find it
              at all. */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 3 }}>
            {[
              { href: pathFor({ kind: 'register' }, lang), label: d.register.eyebrow },
              { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.eyebrow },
              { href: pathFor({ kind: 'pricing' }, lang), label: d.pricing.eyebrow },
              { href: pathFor({ kind: 'guides' }, lang), label: d.guides.indexTitle },
            ].map((link) => (
              <Box
                key={link.href}
                component="a"
                href={link.href}
                sx={{
                  fontFamily: mono,
                  fontSize: '0.72rem',
                  letterSpacing: '0.06em',
                  color: 'var(--fg-dim)',
                  textDecoration: 'none',
                  '&:hover': { color: 'var(--accent)' },
                }}
              >
                {link.label}
              </Box>
            ))}
          </Stack>
          <Typography
            component="p"
            sx={{ fontFamily: mono, fontSize: '0.7rem', color: 'var(--fg-dim)', textAlign: { sm: 'right' } }}
          >
            {d.footer.rights}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
