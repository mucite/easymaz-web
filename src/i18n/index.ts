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
 * English is the default. The page is one URL in two languages, and the
 * markup, the title and the hreflang x-default all ship in English — so a
 * first visit opens in English no matter what the browser's Accept-Language
 * says, and Amharic is a choice the visitor makes.
 *
 * `?lang=am` still wins over everything: it is what the hreflang alternates
 * point at, so anyone sharing the Amharic page lands on the language the link
 * promised. Then a remembered choice. Then English.
 */
function initialLang(): Lang {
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

export function setLang(lang: Lang) {
  void i18n.changeLanguage(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* nothing to do — the choice just won't survive a reload */
  }
  // Keep the address bar honest, so a copied link opens in the same language.
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
}

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Dictionary };
    returnNull: false;
  }
}

export default i18n;
