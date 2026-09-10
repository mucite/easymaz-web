import { Box } from '@mui/material';
import { tokens } from '../theme';

/**
 * The register, drawn rather than photographed, and drawn in the order it works.
 *
 * <p>What this replaces was a generated photograph of a café counter. The hardware in it was
 * convincing and the screen was not: enlarged into a hero it read "Tokeaway", "Doo Wet - 320.00"
 * and "VAT (YSS)", which is a poor advertisement for a product whose argument is that it gets a
 * receipt right. Every crop that hid the screen also hid the machine.
 *
 * <p>A drawing has no such problem, because there is nothing on the screen to be wrong. It shows
 * the four things the commissioning charge buys — the terminal, the 80 mm receipt printer, the cash
 * drawer and the UPS — and nothing else. No café behind it, no hands, no food: that was set
 * dressing, and set dressing is where a generated image gives itself away.
 *
 * <p>The motion is one sale in the order it happens. The order lines land on the screen, a rule
 * closes them, the total sets under it, and the receipt feeds out from under the printer. It runs
 * once, in about a second and a half, and then stops. Nothing loops except the light on the UPS,
 * which is the one thing on a counter that genuinely does blink, and which is what the page claims
 * two sections further down: the system keeps working when the power and the line do not.
 *
 * <p>The keyframes are declared in this component's `sx` rather than with @emotion's `keyframes`
 * helper. That is load-bearing. The helper's return value only registers its @keyframes rule when
 * it is interpolated into a css/styled/sx declaration; interpolated into a plain `style` attribute
 * it serialises to a name that was never injected, so every element animating from `opacity: 0`
 * stays at zero. The screen and the receipt were invisible until this moved.
 *
 * <p>All of it stops for `prefers-reduced-motion`: the CssBaseline override in src/theme.ts cuts
 * every animation to 0.001ms, so a reader who asked for stillness gets the finished drawing.
 */

/** Order lines land one after another rather than together, which is what a sale looks like. */
const at = (delay: number) => ({
  opacity: 0,
  animation: `counterRise 420ms cubic-bezier(0.2, 0.7, 0.3, 1) ${delay}ms forwards`,
});

export function CounterDrawing({ title }: { title: string }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 760 500"
      role="img"
      aria-label={title}
      sx={{
        display: 'block',
        width: '100%',
        height: 'auto',
        color: 'var(--fg)',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        // Percentage transform origins need a box to resolve against, and SVG elements have none by
        // default: without this the sweep would scale about the corner of the whole canvas.
        '& *': { transformBox: 'fill-box' },
        '@keyframes counterRise': {
          from: { opacity: 0, transform: 'translateY(7px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        '@keyframes counterSweep': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        '@keyframes counterFeed': {
          from: { opacity: 0, transform: 'translateY(46px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        '@keyframes counterBlink': {
          '0%, 62%': { opacity: 1 },
          '74%': { opacity: 0.2 },
          '86%, 100%': { opacity: 1 },
        },
      }}
    >
      {/* The counter it all stands on. One line, running out of frame at both ends, because a
          counter that stops inside the picture is a table and the machine is standing on nothing. */}
      <line x1="0" y1="430" x2="760" y2="430" stroke="var(--rule)" />

      {/*
        Everything on the counter, centred on it.

        The machines were laid out from x=150 to x=738 in a 760-wide canvas, so the group's middle
        sat 64px right of the drawing's middle. On its own that is the sort of thing only a ruler
        notices — but the counter line runs the full width, and a symmetrical line under an
        asymmetrical object states the error rather than hiding it: the drawing read as sliding off
        to the right.

        Corrected here rather than by editing every coordinate, so the numbers below still describe
        the machine as it was drawn and there is one place to adjust if a device is ever added.
      */}
      <g transform="translate(-64, 0)">

      {/* The receipt, drawn before the printer so the printer's body covers where it comes from. */}
      <g style={{ opacity: 0, animation: 'counterFeed 760ms cubic-bezier(0.2, 0.7, 0.3, 1) 1180ms forwards' }}>
        <path
          d="M545 350 L545 244 Q545 230 559 230 L617 230 Q631 230 631 244 L631 350"
          fill="var(--surface)"
          stroke="currentColor"
        />
        <line x1="561" y1="258" x2="615" y2="258" stroke="var(--rule)" />
        <line x1="561" y1="278" x2="601" y2="278" stroke="var(--fg-dim)" />
        <line x1="561" y1="296" x2="609" y2="296" stroke="var(--fg-dim)" />
        <line x1="561" y1="316" x2="615" y2="316" stroke={tokens.brand} strokeWidth="3" />
      </g>

      {/* Receipt printer, and the paper-feed slot the slip above came out of. */}
      <rect x="521" y="350" width="134" height="80" rx="4" fill="var(--surface)" stroke="currentColor" />
      <line x1="521" y1="376" x2="655" y2="376" stroke="var(--rule)" />
      <circle cx="638" cy="404" r="5" fill="none" stroke="currentColor" />

      {/* Cash drawer */}
      <rect x="150" y="330" width="330" height="100" rx="4" fill="var(--surface)" stroke="currentColor" />
      <rect x="170" y="350" width="290" height="42" rx="3" fill="none" stroke="var(--rule)" />
      <circle cx="315" cy="412" r="8" fill="none" stroke="currentColor" />
      <line x1="315" y1="408" x2="315" y2="416" stroke="currentColor" />

      {/* Terminal: base, neck, screen */}
      <path d="M258 330 L258 314 L372 314 L372 330" fill="var(--surface)" stroke="currentColor" />
      <rect x="296" y="250" width="38" height="66" rx="3" fill="var(--surface)" stroke="currentColor" />
      <rect x="176" y="66" width="278" height="188" rx="8" fill="var(--surface)" stroke="currentColor" />

      {/* On the screen: a header, three order lines, a rule, a total. Enough to read as a live
          order, too little to be wrong about. */}
      <rect
        x="192"
        y="82"
        width="246"
        height="18"
        fill={tokens.brand}
        style={{ transformOrigin: 'left center', animation: 'counterSweep 520ms cubic-bezier(0.2, 0.7, 0.3, 1) forwards' }}
      />

      <g style={at(430)}>
        <line x1="206" y1="128" x2="330" y2="128" stroke="var(--fg-dim)" />
        <line x1="382" y1="128" x2="424" y2="128" stroke="var(--fg-dim)" />
      </g>
      <g style={at(570)}>
        <line x1="206" y1="154" x2="304" y2="154" stroke="var(--fg-dim)" />
        <line x1="382" y1="154" x2="424" y2="154" stroke="var(--fg-dim)" />
      </g>
      <g style={at(710)}>
        <line x1="206" y1="180" x2="344" y2="180" stroke="var(--fg-dim)" />
        <line x1="382" y1="180" x2="424" y2="180" stroke="var(--fg-dim)" />
      </g>

      <line
        x1="206"
        y1="204"
        x2="424"
        y2="204"
        stroke="var(--rule)"
        style={at(870)}
      />
      <g style={at(980)}>
        <line x1="206" y1="226" x2="268" y2="226" stroke="currentColor" strokeWidth="3" />
        <line x1="368" y1="226" x2="424" y2="226" stroke="currentColor" strokeWidth="3" />
      </g>

      {/* UPS, and the light that says the register is up when the mains is not. */}
      <rect x="678" y="356" width="60" height="74" rx="4" fill="var(--surface)" stroke="currentColor" />
      <circle
        cx="696"
        cy="376"
        r="4"
        fill={tokens.brand}
        stroke="none"
        style={{ animation: 'counterBlink 4200ms ease-in-out 2200ms infinite' }}
      />
      <circle cx="714" cy="376" r="4" fill="none" stroke="var(--rule)" />
      <line x1="692" y1="398" x2="724" y2="398" stroke="var(--rule)" />
      <line x1="692" y1="412" x2="716" y2="412" stroke="var(--rule)" />
      </g>
    </Box>
  );
}
