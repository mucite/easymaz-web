/**
 * The fingerprint of what the price sheet PDFs print. Shared by the script that writes them and by
 * the build that refuses to ship them stale. See PRICE_SHEET in src/entry-server.tsx.
 */
import { createHash } from 'node:crypto';

export const STAMP = 'scripts/price-sheet.json';

export const hashSheet = (sheet) => createHash('sha256').update(JSON.stringify(sheet)).digest('hex');

/**
 * What the last render recorded: the hash of what it printed, and the day it printed it. The date
 * is the sitemap's lastmod for the PDFs, and it is only true because it is written by the render
 * rather than by the build.
 */
export async function readStamp(readFile) {
  return JSON.parse(await readFile(STAMP, 'utf8').catch(() => '{}'));
}
