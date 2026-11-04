import { Box, Container, GlobalStyles, Stack, Typography } from '@mui/material';
import { Logo } from '../components/Wordmark';
import { TextLink } from '../components/Actions';
import { toneVars } from '../components/tone';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';
import { PRICE, PRICES_UPDATED, TERMS, VAT_APPLIES, add, figure, longDate, money, times, type Amount } from '../pricing';

/**
 * The printable price list, generated at build from the same prices.json as everything else.
 * It replaced the committed PDFs: a rebuild (fired when the office publishes a price) updates it,
 * and "Print or save as PDF" gives the reader the file.
 */
export function PriceListPage() {
  const d = useDict();
  const lang = useLang();
  const p = d.pricing;
  const s = p.sheet;
  const cell = { py: 1.25, pr: 2, borderBottom: '1px solid var(--rule)', textAlign: 'start', verticalAlign: 'top' } as const;
  const num = { ...cell, textAlign: 'end', whiteSpace: 'nowrap' } as const;

  const all = [...p.buy, ...p.support];
  const priced = all.filter((r) => r.k);
  const unpriced = all.filter((r) => !r.k);
  const core = add(PRICE.LICENCE, PRICE.MINI_PC);
  const plans = [
    { name: p.calculator.professional, rate: PRICE.SUPPORT_PROFESSIONAL },
    { name: p.calculator.enterprise, rate: PRICE.SUPPORT_ENTERPRISE },
  ];

  const amountCells = (a: Amount, bold = false) => (
    <>
      {VAT_APPLIES && (
        <>
          <Box component="td" sx={num}>
            {figure(a.net)}
          </Box>
          <Box component="td" sx={num}>
            {figure(a.vat)}
          </Box>
        </>
      )}
      <Box component="td" sx={{ ...num, fontWeight: bold ? 700 : 600, color: 'var(--fg)' }}>
        {money(a.gross, lang)}
      </Box>
    </>
  );
  const head = (first: string, last?: string) => {
    // Without VAT there is one money column, so the words column is first and the terms column last.
    const columns = [first, ...(VAT_APPLIES ? [s.net, s.vat] : []), s.total, ...(last ? [last] : [])];
    return (
    <Box component="thead">
      <Box component="tr">
        {columns.map((h, i) => (
          <Box component="th" scope="col" key={h} sx={{ ...(i === 0 || (last != null && i === columns.length - 1) ? cell : num), fontWeight: 600, fontSize: '0.9375rem', color: 'var(--fg-faint)', borderBottom: '2px solid var(--rule-strong)' }}>
            {h}
          </Box>
        ))}
      </Box>
    </Box>
    );
  };

  return (
    <Box sx={{ ...toneVars('base'), py: { xs: 4, md: 7 } }}>
      <GlobalStyles styles={{ '@page': { size: 'A4', margin: '14mm' }, '@media print': { '.sheet': { fontSize: '10pt' }, '.sheet table': { minWidth: '0 !important' } } }} />
      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }} className="sheet">
        <Stack direction="row" className="no-print" sx={{ mb: 4, gap: 2, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <TextLink href={pathFor({ kind: 'pricing' }, lang)}>{s.back}</TextLink>
          <Box
            component="button"
            type="button"
            data-print
            sx={{ appearance: 'none', border: 0, borderRadius: '999px', minHeight: 48, px: 3, font: 'inherit', fontWeight: 600, cursor: 'pointer', color: 'var(--c-on-primary)', backgroundColor: 'var(--c-primary)', '&:hover': { backgroundColor: 'var(--c-primary-hover)' } }}
          >
            {s.print}
          </Box>
        </Stack>

        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', pb: 2, borderBottom: '2px solid var(--fg)', gap: 2 }}>
          <Logo />
          {PRICES_UPDATED && (
            <Typography sx={{ fontSize: '1rem', color: 'var(--fg-dim)', textAlign: 'end' }}>
              {s.issued} {longDate(PRICES_UPDATED, lang)}
            </Typography>
          )}
        </Stack>
        <Typography variant="h1" sx={{ mt: 3, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
          {s.title}
        </Typography>
        <Typography sx={{ mt: 1.5, color: 'var(--fg-dim)' }}>{p.lede}</Typography>

        <Box sx={{ overflowX: 'auto', mt: 3 }}>
          <Box component="table" sx={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums', tableLayout: 'fixed', '& thead th:first-of-type': { width: '46%' } }}>
            {head(p.tableHead.item)}
            <Box component="tbody">
              {priced.map((row) => (
                <Box component="tr" key={row.item}>
                  <Box component="th" scope="row" sx={{ ...cell, fontWeight: 600, color: 'var(--fg)' }}>
                    {row.item}
                    <Box component="span" sx={{ display: 'block', fontWeight: 400, fontSize: '0.9375rem', color: 'var(--fg-faint)' }}>
                      {row.note}
                    </Box>
                  </Box>
                  {amountCells(PRICE[row.k as keyof typeof PRICE])}
                </Box>
              ))}
              <Box component="tr">
                <Box component="th" scope="row" sx={{ ...cell, fontWeight: 700, color: 'var(--fg)' }}>
                  {p.packages[0].name}
                  <Box component="span" sx={{ display: 'block', fontWeight: 400, fontSize: '0.9375rem', color: 'var(--fg-faint)' }}>
                    {p.packages[0].priceNote}
                  </Box>
                </Box>
                {amountCells(core, true)}
              </Box>
            </Box>
          </Box>
        </Box>

        <Typography component="h2" variant="h3" sx={{ mt: 5 }}>
          {p.calculator.term}
        </Typography>
        <Box sx={{ overflowX: 'auto', mt: 2 }}>
          <Box component="table" sx={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums', tableLayout: 'fixed', '& thead th:first-of-type': { width: '46%' } }}>
            {head(p.calculator.plan)}
            <Box component="tbody">
              {plans.flatMap((plan) =>
                TERMS.map((t) => (
                  <Box component="tr" key={`${plan.name}-${t}`}>
                    <Box component="th" scope="row" sx={{ ...cell, fontWeight: 600, color: 'var(--fg)' }}>
                      {plan.name}, {t} {p.calculator.months}
                      <Box component="span" sx={{ display: 'block', fontWeight: 400, fontSize: '0.9375rem', color: 'var(--fg-faint)' }}>
                        {d.plans.perPremises}
                      </Box>
                    </Box>
                    {amountCells(times(plan.rate, t))}
                  </Box>
                )),
              )}
            </Box>
          </Box>
        </Box>

        <Box component="ul" sx={{ mt: 4, pl: 2.5, color: 'var(--fg-dim)', display: 'grid', rowGap: 0.75 }}>
          {unpriced.map((row) => (
            <li key={row.item}>
              <strong>{row.item}</strong> ({row.note}): {p.quoted}.
            </li>
          ))}
          <li>{p.supportNote}</li>
          <li>{p.updates}</li>
          <li>{p.calculator.enterpriseNeeds}</li>
          <li>{d.plans.vatNote}</li>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ mt: 5, pt: 2, borderTop: '2px solid var(--fg)', justifyContent: 'space-between', gap: 1 }}>
          <Typography sx={{ fontWeight: 600 }}>
            {s.contact}: {d.support.fallbackPhone}, {d.contact.email}
          </Typography>
          <Typography sx={{ color: 'var(--fg-dim)' }}>www.easymaz.app{pathFor({ kind: 'pricing' }, lang)}</Typography>
        </Stack>
      </Container>
    </Box>
  );
}
