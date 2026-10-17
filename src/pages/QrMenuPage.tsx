import { Box, Typography } from '@mui/material';
import { PageHead, Section } from '../components/Section';
import { Contact } from '../components/Contact';
import { SPACE, pairSx } from '../components/layout';
import { Shot } from '../components/Shot';
import { QaList } from '../components/Faq';
import { LinkRow, TextLink } from '../components/Actions';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';

const frameSx = {
  display: 'block',
  width: '100%',
  height: 'auto',
  boxSizing: 'border-box',
  borderRadius: '16px',
  border: '1px solid var(--rule)',
  backgroundColor: 'var(--mat)',
  padding: 'var(--mat-pad)',
  boxShadow: 'var(--c-shadow)',
} as const;

/** The receipt as paper: no frame, no rounded shell, a soft drop only (as Receipt draws it). */
const paperSx = {
  display: 'block',
  width: '100%',
  height: 'auto',
  backgroundColor: '#fff',
  boxShadow: '0 1px 2px rgba(0,0,0,0.05), 0 12px 32px rgba(0,0,0,0.07)',
} as const;

/** The QR menu, told as what it is attached to: the kitchen and the sales register. */
export function QrMenuPage() {
  const d = useDict();
  const lang = useLang();
  const q = d.qrMenu;
  const shots = [
    { name: 'menu', alt: q.menuAlt },
    { name: 'order', alt: q.orderAlt },
    { name: 'receipt', alt: q.receiptAlt },
  ] as const;

  return (
    <>
      <PageHead eyebrow={q.eyebrow} title={q.title} lede={q.lede} />

      <Section id="screens" title={q.shotsLabel}>
        {/* Three across on a tablet and up; on a phone they scroll sideways, one and a bit in view. */}
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gridAutoFlow: { xs: 'column', sm: 'row' },
            gridAutoColumns: { xs: '72%', sm: 'auto' },
            gridTemplateColumns: { sm: 'repeat(3, minmax(0,1fr))' },
            gap: { xs: 2, md: 4 },
            alignItems: 'start',
            overflowX: { xs: 'auto', sm: 'visible' },
            scrollSnapType: { xs: 'x mandatory', sm: 'none' },
            pb: { xs: 1, sm: 0 },
          }}
        >
          {shots.map((shot) => (
            <Box component="li" key={shot.name} sx={{ scrollSnapAlign: 'start', width: '100%' }}>
              {/* The two app screens share one phone shape; the receipt is the slip itself, at its own
                  shape, which is within a few pixels of theirs, so the row stays even. */}
              <Shot
                name={shot.name}
                lang={lang}
                alt={shot.alt}
                imgSx={shot.name === 'receipt' ? paperSx : { ...frameSx, aspectRatio: '828 / 1720', objectFit: 'cover', objectPosition: 'top' }}
              />
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 2, fontSize: '0.875rem', color: 'var(--fg-faint)' }}>{q.shotsNote}</Typography>
      </Section>

      <Section id="journey" tone="tint" title={q.kitchenLabel}>
        <Shot name="kitchen" lang={lang} alt={q.kitchenAlt} imgSx={frameSx} />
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
