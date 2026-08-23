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

### Amharic needs a native-speaker review

The Amharic is written as everyday spoken Amharic, not a line-by-line
translation. Term choices and their reasoning are documented in a comment at the
top of `src/i18n/am.ts`. Worth a second opinion:

- **ማሽን** for "the box" (over ሳጥን, which reads as a crate).
- **ካሽ ሬጅስተር** for the POS and **ኦርደር** for an order — spoken forms over the
  formal መመዝገቢያ / ትዕዛዝ.
- **"ኔትወርክ ጠፍቶም ይሽጡ።"** — the hero. Confirm the polite imperative reads as an
  invitation to the owner, not an instruction to staff.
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
