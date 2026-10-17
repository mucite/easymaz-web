import { createTheme, type Theme } from '@mui/material/styles';

/**
 * Easymaz design tokens, shared with the diner app's brand.
 *
 * Deep green carries the brand, links and every primary action. Adey yellow is only a small
 * highlight: the call chip, a badge, the calculator's result marker. Grounds are Square-style
 * neutrals: white, a #F7F7F7 band, #E6E6E6 hairlines, near-black and neutral grey text. The values the page paints with live as CSS
 * custom properties in palette.css (so the prerendered HTML is right in both themes before any
 * script runs); these copies are for the few places that need a colour in JavaScript.
 */
export const tokens = {
  green: '#1E5B44',
  greenDark: '#164634',
  yellow: '#F5C400',
  paper: '#FFFFFF',
  band: '#F7F7F7',
  ink: '#1A1A1A',
  grey: '#6B6B6B',
  line: '#E6E6E6',
  nightGround: '#121212',
} as const;

/** One family for everything; Ethiopic falls through to Noto Sans Ethiopic in the same stack. */
const body = "'Geist', 'Geist Fallback', 'Noto Sans Ethiopic', system-ui, sans-serif";
const display = body;

export const fonts = { display, body };

/**
 * A small label: sentence case, the body face, a step bolder. It replaced the tracked mono capitals
 * that labelled every section, which read as a template.
 */
export function labelSx(opts: { size?: string; weight?: number } = {}) {
  const { size = '0.875rem', weight = 600 } = opts;
  return { fontFamily: body, fontSize: size, fontWeight: weight, letterSpacing: 0, lineHeight: 1.4 };
}

export function buildTheme(mode: 'light' | 'dark'): Theme {
  const dark = mode === 'dark';

  return createTheme({
    cssVariables: false,
    palette: {
      mode,
      primary: { main: dark ? '#6FC39B' : tokens.green, contrastText: dark ? '#0F2219' : '#FFFFFF' },
      secondary: { main: tokens.yellow, contrastText: tokens.ink },
      background: { default: dark ? tokens.nightGround : tokens.paper, paper: dark ? '#1F1F1F' : '#FFFFFF' },
      text: {
        primary: dark ? '#F2F2F2' : tokens.ink,
        secondary: dark ? '#A3A3A3' : tokens.grey,
      },
      divider: dark ? '#2E2E2E' : tokens.line,
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: body,
      // Headings: Geist, semibold, tracked in at display sizes. Clean and calm.
      h1: {
        fontFamily: display,
        fontWeight: 600,
        fontSize: 'clamp(2.375rem, 5.4vw, 4rem)',
        lineHeight: 1.04,
        letterSpacing: '-0.022em',
      },
      h2: {
        fontFamily: display,
        fontWeight: 600,
        fontSize: 'clamp(1.875rem, 3.6vw, 2.75rem)',
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      },
      h3: {
        fontFamily: display,
        fontWeight: 600,
        fontSize: 'clamp(1.3125rem, 2.2vw, 1.625rem)',
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
      },
      h4: { fontFamily: body, fontWeight: 600, fontSize: '1.0625rem', lineHeight: 1.4, letterSpacing: '-0.01em' },
      body1: { fontSize: '1.0625rem', lineHeight: 1.55 },
      body2: { fontSize: '1rem', lineHeight: 1.55 },
      button: { fontFamily: body, fontWeight: 500, textTransform: 'none', letterSpacing: 0, fontSize: '1rem' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { WebkitFontSmoothing: 'antialiased', scrollBehavior: 'smooth' },
          body: {
            overflowX: 'hidden',
            backgroundColor: 'var(--c-base)',
            color: 'var(--c-fg)',
            // Money is set in columns all over this site; figures line up.
            fontVariantNumeric: 'tabular-nums',
            fontFeatureSettings: '"tnum"',
          },
          '@media (prefers-reduced-motion: reduce)': {
            html: { scrollBehavior: 'auto' },
            '*, *::before, *::after': {
              animationDuration: '0.001ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '0.001ms !important',
            },
          },
          // Ethiopic has no case and no business with negative tracking, and reads larger at a
          // given size, so Amharic headings get air.
          ':lang(am) h1, :lang(am) h2, :lang(am) h3': { letterSpacing: '0', lineHeight: 1.3 },
          ':lang(am) p, :lang(am) li, :lang(am) dd': { lineHeight: 1.75 },
          ':lang(am) h1': { fontSize: 'clamp(2rem, 4.6vw, 3.25rem)' },
          '::selection': { background: tokens.yellow, color: tokens.ink },
          // One visible focus ring for everything.
          'a:focus-visible, button:focus-visible, input:focus-visible, [tabindex]:focus-visible, [role="radio"]:focus-visible': {
            outline: '3px solid var(--c-focus)',
            outlineOffset: '2px',
            borderRadius: '6px',
          },
          '@media print': {
            'header, footer, .no-print': { display: 'none !important' },
            body: { background: '#fff !important', color: '#000 !important' },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true, disableRipple: true },
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingInline: 20,
            paddingBlock: 10,
            minHeight: 44,
            lineHeight: 1.25,
            transition: 'background-color 120ms, border-color 120ms',
          },
          contained: {
            backgroundColor: 'var(--c-primary)',
            color: 'var(--c-on-primary)',
            '&:hover': { backgroundColor: 'var(--c-primary-hover)' },
          },
          outlined: {
            borderWidth: 1,
            borderColor: 'var(--rule-strong)',
            color: 'var(--fg)',
            '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'transparent' },
          },
          sizeSmall: { minHeight: 38, paddingBlock: 6, paddingInline: 14, fontSize: '0.9375rem' },
        },
      },
      MuiLink: { defaultProps: { underline: 'none' } },
    },
  });
}
