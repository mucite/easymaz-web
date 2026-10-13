import * as React from 'react';
import { useDict } from '../i18n/useDict';

/**
 * The support contact, fetched from the same public endpoint the till and the diner's phone read.
 * Its own module so that SupportLine and the header's Contact panel show one number, not two.
 */
const API = (import.meta.env.VITE_API_URL as string | undefined) ?? 'https://api.easymaz.app';

export interface SupportContact {
  phone: string;
  hours: string;
  /**
   * The longer band, for a Box that cannot register a sale. Optional because a cloud that predates
   * the split sends both bands joined inside `hours` — see the band list below.
   */
  hoursCritical?: string;
  answerWithin: string;
}

/** The support contact as the endpoint serves it, or null until it answers (or if it never does). */
export function useSupportContact(): SupportContact | null {
  const [contact, setContact] = React.useState<SupportContact | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    fetch(`${API}/p/support`)
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => {
        if (!cancelled && body?.data?.phone) {
          setContact(body.data as SupportContact);
        }
      })
      .catch(() => {
        /* The fallback below stands. A support number is not worth an error state. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return contact;
}

/** The support number alone, for the header's Contact panel — the same number SupportLine shows. */
export function useSupportPhone(): string {
  const d = useDict();
  return useSupportContact()?.phone ?? d.support.fallbackPhone;
}
