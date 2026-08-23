import { tokens } from '../theme';

export type Tone = 'paper' | 'ink';

/**
 * Sections alternate between two grounds. The dark ground is not decoration:
 * it is used for the parts of the story that are about the lights going out —
 * the outage and the fiscal queue — so the page dims where the network does.
 */
export function toneVars(tone: Tone, dark: boolean) {
  const onDark = tone === 'ink' || dark;
  const bg = dark
    ? tone === 'ink'
      ? tokens.pitch
      : tokens.ink
    : tone === 'ink'
      ? tokens.ink
      : tokens.paper;

  return {
    backgroundColor: bg,
    color: onDark ? '#E9EEEC' : tokens.ink,
    '--fg': onDark ? '#E9EEEC' : tokens.ink,
    '--fg-dim': onDark ? 'rgba(233,238,236,0.66)' : 'rgba(14,21,19,0.62)',
    '--fg-faint': onDark ? 'rgba(233,238,236,0.42)' : 'rgba(14,21,19,0.44)',
    '--rule': onDark ? 'rgba(233,238,236,0.16)' : 'rgba(14,21,19,0.13)',
    '--surface': onDark ? 'rgba(255,255,255,0.04)' : '#FFFFFF',
    /**
     * The on-premise green, picked for the ground rather than for the mode.
     * A section can be dark while the page is light, and the green has to stay
     * legible either way — see the note on `tokens.local`. On a dark ground it
     * is the logo's own #6AB187.
     */
    '--local': onDark ? tokens.local.onDark : tokens.local.onLight,
  } as const;
}
