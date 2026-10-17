import { Box, Typography } from '@mui/material';
import { PageHead, Section } from '../components/Section';
import { Prose } from '../components/Prose';
import { LinkRow, PrimaryAction } from '../components/Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedGuides, type Guide } from '../content/guides';
import { guideText } from '../content/text';
import { longDate } from '../pricing';

/** One guide, set as an article. */
export function GuidePage({ guide }: { guide: Guide }) {
  const d = useDict();
  const lang = useLang();
  const text = guideText(guide, lang);
  const others = publishedGuides().filter((g) => g.slug !== guide.slug);

  return (
    <>
      <PageHead eyebrow={d.guides.eyebrow} title={text.title} lede={text.standfirst}>
        <Typography sx={{ mt: 2.5, fontSize: '0.875rem', color: 'var(--fg-faint)' }}>
          {d.guides.updated}{' '}
          <Box component="time" dateTime={guide.updated}>
            {longDate(guide.updated, lang)}
          </Box>
        </Typography>
      </PageHead>
      <Section id="article" rhythm="close">
        <Prose blocks={text.blocks} />
      </Section>
      <Section id="more" tone="tint" rhythm="close">
        {others.length > 0 && (
          <Box sx={{ mb: { xs: 5, md: 6 } }}>
            <Typography component="h2" variant="h3" sx={{ mb: 2 }}>
              {d.guides.related}
            </Typography>
            <LinkRow sx={{ flexDirection: 'column' }} links={others.map((o) => ({ href: pathFor({ kind: 'guide', slug: o.slug }, lang), label: guideText(o, lang).title }))} />
          </Box>
        )}
        <Box sx={{ maxWidth: '36rem', pt: { xs: 4, md: 5 }, borderTop: '1px solid var(--rule)' }}>
          <Typography component="h2" variant="h4">
            {d.guides.ctaLabel}
          </Typography>
          <Typography sx={{ mt: 1, color: 'var(--fg-dim)' }}>{d.guides.ctaBody}</Typography>
          <PrimaryAction href={pathFor({ kind: 'home' }, lang)} sx={{ mt: 2.5 }}>
            {d.guides.ctaLink}
          </PrimaryAction>
        </Box>
      </Section>
    </>
  );
}
