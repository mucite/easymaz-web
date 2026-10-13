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

  /**
   * The call button's fill, and the one colour on the page that is not the mark's green — on
   * purpose. The handset is the shortest way from a visitor to a person, and in green it sat in the
   * bar as one more control. Amber rather than red: red on a phone reads as a missed call or an
   * error. Filled, never a stroke: it is 1.9:1 on paper, so the handset on it is `ink`, at 10.6:1.
   */
  call: '#F2B33D',
} as const;

/**
 * Manrope for both scripts' company, Noto Sans Ethiopic for Ethiopic itself.
 *
 * <p>The brief was "make the font as in mollie.com", then "maybe use Manrope". Manrope is the
 * geometric-humanist sans that reads the way current software marketing reads: flat, tight, no
 * serif, a low-contrast g and a very slightly squared bowl.
 *
 * <p>The objection to a Latin-only display face was that most headings here mix scripts —
 * "መመሪያ ቁጥር 1142/2026", "የምግብ ቤት POS", "14,900 ETB" — so the two halves of one line get set in two
 * typefaces. That objection survives, but it stops mattering at these metrics. Normalised to the em,
 * Manrope and Noto Sans Ethiopic are within a percent of each other on every vertical measure:
 *
 *   Manrope             xHeight 0.540  capHeight 0.720  ascender 1.066  descender -0.300
 *   Noto Sans Ethiopic  xHeight 0.536  capHeight 0.714  ascender 1.069  descender -0.293
 *
 * (Read off the shipped files with fontTools; Manrope is 2000 upem, Noto 1000.) So an Ethiopic word
 * and a Latin word on one line share a baseline, reach the same height, and set the same line box.
 * The two faces differ in drawing, not in size, which is the difference a reader forgives.
 *
 * <p>One thing Manrope does not inherit from Noto: its figures are proportional by default
 * (0 is 1220 units, 1 is 780). Noto's were tabular by construction, and this page is full of
 * columns of money. Manrope ships `tnum`, so `font-variant-numeric: tabular-nums` is set once on
 * the body in CssBaseline rather than at each price. Remove that and the pricing table's birr
 * figures stop lining up.
 *
 * <p>Display is Manrope at 700 with the body at 400/500/600 — one family, four files, no serif.
 * Mono stays Noto Sans Mono for receipts, eyebrows and nav, with Noto Sans Ethiopic behind it.
 */
const display = "'Manrope', 'Noto Sans Ethiopic', system-ui, sans-serif";
const body = "'Manrope', 'Noto Sans Ethiopic', system-ui, sans-serif";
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
        lineHeight: 1.04,
        // A grotesque closes up further than a serif before its counters suffer, and a headline
        // set loose is the difference between a page that looks drawn and one that looks typed.
        letterSpacing: '-0.035em',
      },
      h2: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: 'clamp(1.7rem, 3.6vw, 2.6rem)',
        lineHeight: 1.14,
        letterSpacing: '-0.03em',
      },
      h3: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
      },
      h4: {
        fontFamily: display,
        fontWeight: 700,
        fontSize: '1.0625rem',
        lineHeight: 1.4,
        letterSpacing: '-0.01em',
      },
      body1: { fontSize: '1.0625rem', lineHeight: 1.62 },
      /**
       * The second body size, and the one most of the page's prose is actually set in: the four
       * steps, the report claims, the compliance facts, the plan features, the role cards.
       *
       * It was 15px with 1.6 leading, which is a caption size doing a paragraph's job. Set in
       * Manrope — drawn lighter than the Noto it replaced — a 15px line on a tinted ground read as
       * something a visitor could skip, and the sections whose whole content is body2 read as fine
       * print. 16px with 1.65 is the smallest this should be; it is one step down from body1
       * rather than two, which is the distinction the variant is for.
       */
      body2: { fontSize: '1rem', lineHeight: 1.65 },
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
            // line up in columns everywhere by default. This is load-bearing
            // now rather than belt-and-braces: Manrope's figures are
            // proportional unless `tnum` is asked for, which is what this asks
            // for. Delete it and every column of money goes ragged.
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
          // negative tracking; give Amharic headings room to breathe. Amharic
          // headings are set in Noto Sans Ethiopic, since Manrope has no
          // Ethiopic — but the two share vertical metrics to within a percent
          // (see the note on `display`), so this corrects for Ethiopic reading
          // larger at a given size, not for a metric mismatch.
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
