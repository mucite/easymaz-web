# Easymaz — marketing site

Static, bilingual (English / አማርኛ) marketing site for **Easymaz**, a
point-of-sale system for restaurants and cafés in Ethiopia. React + TypeScript +
Vite + Material UI, prerendered to static HTML.

## Run it

```bash
npm install
npm run dev              # http://localhost:5173
npm run build            # type-check, client build, then prerender every route
npm run preview          # serve dist/
npm run lint
npm run og               # regenerate public/og.png
npm run indexnow         # ping IndexNow with changed URLs
npm run translate:export # dump copy for translators (translate:import reads it back)
```

No backend, no environment variables. `dist/` is a self-contained static site;
the one external runtime dependency is the Crisp chat widget (see below).

## Layout

```
src/
  routes.ts             every page and its URL, both languages
  entry-server.tsx      SSR entry for prerender; builds per-page JSON-LD
  pages/                home sections live in App.tsx; other pages here
  content/              guides.ts, venues.ts — long-form page content
  components/           sections and shared UI (StartButton, Section, …)
  i18n/en.ts            all English copy — the shape every language must match
  i18n/am.ts            all Amharic copy, typed against en.ts
  theme.ts  palette.css fonts.ts  links.ts
scripts/
  prerender.mjs         renders each route, generates sitemap, prints word counts
  shots/                product screenshot capture — see its README
public/                 static assets, robots.txt, screenshots
```

## Rules

- **No user-visible string in a component.** Copy lives in `src/i18n/en.ts` and
  `am.ts`. `am.ts` is typed against English, so a missing Amharic key fails the
  build. Amharic is part of every change, not a follow-up.
- **Keep it short.** Heading carries the claim, body is one line, items are
  scanned. `npm run prerender` prints each page's word count — nothing new goes
  on a page without something coming off it.
- **No invented statistics.** Prices are shown as arithmetic the reader can check
  (e.g. monthly rate ÷ 30). No "restaurants lose X%" figures.
- **Screenshots are real.** Captures of the running product, both languages,
  invented data, crop and scale but never retouch. See
  [`scripts/shots/README.md`](scripts/shots/README.md).
- **Characterise paper, not rivals.** The page may say what a notebook can't do;
  it doesn't assert what a competitor's POS does.

## Accreditation

**Easymaz is not yet accredited under Directive 1142/2026** (submission being
prepared, as at 13 September 2026). Nothing on the site may say or imply it is —
no string in `src/i18n/` applies "accredited" / "እውቅና" to Easymaz, and no
structured data asserts a credential. The word appears only in guides, describing
what the directive requires of any supplier.

The day it is granted, in this order (Amharic in each step):

1. Guide `accredited-sales-register-supplier` in `src/content/guides.ts`: add
   reference number, date, issuing body; bump `updated`.
2. `pricing.faq` in `en.ts` / `am.ts`: add "Is Easymaz accredited?" with the
   number. The `FAQPage` schema is built from that array.
3. Compliance section on the home page: one line with the number.
4. Schema: `Certification` node on the `SoftwareApplication`, in both
   `src/entry-server.tsx` and the graph in `index.html` — they must agree.
5. `meta.title` / `pricing.title` may then use the word.
6. Search Console: request indexing for the changed URLs.
7. Get listed on the Authority's supplier register, if one exists, under the
   exact name "Easymaz".

## Amharic review

Written as spoken Amharic, not a line-by-line translation. Term choices and
their reasoning are in the comment at the top of `src/i18n/am.ts` — a
native-speaker review of those is still wanted.

## Crisp chat

Loaded from the snippet in `index.html`; `CRISP_WEBSITE_ID` there is public by
design. It loads `async` and nothing in `src/` references `$crisp`, so a failed
load blocks nothing. Don't put content, forms or CTAs behind it, and keep the
bottom-right corner free of our fixed elements.

## License

Proprietary — copyright (c) 2026 Easymaz, all rights reserved. See [LICENSE](LICENSE).
