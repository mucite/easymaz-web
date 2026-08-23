/**
 * Fonts are self-hosted, not pulled from a CDN. A page whose argument is
 * "you don't need the line" should not fall back to a system serif when a
 * font host is unreachable.
 *
 * Everything on the page comes from one type programme — Noto — so that the
 * English and the Amharic pages are the same document rather than two
 * documents that happen to share a layout. Noto Serif, Noto Sans, Noto Sans
 * Mono and both Ethiopic faces report identical vertical metrics
 * (unitsPerEm 1000, xHeight 536, capHeight 714, typoAscender 1069,
 * typoDescender -293), so a Latin word and an Ethiopic word on the same line
 * sit on the same baseline at the same size. See src/theme.ts for the stacks.
 *
 * Two things are load-bearing about the imports below.
 *
 * 1. `@fontsource/noto-serif-ethiopic` ships a Latin subset as well as an
 *    Ethiopic one, both under the single family name 'Noto Serif Ethiopic',
 *    and its Latin glyphs are Noto Serif — identical advance widths, verified
 *    against @fontsource/noto-serif. So one family name covers both scripts
 *    for the display face. That is the point: a heading that mixes scripts,
 *    which most of them do ("የምግብ ቤት POS", "መመሪያ ቁጥር 1142/2026",
 *    "14,900 ETB"), is set in one font instead of two.
 *
 * 2. Only the weights actually used are imported, and each subset is imported
 *    separately, so the browser's unicode-range test keeps the Ethiopic files
 *    off the wire entirely for a page with no Ethiopic on it. Display is a
 *    single weight (700) on purpose: it saves an Amharic reader 62 KB, and in
 *    a serif the step from 600 to 700 is not worth that.
 *
 * Wire cost per reader, read off the request log of a built page. Note that
 * the English page is not Ethiopic-free — it quotes Amharic on purpose, in the
 * language switch and in the Roles section — so it pays for two Ethiopic files
 * too. Latin subsets alone are 60.8 KB, down from 91.1 KB.
 *
 *   English  199.0 KB  (was ~241.9 KB)
 *   Amharic  279.7 KB  (was ~322.4 KB)
 *
 * Both languages got about 42 KB lighter, which is the only acceptable
 * direction on a page whose argument is that the line is unreliable. The
 * previous figures are computed from the old import list against the same
 * glyph coverage, not measured, because that build is gone.
 */

/* Display — h1..h4, prices. One family, both scripts. */
import '@fontsource/noto-serif-ethiopic/latin-700.css';
import '@fontsource/noto-serif-ethiopic/ethiopic-700.css';

/* Body — running text, buttons. */
import '@fontsource/noto-sans/latin-400.css';
import '@fontsource/noto-sans/latin-600.css';
import '@fontsource/noto-sans-ethiopic/ethiopic-400.css';
import '@fontsource/noto-sans-ethiopic/ethiopic-600.css';

/* Data — receipts, ledger rows, eyebrows, nav. Ethiopic falls back to the
   body face above, which is metrically identical, so a mono label with an
   Amharic word in it keeps its baseline. */
import '@fontsource/noto-sans-mono/latin-400.css';
import '@fontsource/noto-sans-mono/latin-500.css';
