import { Box, Typography } from '@mui/material';
import { PageHead, Section } from '../components/Section';
import { Contact } from '../components/Contact';
import { ListBlock } from '../components/Lists';
import { SPACE, pairSx } from '../components/layout';
import { QaList } from '../components/Faq';
import { LinkRow } from '../components/Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedVenues } from '../content/venues';
import { venueText } from '../content/text';

/** Addis Ababa: who comes, in what order, and what being in the city changes. */
export function AddisPage() {
  const d = useDict();
  const lang = useLang();
  const a = d.addis;

  return (
    <>
      <PageHead eyebrow={a.eyebrow} title={a.title} lede={a.lede} />

      <Section id="visit">
        <Box sx={pairSx}>
          <ListBlock label={a.visitLabel} items={a.visit} numbered />
          <Box>
            <ListBlock label={a.localLabel} items={a.local} />
            <Box sx={{ mt: SPACE.content, p: SPACE.card, borderRadius: '16px', backgroundColor: 'var(--c-soft)' }}>
              <Typography component="h2" variant="h4" sx={{ color: 'var(--c-fg)' }}>
                {a.outsideLabel}
              </Typography>
              <Typography sx={{ mt: 1, color: 'var(--c-fg-dim)' }}>{a.outside}</Typography>
            </Box>
          </Box>
        </Box>
      </Section>

      <Section id="questions" tone="tint" title={a.faqLabel}>
        <QaList items={a.faq} />
        <LinkRow
          sx={{ mt: SPACE.content }}
          links={[
            { href: pathFor({ kind: 'register' }, lang), label: a.registerLink },
            ...publishedVenues().map((v) => ({ href: pathFor({ kind: 'venue', slug: v.slug }, lang), label: venueText(v, lang).title })),
            { href: pathFor({ kind: 'pricing' }, lang), label: a.priceLink },
          ]}
        />
      </Section>

      <Contact />
    </>
  );
}
