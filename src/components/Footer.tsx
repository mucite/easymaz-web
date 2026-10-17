import { Box, Container, Stack, Typography } from '@mui/material';
import { toneVars } from './tone';
import { Logo } from './Wordmark';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { APP_URL } from '../links';

export function Footer() {
  const d = useDict();
  const lang = useLang();
  const links = [
    { href: pathFor({ kind: 'register' }, lang), label: d.register.navLabel },
    { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.eyebrow },
    { href: pathFor({ kind: 'pricing' }, lang), label: d.pricing.eyebrow },
    { href: pathFor({ kind: 'price-list' }, lang), label: d.pricing.sheet.link },
    { href: pathFor({ kind: 'guides' }, lang), label: d.guides.navLabel },
    { href: pathFor({ kind: 'addis' }, lang), label: d.addis.navLabel },
    { href: APP_URL, label: d.nav.signIn },
  ];

  return (
    <Box component="footer" sx={{ ...toneVars('base'), borderTop: '1px solid var(--rule)', py: { xs: 5, md: 6 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Stack direction={{ xs: 'column', md: 'row' }} sx={{ gap: 3, justifyContent: 'space-between', alignItems: { md: 'center' } }}>
          <Logo compact />
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1.5 }}>
            {links.map((link) => (
              <li key={link.href}>
                <Box
                  component="a"
                  href={link.href}
                  sx={{ fontSize: '0.9375rem', color: 'var(--fg-dim)', textDecoration: 'none', '&:hover': { color: 'var(--fg)' } }}
                >
                  {link.label}
                </Box>
              </li>
            ))}
          </Box>
        </Stack>
        <Typography sx={{ mt: 3.5, pt: 2.5, borderTop: '1px solid var(--rule)', fontSize: '0.875rem', color: 'var(--fg-faint)' }}>
          {d.footer.rights}
        </Typography>
      </Container>
    </Box>
  );
}
