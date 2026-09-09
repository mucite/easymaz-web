/**
 * Fonts are self-hosted, not pulled from a CDN. A page whose argument is
 * "you don't need the line" should not fall back to a system sans when a font
 * host is unreachable.
 *
 * Two families carry the page, split by script rather than by role:
 *
 * 1. Manrope for Latin, at four weights — 400 body, 500 for the odd emphasised
 *    line, 600 for buttons, 700 for every heading. There is no separate display
 *    face any more; the headings are the body face at 700 with the tracking
 *    pulled in, which is what most software marketing type does now.
 *
 * 2. Noto Sans Ethiopic for Ethiopic, at 400/600/700. Manrope has no Ethiopic
 *    coverage, so an Amharic heading is a different typeface from an English
 *    one — acceptable here only because the two agree on vertical metrics to
 *    within a percent (xHeight .540 vs .536, capHeight .720 vs .714,
 *    ascender 1.066 vs 1.069 of the em). A line mixing the scripts, and most of
 *    them do, keeps one baseline and one line box.
 *
 * Each subset is imported separately so the browser's unicode-range test keeps
 * the Ethiopic files off the wire for a page with no Ethiopic on it. The
 * English page is not Ethiopic-free — it quotes Amharic in the language switch
 * and the Roles section — so it still pays for two of them.
 */

/* Latin: body, buttons and headings, one family. */
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';

/* Ethiopic, for the Amharic pages and the Amharic quoted on the English one. */
import '@fontsource/noto-sans-ethiopic/ethiopic-400.css';
import '@fontsource/noto-sans-ethiopic/ethiopic-600.css';
import '@fontsource/noto-sans-ethiopic/ethiopic-700.css';

/* Data — receipts, ledger rows, eyebrows, nav. Ethiopic falls back to the
   Ethiopic face above, which sets on the same baseline, so a mono label with an
   Amharic word in it does not step. */
import '@fontsource/noto-sans-mono/latin-400.css';
import '@fontsource/noto-sans-mono/latin-500.css';
