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

  if (window.location.pathname.replace(/\/+$/, '') === '/am') return 'am';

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

/** Where each language's document lives. Also what the canonical and the sitemap name. */
export const PATHS: Record<Lang, string> = { en: '/', am: '/am/' };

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

export function setLang(lang: Lang) {
  void i18n.changeLanguage(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* nothing to do — the choice just won't survive a reload */
  }
  // Move the address bar to the other language's real path, so a copied link
  // opens the document that is actually written in that language — and so a
  // reload is served the prerendered version rather than this one re-deciding.
  window.history.replaceState(null, '', PATHS[lang]);
}

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Dictionary };
    returnNull: false;
  }
}

export default i18n;
