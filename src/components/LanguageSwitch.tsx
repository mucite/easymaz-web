import { Box } from '@mui/material';
import { LANGS, type Lang } from '../i18n';
import { useDict, useLang } from '../i18n/useDict';
import { pathFor, type Route } from '../routes';

const shortNames: Record<Lang, string> = { en: 'EN', am: 'አማ' };
const fullNames: Record<Lang, string> = { en: 'English', am: 'አማርኛ' };

/**
 * Two links, one per language, to this document in that language. No script: each language is its
 * own prerendered page. The Amharic label is set in the system face on the English page so that
 * page never downloads an Ethiopic web font for two letters.
 */
export function LanguageSwitch({ route }: { route: Route }) {
  const current = useLang();
  const d = useDict();
  return (
    <Box
      component="nav"
      aria-label={d.chrome.language}
      sx={{ display: 'flex', border: '1px solid var(--rule)', borderRadius: '10px', overflow: 'hidden', flexShrink: 0 }}
    >
      {LANGS.map((lang, i) => {
        const selected = lang === current;
        return (
          <Box
            key={lang}
            component="a"
            href={pathFor(route, lang)}
            hrefLang={lang}
            lang={lang}
            aria-label={fullNames[lang]}
            aria-current={selected ? 'page' : undefined}
            sx={{
              fontSize: '0.8125rem',
              fontWeight: 600,
              lineHeight: '34px',
              minWidth: 40,
              textAlign: 'center',
              px: 1,
              textDecoration: 'none',
              borderLeft: i === 0 ? 'none' : '1px solid var(--rule)',
              color: selected ? 'var(--fg)' : 'var(--fg-dim)',
              backgroundColor: selected ? 'var(--surface)' : 'transparent',
              '&:hover': { color: 'var(--fg)' },
              ...(lang === 'am' && current === 'en' ? { fontFamily: 'system-ui, sans-serif' } : {}),
            }}
          >
            {shortNames[lang]}
          </Box>
        );
      })}
    </Box>
  );
}
