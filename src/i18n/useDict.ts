import { useTranslation } from 'react-i18next';
import en, { type Resources } from './en';

/**
 * The whole resource bundle for the active language, typed.
 *
 * `t()` is right for single strings and for interpolation and plurals; this is
 * right for the structured copy (lists of steps, roles, plans) that components
 * need to map over. Both re-render on a language change.
 */
export function useDict(): Resources {
  const { i18n } = useTranslation();
  const bundle = i18n.getResourceBundle(i18n.language, 'translation') as Resources | undefined;
  return bundle ?? (en as unknown as Resources);
}
