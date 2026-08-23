# Easymaz — marketing site

Static, bilingual (English / አማርኛ) one-page marketing site for **Easymaz**, a
point-of-sale system for restaurants and cafés in Ethiopia. React + TypeScript +
Vite + Material UI v9.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then emits dist/
npm run preview  # serve the built dist/
npm run lint
```

No backend, no environment variables. Fonts, styles and markup are served from
this origin, so `dist/` is a self-contained static site — the one exception is
the Crisp chat widget (see below).

## Layout

```
src/
  theme.ts              design tokens + the light / dark MUI themes
  fonts.ts              self-hosted font subsets
  i18n/en.ts            all English copy — the shape every language must match
  i18n/am.ts            all Amharic copy, typed against en.ts
  i18n/index.ts         i18next init, language persistence
  i18n/useDict.ts       typed access to the active bundle
  links.ts              outbound destinations (currently just the app URL)
  assets/logo/          brand logo, light and dark variants
  components/
    Wordmark.tsx        inline logo, so the theme drives its colour
    StartButton.tsx     the primary action, so its href and rel cannot drift
    Section.tsx         section shell (eyebrow, heading, lede)
    tone.ts             page grounds as CSS custom properties
    Icons.tsx  LanguageSwitch.tsx
    Header/Hero/Offline/HowItWorks/Compliance/Roles/Plans/Contact/Footer
public/
  favicon.svg  icons.svg  pos.webp  robots.txt  sitemap.xml
```

## Copy and i18n

No component contains a user-visible string. All copy lives in `src/i18n/en.ts`
and `src/i18n/am.ts`. `am.ts` is typed as `Resources`, derived from the English
object, so a missing or misnamed Amharic key fails `npm run build`.

### Positioning — read before touching the hero

The hero is **not** "it keeps selling in an outage". Every restaurant in
Ethiopia can already sell without the internet: a notebook, a pen and a cash
drawer. Selling offline is the status quo, so a headline promising it promises
the reader something they already have.

What paper cannot do is keep the operation **legal and digital** — a receipt
carrying the taxpayer's identifiers, the sale registered with the Tax Authority,
a ticket in the kitchen, books that reconcile without re-typing an evening. That
is the half worth money, and the moment it is worth money is the moment the line
drops. Hence **"Stay legal when the line drops."** / **"ኔትወርክ ጠፍቶም ደረሰኙ ሕጋዊ
ነው።"**, deliberately in the same register as the compliance headline so the two
strongest lines on the page rhyme.

The body argues against **paper**, which is the real alternative here and the
only alternative the page may characterise — what a rival POS does during an
outage is not ours to assert.

| Rejected draft | Why |
| -------------- | --- |
| *A dropped line shouldn't cost you the evening.* | Well formed, but a considered observation in the subjunctive, and it read like one. |
| *Sell without the internet.* | Punchy, active, and empty — it promises what a notebook already gives them. The flaw was the proposition, not the phrasing. |

`meta.title` still says "That Works Offline": that is a search term people type,
kept as keywords rather than as the pitch. The SERP description was corrected —
it used to end "so sales keep going when the internet is down" and now ends "so
an outage never puts you back on paper".

### Keep it short

The whole page is written to one rule: **the heading carries the claim, the body
is one line, the items are scanned not read.** A restaurant owner reads a
heading and a line, then skims. Everything past that is weight, and the page has
been cut twice for it — the compliance section by 53%, then every other section:

| Section | before | after |
| ------- | ------ | ----- |
| offline | 177 | 90 |
| roles | 107 | 64 |
| how | 99 | 60 |
| contact | 61 | 31 |
| compliance | 273 | 128 |
| **English total** | **871** | **658** |

Amharic is 543. The `plans` feature lists and `meta` are product data and search
copy, so they are exempt from the rule. Two specific things that were cut and
should not come back: `plans.footnote`, which restated the section lede in
smaller type, and the hero fact rail, which was three full phrases that wrapped
to two lines each and read as three more sentences of body copy — it is now a
short fact plus a quieter qualifier per cell, so the eye takes in three things
in one pass.

### Amharic needs a native-speaker review

The Amharic is written as everyday spoken Amharic, not a line-by-line
translation. Term choices and their reasoning are documented in a comment at the
top of `src/i18n/am.ts`. Worth a second opinion:

- **ማሽን** for "the box" (over ሳጥን, which reads as a crate).
- **ካሽ ሬጅስተር** for the POS and **ኦርደር** for an order — spoken forms over the
  formal መመዝገቢያ / ትዕዛዝ.
- **"ኔትወርክ ጠፍቶም ደረሰኙ ሕጋዊ ነው።"** — the hero. Confirm `ጠፍቶም` carries "even when
  the network is down" cleanly at this length, and say whether dropping the
  copula `ነው` gives it more edge without reading as broken.
- **ደብተር** for the notebook a restaurant writes bills in today (hero body).
  Confirm an owner would use that word, and that it does not read as a school
  exercise book.
- **ሳሎን** for a restaurant's dining room, not only a domestic sitting room.
- **ገቢዎች** for the Tax Authority — confirm it is the body named in Directive
  1142/2026.
- **"ምሽት 2 ሰዓት"** — Ethiopian clock, i.e. 8pm.
- Plan names (Starter / Professional / Enterprise) are left in Latin script as
  product names; **ኢዚማዝ** is the transliteration of Easymaz. Client should
  confirm both.

## Third-party runtime

The only external runtime dependency is the Crisp chat widget, loaded from the
snippet in `index.html`. The workspace id lives in the `CRISP_WEBSITE_ID`
assignment there and nowhere else — it is public by design and ships in the page
to every visitor, so it is not an environment variable.

Nothing in `src/` references `$crisp`, and the snippet appends an `async`
script, so a failed load blocks nothing. Verified with DNS for
`client.crisp.chat` forced to fail: no uncaught errors, no console errors, no
DOM injected, no layout shift at a 390px viewport.

Keep it that way — do not put page content, a form, or a call to action behind
the widget. Crisp docks bottom-right; nothing of ours is fixed there. If that
changes, move our element rather than fighting Crisp's positioning.

## License

Proprietary — copyright (c) 2026 Easymaz, all rights reserved. See [LICENSE](LICENSE).
