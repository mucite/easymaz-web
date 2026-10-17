import { Box, Typography } from '@mui/material';
import { Shell } from './Section';
import { PrimaryAction, TonalAction } from './Actions';
import { Shot } from './Shot';
import { SPACE } from './layout';
import { toneVars } from './tone';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor } from '../routes';


/**
 * A real restaurant kitchen behind the board: no people, the pass with its ladles and plates
 * (Unsplash, Jaz. Mine; free licence), 16:10 in AVIF with WebP as the fallback.
 */
const WIDTHS = [880, 1280, 1584] as const;
const srcset = (ext: 'avif' | 'webp') => WIDTHS.map((w) => `/hero/kitchen-${w}.${ext} ${w}w`).join(', ');
const SIZES = '(min-width: 1200px) 520px, (min-width: 900px) 46vw, 66vw';

const SCREENS = ['menu', 'order', 'receipt'] as const;

/** The live dot: the action green, on a chip that is white in both themes. */
const DOT = '#1E5B44';

/**
 * The product stage: a real kitchen (no people) as the base card, the kitchen board on a tablet
 * over its top right and the diner's phone over its bottom left, switched between three
 * screens by an M3 segmented button. No script: the segments are radio buttons and the stage reads which one is
 * checked with :has(). Every piece is placed in container units (cqw) of the stage, whose shape is
 * fixed by aspect-ratio, so the layout is known before any image arrives and nothing shifts.
 */
const geometrySx = {
  // Geometry, in hundredths of the stage's width. Tablet and wide screens first.
  '--photo-l': '7cqw',
  '--photo-t': '14cqw',
  '--photo-w': '89cqw',
  '--tab-w': '40cqw',
  '--phone-w': '27cqw',
  '--bezel': '1cqw',
  '@media (max-width: 599.95px)': {
    '--photo-l': '10cqw',
    '--photo-t': '0cqw',
    '--photo-w': '90cqw',
    '--phone-w': '34cqw',
    '& .live': { top: '12px', bottom: 'auto' },
    '& .stage': { aspectRatio: '100 / 95' },
  },
  // A tablet held upright: the hero is one column, so the stage turns landscape to stay short.
  '@media (min-width: 600px) and (max-width: 899.95px)': {
    '--photo-l': '9cqw',
    '--photo-t': '8cqw',
    '--photo-w': '66cqw',
    '--tab-w': '36cqw',
    '--phone-w': '19cqw',
    '--bezel': '0.8cqw',
    '& .stage': { aspectRatio: '100 / 60' },
  },
  position: 'relative',
  containerType: 'inline-size',
} as const;

const stageSx = {
  position: 'relative',
  aspectRatio: '100 / 96',

  '& .device': {
    position: 'absolute',
    boxSizing: 'border-box',
    padding: 'var(--bezel)',
    backgroundColor: '#18181B',
    boxShadow: '0 0 0 1px var(--rule), var(--c-shadow)',
    animation: 'heroRise 450ms cubic-bezier(0.2, 0, 0, 1) backwards',
    transition: 'transform 200ms cubic-bezier(0.2, 0, 0, 1), box-shadow 200ms',
  },
  '& .device img': { display: 'block', width: '100%', height: '100%' },
  // A real kitchen as the base card, the board on a tablet over its top right. On a phone the
  // board alone is the stage (see geometrySx).
  '& .photo': {
    position: 'absolute',
    left: 'var(--photo-l)',
    top: 'var(--photo-t)',
    width: 'var(--photo-w)',
    aspectRatio: '16 / 10',
    borderRadius: '16px',
    overflow: 'hidden',
    backgroundColor: 'var(--c-soft)',
  },
  '& .photo picture': { display: 'block', height: '100%' },
  '& .photo img': { display: 'block', width: '100%', height: '100%', objectFit: 'cover' },
  '& .tablet': { top: 0, right: 0, width: 'var(--tab-w)', borderRadius: '2.2cqw', animationDelay: '40ms' },
  '@media (max-width: 599.95px)': {
    '& .photo': { display: 'none' },
    '& .tablet': { left: 'var(--photo-l)', top: 'var(--photo-t)', right: 'auto', width: 'var(--photo-w)' },
  },
  '& .tablet .screen': { aspectRatio: '1280 / 800', borderRadius: '1.2cqw', overflow: 'hidden', backgroundColor: '#fff' },
  '& .phone': { left: 0, bottom: 0, width: 'var(--phone-w)', borderRadius: '4.4cqw', zIndex: 2, animationDelay: '140ms' },
  '& .phone .screen': {
    position: 'relative',
    aspectRatio: '828 / 1720',
    borderRadius: '3.4cqw',
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  '& .phone .screen picture': {
    position: 'absolute',
    inset: 0,
    opacity: 0,
    visibility: 'hidden',
    transition: 'opacity 200ms, visibility 0s 200ms',
  },
  '& .phone .screen img': { objectFit: 'contain', objectPosition: 'top' },
  '@media (hover: hover) and (pointer: fine)': {
    '& .device:hover': { transform: 'translateY(-4px)', boxShadow: '0 0 0 1px var(--rule), 0 2px 4px rgba(0,0,0,0.08), 0 16px 32px rgba(0,0,0,0.1)' },
  },
  '@keyframes heroRise': {
    from: { opacity: 0, transform: 'translateY(16px)' },
    to: { opacity: 1, transform: 'none' },
  },
  '@keyframes heroPulse': {
    from: { transform: 'scale(1)', opacity: 0.55 },
    to: { transform: 'scale(2.6)', opacity: 0 },
  },
  '@media (prefers-reduced-motion: reduce)': {
    '& .device': { animation: 'none', transition: 'none' },
    '& .live i::after': { animation: 'none' },
  },

  // The live chip: an M3 assist chip, on the photograph.
  '& .live': {
    position: 'absolute',
    right: '12px',
    bottom: '12px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    height: 32,
    m: 0,
    px: 1.5,
    borderRadius: '8px',
    backgroundColor: '#FFFFFF',
    color: '#191C1A',
    fontSize: '0.8125rem',
    fontWeight: 600,
    lineHeight: 1,
    whiteSpace: 'nowrap',
    boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.08)',
  },
  '& .live i': { position: 'relative', width: 8, height: 8, borderRadius: '50%', backgroundColor: DOT, flexShrink: 0 },
  '& .live i::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    backgroundColor: DOT,
    animation: 'heroPulse 1.6s cubic-bezier(0, 0, 0.2, 1) infinite',
  },
} as const;

/** M3 segmented button, built from radio inputs so it is a real, keyboard-operable choice. */
const segSx = {
  mt: 3,
  // From a tablet up it sits in the stage, beside the phone and under the photograph.
  '@media (min-width: 600px)': {
    position: 'absolute',
    mt: 0,
    left: 'calc(var(--phone-w) + 4cqw)',
    top: 'calc(var(--photo-t) + var(--photo-w) * 0.625 + 4cqw)',
    // Never past the stage's right edge: on a small laptop the three segments share what is left.
    maxWidth: 'calc(100% - var(--phone-w) - 4cqw)',
  },
  '& .segs': { display: 'flex', maxWidth: '100%', border: '1px solid var(--rule-strong)', borderRadius: 999, overflow: 'hidden' },
  '& label': { position: 'relative', display: 'block', cursor: 'pointer', flex: '1 1 auto', minWidth: 0 },
  '& label + label': { borderLeft: '1px solid var(--rule-strong)' },
  '& input': { position: 'absolute', inset: 0, opacity: 0, m: 0, cursor: 'pointer' },
  '& span': {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    minHeight: 40,
    width: '100%',
    minWidth: { xs: 88, md: 96, lg: 104 },
    px: 2,
    boxSizing: 'border-box',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: 'var(--fg)',
    transition: 'background-color 120ms',
  },
  '& svg': { display: 'none', width: 18, height: 18, flexShrink: 0 },
  '& label:hover input:not(:checked) + span': { backgroundColor: 'color-mix(in srgb, var(--fg) 8%, transparent)' },
  '& input:checked + span': { backgroundColor: 'var(--c-primary)', color: 'var(--c-on-primary)' },
  '& input:checked + span svg': { display: 'block' },
  '& input:focus-visible + span': { outline: '3px solid var(--c-focus)', outlineOffset: '-3px', borderRadius: 999 },
} as const;

/** The screen on the phone follows the checked segment. */
const switchSx = Object.fromEntries(
  SCREENS.map((s) => [
    `&:has(#hero-screen-${s}:checked) .scr-${s}`,
    { opacity: 1, visibility: 'visible', transition: 'opacity 200ms, visibility 0s' },
  ]),
);

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Hero() {
  const d = useDict();
  const lang = useLang();
  const st = d.hero.stage;
  const alts = { menu: d.qrMenu.menuAlt, order: d.qrMenu.orderAlt, receipt: d.qrMenu.receiptAlt };

  return (
    <Box data-tone="base" sx={{ ...toneVars('base'), pt: SPACE.head, pb: SPACE.section }}>
      <Shell>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: 'minmax(0, 1.15fr) minmax(0, 1fr)' },
            columnGap: { md: 6 },
            rowGap: SPACE.content,
            alignItems: 'center',
          }}
        >
          <Box>
            {/* The eyebrow as an M3 tonal chip: the one place on the site that wears one. */}
            <Typography
              component="p"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 32,
                m: 0,
                px: 1.5,
                py: 0.5,
                boxSizing: 'border-box',
                border: '1px solid var(--rule)',
                borderRadius: '8px',
                backgroundColor: 'var(--c-chip)',
                color: 'var(--c-on-chip)',
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: 1.4,
              }}
            >
              {d.hero.eyebrow}
            </Typography>
            {/* One sentence a line, so the pair reads as a pair at every width instead of breaking
                wherever the column ends ("counted. Every"). */}
            <Typography
              variant="h1"
              sx={{
                mt: 2,
                // Sized so each sentence holds one line beside the stage on a laptop and up.
                fontSize: { xs: '2.375rem', sm: '3rem', md: 'clamp(2.5rem, 3.6vw, 3.25rem)' },
                '& > span': { display: 'block' },
              }}
            >
              {d.hero.title.split(/(?<=[.።])\s+/).map((sentence) => (
                <span key={sentence}>{sentence}</span>
              ))}
            </Typography>
            <Box
              component="ul"
              sx={{
                listStyle: 'none',
                m: 0,
                mt: 4,
                p: 0,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                columnGap: 3,
                rowGap: 2,
              }}
            >
              {d.hero.points.map((point) => (
                <Typography
                  key={point}
                  component="li"
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '24px minmax(0, 1fr)',
                    columnGap: 1.5,
                    alignItems: 'start',
                    color: 'var(--fg)',
                    fontSize: '1.0625rem',
                    fontWeight: 500,
                    lineHeight: 1.45,
                    '& svg': {
                      width: 24,
                      height: 24,
                      p: '4px',
                      boxSizing: 'border-box',
                      borderRadius: '50%',
                      color: 'var(--c-on-primary)',
                      backgroundColor: 'var(--c-primary)',
                      // Centred on the first line of text.
                      mt: 'calc((1.45em - 24px) / 2)',
                    },
                  }}
                >
                  <Check />
                  <span>{point}</span>
                </Typography>
              ))}
            </Box>
            <Box sx={{ mt: 4, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              {/* The header carries "Ask for a call"; the hero leads to the prices instead, so the
                  same button is not on screen twice. */}
              <PrimaryAction href={pathFor({ kind: 'pricing' }, lang)}>{d.hero.secondary}</PrimaryAction>
              <TonalAction href="#how">{d.hero.tour}</TonalAction>
            </Box>
          </Box>

          <Box sx={{ ...geometrySx, ...switchSx, width: '100%' }}>
            <Box className="stage" sx={stageSx}>
              <div className="photo">
                <picture>
                  <source type="image/avif" srcSet={srcset('avif')} sizes={SIZES} />
                  <source type="image/webp" srcSet={srcset('webp')} sizes={SIZES} />
                  {/* Decorative: a kitchen, which the copy beside it does not need described. */}
                  <img src="/hero/kitchen-1280.webp" width={1280} height={800} alt="" loading="eager" fetchPriority="high" decoding="async" />
                </picture>
              </div>

              <Box className="device tablet">
                <Shot className="screen" name="kitchen" lang={lang} alt={d.qrMenu.kitchenAlt} eager />
                <p className="live">
                  <i aria-hidden />
                  {st.live}
                </p>
              </Box>

              <Box className="device phone">
                <Box className="screen">
                  {SCREENS.map((s) => (
                    <Shot key={s} className={`scr-${s}`} name={s} lang={lang} alt={alts[s]} eager={s === 'menu'} />
                  ))}
                </Box>
              </Box>
            </Box>

            <Box role="radiogroup" aria-label={st.label} className="hero-seg" sx={segSx}>
              <div className="segs">
                {SCREENS.map((s) => (
                  <label key={s}>
                    <input type="radio" name="hero-screen" id={`hero-screen-${s}`} value={s} defaultChecked={s === 'menu'} />
                    <span>
                      <Check />
                      {st[s]}
                    </span>
                  </label>
                ))}
              </div>
            </Box>
          </Box>
        </Box>
      </Shell>
    </Box>
  );
}
