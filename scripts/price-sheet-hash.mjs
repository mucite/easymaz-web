/**
 * The fingerprint of what the price sheet PDFs print. Shared by the script that writes them and by
 * the build that refuses to ship them stale. See PRICE_SHEET in src/entry-server.tsx.
 */
import { createHash } from 'node:crypto';

export const STAMP = 'scripts/price-sheet.sha256';

export const hashSheet = (sheet) => createHash('sha256').update(JSON.stringify(sheet)).digest('hex');
