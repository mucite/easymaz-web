import { Box, Container, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from '../components/Section';
import { toneVars } from '../components/tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedGuides, type Guide } from '../content/guides';
import type { Lang } from '../i18n';

/**
 * One guide, set as an article rather than as another marketing section.
 *
 * <p>The measure is the whole design decision here. The home page is a brochure and lays out in
 * columns and rails; this is prose somebody reads end to end, so it runs in a single column at
 * about 34rem — roughly 70 characters — and everything else on the page gets out of its way.
 *
 * <p>The type is the page's own: Manrope for headings and paragraphs, the mono for the labels.
 * Nothing new is introduced for guides, because a section of a site that looks like a different
 * site is one a reader treats as a different site.
 */
export function GuidePage({ guide }: { guide: Guide }) {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  const text = guide.text[lang];
  const others = publishedGuides().filter((g) => g.slug !== guide.slug);

  return (
    <Box sx={{ ...toneVars('base'), pt: { xs: 5, md: 8 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: '46rem' }}>
          <Eyebrow>{d.guides.eyebrow}</Eyebrow>
          <Typography variant="h1" sx={{ mt: 2.5, fontSize: 'clamp(2rem, 4.4vw, 3.1rem)' }}>
            {text.title}
          </Typography>
          <Typography sx={{ mt: 3, color: 'var(--fg-dim)', fontSize: '1.125rem', lineHeight: 1.6 }}>
            {text.standfirst}
          </Typography>
          <Typography
            component="p"
            sx={{ mt: 3, ...labelSx({ track: '0.1em', size: '0.66rem' }), color: 'var(--fg-faint)' }}
          >
            {d.guides.updated} {guide.updated}
          </Typography>
        </Box>

        {/* The article. One column at a reading measure, and the only place on this site where a
            heading and its paragraphs are the entire layout. */}
        <Box component="article" sx={{ mt: { xs: 5, md: 7 }, maxWidth: '34rem' }}>
          {text.blocks.map((block, i) => {
            if ('h' in block) {
              return (
                <Typography
                  key={i}
                  component="h2"
                  variant="h3"
                  sx={{ mt: i === 0 ? 0 : { xs: 5, md: 6.5 }, color: 'var(--fg)' }}
                >
                  {block.h}
                </Typography>
              );
            }
            if ('list' in block) {
              return (
                <Box
                  key={i}
                  component="ul"
                  sx={{ m: 0, mt: 2.5, pl: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}
                >
                  {block.list.map((item) => (
                    <Typography
                      key={item}
                      component="li"
                      sx={{
                        color: 'var(--fg-dim)',
                        lineHeight: 1.65,
                        pl: 2.5,
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          left: 0,
                          top: '0.7em',
                          width: 10,
                          height: '1px',
                          backgroundColor: 'var(--fg-faint)',
                        },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              );
            }
            return (
              <Box key={i}>
                {block.p.map((paragraph) => (
                  <Typography key={paragraph} sx={{ mt: 2.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
                    {paragraph}
                  </Typography>
                ))}
              </Box>
            );
          })}
        </Box>

        {/* The rest of the set.
            A guide reached from a search is an entry point, and until now it offered a reader one
            way onward — the home page. The three explainers answer three halves of the same
            question, so the one that was not searched for is usually the one that is wanted next.
            It is also how a crawler sees that these pages belong together rather than sitting in a
            folder by coincidence. */}
        {others.length > 0 && (
          <Box sx={{ mt: { xs: 6, md: 8 }, maxWidth: '34rem' }}>
            <Typography
              component="p"
              sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}
            >
              {d.guides.related}
            </Typography>
            <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}>
              {others.map((other) => (
                <Box component="li" key={other.slug}>
                  <Box
                    component="a"
                    href={pathFor({ kind: 'guide', slug: other.slug }, lang)}
                    sx={{
                      color: 'var(--fg)',
                      fontWeight: 500,
                      textDecoration: 'underline',
                      textDecorationThickness: '1px',
                      textUnderlineOffset: '4px',
                      textDecorationColor: 'var(--rule)',
                      transition: 'text-decoration-color 120ms',
                      '&:hover': { textDecorationColor: 'currentColor' },
                    }}
                  >
                    {other.text[lang].title}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* Back into the funnel. A guide that ranks and then dead-ends has done half a job: the
            reader arrived with the question answered and no idea what this site sells. */}
        <Box
          sx={{
            mt: { xs: 7, md: 10 },
            pt: { xs: 4, md: 5 },
            borderTop: '2px solid var(--rule)',
            maxWidth: '34rem',
          }}
        >
          <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
            {d.guides.ctaLabel}
          </Typography>
          <Typography sx={{ mt: 1.5, color: 'var(--fg-dim)', lineHeight: 1.7 }}>
            {d.guides.ctaBody}
          </Typography>
          <Box
            component="a"
            href={pathFor({ kind: 'home' }, lang)}
            sx={{
              display: 'inline-block',
              mt: 2.5,
              ...labelSx({ track: '0.01em', size: '0.95rem', caps: false, weight: 500 }),
              fontFamily: 'inherit',
              color: 'var(--accent)',
              textDecoration: 'underline',
              textDecorationThickness: '1px',
              textUnderlineOffset: '4px',
              textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
              transition: 'text-decoration-color 120ms',
              '&:hover': { textDecorationColor: 'currentColor' },
            }}
          >
            {d.guides.ctaLink}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
