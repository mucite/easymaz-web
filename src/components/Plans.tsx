import { Box, Button, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { askForCallback } from './callbackChannel';
import { Section } from './Section';
import { CheckIcon } from './Icons';
import { labelSx, mono, tokens } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

export function Plans({ onPricingPage = false }: { onPricingPage?: boolean } = {}) {
  const { t, i18n } = useTranslation();
  const d = useDict();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';
  // The plan most restaurants take, which is the first one. It used to be index 1 because there were
  // three tiers and the middle one was the recommendation; with two, index 1 is Enterprise, and
  // badging a chain plan "most restaurants" is both wrong and the opposite of the advice.
  const featured = 0;

  /** Too few to fill a row, so they are drawn as separate cards rather than one divided block. */
  const standalone = d.plans.items.length < 3;

  // Major rhythm: the second thing anybody scrolls for.
  return (
    <Section
      id="plans"
      /* On the price page the section is the second half of a document whose own eyebrow already
         says Pricing, and whose h1 already said what this costs. Repeating the label 400px later
         reads as the start of a new page rather than the continuation of one. */
      eyebrow={onPricingPage ? undefined : d.plans.eyebrow}
      title={d.plans.title}
      lede={d.plans.body}
      rhythm="major"
    >
      {/* Columns from however many plans there are, not a hardcoded three.
          Three tiers were drawn as one bordered block divided by rules, which is the right shape for
          a row that fills its container. Two are not: the block left an empty third column, and once
          it was capped the pair still read as one object cut in half. Two cards, each closed on all
          four sides with air between them and margin either side, is a pair of things to choose
          between rather than one thing with a seam down it. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: `repeat(${d.plans.items.length}, minmax(0,1fr))`,
          },
          // Full container width, like every other section. Capping it to 820 stopped two cards
          // stretching across an empty third column, but it left the pricing narrower than the
          // sections above and below it — a block that looks indented rather than deliberate. Two
          // equal columns filling the row do the same job without breaking the page's edges.
          // One height across the row, so the buttons sit on a line. Natural heights were tried when
          // the row was capped narrow and the shorter card was mostly void; at full width, with the
          // feature lists closer in length and fewer wrapped lines, the void is small and a ragged
          // bottom edge is the more obvious fault. The card pushes its button down with a spacer, so
          // stretching aligns the buttons rather than stranding them.
          alignItems: 'stretch',
          gap: { xs: 2.5, md: standalone ? 3 : 0 },
          // The joined block only makes sense when the cards share edges.
          border: { md: standalone ? 'none' : '1px solid var(--rule)' },
          borderRadius: { md: '4px' },
          overflow: { md: standalone ? 'visible' : 'hidden' },
        }}
      >
        {d.plans.items.map((plan, i) => {
          const isFeatured = i === featured;
          return (
            <Stack
              key={plan.name}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                // Separate cards when there are few enough to stand apart; edges shared inside the
                // one bordered block when there are enough to fill a row. Stacked on a phone it is
                // always separate cards, which is what the xs values have always said.
                border: { xs: '1px solid var(--rule)', md: standalone ? '1px solid var(--rule)' : 'none' },
                borderRadius: { xs: '4px', md: standalone ? '4px' : 0 },
                borderLeft: { md: standalone || i === 0 ? undefined : '1px solid var(--rule)' },
                // Clips the featured accent bar to whatever corners the card has.
                overflow: 'hidden',
                // Both cards on the same ground. Only the featured one was painted --surface, which
                // is #FFFFFF, and the other was left transparent over a page of #F5F6F3 — so one
                // card was white and the other was the colour of the page behind it. Inside the
                // joined block of three that read as a highlight; as two separate cards side by side
                // it reads as one of them having failed to paint. The accent bar above and the badge
                // are what mark the recommendation, and they do it without changing the ground.
                backgroundColor: 'var(--surface)',
                position: 'relative',
                ...(isFeatured && {
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    backgroundColor: tokens.accent,
                  },
                }),
              }}
            >
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', minHeight: 22, gap: 1 }}>
                <Typography component="h3" sx={{ ...labelSx({ track: '0.16em', size: '0.78rem' }), color: 'var(--fg)' }}>
                  {plan.name}
                </Typography>
                {isFeatured && (
                  <Typography component="span" sx={{ ...labelSx({ track: '0.08em', size: '0.62rem' }), color: 'var(--accent)' }}>
                    {d.plans.popular}
                  </Typography>
                )}
              </Stack>

              <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)', minHeight: { md: 44 } }}>
                {plan.forWho}
              </Typography>

              <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', mt: 3 }}>
                <Typography
                  component="span"
                  sx={{ fontFamily: (th) => th.typography.h1.fontFamily, fontWeight: 700, fontSize: '2.5rem', letterSpacing: '-0.02em', lineHeight: 1, color: 'var(--fg)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {plan.price}
                </Typography>
                <Typography component="span" sx={{ fontFamily: mono, fontSize: '0.8rem', color: 'var(--fg-dim)' }}>
                  {d.plans.currency}
                </Typography>
              </Stack>
              {/* Enterprise is charged for each branch, so the rate has to say so beside itself.
                  A per-location rate read as a whole bill is out by the number of branches, which
                  is the one number a chain is here to work out. */}
              <Typography component="p" sx={{ mt: 0.75, ...labelSx({ track: '0.1em', size: '0.7rem' }), color: 'var(--fg-faint)' }}>
                {plan.perLocation ? d.plans.perMonthPerLocation : d.plans.perMonth}
              </Typography>
              {/* The licence, printed against the rate rather than left to the notes below.
                  The monthly figure is the smallest number on this page and the licence is the
                  largest, and a reader who meets the first without the second has been told the
                  price is 15,000. Set in body copy rather than the label face because it is a
                  sentence to be read, not a caption to be skimmed. */}
              <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)' }}>
                {plan.perLocation ? d.plans.licenceNotePerLocation : d.plans.licenceNote}
              </Typography>

              {/* Limits are the number a restaurant actually checks first. */}
              <Stack direction="row" sx={{ mt: 3, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
                {[
                  { value: plan.locations, label: d.plans.limitLocations },
                  { value: plan.users, label: d.plans.limitUsers },
                ].map((limit, k) => (
                  <Box
                    key={limit.label}
                    sx={{ flex: 1, py: 1.5, borderLeft: k === 1 ? '1px solid var(--rule)' : 'none', pl: k === 1 ? 2 : 0 }}
                  >
                    <Typography component="p" sx={{ fontFamily: mono, fontSize: '0.95rem', color: 'var(--fg)' }}>
                      {limit.value}
                    </Typography>
                    <Typography component="p" sx={{ ...labelSx({ track: '0.1em', size: '0.64rem' }), color: 'var(--fg-faint)' }}>
                      {limit.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              {i > 0 && (
                <Typography component="p" sx={{ mt: 2.5, ...labelSx({ track: '0.06em', size: '0.7rem', caps: false }), color: 'var(--fg-faint)' }}>
                  {t('plans.includesLabel', { plan: d.plans.items[i - 1].name })}
                </Typography>
              )}

              {/* Two columns once the list is long enough to need them.
                  Professional lists twelve things and Enterprise five, so in one column the tall
                  card set the row height and the short one carried 250px of void above its button —
                  the pair read as a mistake rather than as two offers. Folding the long list into
                  two columns brings the cards to nearly the same height, and it is denser to scan:
                  twelve short phrases in a single column is a list somebody's eye slides down
                  without reading. Rows are tighter than body copy for the same reason — each item
                  is a phrase, not a sentence, and 1.6 leading is set for prose. */}
              <Box
                component="ul"
                sx={{
                  listStyle: 'none',
                  m: 0,
                  mt: i > 0 ? 1.5 : 2.5,
                  p: 0,
                  display: 'grid',
                  gridTemplateColumns: {
                    md: plan.features.length >= 8 ? 'repeat(2, minmax(0,1fr))' : '1fr',
                  },
                  columnGap: { md: 2.5 },
                  rowGap: 0.9,
                }}
              >
                {plan.features.map((feature) => (
                  <Box component="li" key={feature} sx={{ display: 'grid', gridTemplateColumns: '18px minmax(0,1fr)', gap: 1.25, alignItems: 'start' }}>
                    <Box aria-hidden sx={{ color: 'var(--accent)', mt: '1px' }}>
                      <CheckIcon size={16} />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'var(--fg-dim)', lineHeight: 1.45 }}>
                      {feature}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ flexGrow: 1, minHeight: 24 }} />
              {/* A press here used to open a mail client with the plan name in the subject, which
                  asked somebody who wants to buy something to compose an email first. Now it hands
                  the plan to the callback form at the foot of the page and puts the cursor in it:
                  the visitor types a name and a number, and we ring them. Still outlined rather than
                  filled — Get Started keeps the one blue button on the page. */}
              <Button
                onClick={() => {
                  askForCallback(plan.name);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outlined"
                fullWidth
                sx={{
                  borderColor: isFeatured ? 'var(--fg)' : 'var(--fg-faint)',
                  color: 'var(--fg)',
                  '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' },
                }}
              >
                {t('plans.choose', { plan: plan.name })}
              </Button>
            </Stack>
          );
        })}
      </Box>

      {/* What the cards cannot say, in the order a buyer meets it.
          The licence first: it is the whole difference between this and every subscription in
          Addis, it is why the monthly figure is a third of what it was, and it is the one thing a
          competitor cannot match without giving up their own licensing category.
          Then the day-one total, 171,350, which is the number that decides whether the conversation
          continues — and it is lower than the 198,950 the subscription asked, which is worth a
          reader working out for themselves rather than being told.
          Every figure on this page is VAT-inclusive: it is what the restaurant hands over, which is
          the only number they can check against their own bank. The net figures and the tax shown
          separately belong on the invoice and in Schedule 2 of the supply agreement, not here.
          The earn-back reads last because it only means anything once both figures have been met. */}
      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0,1fr))' },
          gap: { xs: 3, md: 4 },
        }}
      >
        {[
          {
            label: d.plans.setupLabel,
            figure: d.plans.setupFigure,
            figureNote: d.plans.setupFigureNote,
            lines: d.plans.setupLines,
          },
          {
            label: d.plans.termsLabel,
            figure: d.plans.termsFigure,
            figureNote: d.plans.termsFigureNote,
            lines: d.plans.termsLines,
          },
          {
            label: d.plans.roiLabel,
            figure: d.plans.roiFigure,
            figureNote: d.plans.roiFigureNote,
            lines: d.plans.roiLines,
          },
        ].map((note) => (
          <Box key={note.label} sx={{ borderTop: '2px solid var(--rule)', pt: 2.5 }}>
            <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
              {note.label}
            </Typography>

            {/* The figure first, because a price is scanned before it is read. Set in the display
                face at the size the plan cards use for their rate, so the three numbers a buyer
                actually leaves with — the term, the commissioning, what it has to earn — carry the
                same weight as the monthly rate above them. */}
            <Typography
              component="p"
              sx={{
                mt: 1.75,
                fontFamily: (th) => th.typography.h1.fontFamily,
                fontWeight: 700,
                fontSize: '1.75rem',
                lineHeight: 1.1,
                letterSpacing: '-0.015em',
                color: 'var(--fg)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {note.figure}
            </Typography>
            <Typography
              component="p"
              sx={{ mt: 0.6, ...labelSx({ track: '0.06em', size: '0.66rem' }), color: 'var(--fg-faint)' }}
            >
              {note.figureNote}
            </Typography>

            {/* One clause a line, and only on the page that exists to carry them.
                On the home page these three notes ran to eleven lines of instalments, terms and
                arithmetic under a section that had already made its point — the three figures. A
                brochure states the price; the conditions on it belong where somebody has gone
                looking for them, which is now a page of its own, and the link below leads there. */}
            {onPricingPage && (
              <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, display: 'grid', rowGap: 1.25 }}>
                {note.lines.map((line) => (
                  <Typography
                    key={line}
                    component="li"
                    variant="body2"
                    sx={{ color: 'var(--fg-dim)', lineHeight: 1.6 }}
                  >
                    {line}
                  </Typography>
                ))}
              </Box>
            )}
          </Box>
        ))}
      </Box>

      {/* VAT, once, under all three notes rather than repeated against each figure.
          Every number above it already includes the tax — 119,600 is 104,000 and the fifteen per
          cent — and a page quoting six-figure sums without saying which it is invites the reader to
          compute the wrong total. Set faint and small because it qualifies the prices rather than
          competing with them, but it is not a disclaimer to be missed: it is the last thing between
          the reader and a number they will otherwise hear first on the phone. */}
      {/* Said once per document. On the price page the full table follows this section and carries
          the note under itself, where it qualifies every figure rather than only these two. */}
      {!onPricingPage && (
        <Typography
          component="p"
          variant="body2"
          sx={{ mt: { xs: 3, md: 4 }, color: 'var(--fg-faint)' }}
        >
          {d.plans.vatNote}
        </Typography>
      )}

      {/* Onward to the price page, and only from here.
          This section is the summary; that page is the whole list, the terms and the four
          questions a caller asks. The link is what tells a crawler which of the two is the
          document about the price — and it is the one a reader who is doing sums rather than
          browsing actually wants. Hidden on the price page itself, where it would point at the
          page it is on. */}
      {!onPricingPage && (
        <Box
          component="a"
          href={pathFor({ kind: 'pricing' }, lang)}
          sx={{
            display: 'inline-block',
            mt: 2.5,
            fontWeight: 500,
            color: 'var(--accent)',
            textDecoration: 'underline',
            textDecorationThickness: '1px',
            textUnderlineOffset: '4px',
            textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
            transition: 'text-decoration-color 120ms',
            '&:hover': { textDecorationColor: 'currentColor' },
          }}
        >
          {d.pricing.fromHome}
        </Box>
      )}
    </Section>
  );
}
