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
    '--fg-dim': onDark ? 'rgba(233,238,236,0.66)' : 'rgba(14,21,19,0.62)',
    '--fg-faint': onDark ? 'rgba(233,238,236,0.42)' : 'rgba(14,21,19,0.44)',
    '--rule': onDark ? 'rgba(233,238,236,0.16)' : 'rgba(14,21,19,0.13)',
    '--surface': onDark ? 'rgba(255,255,255,0.04)' : '#FFFFFF',
    /** The accent as text or an icon, picked for the ground it lands on — see `tokens.accentOn`. */
    '--accent': onDark ? tokens.accentOn.onDark : tokens.accentOn.onLight,
  } as const;
}
