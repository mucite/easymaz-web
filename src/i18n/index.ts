import en, { type Resources } from './en';
import am from './am';
import { LANGS, type Lang } from './lang';
import { fillDeep } from '../pricing';

export { LANGS, type Lang };

/**
 * Both dictionaries with every price placeholder written in. The only copies anything renders.
 *
 * English is at the root and Amharic at /am/; each document is prerendered in its own language,
 * so there is no runtime language detection and no translation library in the browser.
 */
export const DICTS: Record<Lang, Resources> = {
  en: fillDeep(en as unknown as Resources, 'en'),
  am: fillDeep(am, 'am'),
};

/** `{{name}}` interpolation for the few strings that take a value at render time. */
export function interpolate(text: string, values: Record<string, string>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, k: string) => values[k] ?? '');
}
