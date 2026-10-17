import { Box, Typography } from '@mui/material';
import { SPACE } from '../components/layout';
import { PageHead, Section } from '../components/Section';
import { Packages } from '../components/Plans';
import { SetupDiagram } from '../components/SetupDiagram';
import { Contact } from '../components/Contact';
import { Island } from '../components/Island';
import { LinkRow, TextLink } from '../components/Actions';
import { QaList } from '../components/Faq';
import Calculator from '../islands/Calculator';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { guideBySlug } from '../content/guides';
import { guideText } from '../content/text';
import { PriceGroups } from '../components/PriceGroups';

export function PricingPage() {
  const d = useDict();
  const lang = useLang();
  const p = d.pricing;
  const comparing = guideBySlug('cash-register-price-ethiopia');
  const accreditation = guideBySlug('accredited-sales-register-supplier');

  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />

      {/* Every price once, here. The calculator below adds them up; nothing else on the site restates them. */}
      <Section id="prices">
        <PriceGroups />
        <Box sx={{ mt: SPACE.content }}>
          <TextLink href={pathFor({ kind: 'price-list' }, lang)}>{p.sheet.link}</TextLink>
        </Box>
      </Section>

      <Section id="calculator" tone="tint" title={p.calculator.title} lede={p.calculator.lede}>
        <Island name="calculator" component={Calculator} props={{ lang, copy: p.calculator }} />
      </Section>

      <Section id="packages">
        {/* The counter drawing, with its Core / Turnkey switch: what goes on the counter, and who brings it. */}
        <SetupDiagram />
        <Typography component="h2" variant="h3" sx={{ mt: SPACE.subsection, mb: SPACE.heading }}>
          {p.packagesLabel}
        </Typography>
        <Packages />
      </Section>

      <Section id="questions" tone="tint" title={p.faqLabel}>
        <QaList items={p.faq} />
        <LinkRow
          sx={{ mt: SPACE.content }}
          links={[
            { href: pathFor({ kind: 'register' }, lang), label: d.register.fromHome },
            { href: pathFor({ kind: 'qr-menu' }, lang), label: d.qrMenu.fromHome },
            ...[comparing, accreditation]
              .filter((g) => g !== undefined)
              .map((g) => ({ href: pathFor({ kind: 'guide', slug: g.slug }, lang), label: guideText(g, lang).title })),
          ]}
        />
      </Section>

      <Contact />
    </>
  );
}
