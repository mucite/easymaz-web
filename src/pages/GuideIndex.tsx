import { Box, Container, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { toneVars } from '../components/tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedGuides } from '../content/guides';
import type { Lang } from '../i18n';

/**
 * The list of guides.
 *
 * <p>It exists for two readers. A person who arrived on one guide and wants the others, and a
 * crawler, which needs a page that links to every guide from somewhere in the site — a document
 * reachable only from a sitemap is a document search engines treat as an afterthought.
 */
export function GuideIndex() {
  const d = useDict();
  const dark = useTheme().palette.mode === 'dark';
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const guides = publishedGuides();

  return (
    <Box sx={{ ...toneVars('base', dark), pt: { xs: 5, md: 8 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: '46rem' }}>
          <Eyebrow>{d.guides.eyebrow}</Eyebrow>
          <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
            {d.guides.indexTitle}
          </Typography>
          <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
            {d.guides.indexLede}
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 7 }, borderTop: '1px solid var(--rule)' }}>
          {guides.map((guide) => {
            const text = guide.text[lang];
            return (
              <Box
                key={guide.slug}
                component="a"
                href={pathFor({ kind: 'guide', slug: guide.slug }, lang)}
                sx={{
                  display: 'block',
                  py: { xs: 3, md: 4 },
                  borderBottom: '1px solid var(--rule)',
                  textDecoration: 'none',
                  '&:hover h2': { color: 'var(--accent)' },
                }}
              >
                <Typography
                  component="p"
                  sx={{ ...labelSx({ track: '0.1em', size: '0.66rem' }), color: 'var(--fg-faint)' }}
                >
                  {guide.updated}
                </Typography>
                <Typography component="h2" variant="h3" sx={{ mt: 1, color: 'var(--fg)', maxWidth: '30rem' }}>
                  {text.title}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1.5, color: 'var(--fg-dim)', maxWidth: '34rem' }}>
                  {text.description}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
