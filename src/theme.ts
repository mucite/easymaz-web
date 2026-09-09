import { createTheme, type Theme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

/**
 * Easymaz design tokens.
 *
 * One accent, and it is the logo's green rather than a colour chosen beside it.
 *
 * The page used to carry three accents — blue for the cloud, green for
 * on-premise, amber for waiting to register — a state machine that read well
 * while the page argued about outages and meant nothing once that argument came
 * off. What replaced it was an avocado picked for contrast, which left the mark
 * in the header carrying a green nothing else on the page shared.
 *
 * So the accent is now derived from the mark: hue 144.5° and saturation 31%,
 * the logo's own, darkened until it is legible. Not a colour that goes with the
 * logo — the same colour, at a different lightness.
 *
 * It takes a solid and a pair, because no single lightness clears 4.5:1 on
 * every ground the page paints. `accent` is the solid: it fills buttons and
 * draws rules, and at 5.14:1 against white its label is legible. `accentOn` is
 * for accent-coloured *text and icons*, picked for the ground under them —
 * 5.73:1 on paper, and on a dark ground it is the mark's own #6AB187 at 7.27:1,
 * so there the page's accent and the logo are the same value. Read it through
 * `var(--accent)`, which `toneVars()` sets from the ground it is painting, so a
 * call site cannot quietly choose the wrong one.
 */
export const tokens = {
  /** near-black chrome with a faint green cast */
  ink: '#0E1513',
  /**
   * The second dark ground, and a step *up* from ink rather than down.
   *
   * It was #070C0B — ink darkened — which made the dark page two near-blacks
   * 1.1:1 apart: the alternation that structures the light page disappeared,
   * and the sections ran together into one slab. Lifting instead of deepening
   * gives the same job a value the eye can actually see, on the same hue, and
   * it lets a white product capture sit on a ground that is not the darkest
   * thing on the page.
   *
   * Derived rather than picked: ink's own hue (162.9°) and saturation (20%),
   * lifted until it is 1.19:1 against ink — the same step `mist` makes against
   * `paper`, so the alternation has one rhythm in both themes. Text holds
   * 13.3:1 on it and the mark's green 6.1:1.
   */
  pitch: '#1A2623',
  /** light ground: a cool neutral, deliberately not cream */
  paper: '#F5F6F3',

  /**
   * The second light ground, for the sections that alternate against `paper`.
   *
   * It replaced near-black. The dark slabs were not decoration — they marked
   * the parts of the story about the lights going out, and the page dimmed
   * where the network did. That story came off the page with the outage
   * section, which left two full-height black bands in the middle of a
   * brochure, doing nothing but shouting.
   *
   * This is the brand hue at L88, so the alternation belongs to the same
   * palette as everything else: 1.19:1 against paper — a step the eye reads as
   * a new section without a jolt — while text on it holds 14.4:1, accent text
   * 4.83:1, and a white card lifts off it at 1.29:1 where on paper it barely
   * showed at all.
   */
  mist: '#DCE5E0',

  /**
   * The mark's green, lifted straight out of the brand file, and the value the
   * whole palette is now derived from. It is 2.35:1 on `paper`, so it is still
   * not a colour anything readable may be set in on a light ground. Never
   * recolour it; everything else moves around it.
   */
  brand: '#6AB187',

  /** the accent, filled: the mark's hue and saturation at L36 */
  accent: '#3F7957',

  /** the accent as text or an icon, chosen for the ground it sits on */
  accentOn: { onLight: '#386B4D', onDark: '#6AB187' },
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
      primary: { main: tokens.accent, contrastText: '#FFFFFF' },
      secondary: {
        main: dark ? tokens.accentOn.onDark : tokens.accentOn.onLight,
        contrastText: dark ? tokens.ink : '#FFFFFF',
      },
      background: {
        default: dark ? tokens.ink : tokens.paper,
        // Lifted with `pitch` below it: at #151E1B a card was inside a hair of the
        // new tint ground and stopped reading as a card at all on those sections.
        // 1.19:1 above the tint, which is the same step again — so a card lifts
        // off either ground by as much as the grounds differ from each other.
        paper: dark ? '#23342F' : '#FFFFFF',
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
          '::selection': { background: tokens.accent, color: '#fff' },
          // One visible focus ring for everything, including MUI's buttons,
          // which otherwise only change their background on focus.
          'a:focus-visible, button:focus-visible, input:focus-visible, [tabindex]:focus-visible': {
            outline: `2px solid ${tokens.accent}`,
            outlineOffset: '2px',
            borderRadius: '2px',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          // One radius for everything that holds content, buttons included. The page was carrying
          // 2, 3, 4 and 5 at once, which is the sort of difference nobody names and everybody
          // registers as approximate.
          root: { borderRadius: 4, paddingInline: 20, paddingBlock: 11 },
          outlined: { borderWidth: 1 },
        },
      },
      MuiLink: { defaultProps: { underline: 'none' } },
      MuiChip: { styleOverrides: { root: { borderRadius: 2 } } },
    },
  });
}
