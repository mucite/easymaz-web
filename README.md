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

### The demonstration is a set of real screenshots

`how` shows four screens of Easymaz serving one order — the customer's menu, the
order about to be sent, the kitchen board, the receipt — and `reports` shows the
register with a day's takings on it. They are captures of the running products,
in both languages: `public/shots/<name>-en.webp` and `-am.webp`.

They **replaced the step prose and then an illustration**. Each step first
carried a sentence ("it appears on the kitchen screen, food prints in the
kitchen, drinks at the bar"); those were cut in favour of panels drawn out of
type and rules in `en.ts`, labelled as an illustration; and those were cut in
favour of these. `how.steps` is now four labels and nothing else, because the
screenshot under each one shows what its sentence described.

Everything in frame comes from one service, which is why the figures agree with
each other and with the receipt:

| | |
| --- | --- |
| `2 × 240 + 1 × 60` | `540.00` subtotal, on the phone and on the receipt |
| `15% of 540.00` | `81.00`, added **on top** — the product computes VAT exclusive |
| | `621.00` total, paid in cash, change from a 700 note |

That last line corrects the illustration these replaced, which showed a
VAT-inclusive total of 540.00 with 70.43 of tax inside it. The product does not
work that way, and only a capture of it would have caught that.

Regenerating them, what may never be done to them, and the two product bugs they
expose are in [`scripts/shots/README.md`](scripts/shots/README.md). The short
version: local boxes only, invented data only, both languages always, crop and
scale but never retouch.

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

The three notes under the plan cards carry the numbers a monthly rate hides, in
the order a buyer meets them: the licence (120,000 once, or 108,000 at signing),
the day-one total (149,000 — 104,000 to commission plus the first three months of
support), and what support has to earn back. `plans.licenceNote` repeats the
licence against the rate on each card, and that is not decoration: a card reading
"15,000 per month" beside a competitor's subscription has hidden the largest
number on the page.

`plans.roi` does it with two multiplications the reader can check: 15,000 ÷ 30 is
under 500 a day, and 400 × 2 × 30 is 24,000 a month. **No leakage statistic goes on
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
copy, so they are exempt from the rule — as is `reports.closeRows`, which is
figures rather than prose. The screenshots' `alt` text is exempt too: it is what
a reader who cannot see the image gets instead of it, so it may be as long as
the image is informative.

The round that added the demonstration also paid for it. Three prose blocks
arrived — `reports.close`, `plans.roi`, `how.shots.note` — and four went: the
four step sentences the screenshots now show, plus a shortened hero body.

Then the screenshots made five more things redundant, and they went too:

| Cut | Why |
| --- | --- |
| `how.body` | "One order, whether the customer starts it or a waiter does" is what the heading above it says. |
| `roles.language` | A heading and a line claiming Amharic is not a bolted-on setting — said in the hero rail, and now shown by four Amharic screenshots. |
| two of `reports.metrics` | The register capture prints revenue paid/unpaid/total and cash against mobile, item by item. A list naming what the picture beside it shows is padding. |
| `footer.compliance` | The page's third statement that receipts follow Directive 1142/2026. |
| half of `plans.body` | "There is no month-to-month" — `plans.terms` says the same thing with the figures. |

The rendered page went **1006 → 794 words** in English and **779 → 609** in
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
- **ጎደለ** for a drawer that comes up short at the close, and **በሳጥኑ የተቆጠረ** for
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

## Accreditation — what may be said, and when

**Status, as at 13 September 2026: a submission is being prepared.** Easymaz is not
accredited under Directive 1142/2026, and nothing on this site says or implies that it is.
Keep it that way until a certificate exists.

The invariant is grep-able: no user-visible string in `src/i18n/` contains "accredited" or
"እውቅና" applied to Easymaz. The word appears only in the guides, where it describes what the
directive requires of a supplier in general and what to ask any vendor — including us.

Two reasons this is worth being strict about, beyond the obvious one. A claim about legal
standing is the claim a buyer verifies and a competitor reports, so it is the worst one to
get ahead of. And structured data asserting a credential that does not exist is not a
wasted opportunity but an active liability: Google withdraws rich results for the site, not
for the tag.

A dated, stage-accurate sentence — "submitted for inspection on <date>" — would be
defensible once a submission has actually been made, and would beat every competitor who
says nothing at all. It was considered and declined on 13 September 2026: not yet
submitted, so there is no date to publish. Revisit it the day the filing goes in.

### The day it is granted

In this order. Amharic is part of each step, not a follow-up.

1. **The guide.** `src/content/guides.ts`, slug `accredited-sales-register-supplier`, the
   "What Easymaz answers" block: add the reference number, the date and the issuing body.
   Bump that guide's `updated` — the sitemap's `lastmod` follows from it automatically.
2. **The price page's questions.** `pricing.faq` in `src/i18n/en.ts` and `am.ts`: add "Is
   Easymaz accredited?" with the number in the answer. No code change is needed for the
   schema — `entry-server.tsx` builds the `FAQPage` from that array — and this is the entry
   most likely to be lifted verbatim into an AI answer or a search result.
3. **The compliance section** on the home page: one line, with the number.
4. **The schema, and only now.** A `Certification` node on the `SoftwareApplication`:
   `issuedBy` the Ministry of Revenues, the identifier, the date. It goes in two places that
   must agree — `OFFERS`' neighbours in `src/entry-server.tsx` and the hand-written graph in
   `index.html`.
5. **Titles.** `meta.title` and `pricing.title` may then use the word. It is a high-intent
   modifier that no unaccredited competitor can honestly use, which is most of them.
6. **Search Console.** Request indexing for the four changed URLs rather than waiting for a
   crawl.
7. **Off-site, and this outweighs items 1 to 6 together.** If the Authority publishes a
   register of accredited suppliers, get listed under the exact name used everywhere else —
   "Easymaz", matching `Organization.name` — because a citation from a government domain is
   worth more than anything this repository can do to itself. Then the trade press.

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
