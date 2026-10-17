import { Box, Typography } from '@mui/material';
import { SPACE } from '../components/layout';
import { PageHead, Section } from '../components/Section';
import { Contact } from '../components/Contact';
import { SetupDiagram } from '../components/SetupDiagram';
import { RoleList } from '../components/Roles';
import { ListBlock } from '../components/Lists';
import { Receipt } from '../components/Receipt';
import { QaList } from '../components/Faq';
import { LinkRow, TextLink } from '../components/Actions';
import { useDict, useLang } from '../i18n/useDict';
import { publishedVenues } from '../content/venues';
import { venueText } from '../content/text';
import { pathFor } from '../routes';

/** The sales register itself: what arrives, who sees what, what it prints, what it does in an outage. */
export function RegisterPage() {
  const d = useDict();
  const lang = useLang();
  const r = d.register;

  return (
    <>
      <PageHead eyebrow={r.eyebrow} title={r.title} lede={r.lede} />

      <Section id="counter">
        <SetupDiagram />
        <Typography variant="body2" sx={{ mt: 3, color: 'var(--fg-faint)' }}>
          {r.arrivesNote}
        </Typography>
      </Section>

      <Section id="roles" tone="tint" title={r.rolesLabel}>
        <RoleList roles={r.roles} />
        <Typography variant="body2" sx={{ mt: 3, color: 'var(--fg-faint)' }}>
          {r.rolesNote}
        </Typography>
      </Section>

      <Section id="outage">
        <Box sx={{ display: 'grid', gridTemplateColumns: { md: 'minmax(0,1fr) auto' }, columnGap: { md: 6 }, rowGap: SPACE.content, alignItems: 'center' }}>
          <Box>
            <ListBlock label={r.outageLabel} items={r.outage} />
            <Box sx={{ mt: SPACE.content }}>
              <TextLink href={`${pathFor({ kind: 'home' }, lang)}#compliance`}>{r.printsLink}</TextLink>
            </Box>
          </Box>
          <Receipt />
        </Box>
      </Section>

      <Section id="questions" tone="tint" title={r.faqLabel}>
        <QaList items={r.faq} />
      </Section>

      <Section id="rooms" title={d.venues.fromRegister} lede={d.venues.fromRegisterNote}>
        <LinkRow
          sx={{ flexDirection: 'column' }}
          links={publishedVenues().map((v) => ({ href: pathFor({ kind: 'venue', slug: v.slug }, lang), label: venueText(v, lang).title }))}
        />
        <LinkRow
          sx={{ mt: SPACE.content, pt: 3, borderTop: '1px solid var(--rule)' }}
          links={[
            { href: pathFor({ kind: 'pricing' }, lang), label: r.priceLink },
            { href: pathFor({ kind: 'guide', slug: 'cash-register-price-ethiopia' }, lang), label: r.guideLink },
            { href: pathFor({ kind: 'qr-menu' }, lang), label: r.menuLink },
          ]}
        />
      </Section>

      <Contact />
    </>
  );
}
