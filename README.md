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
    OrderFlow.tsx       the four-panel demonstration under HowItWorks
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

### The demonstration — and what may not be faked in it

`how.demo` draws the same order on four surfaces (phone, kitchen screen,
register, receipt) under the four steps, on the same four-column grid. Four
steps described in words are a claim every POS website in the market makes; the
same order moving across four surfaces is the only version of it that is
evidence, and it is why this section is the second screen.

The panels **replaced the step prose rather than joining it**. Each step used to
carry a sentence — "it appears on the kitchen screen, food prints in the
kitchen, drinks at the bar" — and the panel below it now shows exactly that, in
the order's own figures, so `how.steps` is four labels and nothing else. A
`how.demo.label` ("One order, four screens") went the same way: the section
title already says it.

It is **drawn from the dictionary, not photographed**, and `how.demo.note` says
so in both languages. That sentence is not decoration — a mock presented as a
screenshot is the one thing on this page that would be a lie, and the panels are
built out of type and rules rather than fake chrome for the same reason. Replace
the whole block with real captures when the app has them, and drop the note with
them.

While it is drawn, every figure in it has to hold up, because a buyer with a
calculator is exactly the buyer we want:

| | |
| --- | --- |
| `2 × 240 + 1 × 60` | `540.00`, the total on the register *and* on the receipt |
| `600.00 − 540.00` | `60.00` change |
| `540 − 540 / 1.15` | `70.43` VAT, i.e. 15% **inclusive**, which is how a VAT-registered menu price works here |

Both scripts appear inside the panels deliberately: this is where an owner sees
that Amharic is not a language setting. The Ethiopian date in the receipt panel
is illustrative, like the rest of it — do not turn it into today's date, and do
not compute one.

### The close, and the two claims either side of it

`reports.close` is the only figure on the page that is a comparison rather than
a total: what the cash sales say should be in the drawer, against what is in it.
It is stated as the two-step it actually is — Easymaz knows the sales, a person
counts the drawer — because software claiming to know what is physically in a
drawer would be claiming something it cannot see. The variance and the name
attached to it are the product.

`closeRows` is an illustration, labelled `closeExample`, and the three figures
must keep subtracting correctly: cash sales − counted = short.

The section's third cell used to read "Cash and mobile payment", which is a list
of the two ways money arrives and the least interesting true thing on the page —
the metrics rail below already names both, side by side. It now names the
payment *state* on the order, which is what a notebook cannot hold.

### Prices: arithmetic, never a statistic

`plans.roi` answers the question the other two notes provoke — 69,000 for the
shortest term plus 104,000 to commission is 173,000 birr before a single order
is rung, and a buyer does that sum whether or not the page does it with them.

It does it with two multiplications the reader can check: 23,000 ÷ 30 is under
800 a day, and 400 × 2 × 30 is 24,000 a month. **No leakage statistic goes on
this page.** "Restaurants lose 8% to unrecorded sales" and its cousins are
numbers we have measured nothing to support, and an invented figure in the same
column as a real price is the fastest way to lose a reader who can check one of
them. The arithmetic is the reader's own; neither sum is a claim about their
restaurant.

The payment model behind those figures was reviewed and deliberately left as it
is — monthly rate prepaid in 3/6/12-month terms, equipment and commissioning
charged once before installation. Instalments, a deposit-and-balance split and
renting the equipment were all considered and rejected in favour of stating the
real numbers plainly; Schedule 3 is unchanged.

### "Get Easymaz installed", and where it does not fit

The hero and the closing section ask for an installation, not a signup:
`hero.primary` and `contact.primary` read **"Get Easymaz installed"** /
**"ኢዚማዝን ያስገጥሙ"**. "Get Started" is the verb a SaaS trial uses, and what is
being sold is a machine surveyed, installed and tested in a dining room with a
six-figure commissioning charge attached — a visitor who reads the button as a
free trial meets that charge later and feels sold to.

`nav.getStarted` stays short ("Get Started" / "አሁን ይጀምሩ"): the header button
wraps at 360px with the longer label. All three still point at `APP_URL` through
`StartButton`, so the destination cannot drift.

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
copy, so they are exempt from the rule — as are `how.demo`'s panels and
`reports.closeRows`, which are figures rather than prose.

The round that added the demonstration also paid for it. Three prose blocks
arrived — `reports.close`, `plans.roi`, `how.demo.note` — and four went: the
four step sentences the panels now show, plus a shortened hero body. The
rendered page went **1006 → 898 words** in English and **779 → 708** in
Amharic, counted by `npm run prerender`, which prints both totals on every
build. Watch that number: nothing new goes on this page without something
coming off it. Two specific things that were cut and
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
- **ኢዚማዝን ያስገጥሙ** for "Get Easymaz installed" (hero and closing buttons).
  Confirm ያስገጥሙ reads as having equipment fitted in a shop rather than as
  fitting something onto something else.
- **ጎደለ** for a till that comes up short at the close, and **በሳጥኑ የተቆጠረ** for
  what was counted in the drawer.
- **ተመላሽ** for change handed back, in the payment panel — confirm it does not
  read as a refund.
- **ቲን** and **ተእታ** inside the receipt panel, where the compliance section
  spells the same two out as ቲን and የተእታ ቁጥር. The panel is a receipt, so the
  abbreviations are deliberate; confirm they are what a printed receipt says.
- **ገቢዎች** for the Tax Authority — confirm it is the body named in Directive
  1142/2026.
- **"ምሽት 2 ሰዓት"** — Ethiopian clock, i.e. 8pm.
- Plan names — **Professional** and **Enterprise**, the two the page now sells;
  Starter came off it — are left in Latin script as product names, and
  **ኢዚማዝ** is the transliteration of Easymaz. Client should confirm both.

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
