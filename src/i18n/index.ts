import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en, { type Dictionary } from './en';
import am from './am';

export const LANGS = ['en', 'am'] as const;
export type Lang = (typeof LANGS)[number];

const STORAGE_KEY = 'easymaz.lang';

function isLang(value: string | null | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

/**
 * English is the default, and Amharic lives at its own path.
 *
 * `/am/` is a real document — the build prerenders it separately, with its own
 * `<html lang>`, title, description and copy — because two languages sharing
 * one URL and differing only by a query string are not two pages to a crawler.
 * They are one page served twice, and the Amharic one cannot be indexed as
 * Amharic if no Amharic ever appears in what the server sends.
 *
 * So the path wins first. `?lang=` still works, because links carrying it exist
 * and because it is what the switcher used to write. Then a remembered choice.
 * Then English, whatever the browser's Accept-Language says: everything served
 * before React runs is English, so a first visit should not repaint itself.
 */
function initialLang(): Lang {
  // The prerender runs this in Node, where there is no location and no storage. It renders each
  // language explicitly via changeLanguage, so the value here only has to be a legal default.
  if (typeof window === 'undefined') return 'en';

  // Any path under /am, not just /am itself. This tested for the exact path, which was true while
  // the site was one document per language — and silently wrong the moment there was a second
  // document: /am/guides/ fell through to English, so the server sent the Amharic page and the
  // client repainted it in English, title, canonical and all. The prerendered translation was
  // there and no reader ever saw it.
  const path = window.location.pathname;
  if (path === '/am' || path.startsWith('/am/')) return 'am';

  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* private mode, blocked storage — fall through to the default */
  }
  return 'en';
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    am: { translation: am },
  },
  lng: initialLang(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
});

/**
 * Remembers the choice and goes to that language's copy of the page being read.
 *
 * <p>A real navigation rather than a re-render, and the destination is worked out by the caller,
 * which knows what document this is. Two reasons. The reader gets the prerendered translation —
 * the same words a crawler is given — instead of a client-side repaint of an English document. And
 * a reader who switches language on a guide stays on that guide: this used to write PATHS[lang]
 * into the address bar, which on any page other than the home page put a URL there that did not
 * describe what was on screen.
 */
export function setLang(lang: Lang, href: string) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* nothing to do — the choice just won't survive a reload */
  }
  window.location.assign(href);
}

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Dictionary };
    returnNull: false;
  }
}

export default i18n;
