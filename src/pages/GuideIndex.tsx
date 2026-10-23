import { Box, Typography } from '@mui/material';
import { MEASURE } from '../components/layout';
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
      <Section id="guides">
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
                    rowGap: 1,
                    py: 3,
                    textDecoration: 'none',
                    '&:hover h2': { textDecoration: 'underline', textDecorationColor: 'var(--accent)', textDecorationThickness: '3px', textUnderlineOffset: '6px' },
                  }}
                >
                  <Typography sx={{ fontSize: '1rem', color: 'var(--fg-faint)' }}>
                    {longDate(guide.updated, lang)}
                  </Typography>
                  <Box>
                    <Typography component="h2" variant="h3" sx={{ color: 'var(--fg)', maxWidth: MEASURE.intro }}>
                      {text.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)', maxWidth: MEASURE.prose }}>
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
