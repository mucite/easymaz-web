import { Box, ButtonBase } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { LANGS, setLang, type Lang } from '../i18n';
import { labelSx } from '../theme';
import { HOME, pathFor, resolve } from '../routes';

const shortNames: Record<Lang, string> = { en: 'EN', am: 'አማ' };
const fullNames: Record<Lang, string> = { en: 'English', am: 'አማርኛ' };

/**
 * Two plain buttons rather than a toggle group: both options stay in the tab
 * order, which matters more here than anywhere else on the page — the
 * switcher is how half the audience reads the site at all.
 */
export function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const current = (LANGS as readonly string[]).includes(i18n.language)
    ? (i18n.language as Lang)
    : 'en';
  // The document being read, so each button points at that same document in its own language.
  const route = typeof window === 'undefined' ? HOME : resolve(window.location.pathname).route;

  return (
    <Box
      role="group"
      aria-label={t('chrome.language')}
      sx={{ display: 'flex', border: '1px solid var(--rule)', borderRadius: '4px', overflow: 'hidden' }}
    >
      {LANGS.map((lang, i) => {
        const selected = lang === current;
        return (
          <ButtonBase
            key={lang}
            lang={lang}
            aria-label={fullNames[lang]}
            aria-pressed={selected}
            onClick={() => setLang(lang, pathFor(route, lang))}
            sx={{
              // `lang` is on the button itself, so the Amharic label gets the
              // Ethiopic tracking even while the rest of the page is English.
              ...labelSx({ track: '0.08em', caps: false }),
              lineHeight: 1.4,
              px: 1.25,
              py: 0.55,
              borderLeft: i === 0 ? 'none' : '1px solid var(--rule)',
              color: selected ? 'var(--fg)' : 'var(--fg-dim)',
              backgroundColor: selected ? 'var(--surface)' : 'transparent',
              '&:hover': { color: 'var(--fg)' },
            }}
          >
            {shortNames[lang]}
          </ButtonBase>
        );
      })}
    </Box>
  );
}
