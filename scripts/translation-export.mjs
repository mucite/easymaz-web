/**
 * Builds the file you hand a professional translator, and reads their answer back in.
 *
 * The Amharic on this site lives in `src/i18n/am.ts` and `src/content/guides.ts`, which are
 * TypeScript with load-bearing code comments in them. Handing those to a translator asks a language
 * professional to edit source, which is how a stray quote takes the site down and how a review
 * comes back as a diff nobody can read. It also hides the English: a translator needs the pair side
 * by side, and half the strings here only make sense next to the sentence they render beside.
 *
 * So: `npm run translate:export` writes one CSV, one row per string, with the key, the English, the
 * Amharic as it stands, and an empty column for the corrected Amharic. The translator fills the
 * last column only. `npm run translate:import <file>` reads it back and reports what changed —
 * deliberately reporting rather than writing, because a string that arrives with a smart quote or a
 * stray Latin comma should be looked at by somebody before it reaches the page.
 *
 * The CSV is written with a UTF-8 byte-order mark. Without it Excel on Windows opens Ethiopic as
 * mojibake, which is the fastest way to have a translator tell you the file is broken.
 */
import { writeFile, readFile } from 'node:fs/promises';
import en from '../src/i18n/en.ts';
import am from '../src/i18n/am.ts';
import { GUIDES } from '../src/content/guides.ts';

/** Every leaf string in an object, as dotted paths. Arrays keep their index. */
function flatten(value, prefix = '', out = new Map()) {
  if (typeof value === 'string') {
    out.set(prefix, value);
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => flatten(item, `${prefix}[${i}]`, out));
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}

/**
 * The guides are keyed by slug and language rather than by one dictionary, so they are flattened
 * per guide and the two languages lined up by the same path.
 */
function guideStrings(lang) {
  const out = new Map();
  for (const guide of GUIDES) {
    flatten(guide.text[lang], `guides.${guide.slug}`, out);
  }
  return out;
}

const cell = (text) => `"${String(text ?? '').replace(/"/g, '""')}"`;

function csv(rows) {
  const head = ['key', 'english', 'amharic (current)', 'amharic (corrected)', 'note'];
  const lines = [head, ...rows].map((row) => row.map(cell).join(','));
  // BOM first. See the note at the top of this file.
  return '﻿' + lines.join('\r\n') + '\r\n';
}

async function exportFile() {
  const rows = [];
  const pairs = [
    ['ui', flatten(en), flatten(am)],
    ['guide', guideStrings('en'), guideStrings('am')],
  ];

  for (const [kind, english, amharic] of pairs) {
    for (const [key, source] of english) {
      // Keys that are not prose: a language name, a currency code, an email address, a plan name.
      // Sent anyway rather than filtered, because deciding what a translator may not see is how a
      // mistranslated plan name survives three reviews — but flagged, so the obvious ones are quick
      // to skip.
      let note = /email|currency|langShort|price$|\.plan$/.test(key) ? 'not prose — check, do not translate' : '';
      // An empty English string is a slot waiting on a fact, not an oversight: the enforcement date
      // and the penalty are blank because neither has been published, and the page renders nothing
      // at all while they are. A translator filling them in would put an invented legal deadline on
      // a compliance page, so the row says so.
      if (!source) note = 'INTENTIONALLY EMPTY — leave blank, do not invent a value';
      rows.push([key, source, amharic.get(key) ?? '', '', kind === 'guide' ? `guide prose. ${note}` : note]);
    }
  }

  const missing = rows.filter((row) => !row[2]).length;
  const out = 'translation-review.csv';
  await writeFile(out, csv(rows), 'utf8');
  console.log(`wrote ${out}`);
  console.log(`  ${rows.length} strings, ${missing} with no Amharic yet`);
  console.log('  the translator fills column D only, and returns the file');
}

async function importFile(path) {
  const text = await readFile(path, 'utf8');
  const rows = parse(text.replace(/^﻿/, ''));
  const header = rows.shift();
  if (!header || header[0] !== 'key') {
    throw new Error('That does not look like the review file: no "key" column.');
  }

  let changed = 0;
  for (const [key, , current, corrected] of rows) {
    if (!corrected || corrected === current) continue;
    changed += 1;
    console.log(`\n${key}`);
    console.log(`  was: ${current}`);
    console.log(`  now: ${corrected}`);
    for (const [what, pattern] of [
      ['a Latin comma, where Amharic uses ፣', /,/],
      ['a Latin full stop, where Amharic uses ።', /\.(\s|$)/],
      ['a curly quote', /[‘’“”]/],
    ]) {
      if (pattern.test(corrected)) console.log(`  check: ${what}`);
    }
  }

  console.log(`\n${changed} of ${rows.length} strings changed.`);
  console.log('Nothing was written. Apply them to src/i18n/am.ts, or ask for them to be applied.');
}

/** Enough CSV to read back what a spreadsheet writes: quoted fields, doubled quotes, CRLF. */
function parse(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\r') { /* ignore */ }
    else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((c) => c !== ''));
}

const [command, file] = process.argv.slice(2);
if (command === 'import') {
  if (!file) throw new Error('Usage: node scripts/translation-export.mjs import <file.csv>');
  await importFile(file);
} else {
  await exportFile();
}
