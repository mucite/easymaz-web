import { Box, Typography } from '@mui/material';
import { PageHead, Section } from '../components/Section';
import { Contact } from '../components/Contact';
import { SPACE, pairSx } from '../components/layout';
import { QaList } from '../components/Faq';
import { LinkRow, TextLink } from '../components/Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

/** Line drawings for the three steps, in the page's ink: a table code, a phone, a kitchen ticket. */
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const FLOW_ICONS = [
  <svg key="scan" viewBox="0 0 72 72">
    <path {...line} d="M24 60h24M36 60V44M18 44h36l-6-28H24z" />
    <rect {...line} x="29" y="22" width="14" height="14" rx="1.5" />
    <path {...line} d="M33 26h2v2h-2zM37 30h2v2h-2z" />
  </svg>,
  <svg key="order" viewBox="0 0 72 72">
    <rect {...line} x="22" y="8" width="28" height="56" rx="5" />
    <path {...line} d="M29 20h14M29 28h10M29 36h14M29 44h8" />
    <circle {...line} cx="36" cy="56" r="2" />
  </svg>,
  <svg key="kitchen" viewBox="0 0 72 72">
    <path {...line} d="M20 10h32v48l-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3z" />
    <path {...line} d="M27 22h18M27 30h18M27 38h12" />
  </svg>,
];

/** The QR menu, told as what it is attached to: the kitchen and the sales register. */
export function QrMenuPage() {
  const d = useDict();
  const lang = useLang();
  const q = d.qrMenu;

  return (
    <>
      <PageHead eyebrow={q.eyebrow} title={q.title} lede={q.lede} />

      {/* The three steps, drawn: a real sequence, so they are numbered. No app screenshots. */}
      <Section id="flow" tone="tint" title={q.flowLabel}>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { md: 'repeat(3, minmax(0, 1fr))' }, gap: SPACE.item }}>
          {q.flow.map((step, i) => (
            <Box component="li" key={step.name} sx={{ display: 'grid', gridTemplateRows: 'auto auto 1fr', rowGap: 1.5 }}>
              <Box aria-hidden sx={{ width: 72, height: 72, color: 'var(--fg)', '& svg': { width: '100%', height: '100%' } }}>
                {FLOW_ICONS[i]}
              </Box>
              <Typography component="h3" variant="h4" sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                <Box component="span" sx={{ color: 'var(--fg-faint)', fontVariantNumeric: 'tabular-nums' }}>{i + 1}.</Box>
                {step.name}
              </Typography>
              <Typography sx={{ color: 'var(--fg-dim)', maxWidth: '22rem' }}>{step.body}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ mt: SPACE.content }}>
          <TextLink href={`${pathFor({ kind: 'home' }, lang)}#how`}>{q.howLink}</TextLink>
        </Box>
      </Section>

      <Section id="menu">
        <Box sx={pairSx}>
          <Box>
            <Typography component="h2" variant="h3">
              {q.photoLabel}
            </Typography>
            <Typography sx={{ mt: SPACE.heading, color: 'var(--fg-dim)' }}>{q.photoBody}</Typography>
          </Box>
          <Box>
            <Typography component="h2" variant="h3">
              {q.notLabel}
            </Typography>
            <Typography sx={{ mt: SPACE.heading, color: 'var(--fg-dim)' }}>{q.notBody}</Typography>
          </Box>
        </Box>
        <LinkRow
          sx={{ mt: SPACE.content }}
          links={[
            { href: pathFor({ kind: 'guide', slug: 'qr-menu-is-not-a-sales-register' }, lang), label: q.notLink },
            { href: pathFor({ kind: 'pricing' }, lang), label: d.register.priceLink },
          ]}
        />
      </Section>

      <Section id="questions" tone="tint" title={q.faqLabel}>
        <QaList items={q.faq} />
      </Section>

      <Contact />
    </>
  );
}
