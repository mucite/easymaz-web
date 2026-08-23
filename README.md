# Easymaz — marketing site

Repo: `easymaz-web` (renamed from `easymaz-landing`).

A static, bilingual (English / አማርኛ) one-page marketing site for **Easymaz**, a
point-of-sale system for restaurants and cafés in Ethiopia. Built with React +
TypeScript + Vite and Material UI v9.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then emits dist/
npm run preview  # serve the built dist/
npm run lint
```

No backend and no environment variables. Fonts, styles and markup are all
served from this origin, so `dist/` is a self-contained static site — with
exactly one exception, the Crisp chat widget. See **Third-party runtime** below.

## What is in here

```
src/
  theme.ts              design tokens + the two MUI themes (light / dark)
  fonts.ts              self-hosted font subsets
  i18n/en.ts            all English copy — also the shape every language must match
  i18n/am.ts            all Amharic copy, typed against en.ts
  i18n/index.ts         i18next init, language persistence
  i18n/useDict.ts       typed access to the whole active bundle
  links.ts              outbound destinations — currently just the app URL
  assets/logo/          the brand logo, copied verbatim out of easymaz-admin
  components/
    Wordmark.tsx        the real logo, inline, so the theme can drive its colour
    StartButton.tsx     the one primary action, so its href and rel cannot drift
    tone.ts             the two page grounds as CSS custom properties
    Section.tsx         section shell (eyebrow, heading, lede) + Eyebrow
    ServiceLedger.tsx   the interactive receipt tape — the signature element
    Header/Hero/Offline/HowItWorks/Compliance/Roles/Plans/Contact/Footer
public/
  favicon.svg           the mark cropped out of the logo, nothing redrawn
```

No component contains a user-visible string. Everything comes from
`src/i18n/en.ts` and `src/i18n/am.ts`. `am.ts` is typed as `Resources`, derived
from the English object, so a missing or misnamed Amharic key fails
`npm run build`.

---

## Third-party runtime

The page has exactly **one** external runtime dependency: the Crisp chat widget,
in `index.html`.

That is a deliberate exception to the rule the fonts follow, not a lapse. Fonts
were self-hosted because a page arguing "you don't need the line" must not fall
back to a system serif when a CDN is unreachable — and a font *can* be bundled.
A live conversation with a human cannot. Different case, different answer. It is
worth knowing it is the only one, because it is the only thing on the page that
touches the network after load.

**The workspace id lives in one place**: the `CRISP_WEBSITE_ID` assignment in the
snippet in `index.html`, and nowhere else in the repo. It is public by design —
it ships in the page to every visitor — so it does not belong in an environment
variable. Change it there.

**What happens when Crisp cannot load.** Verified by forcing a DNS failure for
`client.crisp.chat` (`--host-resolver-rules="MAP client.crisp.chat ~NOTFOUND"`)
and probing the rendered page:

| | Result |
| - | ------ |
| Uncaught errors | none |
| Console errors | none logged |
| Crisp DOM injected | nothing |
| Layout | `scrollWidth` 390 at a 390px viewport — unchanged, no shift |
| `window.$crisp` | still `[]`, the snippet's own queue |

Nothing in `src/` references `$crisp` or Crisp in any form, so the page cannot
depend on it by construction. The snippet appends an `async` script, so a failed
load blocks nothing. That is the required behaviour for this audience and it
should stay that way: **do not** put page content, a form, or a call to action
behind the widget.

**Position.** Crisp docks bottom-right. Nothing on this page is fixed there —
the only sticky element is the header at the top, and a DOM sweep for
`position: fixed` elements overlapping the bottom-right corner at 390px returns
nothing. So there is no collision to resolve. If one ever appears, move our
element; do not fight Crisp's positioning.

---

## Design decisions

### The thesis

Easymaz's real differentiator is that the restaurant keeps trading when the
internet stops: orders, receipts and cash all live on an on-premise machine
(the box), and sales made during an outage register with the Tax Authority when
the line returns. The page is built around that one claim rather than around a
feature list.

**But it is sold as a capability, not as a property.** An owner in Addis does
not buy resilience; they buy being able to keep taking money. A headline is read
in about a second, so it gets four words, an imperative, and no subordinate
clause:

> **Sell without the internet.**
> **ኔትወርክ ጠፍቶም ይሽጡ።**

The Amharic is three words to the English four, and was built as Amharic rather
than shortened from it: `ጠፍቶ` + `ም` carries "even when it is gone" in one word, where English
needs a clause. It also uses `ጠፋ`, the verb the rest of the page already uses
for an outage, so the headline sounds like the page it opens.

An earlier draft read "A dropped line shouldn't cost you the evening" — well
formed, but a considered observation in the subjunctive, and it read like one.
The rule that replaced it: active, present, and about what the owner does rather
than what they should not suffer.

The architecture ("runs on a box inside your restaurant") is the supporting line
underneath, where it belongs. Same in the section that follows:
"An outage stops at your front door", and four consequences rather than four
components — nobody waits for a ticket, diners leave with a receipt in hand,
the drawer keeps filling, tomorrow's books are already right.

The Amharic is not a translation of the English sales copy. The headline is
built on a parallel construction that works in Amharic ("X ማለት Y ማለት አይደለም")
and lands the same promise; the English construction would go limp word for
word. Same intent, different sentence.

**One thing the copy is careful never to say.** Cash, orders, receipts and the
tax record all survive an outage. Chapa card and mobile money do not, because
they cannot. Every place the page makes the offline claim, it names that
exception in the same breath — the hero body, the third outage card, the hero
fact rail. It is a small honesty that costs one clause and buys the whole
argument.

### The pitch: compliance is the reason to buy now

Directive 1142/2026 is the strongest card in the deck and it used to be
presented as reassurance. It now argues:

> "The line was down" is not a defence.
> "ኔትወርክ አልነበረም" መከላከያ አይሆንም።

That headline does a second job: it makes the offline architecture *be* the
compliance answer, so the two strongest sections stop being separate claims. The
section's three markers reuse the page's colour code in order: green happens on
the box, amber is held on the box, blue has reached the Tax Authority.

**And it is short.** An owner reads the headline and one line, then skims the
three facts — so that is all the section is: headline, one sentence of context,
three one-line facts, and the vendor question. An earlier draft made the same
point five times in five registers, stacking a lede paragraph, two standalone
sentences and three fact paragraphs on top of the headline. Cut by 53%:

| | before | after |
| - | ------ | ----- |
| English | 273 words | 128 |
| Amharic | 192 words | 95 |

Of what remains, 14 English and 12 Amharic words are templates that only render
once a real figure exists, so what a reader actually sees is down 58% and 57%.
The fact *headings* survived untouched — they were already short, and they are
the part that gets read.

**Figures we do not have.** `compliance.deadline` and `compliance.penalty` are
empty strings on purpose, and while they are empty **nothing renders in their
place** — the sentences that used to stand in for them were the padding. Put a
real value in either and the matching line appears above the three facts:

```ts
deadline: '',                                              // ← drop the date in here
deadlineLine: 'Compliant receipts are required from {{deadline}}.',
```

Do not guess them. An invented enforcement date or fine amount in a section
about tax law is the one error that loses the deal, and a buyer can check both
in a minute.

**What the page deliberately does not claim.** No article numbers, no fine
amounts, no deadline dates. No accreditation — not INSA clearance, not Tax
Authority approval — because we cannot verify that Easymaz holds it. And nothing
about what a competing product does or does not do: the closing block is phrased
as a question to put to any vendor ("ask what happens to a sale made at eight in
the evening with the line down"), because what a rival does during an outage is
not ours to assert. If Easymaz *is* certified, that is the single
highest-value line to add to this section — but it needs the real credential,
not a paraphrase.

### The call to action

The primary action is **Get Started**, and it leaves the site for the app at
`https://admin.easymaz.app` — that is where an owner signs up and creates their
restaurant, so "start" is the action, not "contact us". It appears three times:

| Where | Note |
| ----- | ---- |
| Header | hidden below `sm`; the drawer carries it on a phone instead |
| Hero | beside the outlined "See the plans" |
| Closing section | with the email demoted underneath it |

All three render `<StartButton>`, which exists so the destination and the
cross-origin attributes cannot drift apart. It is a real `<a>` (MUI gives an
anchor as soon as `href` is set), so it is in the tab order and picks up the one
`a:focus-visible` ring the theme defines, with `target="_blank"` and
`rel="noopener noreferrer"`. The URL lives in `src/links.ts`, once.

The Amharic is **አሁን ይጀምሩ** — "start now". Not a rendering of the English
words; the intent, in the imperative an Amharic speaker would actually read as a
button.

Email stays available for an owner who will not sign up unaided, but it is no
longer the primary action anywhere:

- the closing section puts it under the button, behind a quiet
  "Or talk to a person" / "ወይም ሰው ያናግሩ" label;
- the per-plan "Ask about Professional" buttons are all `outlined` now. One of
  them used to be the filled blue button, which made an email the most prominent
  action on the pricing section. Filled blue is reserved for Get Started.
  They stay mailto rather than app links because the plan name goes in the
  subject line, which is the whole point of asking from there.

> **Flag:** the brief gave the address as `info@easymaz.com`, and that is what
> the copy and the `Organization` JSON-LD now use. The repo previously said
> `info@easymaz.et` in both, and the site's own canonical domain is still
> `easymaz.et` (unchanged — that was not part of the brief). Three different
> TLDs are now in play across the site, the app and the mailbox. Please confirm
> which mailbox is real before this ships.

### Logo

The real thing, not type. `src/assets/logo/` holds the brand files exactly as
they came out of `easymaz-admin`:

| File | What it is |
| ---- | ---------- |
| `easymaz-logo-on-light.svg` | upstream `dark-logo.svg` — wordmark filled black |
| `easymaz-logo-on-dark.svg`  | upstream `light-logo.svg` — wordmark filled white |

The upstream names are the confusing way round, so they were renamed to say
which *ground* each one is for. `easymaz-app/src/assets/easymaz-logo.svg` was
byte-identical to `dark-logo.svg`, so it is not copied twice.

Each file is `0 0 174 26` and draws three objects: a `#6AB187` disc, a white
lowercase "e" inside it, and the "Easymaz" wordmark — a high-contrast serif.
Both files are identical apart from the wordmark's `fill`.

`Wordmark.tsx` therefore inlines the artwork once with the wordmark on
`currentColor`, which reproduces both supplied variants exactly and cannot drift
between them. The colour comes from `--fg`, which `toneVars()` already sets per
ground — no CSS filter, and no second copy to keep in sync. The viewBox is
cropped to the measured ink bounds (`9 2 143.624 23.512`); the brand file has 9
units of dead margin on the left and 21.4 on the right, which would otherwise
push the lockup off-centre. The lockup itself is untouched. Height is fixed (20
in the header and footer, 24 elsewhere) and the width follows the viewBox, so
the proportions are exact and it is sharp at any DPI.

`public/favicon.svg` is the disc and the "e" only, scaled so the disc fills the
tile. A 6:1 wordmark is unreadable at 16px and squashing it to a square would
distort the brand; a mid-tone green disc reads on both light and dark browser
chrome, so there is only one file.

Two things about the brand's own colours, for the record. The disc is 2.35:1
against `paper`, and the white "e" is 2.54:1 against the disc — low, but these
are logo geometry, not text, and the brand wins over the palette. What did move
is the *page's* green: see below.

### Palette

**Colour is a state machine, not decoration** — each of the three hues means
exactly one thing everywhere it appears on the page, so a reader can learn the
code from the hero and then read the rest of the page with it.

| Token    | Hex       | Meaning |
| -------- | --------- | ------- |
| `ink`    | `#0E1513` | Near-black chrome with a faint green cast. The dark ground. |
| `pitch`  | `#070C0B` | A step below `ink`, so the alternation survives in dark mode. |
| `paper`  | `#F5F6F3` | The light ground. A cool neutral — deliberately *not* cream. |
| `brand`  | `#6AB187` | The logo's disc. The mark only — never text, never a UI surface. |
| `signal` | `#2F6FEB` | The product's own accent. The cloud: synced, registered, primary action. |
| `local`  | `#2A6F47` on light grounds, `#6AB187` on dark | On-premise. Happening on the box, no line needed. |
| `queue`  | `#C98A21` | Held on the box, waiting to register with the Tax Authority. |

So: a receipt printed during an outage is stamped green; the count of receipts
waiting is amber; the moment they reach the Tax Authority the line turns blue.
The two "lights out" sections — the outage story and the compliance story — sit
on the dark ground in *both* themes, so the page dims where the network does.

**The green moved to accommodate the logo.** It used to be `#0F7A66`, a deep
teal at hue 169°. The logo's disc is hue 145° at a third of that saturation, so
the header carried two greens that read as a mistake rather than a system.
`local` is now on the brand's hue, and it is a **pair** rather than one value,
because no single green can work: clearing 4.5:1 on `paper` requires a relative
luminance under 0.161, and clearing it on `ink` requires over 0.200. So
`onLight` is the brand hue darkened until it passes on paper (5.59:1), and
`onDark` is the brand green itself at 7.27:1 on ink — on the dark grounds the
page's green *is* the logo's green. Read it as `var(--local)`, which
`toneVars()` sets from the ground being painted; `tokens.local` is deliberately
an object so a call site cannot silently grab the wrong half. The one exception
is `ServiceLedger`, a device panel that keeps its own dark chrome in both
themes, so it takes `tokens.local.onDark` directly — which also lifted its
"LOCAL" stamp from 3.52:1 to 7.27:1.

Blue stays the primary action. The brand owns no second hue, and collapsing
"primary action" into "runs locally" would break the state machine — but note
that `signal` is 4.21:1 on paper and `queue` is 2.71:1, both below AA for small
text. They are used at small mono sizes in a few places. Not touched here,
because it is a separate decision about the accent, but worth a look.

### Type

One type programme, Noto, for both scripts.

| Role | Face | Weights |
| ---- | ---- | ------- |
| Display — `h1`–`h4`, prices | **Noto Serif Ethiopic** | 700 |
| Body — running text, buttons | **Noto Sans** + **Noto Sans Ethiopic** | 400, 600 |
| Data — receipts, ledger rows, eyebrows, nav | **Noto Sans Mono** | 400, 500 |

`Noto Serif Ethiopic` is one family name covering **both scripts**.
`@fontsource/noto-serif-ethiopic` ships a Latin subset as well as an Ethiopic
one under that single family name, and its Latin glyphs are Noto Serif —
identical advance widths, checked against `@fontsource/noto-serif`. Three things
follow, and they are the whole argument for the change:

1. **An English heading and its Amharic counterpart are the same typeface.**
   Previously the display face was Archivo, which has no Ethiopic, so Amharic
   headings silently fell through to Noto Sans Ethiopic: the two language
   versions of the page had different headline voices. And the fall-through was
   not metrically clean — Archivo reports typoAscender 878 / typoDescender −210
   against Noto Sans Ethiopic's 1069 / −293, a 25% difference in the font's own
   line box, plus a shorter cap height. The old `:lang(am)` size-and-leading
   override was partly compensating for that gap, on top of its own good reason
   (Ethiopic should not be tracked tight). Every Noto face here reports
   identical metrics (upem 1000, xHeight 536, capHeight 714, ascender 1069,
   descender −293), so nothing shifts when a line changes script.
2. **Mixed-script headings are set in one font.** Most of them are mixed:
   "የምግብ ቤት POS", "መመሪያ ቁጥር 1142/2026", "14,900 ETB". The Ethiopic subsets
   contain no digits at all, so under the old stack an Amharic price took its
   figures from Archivo while the words came from Noto Sans Ethiopic.
3. **It is a serif, which is what the wordmark actually is.** The logo is a
   high-contrast serif; the page was a grotesque. The logo is no longer the
   only serif on the page.

**Figures.** Noto Serif's digits are all 559 units wide and Noto Sans's are all
572 — tabular by construction, before anything asks for `tnum`. Archivo's are
proportional (it has `tnum`, but only where someone remembered to ask). Both
monos are 600 units and inherently tabular. `body` also declares
`font-variant-numeric: tabular-nums` so that stays true if a face is ever
swapped. This matters because the product prints receipts and quotes ETB.

**Rejected.** *Playfair Display*, the closest match to the wordmark's Didone, is
out because its figures are proportional **and it ships no `tnum` feature at
all** — a price list could not be made to line up. *Abyssinica SIL* is out as a
body face: single weight, and at 2048 upem its x-height ratio is 0.48 against
Noto's 0.536, so it renders 11% smaller than the Latin beside it and would need
per-language size compensation. *Noto Serif Ethiopic for body copy* is out
because it is measurably wider than the sans and costs a line on a narrow
column. *Noto Sans at 800 for display* was the safe answer — zero extra bytes,
one family — but it abandons the wordmark's register for no gain.

**Kept.** Noto Sans + Noto Sans Ethiopic for body. It was already the right
answer: they are co-designed, share metrics exactly, and swapping in a
fashionable grotesque would recreate the two-documents problem in the place it
does the most damage.

**Changed with least confidence.** IBM Plex Mono → Noto Sans Mono. Both are 600
units per digit, so no column width moves. The reason is metric consistency:
Plex is xHeight 516 / ascender 1025 against Noto's 536 / 1069, and `mono` is
used for eyebrows and labels that sit directly against body text and fall
through to Noto Sans Ethiopic in Amharic. Plex has more character; the page has
more coherence.

Type scale (clamped, so it is fluid rather than stepped):
`h1` 2.2→4rem / `h2` 1.7→2.6rem / `h3` 1.25→1.6rem / `h4` 1.06rem /
body 1.06rem / mono data 0.81rem / mono eyebrow 0.70rem at 0.14em.
Tracking is looser than it was: −0.02em on `h1` where Archivo took −0.035em,
because tightening a bracketed serif closes its counters before it closes the
word. Buttons moved off the display face onto body sans — a serif at 15px in a
filled button reads as a pull-quote, and a button label is a control.

Under `:lang(am)` the headings drop the negative tracking and open the
line-height. The size step for Amharic `h1` is smaller than it used to be,
because it is now only correcting for Ethiopic looking larger at a given size,
not for two different fonts' metrics.

**Tracked labels go through one recipe.** Tracked-out capitals are a Latin
device: Ethiopic has no case, so `text-transform: uppercase` does nothing to it
and 0.14em only pulls the syllables of a word apart. `labelSx()` in `theme.ts`
is the only place that correction is written down —

```ts
labelSx({ track: '0.16em', size: '0.78rem' })
// → { fontFamily: mono, fontSize, letterSpacing: '0.16em',
//     textTransform: 'uppercase', '&:lang(am)': { letterSpacing: '0.053em' } }
```

— and every label on the page now uses it or the `eyebrow` typography variant
(which the theme corrects with the same `amTrack()` function). Amharic gets a
third of the Latin tracking: a ratio rather than a flat value, so 0.16em still
reads wider than 0.06em, just without the gaps. Before this there were a dozen
call sites across `Plans`, `Roles`, `Compliance`, `HowItWorks`,
`ServiceLedger`, `Header`, `Hero` and `LanguageSwitch` that set `fontFamily:
mono` plus a `letterSpacing` inline, and each of them silently opted out.
`labelSx` sets nothing but the type — no line-height — so a label keeps the
leading its context gives it. The only remaining bare `letterSpacing` in
`components/` is the negative tracking on the serif price in `Plans`, which is
a number in a display face, not a label.

Fonts are self-hosted via `@fontsource`, subset per script and per weight, so
the browser's `unicode-range` test keeps Ethiopic off the wire for a page that
has none. A page whose argument is "you don't need the line" should not fall back
to a system serif when a font CDN is unreachable. Measured from the request log
of a built page, and note the English page is not Ethiopic-free — it quotes
Amharic on purpose:

| | now | before |
| - | --- | ------ |
| English | 199.0 KB | ~241.9 KB |
| Amharic | 279.7 KB | ~322.4 KB |

Both got about 42 KB lighter. Display is deliberately a single weight: it saves
an Amharic reader 62 KB, and in a serif the step from 600 to 700 is not worth
that.

### Layout

Full-bleed sections on alternating grounds, each opening with a mono eyebrow
preceded by a short rule — the rule is the page's spine and appears at every
scale, from the eyebrow to the step rail to the table borders in the plans grid.
Content sits on a 12-column `Container` at `lg`; the hero is an asymmetric
1.08 / 0.92 split, everything else is even 2- or 4-column grids that collapse to
one column on a phone. Radii are 3–5px, borders are single hairlines, and there
are no gradients and no shadows anywhere except the one that lifts the device
panel off the page.

Numbering appears in exactly one place — *How an order moves* — because an order
genuinely is a sequence and the number is the order's position in its own life.
The four steps sit on a horizontal rail with a marker per step, the first marker
in `signal`. Everywhere else the structural device is a mono label, not a number.

### The signature: the service ledger

The hero's right-hand column is a working receipt tape from the box, and the
visitor can cut the internet with the switch on it. Nothing stops. Orders keep
printing, each stamped **Local** in green, and a count of receipts held on the
box climbs in amber. Put the line back and the queue drains with a "Registered
with the Tax Authority" line in blue.

It is the whole product argument as something you can operate in two clicks,
rather than a claim you have to take on faith. The tape has its own paper ground
and a torn bottom edge — the page's one flourish, and the only place any
decoration is spent.

Under `prefers-reduced-motion: reduce` the tape does not feed itself, but the
switch still works: flipping the line off moves straight to the outage state in
a single step, so a reader who has asked for stillness still sees both ends of
the argument.

### Sections

1. **Hero** — four words of demand, the mechanism underneath, Get Started
   beside See the plans, and a three-cell rail of facts led by the Directive.
2. **When the line drops** (dark) — four consequences of the box being in the
   building, each marked green (happens on the box) or amber (held until the
   line is back).
3. **How an order moves** — QR → order → kitchen → receipt, numbered, with the
   kitchen step tagged `Professional`.
4. **Receipts & the law** (dark) — the strongest section, and the shortest for
   it: headline, one sentence, three one-line facts, and the question to put to
   any other vendor. Markers run green → amber → blue, the same three states
   as §2.
5. **Who is on the POS** — owner, cashier, waiter, kitchen, closing on the
   Amharic-is-not-an-afterthought statement, set in Ethiopic in both languages.
6. **Plans** — Starter / Professional / Enterprise, monthly price in ETB, user
   and table limits as data, and the 3/6/12-month term stated plainly.
7. **Next step** (dark) — Get Started, with `info@easymaz.com` demoted
   underneath it for an owner who would rather talk to a person.

### Quality floor

Responsive to 390px; `Container` + collapsing grids, with a drawer for the nav
below `md`. One visible focus ring for every interactive element, defined once in
`CssBaseline` so MUI's buttons get it too. A skip link. The language switcher is
two plain buttons rather than a toggle group, so both options stay in the tab
order. `prefers-reduced-motion` is respected globally and specifically in the
ledger. `document.documentElement.lang` follows the switcher, which is what
drives the Ethiopic type rules and what a screen reader reads. Light and dark
both come from MUI `createTheme`. The page follows the device by default and
keeps following it live, so a phone that flips to dark at sunset flips the page
with it; the header toggle is an override, remembered in `localStorage` and
replayed by a small inline script in `index.html` before the first paint, so
there is no flash of the wrong ground. `color-scheme` and `theme-color` are
kept in step with the active mode, which is what colours the scrollbars and the
mobile address bar.

### Search

The page is a single URL serving two languages, so the head declares both:
`hreflang` alternates on `?lang=en` / `?lang=am` with the bare URL as
`x-default`, and `src/i18n/index.ts` reads that query parameter ahead of a
remembered choice, so the alternates are not lying. The title, description,
canonical and Open Graph tags are rewritten when the visitor switches language,
in `src/App.tsx`.

The titles lead with what a restaurant owner in Ethiopia actually types —
"restaurant POS system Ethiopia", "የምግብ ቤት POS", offline, Addis Ababa — rather
than with the brand. `index.html` carries JSON-LD for `SoftwareApplication`
(with the three plans as `Offer`s priced in ETB), `Organization`, and a
`FAQPage` built from the questions the page already answers: whether it works
during an outage, whether the receipts satisfy Directive 1142/2026, which
payments it takes, whether it is available in Amharic, and what it costs.
`public/robots.txt` and `public/sitemap.xml` are served from the root.

There is no "till" anywhere in the English copy: POS, point of sale and register
are the words the market searches for.

### Deliberately left out

- **No product screenshots or photography.** None exist to work from, and
  invented UI mockups would misrepresent the product. The ledger is drawn from
  the receipt itself, which is a real artefact of the system.
- **No discounts anywhere**, including on the longer billing terms — there are
  none, so the term is stated as a fact rather than as an offer.
- **No claim that Chapa card and mobile-money payments clear offline.** Card
  authorisation needs the network. The copy says cash is taken and recorded on
  the box, and Chapa handles cards and mobile money when the line is up.
- **No hardware specification for the box**, no uptime or performance numbers,
  no customer logos and no testimonials. Signup is not built here: the primary
  action hands the visitor to the app, and this page has no backend.
- **No trial, and no promise of one.** "Create your account" is what the app
  offers; the copy never says free, never says trial, and never says
  "try it before you commit".
- **No claim about what competitors can or cannot do.** The compliance section
  closes with a question to ask any vendor instead. What a rival product does
  during an outage is not ours to assert.
- **No accreditation claim** — not INSA clearance, not Tax Authority approval —
  because we cannot verify Easymaz holds one. See the compliance section above.
- **No feature the brief did not list.** Inventory, staff scheduling, loyalty,
  delivery integrations and multi-currency are all absent.

### Amharic copy — please have a native speaker review

The Amharic is written as everyday spoken Amharic, not translated from the
English line by line: short sentences, the loanwords staff actually say, and
the owner's worry answered first — "ኔትወርክ ጠፍቶም ይሽጡ።" rather than a feature
claim. The terms fixed by hand, with the reasoning, are listed in a
comment at the top of `src/i18n/am.ts`. The lines worth a second opinion:

- **ማሽን** for "the box" — plain "machine", chosen over ሳጥን, which reads as a
  crate. A brand term may be better still.
- **ካሽ ሬጅስተር** for the POS, and **ኦርደር** for an order: what staff say
  out loud. The formal መመዝገቢያ and ትዕዛዝ read as manual-speak on a landing page.
- **ኔትወርክ** for the internet, because "ኔትወርክ ጠፋ" is how an outage is described.
- **"ኔትወርክ ጠፍቶም ይሽጡ።"** — the hero, three words. Confirm `ጠፍቶም` carries "even
  when the network is down" cleanly at this length, and that the polite
  imperative `ይሽጡ` reads as an invitation to the owner rather than an
  instruction to staff.
- **"ኔትወርክ መጥፋቱ እስከ በሩ ነው፤ ወደ ሳሎን አይገባም።"** — "the outage goes as far as the
  door; it does not come into the dining room". Confirm ሳሎን is the word for a
  restaurant's dining room and not only a domestic sitting room.
- **ገቢዎች** for "the Tax Authority" — the short form people use. Confirm it is
  the body named in Directive 1142/2026 and the wording a taxpayer expects.
- **"“ኔትወርክ አልነበረም” መከላከያ አይሆንም።"** — the compliance headline. It has to land
  as firm, not as an accusation against the reader.
- **"አሁን ይጀምሩ"** for Get Started. Confirm it reads as a button and carries
  "sign up" rather than "begin using something you already have".
- **"ምሽት 2 ሰዓት"** in the vendor question — Ethiopian clock, i.e. 8pm. Confirm
  that is the hour an owner pictures as the middle of service.
- The plan names (Starter / Professional / Enterprise) are left in Latin script
  on purpose, as product names. Confirm that is what the client wants.
- **ኢዚማዝ** as the Amharic transliteration of Easymaz — the client should confirm
  the spelling they use.
