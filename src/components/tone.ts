export type Tone = 'base' | 'tint' | 'deep';

/**
 * The ground a band paints, and the colours everything inside it reads. Every value is a custom
 * property from palette.css, so a component does not need to know the theme or the ground.
 *
 * `base` is the warm off-white, `tint` is white (a quiet step, for alternation), `deep` is ink,
 * used once per page for the closing section.
 */
export function toneVars(tone: Tone) {
  if (tone === 'deep') {
    return {
      backgroundColor: 'var(--c-deep)',
      color: 'var(--c-on-deep)',
      '--fg': 'var(--c-on-deep)',
      '--fg-dim': 'var(--c-on-deep-dim)',
      '--fg-faint': 'var(--c-on-deep-dim)',
      '--rule': 'var(--c-deep-rule)',
      '--rule-strong': 'var(--c-on-deep-dim)',
      '--surface': 'var(--c-surface)',
      '--accent': 'var(--c-deep-accent)',
      '--mat': 'var(--c-mat)',
      '--mat-pad': 'var(--c-mat-pad)',
    } as const;
  }
  return {
    backgroundColor: tone === 'tint' ? 'var(--c-tint)' : 'var(--c-base)',
    color: 'var(--c-fg)',
    '--fg': 'var(--c-fg)',
    '--fg-dim': 'var(--c-fg-dim)',
    '--fg-faint': 'var(--c-fg-faint)',
    '--rule': 'var(--c-rule)',
    '--rule-strong': 'var(--c-rule-strong)',
    '--surface': 'var(--c-surface)',
    '--accent': 'var(--c-accent)',
    '--mat': 'var(--c-mat)',
    '--mat-pad': 'var(--c-mat-pad)',
  } as const;
}

/** A text link: the action green, underlined thinly, firmer on hover. Secondary actions are these, not buttons. */
export const textLinkSx = {
  fontWeight: 600,
  color: 'var(--accent)',
  textDecoration: 'underline',
  textDecorationThickness: '1px',
  textUnderlineOffset: '4px',
  textDecorationColor: 'color-mix(in srgb, currentColor 45%, transparent)',
  transition: 'text-decoration-color 120ms',
  '&:hover': { textDecorationColor: 'currentColor' },
} as const;
