import { createTheme, type Theme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

/**
 * Easymaz design tokens.
 *
 * Colour is a state machine, not decoration. Three hues, three meanings,
 * used nowhere else on the page:
 *   signal (blue)  = the cloud / synced / primary action
 *   local  (green) = running on the box, in the restaurant, no line needed
 *   queue  (amber) = held on the box, waiting to register with the Tax Authority
 *
 * The green is not a free choice any more: the logo's disc is #6AB187, so the
 * page's "on-premise" green has to be a member of that family or the header
 * ends up carrying two unrelated greens. See `brand` and `local` below.
 */
export const tokens = {
  /** near-black chrome with a faint green cast */
  ink: '#0E1513',
  /** a step below ink, for the darker of two alternating grounds in dark mode */
  pitch: '#070C0B',
  /** light ground: a cool neutral, deliberately not cream */
  paper: '#F5F6F3',

  /**
   * The logo's own green, lifted straight out of the brand file. This is the
   * disc in the mark and nothing else — it is 2.35:1 on `paper`, so it is not
   * a colour anything readable may be set in. Never recolour it; the palette
   * moves around it.
   */
  brand: '#6AB187',

  /** the product's own accent */
  signal: '#2F6FEB',

  /**
   * On-premise / offline-safe, retuned onto the brand's hue (145°) from the
   * teal #0F7A66 it used to be — 169°, which read as a second, unrelated green
   * next to the logo.
   *
   * It has to be a pair. No single green clears 4.5:1 against both `paper` and
   * `ink`: paper demands a relative luminance below 0.161 and ink demands
   * above 0.200. `onLight` is the brand hue darkened until it passes on paper
   * (5.59:1); `onDark` is the brand green itself, which is 7.27:1 on ink — so
   * on the dark grounds the page's green literally *is* the logo's green.
   *
   * Read it through `var(--local)`, which `toneVars()` sets from the ground it
   * is painting. It is deliberately not a plain string, so that a call site
   * cannot quietly pick the wrong one.
   */
  local: { onLight: '#2A6F47', onDark: '#6AB187' },

  /** waiting to register */
  queue: '#C98A21',
} as const;

/**
 * One type programme — Noto — for both scripts.
 *
 * `display` names a single family that covers Latin *and* Ethiopic:
 * @fontsource/noto-serif-ethiopic ships both subsets under the family name
 * 'Noto Serif Ethiopic', and its Latin glyphs are Noto Serif (identical
 * advance widths, checked against @fontsource/noto-serif). So an English
 * heading and its Amharic counterpart are the same typeface, and a heading
 * that mixes scripts — most of them do, "የምግብ ቤት POS", "14,900 ETB" — is set
 * in one font rather than two. It is also a serif, which is what the Easymaz
 * wordmark actually is, so the logo is no longer the only serif on the page.
 *
 * `body` and `mono` stay sans. All five faces report identical vertical
 * metrics (xHeight 536, capHeight 714, typoAscender 1069, typoDescender -293
 * at 1000 upem), so nothing shifts when a line changes script.
 *
 * Figures: Noto Serif's digits are all 559 units wide and Noto Sans's are all
 * 572 — tabular by construction, before anything asks for `tnum`. That is why
 * the display face is a Noto and not, say, Playfair Display, whose figures are
 * proportional and which ships no `tnum` feature at all.
 */
const display = "'Noto Serif Ethiopic', Georgia, serif";
const body = "'Noto Sans', 'Noto Sans Ethiopic', system-ui, sans-serif";
export const mono = "'Noto Sans Mono', 'Noto Sans Ethiopic', ui-monospace, monospace";

export const fonts = { display, body, mono };

/**
 * Ethiopic gets a third of the Latin tracking.
 *
 * Tracked-out capitals are a Latin device. Ethiopic has no case, so
 * `text-transform: uppercase` does nothing to it, and letter-spacing built to
 * separate Latin capitals only pulls the syllables of an Amharic word apart.
 * A ratio rather than a flat value keeps the hierarchy the labels already have
 * — 0.16em still reads wider than 0.06em — without the gaps.
 */
const AM_TRACK_RATIO = 1 / 3;

export function amTrack(track: string): string {
  const em = Number.parseFloat(track);
  if (!Number.isFinite(em)) return track;
  return `${Math.round(em * AM_TRACK_RATIO * 1000) / 1000}em`;
}

/**
 * The one recipe for a tracked mono label, and the only place the Amharic
 * correction is written down.
 *
 * Every eyebrow, stamp, plan name, step label and unit caption on the page goes
 * through here or through the `eyebrow` typography variant. Before this existed
 * a dozen call sites set `fontFamily: mono` plus a `letterSpacing` inline, which
 * meant each of them silently opted out of the `:lang(am)` correction.
 *
 * Nothing but tracking is opinionated: no line-height is set, so a label keeps
 * whatever leading its context gives it.
 */
export function labelSx(opts: { track: string; size?: string; caps?: boolean; weight?: number }) {
  const { track, size = '0.72rem', caps = true, weight } = opts;
  return {
    fontFamily: mono,
    fontSize: size,
    letterSpacing: track,
    ...(caps ? { textTransform: 'uppercase' as const } : {}),
    ...(weight === undefined ? {} : { fontWeight: weight }),
    '&:lang(am)': { letterSpacing: amTrack(track) },
  };
}

declare module '@mui/material/styles' {
  interface TypographyVariants {
    eyebrow: CSSProperties;
    data: CSSProperties;
  }
  interface TypographyVariantsOptions {
    eyebrow?: CSSProperties;
    data?: CSSProperties;
  }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    eyebrow: true;
    data: true;
  }
}

export function buildTheme(mode: 'light' | 'dark'): Theme {
  const dark = mode === 'dark';

  return createTheme({
    cssVariables: false,
    palette: {
      mode,
      primary: { main: tokens.signal, contrastText: '#FFFFFF' },
      secondary: {
        main: dark ? tokens.local.onDark : tokens.local.onLight,
        contrastText: dark ? tokens.ink : '#FFFFFF',
      },
      warning: { main: tokens.queue },
      background: {
        default: dark ? tokens.ink : tokens.paper,
        paper: dark ? '#151E1B' : '#FFFFFF',
      },
      text: {
        primary: dark ? '#E9EEEC' : tokens.ink,
        secondary: dark ? 'rgba(233,238,236,0.64)' : 'rgba(14,21,19,0.62)',
      },
      divider: dark ? 'rgba(233,238,236,0.14)' : 'rgba(14,21,19,0.12)',
    },
    shape: { borderRadius: 4 },
    typography: {
      fontFamily: body,
      // Display is Noto Serif at one weight. A serif carries less negative
      // tracking than the grotesque this replaced: -0.02em where Archivo took
      // -0.035em, because tightening a bracketed serif closes its counters
      // before it tightens the word.
      h1: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: 'clamp(2.2rem, 5.6vw, 4rem)',
        lineHeight: 1.06,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: 'clamp(1.7rem, 3.6vw, 2.6rem)',
        lineHeight: 1.12,
        letterSpacing: '-0.018em',
      },
      h3: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
        lineHeight: 1.2,
        letterSpacing: '-0.012em',
      },
      h4: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: '1.0625rem',
        lineHeight: 1.34,
        letterSpacing: '-0.005em',
      },
      body1: { fontSize: '1.0625rem', lineHeight: 1.62 },
      body2: { fontSize: '0.9375rem', lineHeight: 1.6 },
      eyebrow: {
        fontFamily: mono,
        fontWeight: 500,
        fontSize: '0.7rem',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        lineHeight: 1.4,
      },
      data: {
        fontFamily: mono,
        fontWeight: 400,
        fontSize: '0.8125rem',
        letterSpacing: '0.01em',
        lineHeight: 1.5,
      },
      // Buttons are body sans, not display. A serif at 15px in a filled
      // button reads as a pull-quote, and the label is a control, not a voice.
      button: {
        fontFamily: body,
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '0.005em',
        fontSize: '0.9375rem',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { WebkitFontSmoothing: 'antialiased', scrollBehavior: 'smooth' },
          body: {
            overflowX: 'hidden',
            // This product prints receipts and quotes prices in ETB, so digits
            // line up in columns everywhere by default. Every face here
            // already has fixed-width digits; the declaration is here so that
            // stays true if one is ever swapped.
            fontVariantNumeric: 'tabular-nums',
          },
          '@media (prefers-reduced-motion: reduce)': {
            html: { scrollBehavior: 'auto' },
            '*, *::before, *::after': {
              animationDuration: '0.001ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '0.001ms !important',
            },
          },
          // Ethiopic has no descender-heavy Latin rhythm and no business with
          // negative tracking; give Amharic headings room to breathe. The size
          // step is smaller than it used to be — the display face now covers
          // both scripts, so this is only correcting for Ethiopic looking
          // larger at a given size, not for two different fonts' metrics.
          ':lang(am) h1, :lang(am) h2, :lang(am) h3': {
            letterSpacing: '0',
            lineHeight: 1.3,
          },
          ':lang(am) h1': { fontSize: 'clamp(2.05rem, 5.2vw, 3.5rem)' },
          // Tracked-out capitals are a Latin device. Ethiopic has no case, so
          // uppercase does nothing and 0.14em only pulls the syllables apart.
          ':lang(am) .MuiTypography-eyebrow': { letterSpacing: amTrack('0.14em') },
          '::selection': { background: tokens.signal, color: '#fff' },
          // One visible focus ring for everything, including MUI's buttons,
          // which otherwise only change their background on focus.
          'a:focus-visible, button:focus-visible, input:focus-visible, [tabindex]:focus-visible': {
            outline: `2px solid ${tokens.signal}`,
            outlineOffset: '2px',
            borderRadius: '2px',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 3, paddingInline: 20, paddingBlock: 11 },
          outlined: { borderWidth: 1 },
        },
      },
      MuiLink: { defaultProps: { underline: 'none' } },
    },
  });
}
