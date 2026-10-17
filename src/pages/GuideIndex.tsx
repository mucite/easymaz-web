import { Box, Typography } from '@mui/material';
import { PageHead, Section } from '../components/Section';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedGuides } from '../content/guides';
import { guideText } from '../content/text';
import { longDate } from '../pricing';

export function GuideIndex() {
  const d = useDict();
  const lang = useLang();

  return (
    <>
      <PageHead eyebrow={d.guides.eyebrow} title={d.guides.indexTitle} lede={d.guides.indexLede} />
      <Section id="guides" rhythm="close">
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, borderTop: '1px solid var(--rule)' }}>
          {publishedGuides().map((guide) => {
            const text = guideText(guide, lang);
            return (
              <Box component="li" key={guide.slug} sx={{ borderBottom: '1px solid var(--rule)' }}>
                <Box
                  component="a"
                  href={pathFor({ kind: 'guide', slug: guide.slug }, lang)}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { md: '10rem minmax(0,1fr)' },
                    gap: { xs: 1, md: 4 },
                    py: { xs: 3, md: 3.5 },
                    textDecoration: 'none',
                    '&:hover h2': { color: 'var(--accent)' },
                  }}
                >
                  <Typography sx={{ fontSize: '0.875rem', color: 'var(--fg-faint)', pt: { md: 0.75 } }}>
                    {longDate(guide.updated, lang)}
                  </Typography>
                  <Box>
                    <Typography component="h2" variant="h3" sx={{ color: 'var(--fg)', maxWidth: '36rem' }}>
                      {text.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)', maxWidth: '40rem' }}>
                      {text.description}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Section>
    </>
  );
}
