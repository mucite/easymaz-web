import { Box, Typography } from '@mui/material';
import { PageHead, Section } from '../components/Section';
import { Prose } from '../components/Prose';
import { Contact } from '../components/Contact';
import { QaList } from '../components/Faq';
import { LinkRow } from '../components/Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { publishedVenues, type Venue } from '../content/venues';
import { venueText } from '../content/text';

/** One room (a bar, a hotel, a counter): argued like a guide, closed like a product page. */
export function VenuePage({ venue }: { venue: Venue }) {
  const d = useDict();
  const lang = useLang();
  const text = venueText(venue, lang);
  const others = publishedVenues().filter((v) => v.slug !== venue.slug);

  return (
    <>
      <PageHead eyebrow={d.venues.eyebrow} title={text.title} lede={text.standfirst} />
      <Section id="article" rhythm="close">
        <Prose blocks={text.blocks} />
      </Section>
      <Section id="questions" tone="tint" title={d.venues.faqLabel} rhythm="close">
        <QaList items={text.faq} />
        {others.length > 0 && (
          <Box sx={{ mt: { xs: 5, md: 6 } }}>
            <Typography sx={{ fontWeight: 600, mb: 1.5 }}>{d.venues.otherLabel}</Typography>
            <LinkRow links={others.map((o) => ({ href: pathFor({ kind: 'venue', slug: o.slug }, lang), label: venueText(o, lang).title }))} />
          </Box>
        )}
        <LinkRow
          sx={{ mt: 4, pt: 3, borderTop: '1px solid var(--rule)' }}
          links={[
            { href: pathFor({ kind: 'register' }, lang), label: d.venues.registerLink },
            { href: pathFor({ kind: 'pricing' }, lang), label: d.venues.priceLink },
          ]}
        />
      </Section>
      <Contact />
    </>
  );
}
