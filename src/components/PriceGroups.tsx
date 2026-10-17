import { Box, Typography } from '@mui/material';
import { ChainArt, EquipmentArt, HeadsetArt, InstallArt, LicenceArt, MiniPcArt } from './PriceIcons';

const PRICE_ART = {
  licence: LicenceArt,
  minipc: MiniPcArt,
  install: InstallArt,
  equipment: EquipmentArt,
  headset: HeadsetArt,
  chain: ChainArt,
} as const;
import { useDict, useLang } from '../i18n/useDict';
import { PRICE, add, breakdown, money, type PriceItem } from '../pricing';

type Item = { k: string; icon: string; item: string; note: string; plan?: string };

function Figure({ k, quoted, large }: { k: string; quoted: string; large?: boolean }) {
  const lang = useLang();
  if (!k) {
    return <Typography sx={{ fontWeight: 500, color: 'var(--fg-dim)', textAlign: 'end' }}>{quoted}</Typography>;
  }
  const a = PRICE[k as PriceItem];
  return (
    <Box sx={{ textAlign: 'end' }}>
      <Typography component="p" sx={{ m: 0, fontWeight: 600, fontSize: large ? '1.625rem' : '1.375rem', letterSpacing: '-0.02em', lineHeight: 1.15, whiteSpace: 'nowrap', color: 'var(--fg)', fontFeatureSettings: '"tnum"' }}>
        {money(a.gross, lang)}
      </Typography>
      <Typography component="p" sx={{ m: 0, mt: 0.25, fontSize: '0.8125rem', color: 'var(--fg-faint)', fontFeatureSettings: '"tnum"' }}>
        {breakdown(a, lang)}
      </Typography>
    </Box>
  );
}

function Art({ icon }: { icon: string }) {
  const Drawing = PRICE_ART[icon as keyof typeof PRICE_ART];
  return (
    <Box aria-hidden sx={{ width: 52, height: 52, borderRadius: '14px', display: 'grid', placeItems: 'center', color: 'var(--fg)', backgroundColor: 'var(--c-soft)', flexShrink: 0 }}>
      {Drawing && <Drawing size={36} />}
    </Box>
  );
}

function Row({ item, quoted }: { item: Item; quoted: string }) {
  return (
    <Box
      component="li"
      sx={{
        display: 'grid',
        gridTemplateColumns: '52px minmax(0,1fr)',
        columnGap: 2,
        rowGap: 1,
        alignItems: 'center',
        py: 2.25,
        borderTop: '1px solid var(--rule)',
        '&:first-of-type': { borderTop: 0, pt: 0 },
        '@media (min-width: 600px)': { gridTemplateColumns: '52px minmax(0,1fr) auto' },
      }}
    >
      <Art icon={item.icon} />
      <Box>
        <Typography component="h3" sx={{ m: 0, fontWeight: 600, fontSize: '1.0625rem', color: 'var(--fg)' }}>
          {item.item}
        </Typography>
        <Typography sx={{ m: 0, fontSize: '0.9375rem', color: 'var(--fg-dim)' }}>{item.note}</Typography>
      </Box>
      <Box sx={{ gridColumn: { xs: '2', sm: 'auto' }, justifySelf: { xs: 'start', sm: 'end' }, '& p': { textAlign: { xs: 'start', sm: 'end' } } }}>
        <Figure k={item.k} quoted={quoted} />
      </Box>
    </Box>
  );
}

/**
 * The price list as two groups: what is bought once, as one bundle with the first payment added up
 * at its foot, and the two support plans side by side. The plan the calculator lands on is
 * highlighted here (the calculator sets data-calc-plan on the document; Professional by default).
 */
export function PriceGroups() {
  const d = useDict();
  const lang = useLang();
  const p = d.pricing;
  const first = add(PRICE.LICENCE, PRICE.MINI_PC);

  return (
    <Box sx={{ display: 'grid', gap: { xs: 4, md: 5 } }}>
      {/* Buy once: one panel, read as one bundle. */}
      <Box component="section" aria-labelledby="buy-once" sx={{ border: '1px solid var(--rule)', borderRadius: '20px', backgroundColor: 'var(--surface)', overflow: 'hidden' }}>
        <Box sx={{ p: { xs: 2.5, md: 4 } }}>
          <Typography id="buy-once" component="h2" variant="h3" sx={{ mb: 3 }}>
            {p.buyLabel}
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {p.buy.map((item) => (
              <Row key={item.item} item={item} quoted={p.quoted} />
            ))}
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { xs: 2.5, md: 4 },
            py: { xs: 2.5, md: 3 },
            backgroundColor: 'var(--c-soft)',
            borderTop: '1px solid var(--rule)',
            boxShadow: 'inset 4px 0 0 var(--c-yellow)',
          }}
        >
          <Box>
            <Typography sx={{ m: 0, fontWeight: 600, color: 'var(--c-fg)' }}>{p.firstPayment}</Typography>
            <Typography sx={{ m: 0, fontSize: '0.9375rem', color: 'var(--c-fg-dim)' }}>{p.firstPaymentNote}</Typography>
          </Box>
          <Box sx={{ textAlign: { xs: 'start', sm: 'end' } }}>
            <Typography component="p" sx={{ m: 0, fontWeight: 600, fontSize: '1.75rem', letterSpacing: '-0.02em', lineHeight: 1.1, color: 'var(--c-fg)', fontFeatureSettings: '"tnum"', whiteSpace: 'nowrap' }}>
              {money(first.gross, lang)}
            </Typography>
            <Typography component="p" sx={{ m: 0, fontSize: '0.8125rem', color: 'var(--c-fg-faint)', fontFeatureSettings: '"tnum"' }}>
              {breakdown(first, lang)}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Optional support: two options side by side, tied to the calculator below. */}
      <Box component="section" aria-labelledby="support-plans">
        <Typography id="support-plans" component="h2" variant="h3" sx={{ mb: 2.5 }}>
          {p.supportLabel}
        </Typography>
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))' },
            gap: { xs: 2, md: 3 },
            '& li': { transition: 'border-color 160ms, box-shadow 160ms' },
          }}
        >
          {p.support.map((item) => (
            <Box
              component="li"
              key={item.item}
              data-plan={item.plan}
              sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', p: { xs: 2.5, md: 3 }, border: '1px solid var(--rule)', borderRadius: '20px', backgroundColor: 'var(--surface)' }}
            >
              <Art icon={item.icon} />
              <Box sx={{ minWidth: 0 }}>
                <Typography component="h3" sx={{ m: 0, fontWeight: 600, fontSize: '1.0625rem', color: 'var(--fg)' }}>
                  {item.item}
                </Typography>
                <Typography sx={{ m: 0, mb: 1.5, fontSize: '0.9375rem', color: 'var(--fg-dim)' }}>{item.note}</Typography>
                <Box sx={{ '& p': { textAlign: 'start' } }}>
                  <Figure k={item.k} quoted={p.quoted} large />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 2.5, color: 'var(--fg-dim)', maxWidth: '44rem' }}>{p.supportNote}</Typography>
        <Typography sx={{ mt: 1, color: 'var(--fg-dim)' }}>{p.updates}</Typography>
      </Box>
    </Box>
  );
}
