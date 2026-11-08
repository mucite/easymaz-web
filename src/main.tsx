/**
 * The browser entry, and it is small on purpose.
 *
 * Every page arrives complete as prerendered HTML (scripts/prerender.mjs): copy, prices, the
 * calculator's default result, the form. Nothing here re-renders the page. What runs:
 *
 *  1. A few lines of plain DOM code for the header: the menu dialog, the theme toggle, and the
 *     live support number.
 *  2. Islands: the two interactive React components (the price calculator and the callback form)
 *     are hydrated in place, each in its own lazily loaded chunk, when it comes near the viewport
 *     or is touched. A page without one never downloads React.
 *  3. Vercel Analytics and Speed Insights, after the page is idle.
 */
import './palette.css';
import './fonts';
import './islands/islands.css';
import { API_URL } from './links';

/* ---------- header: menu, theme, phone ---------- */

function menu() {
  const dialog = document.getElementById('site-menu') as HTMLDialogElement | null;
  if (!dialog) return;
  const openers = document.querySelectorAll<HTMLButtonElement>('[data-menu-open]');
  const close = () => dialog.close();
  openers.forEach((b) =>
    b.addEventListener('click', () => {
      dialog.showModal();
      openers.forEach((o) => o.setAttribute('aria-expanded', 'true'));
    }),
  );
  dialog.addEventListener('close', () => openers.forEach((o) => o.setAttribute('aria-expanded', 'false')));
  dialog.querySelectorAll('[data-menu-close], a').forEach((el) => el.addEventListener('click', close));
  // A click on the backdrop (the dialog element itself, outside its panel) closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
}

/** The support number and hours from the API, over the fallback the page was built with. */
function supportLine() {
  if (!document.querySelector('[data-support]')) return;
  fetch(`${API_URL}/p/support`)
    .then((r) => (r.ok ? r.json() : null))
    .then((body) => {
      const c = body?.data as { phone?: string; hours?: string; hoursCritical?: string } | undefined;
      if (!c?.phone) return;
      document.querySelectorAll<HTMLElement>('[data-support="phone"]').forEach((el) => {
        if (el instanceof HTMLAnchorElement) el.href = `tel:${c.phone!.replace(/\s+/g, '')}`;
        const text = el.querySelector('[data-support-text]') ?? el;
        text.textContent = c.phone!;
      });
      if (c.hours) document.querySelectorAll('[data-support="hours"]').forEach((el) => (el.textContent = c.hours!));
      if (c.hoursCritical)
        document.querySelectorAll('[data-support="hours-critical"]').forEach((el) => (el.textContent = c.hoursCritical!));
    })
    .catch(() => {
      /* the built-in number stands */
    });
}

/* ---------- status page ---------- */

/**
 * The two live things on the status page: the state, and what is open.
 *
 * Plain DOM, no React, no dictionary import. This is the page somebody opens when the till is
 * down, often tethered to a phone, so what it costs to read matters more here than anywhere else
 * on the site. The labels were prerendered into a JSON block in the language of the document.
 *
 * Everything the page says without this - why there is no uptime percentage, the nightly window,
 * the telephone number - is already in the HTML. A failed fetch leaves those standing and says so,
 * rather than leaving "Checking..." on screen for ever.
 */
function statusPage() {
  const root = document.querySelector('[data-status="state"]');
  if (!root) return;

  const labels = JSON.parse(document.querySelector('[data-status-labels]')?.textContent ?? '{}');
  const dot = document.querySelector<HTMLElement>('[data-status="dot"]');
  const checked = document.querySelector<HTMLElement>('[data-status="checked-at"]');
  const list = document.querySelector<HTMLElement>('[data-status="notices"]');

  const say = (text: string) => (root.textContent = text);
  const line = (text: string, dim = true) => {
    const p = document.createElement('p');
    p.textContent = text;
    p.style.color = dim ? 'var(--fg-dim)' : 'var(--fg)';
    p.style.margin = '0';
    return p;
  };

  const when = (iso?: string | null) =>
    iso ? new Date(iso).toLocaleString(document.documentElement.lang || 'en') : null;

  fetch(`${API_URL}/p/status`)
    .then((r) => (r.ok ? r.json() : null))
    .then((body) => {
      const page = body?.data;
      if (!page?.state) throw new Error('no status');

      say(labels.states?.[page.state] ?? page.state);
      dot?.setAttribute('data-state', page.state);
      const at = when(page.checkedAt);
      if (checked && at) checked.textContent = `${labels.checkedAt} ${at}`;

      if (!list) return;
      list.replaceChildren();

      // The store could not be read. The state already says degraded; this says why, because
      // "degraded" with an empty list underneath reads as a page that failed to load.
      if (page.noticesAvailable === false) {
        list.append(line(labels.unreachable, false));
        return;
      }
      if (!page.notices?.length) {
        list.append(line(labels.noticesNone));
        return;
      }

      const am = document.documentElement.lang === 'am';
      for (const n of page.notices) {
        const item = document.createElement('div');
        item.style.cssText = 'border-top:1px solid var(--rule);padding:16px 0;display:grid;row-gap:6px';

        const tag = document.createElement('p');
        tag.style.cssText = 'margin:0;font-size:0.875rem;color:var(--fg-faint)';
        const kind = labels.kinds?.[n.kind] ?? n.kind;
        const severity = n.severity ? labels.severities?.[n.severity] : null;
        tag.textContent = severity ? `${kind} · ${severity}` : kind;
        item.append(tag);

        const title = document.createElement('h3');
        title.style.cssText = 'margin:0;font-size:1.125rem;color:var(--fg)';
        // An untranslated notice shows its English rather than a blank line.
        title.textContent = (am && n.titleAm) || n.title;
        item.append(title);

        const body = (am && n.bodyAm) || n.body;
        if (body) item.append(line(body));

        const started = when(n.startsAt);
        const until = when(n.endsAt);
        const times = [started && `${labels.started} ${started}`, until ? `${labels.until} ${until}` : labels.ongoing]
          .filter(Boolean)
          .join(' · ');
        if (times) {
          const stamp = line(times);
          stamp.style.fontSize = '0.875rem';
          stamp.style.color = 'var(--fg-faint)';
          item.append(stamp);
        }
        list.append(item);
      }
    })
    .catch(() => {
      say(labels.states?.DEGRADED ?? '');
      dot?.setAttribute('data-state', 'DEGRADED');
      if (list) list.replaceChildren(line(labels.unreachable, false));
    });
}

/* ---------- islands ---------- */

const ISLANDS: Record<string, () => Promise<{ default: (props: never) => unknown }>> = {
  calculator: () => import('./islands/Calculator'),
  callback: () => import('./islands/CallbackForm'),
};

function hydrate(el: HTMLElement) {
  if (el.dataset.hydrated) return;
  el.dataset.hydrated = 'true';
  const load = ISLANDS[el.dataset.island ?? ''];
  if (!load) return;
  const props = JSON.parse(el.dataset.props ?? '{}');
  void Promise.all([import('react'), import('react-dom/client'), load()]).then(([React, ReactDOM, mod]) => {
    ReactDOM.hydrateRoot(el, React.createElement(mod.default as never, props));
  });
}

function islands() {
  const all = Array.from(document.querySelectorAll<HTMLElement>('[data-island]'));
  if (!all.length) return;
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                io?.unobserve(e.target);
                hydrate(e.target as HTMLElement);
              }
            }),
          { rootMargin: '600px 0px' },
        )
      : null;
  for (const el of all) {
    if (io) io.observe(el);
    else hydrate(el);
    // Touched before it scrolled into range: hydrate now.
    for (const type of ['focusin', 'pointerdown']) el.addEventListener(type, () => hydrate(el), { once: true });
  }
  // Another island asks for this one (the calculator handing its quote to the form).
  window.addEventListener('easymaz:hydrate', (event) => {
    const name = (event as CustomEvent<string>).detail;
    all.filter((el) => el.dataset.island === name).forEach(hydrate);
  });
}

/* ---------- analytics, when idle ---------- */

function analytics() {
  if (!/(^|\.)easymaz\.app$/.test(location.hostname)) return;
  void import('@vercel/analytics').then((m) => m.inject());
  void import('@vercel/speed-insights').then((m) => m.injectSpeedInsights());
}

menu();
document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => print()));
islands();
supportLine();
statusPage();
const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 4000 }) : setTimeout(fn, 2000);
addEventListener('load', () => idle(analytics), { once: true });
