import { fillDeep } from '../pricing';
import type { Lang } from '../i18n/lang';
import type { Guide, GuideText } from './guides';
import type { Venue } from './venues';

/** A guide's text in one language, with price placeholders written in. */
export function guideText(guide: Guide, lang: Lang): GuideText {
  return fillDeep(guide.text[lang], lang);
}

/** A venue page's text in one language, with price placeholders written in. */
export function venueText(venue: Venue, lang: Lang): Venue['text'][Lang] {
  return fillDeep(venue.text[lang], lang);
}
