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

const MODE_KEY = 'easymaz.mode';

function currentMode(): 'light' | 'dark' {
  const set = document.documentElement.dataset.mode;
  if (set === 'light' || set === 'dark') return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function theme() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const label = () =>
    buttons.forEach((b) => {
      const text = currentMode() === 'dark' ? b.dataset.toLight : b.dataset.toDark;
      if (text) {
        b.setAttribute('aria-label', text);
        b.title = text;
      }
    });
  label();
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const next = currentMode() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.mode = next;
      document.documentElement.style.colorScheme = next;
      try {
        localStorage.setItem(MODE_KEY, next);
      } catch {
        /* the choice just won't survive a reload */
      }
      label();
    }),
  );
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
theme();
document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => print()));
islands();
supportLine();
const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 4000 }) : setTimeout(fn, 2000);
addEventListener('load', () => idle(analytics), { once: true });
