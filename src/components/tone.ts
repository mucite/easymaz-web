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
 *
 * Nor does it need to know which theme it is in. Every value below is a reference to a custom
 * property declared in `palette.css`, which resolves against `prefers-color-scheme` and the stored
 * `data-mode` override — see the note at the top of that file for why the theme cannot be baked in
 * here. The alphas and the contrast ratios each value was measured at are written down there.
 */
export function toneVars(tone: Tone) {
  return {
    backgroundColor: tone === 'tint' ? 'var(--c-tint)' : 'var(--c-base)',
    color: 'var(--c-fg)',
    '--fg': 'var(--c-fg)',
    '--fg-dim': 'var(--c-fg-dim)',
    '--fg-faint': 'var(--c-fg-faint)',
    '--rule': 'var(--c-rule)',
    '--surface': 'var(--c-surface)',
    /** The mat a product capture sits in: a few pixels of mid ground between a dark page and a
        white screenshot, and nothing at all in light mode where both are already white. */
    '--mat': 'var(--c-mat)',
    '--mat-pad': 'var(--c-mat-pad)',
    /** The accent as text or an icon, picked for the ground it lands on — see `tokens.accentOn`. */
    '--accent': 'var(--c-accent)',
  } as const;
}
