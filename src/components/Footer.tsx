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
    <Box component="footer" sx={{ ...toneVars('tint'), borderTop: '1px solid var(--rule)', py: { xs: 4, md: 4.5 } }}>
      <Container maxWidth="lg">
        {/* Two rows, not one.
            The mark, four links and a sentence of copyright were competing for a single line, and
            at a tablet width the copyright wrapped into the links and the whole thing read as one
            run-on. Now the mark and the navigation share the first row — which is what a footer is
            for — and the small print sits under a rule where small print belongs.

            The labels are one word each. They were the pages' own headings, and `indexTitle` is a
            sentence: "Guides to the rules a restaurant sells under" is a good h1 and a bad
            signpost. A footer link is read as a destination, not as a description. */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 2.5, sm: 2 }}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
        >
          <Logo compact />
          <Stack
            direction="row"
            spacing={{ xs: 2.5, sm: 3.5 }}
            sx={{ flexWrap: 'wrap', rowGap: 1 }}
          >
            {[
              { href: pathFor({ kind: 'register' }, lang), label: d.register.navLabel },
              { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.eyebrow },
              { href: pathFor({ kind: 'pricing' }, lang), label: d.pricing.eyebrow },
              { href: pathFor({ kind: 'guides' }, lang), label: d.guides.navLabel },
              { href: pathFor({ kind: 'addis' }, lang), label: d.addis.navLabel },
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
        </Stack>

        <Typography
          component="p"
          sx={{
            mt: { xs: 3, sm: 3.5 },
            pt: 2.5,
            borderTop: '1px solid var(--rule)',
            fontFamily: mono,
            fontSize: '0.7rem',
            color: 'var(--fg-faint)',
          }}
        >
          {d.footer.rights}
        </Typography>
      </Container>
    </Box>
  );
}
