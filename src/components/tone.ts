import { tokens } from '../theme';

export type Tone = 'base' | 'tint';

/**
 * Sections alternate between two grounds, and in light mode both of them are light.
 *
 * They were `paper` and `ink`, and `ink` was near-black in both themes on purpose: it carried the
 * parts of the story about an outage, so the page went dark where the network did. Nothing on the
 * page argues that any more, and what was left was two black bands mid-document that read as
 * emphasis nobody had asked for.
 *
 * So `tint` is now a light ground in a light theme and a darker one in a dark theme — an
 * alternation rather than an inversion. Everything a section paints comes from these variables, so
 * a component does not need to know which of the two it is sitting on.
 */
export function toneVars(tone: Tone, dark: boolean) {
  const onDark = dark;
  const bg = dark
    ? tone === 'tint'
      ? tokens.pitch
      : tokens.ink
    : tone === 'tint'
      ? tokens.mist
      : tokens.paper;

  return {
    backgroundColor: bg,
    color: onDark ? '#E9EEEC' : tokens.ink,
    '--fg': onDark ? '#E9EEEC' : tokens.ink,
    /**
     * Body copy and the small labels under it, both a step stronger than they were.
     *
     * They were 0.62 and 0.44 in light, 0.66 and 0.42 in dark, and they were set that way when the
     * page was Noto Sans. Manrope is drawn lighter at the same weight, so the same alphas came out
     * grey: paragraphs read as a caption and the mono labels read as disabled. The alphas move
     * rather than the weights, because a paragraph set at 500 to fix contrast is a paragraph that
     * shouts, and because contrast is the thing that was actually short.
     *
     * Measured against both light grounds and both dark ones — dim now holds 8.9:1 on paper and
     * 7.9:1 on mist, 10.3:1 on ink and 9.0:1 on pitch. Faint is the floor: it sets 11px tracked
     * capitals, so it has to clear 4.5:1 as ordinary text, and at these values it holds 4.9:1 on
     * paper, 4.6:1 on mist, 6.6:1 on ink and 6.0:1 on pitch. Do not lower it.
     */
    '--fg-dim': onDark ? 'rgba(233,238,236,0.80)' : 'rgba(14,21,19,0.78)',
    '--fg-faint': onDark ? 'rgba(233,238,236,0.62)' : 'rgba(14,21,19,0.62)',
    '--rule': onDark ? 'rgba(233,238,236,0.16)' : 'rgba(14,21,19,0.13)',
    '--surface': onDark ? 'rgba(255,255,255,0.04)' : '#FFFFFF',
    /**
     * The mat a product capture sits in.
     *
     * Every capture on this page is of a light interface, so on a dark ground each one was a sheet
     * of white butting straight against near-black — the brightest thing on the page, with a 1px
     * rule doing all the work of separating them. A few pixels of a mid ground around it is what a
     * framed print does: the eye steps from ground to mat to image instead of falling off a cliff.
     * Nothing in light mode, where the capture and the card it sits on are the same white.
     */
    '--mat': onDark ? 'rgba(233,238,236,0.09)' : 'transparent',
    '--mat-pad': onDark ? '10px' : '0px',
    /** The accent as text or an icon, picked for the ground it lands on — see `tokens.accentOn`. */
    '--accent': onDark ? tokens.accentOn.onDark : tokens.accentOn.onLight,
  } as const;
}
