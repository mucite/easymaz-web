/**
 * How another part of the page hands a subject to the callback form ("Core", or a calculator
 * quote). The form may not be hydrated yet, so the last request is also kept on window and read
 * when it mounts, and the form island is asked to hydrate.
 */
export const ASK_FOR_CALLBACK = 'easymaz:callback';

declare global {
  interface Window {
    __easymazCallback?: string;
  }
}

export function askForCallback(plan?: string) {
  window.__easymazCallback = plan;
  window.dispatchEvent(new CustomEvent('easymaz:hydrate', { detail: 'callback' }));
  window.dispatchEvent(new CustomEvent(ASK_FOR_CALLBACK, { detail: { plan } }));
  (document.getElementById('callback') ?? document.getElementById('contact'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function pendingCallback(): string | undefined {
  return typeof window === 'undefined' ? undefined : window.__easymazCallback;
}
